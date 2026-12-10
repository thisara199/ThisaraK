import { randomUUID } from "node:crypto";
export class DemoError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
type Session = {
  stock: number;
  version: number;
  expires: number;
  receipts: Map<
    string,
    {
      stock: number;
      version: number;
      orderId: string;
      quantity: number;
      requestedVersion: number;
    }
  >;
};
export class DemoStore {
  private sessions = new Map<string, Session>();
  constructor(private now = () => Date.now()) {}
  create() {
    for (const [id, session] of this.sessions)
      if (session.expires <= this.now()) this.sessions.delete(id);
    if (this.sessions.size >= 2000)
      throw new DemoError(503, "Sandbox is busy. Please try again later.");
    const sessionId = randomUUID();
    this.sessions.set(sessionId, {
      stock: 24,
      version: 1,
      expires: this.now() + 30 * 60_000,
      receipts: new Map(),
    });
    return { sessionId, stock: 24, version: 1 };
  }
  read(sessionId: string) {
    const session = this.sessions.get(sessionId);
    if (!session || session.expires <= this.now())
      throw new DemoError(
        410,
        "Session expired. Reset the sandbox to continue.",
      );
    return { sessionId, stock: session.stock, version: session.version };
  }
  reserve(
    sessionId: string,
    quantity: number,
    version: number,
    requestId: string,
  ) {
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
    const session = this.sessions.get(sessionId);
    if (!session || session.expires <= this.now())
      throw new DemoError(
        410,
        "Session expired. Reset the sandbox to continue.",
      );
    const previous = session.receipts.get(requestId);
    if (previous) {
      if (
        previous.quantity !== quantity ||
        previous.requestedVersion !== version
      )
        throw new DemoError(
          409,
          "Request identifier already used for a different operation.",
        );
      return {
        stock: previous.stock,
        version: previous.version,
        orderId: previous.orderId,
        duplicate: true,
      };
    }
    // No await between compare and write: atomic within this single Node process.
    if (session.version !== version)
      throw new DemoError(
        409,
        `Stock changed. ${session.stock} units available at version ${session.version}. Review and retry. That order was not reserved.`,
      );
    if (quantity > session.stock)
      throw new DemoError(
        422,
        `Insufficient stock. Only ${session.stock} units available.`,
      );
    session.stock -= quantity;
    session.version += 1;
    const result = {
      stock: session.stock,
      version: session.version,
      orderId: `DEMO-${session.version.toString().padStart(3, "0")}`,
    };
    session.receipts.set(requestId, {
      ...result,
      quantity,
      requestedVersion: version,
    });
    return { ...result, duplicate: false };
  }
}
const globalStore = globalThis as typeof globalThis & {
  portfolioDemoStore?: DemoStore;
};
export const demoStore = (globalStore.portfolioDemoStore ??= new DemoStore());
