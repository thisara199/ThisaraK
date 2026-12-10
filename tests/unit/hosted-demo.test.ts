import { describe, it, expect } from "vitest";
import { hostedDemo } from "../../lib/hosted-demo";

// Opt-in integration checks use a real isolated, expiring Redis session.
if (process.env.RUN_REDIS_TESTS === "1") process.loadEnvFile(".env.local");
describe.skipIf(process.env.RUN_REDIS_TESTS !== "1")(
  "shared Redis reservations",
  () => {
    it("allows one competing writer and makes retries idempotent", async () => {
      const session = await hostedDemo.create();
      const results = await Promise.allSettled(
        Array.from({ length: 6 }, (_, i) =>
          hostedDemo.reserve(session.sessionId, 4, 1, `concurrent-${i}`),
        ),
      );
      expect(
        results.filter((result) => result.status === "fulfilled"),
      ).toHaveLength(1);
      expect(
        results.filter((result) => result.status === "rejected"),
      ).toHaveLength(5);
      const winner = results.findIndex(
        (result) => result.status === "fulfilled",
      );
      expect(
        await hostedDemo.reserve(
          session.sessionId,
          4,
          1,
          `concurrent-${winner}`,
        ),
      ).toMatchObject({ stock: 20, version: 2, duplicate: true });
      expect(await hostedDemo.read(session.sessionId)).toMatchObject({
        stock: 20,
        version: 2,
      });
      await expect(
        hostedDemo.reserve(session.sessionId, 3, 1, `concurrent-${winner}`),
      ).rejects.toMatchObject({ status: 409 });
      await expect(
        hostedDemo.reserve(session.sessionId, 21, 2, "too-many"),
      ).rejects.toMatchObject({ status: 422 });
    }, 20000);
    it("isolates inventory and rejects invalid quantities", async () => {
      const first = await hostedDemo.create();
      const second = await hostedDemo.create();
      await hostedDemo.reserve(first.sessionId, 24, 1, "all-stock");
      expect(await hostedDemo.read(second.sessionId)).toMatchObject({
        stock: 24,
        version: 1,
      });
      await expect(
        hostedDemo.reserve(second.sessionId, -1, 1, "invalid"),
      ).rejects.toMatchObject({ status: 400 });
    }, 20000);
  },
);
