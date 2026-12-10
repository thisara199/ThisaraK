import { NextRequest, NextResponse } from "next/server";
import { DemoError, demoStore } from "@/lib/demo-store";
import { limiter } from "@/lib/rate-limit";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const response = (body: unknown, status = 200) =>
    NextResponse.json(body, {
      status,
      headers: { "Cache-Control": "no-store" },
    });
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== request.nextUrl.origin
  )
    return response({ error: "Cross-origin requests are not allowed." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return response({ error: "Expected application/json." }, 415);
  // Process-wide backstop: do not trust user-controlled forwarding headers as identity.
  if (!limiter.allow("demo-api"))
    return NextResponse.json(
      { error: "Too many requests. Try again in a minute." },
      {
        status: 429,
        headers: { "Retry-After": "60", "Cache-Control": "no-store" },
      },
    );
  try {
    const reader = request.body?.getReader();
    if (!reader) return response({ error: "Request body is required." }, 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 2048) {
        await reader.cancel();
        return response({ error: "Request is too large." }, 413);
      }
      chunks.push(chunk.value);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || Array.isArray(body))
      return response({ error: "Expected a JSON object." }, 400);
    if (body.action === "reset") return response(demoStore.create(), 201);
    if (body.action === "read" && typeof body.sessionId === "string")
      return response(demoStore.read(body.sessionId));
    if (
      body.action !== "reserve" ||
      typeof body.sessionId !== "string" ||
      typeof body.requestId !== "string" ||
      typeof body.quantity !== "number" ||
      typeof body.version !== "number"
    )
      return response(
        {
          error: "Provide action, sessionId, requestId, quantity and version.",
        },
        400,
      );
    return response(
      demoStore.reserve(
        body.sessionId,
        body.quantity,
        body.version,
        body.requestId,
      ),
    );
  } catch (error) {
    if (error instanceof DemoError)
      return response({ error: error.message }, error.status);
    if (error instanceof SyntaxError)
      return response({ error: "Request body must be valid JSON." }, 400);
    return response(
      {
        error:
          "The sandbox could not process this request. Please reset and retry.",
      },
      500,
    );
  }
}
