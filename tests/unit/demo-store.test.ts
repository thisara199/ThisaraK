import { describe, it, expect } from "vitest";
import { DemoStore } from "../../lib/demo-store";
import { RateLimiter } from "../../lib/rate-limit";
describe("isolated distribution transactions", () => {
  it("reads authoritative stock and rejects reused keys with changed input", () => {
    const store = new DemoStore();
    const session = store.create();
    store.reserve(session.sessionId, 4, 1, "same");
    expect(store.read(session.sessionId)).toEqual({
      sessionId: session.sessionId,
      stock: 20,
      version: 2,
    });
    expect(() => store.reserve(session.sessionId, 5, 1, "same")).toThrow(
      "different operation",
    );
  });
  it("reserves stock and advances its version", () => {
    const store = new DemoStore();
    const session = store.create();
    expect(store.reserve(session.sessionId, 4, 1, "request-1")).toMatchObject({
      stock: 20,
      version: 2,
      duplicate: false,
    });
  });
  it("rejects stale versions without partially changing stock", () => {
    const store = new DemoStore();
    const session = store.create();
    store.reserve(session.sessionId, 2, 1, "a");
    expect(() => store.reserve(session.sessionId, 4, 1, "b")).toThrow(
      "Stock changed",
    );
    expect(store.reserve(session.sessionId, 4, 2, "b").stock).toBe(18);
  });
  it("makes duplicate retries idempotent", () => {
    const store = new DemoStore();
    const session = store.create();
    store.reserve(session.sessionId, 4, 1, "same");
    expect(store.reserve(session.sessionId, 4, 1, "same")).toMatchObject({
      stock: 20,
      version: 2,
      duplicate: true,
    });
    expect(store.reserve(session.sessionId, 4, 2, "next").stock).toBe(16);
  });
  it("permits only one winner from concurrent stale clients", async () => {
    const store = new DemoStore();
    const session = store.create();
    const results = await Promise.allSettled(
      Array.from({ length: 10 }, (_, i) =>
        Promise.resolve().then(() =>
          store.reserve(session.sessionId, 4, 1, `req-${i}`),
        ),
      ),
    );
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    expect(results.filter((r) => r.status === "rejected")).toHaveLength(9);
  });
  it("validates quantity and inventory", () => {
    const store = new DemoStore();
    const session = store.create();
    for (const quantity of [-1, 0, 1.2, 25, NaN])
      expect(() => store.reserve(session.sessionId, quantity, 1, "a")).toThrow(
        "Quantity",
      );
    store.reserve(session.sessionId, 24, 1, "a");
    expect(() => store.reserve(session.sessionId, 1, 2, "b")).toThrow(
      "Insufficient stock",
    );
  });
  it("isolates sessions", () => {
    const store = new DemoStore();
    const a = store.create();
    const b = store.create();
    store.reserve(a.sessionId, 24, 1, "a");
    expect(store.reserve(b.sessionId, 4, 1, "a").stock).toBe(20);
  });
  it("expires abandoned sessions", () => {
    let now = 0;
    const store = new DemoStore(() => now);
    const session = store.create();
    now = 31 * 60_000;
    expect(() => store.reserve(session.sessionId, 4, 1, "a")).toThrow(
      "Session expired",
    );
  });
  it("bounds and resets rate limits", () => {
    let now = 0;
    const limiter = new RateLimiter(2, 1000, () => now);
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(false);
    now = 1001;
    expect(limiter.allow("a")).toBe(true);
  });
});
