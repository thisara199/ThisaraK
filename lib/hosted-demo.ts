import { randomUUID } from "node:crypto";
import { demoStore, DemoError } from "./demo-store";
import { limiter } from "./rate-limit";

// Each Lua operation runs atomically in shared Redis, across Vercel instances.
const reserveScript = `
local raw = redis.call('GET', KEYS[1])
if not raw then return cjson.encode({status=410,error='Session expired. Reset the sandbox to continue.'}) end
local s = cjson.decode(raw)
local q = tonumber(ARGV[1])
local v = tonumber(ARGV[2])
local id = ARGV[3]
local prev = s.receipts[id]
if prev then
  if prev.quantity ~= q or prev.requestedVersion ~= v then
    return cjson.encode({status=409,error='Request identifier already used for a different operation.'})
  end
  return cjson.encode({stock=prev.stock,version=prev.version,orderId=prev.orderId,duplicate=true})
end
if s.version ~= v then return cjson.encode({status=409,error='Stock changed. '..s.stock..' units available at version '..s.version..'. Review and retry. That order was not reserved.'}) end
if q > s.stock then return cjson.encode({status=422,error='Insufficient stock. Only '..s.stock..' units available.'}) end
s.stock = s.stock - q
s.version = s.version + 1
local orderId = string.format('DEMO-%03d', s.version)
s.receipts[id] = {stock=s.stock,version=s.version,orderId=orderId,quantity=q,requestedVersion=v}
redis.call('SET', KEYS[1], cjson.encode(s), 'KEEPTTL')
return cjson.encode({stock=s.stock,version=s.version,orderId=orderId,duplicate=false})
`;

function configuration() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return { url, token };
  if (process.env.VERCEL || url || token)
    throw new DemoError(
      503,
      "Demo storage is not configured. Please try again later.",
    );
  return null;
}

async function command(args: (string | number)[]) {
  const config = configuration();
  if (!config) throw new DemoError(503, "Demo storage is unavailable.");
  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok)
    throw new DemoError(503, "Demo storage is temporarily unavailable.");
  const data = await response.json();
  if (data.error)
    throw new DemoError(503, "Demo storage could not process the request.");
  return data.result;
}

const prefix = () => `portfolio:${process.env.VERCEL_ENV || "local"}:demo:`;
function sessionKey(id: string) {
  if (!/^[a-f0-9-]{36}$/i.test(id))
    throw new DemoError(410, "Session expired. Reset the sandbox to continue.");
  return `${prefix()}session:${id}`;
}

export const hostedDemo = {
  async create() {
    if (!configuration()) return demoStore.create();
    const sessionId = randomUUID();
    await command([
      "SET",
      sessionKey(sessionId),
      JSON.stringify({ stock: 24, version: 1, receipts: {} }),
      "EX",
      1800,
    ]);
    return { sessionId, stock: 24, version: 1 };
  },
  async read(sessionId: string) {
    if (!configuration()) return demoStore.read(sessionId);
    const raw = await command(["GET", sessionKey(sessionId)]);
    if (!raw)
      throw new DemoError(
        410,
        "Session expired. Reset the sandbox to continue.",
      );
    const session = JSON.parse(raw);
    return { sessionId, stock: session.stock, version: session.version };
  },
  async reserve(
    sessionId: string,
    quantity: number,
    version: number,
    requestId: string,
  ) {
    if (!configuration())
      return demoStore.reserve(sessionId, quantity, version, requestId);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 24)
      throw new DemoError(
        400,
        "Quantity must be a whole number between 1 and 24.",
      );
    if (
      !Number.isInteger(version) ||
      version < 1 ||
      !/^[a-zA-Z0-9-]{1,64}$/.test(requestId)
    )
      throw new DemoError(400, "Invalid version or request identifier.");
    const result = JSON.parse(
      await command([
        "EVAL",
        reserveScript,
        1,
        sessionKey(sessionId),
        quantity,
        version,
        requestId,
      ]),
    );
    if (result.error) throw new DemoError(result.status, result.error);
    return result;
  },
};

export async function allowDemoRequest() {
  if (!configuration()) return limiter.allow("demo-api");
  const count = await command([
    "EVAL",
    "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],60) end; return n",
    1,
    `${prefix()}rate`,
  ]);
  return count <= 60;
}
