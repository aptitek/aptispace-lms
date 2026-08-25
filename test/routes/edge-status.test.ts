import { describe, it, expect } from "vitest";
import { loader, action } from "~/routes/edge-status";

describe("EdgeStatus Route Auth Protection", () => {
  it("loader throws 403 when unauthenticated", async () => {
    const request = new Request("https://aptispace.edu/edge-status");
    try {
      await loader({
        request,
        context: {},
        params: {},
      } as any);
      expect.unreachable("loader should have thrown 403 Response");
    } catch (err) {
      expect(err).toBeInstanceOf(Response);
      expect((err as Response).status).toBe(403);
    }
  });

  it("action throws 403 when unauthenticated", async () => {
    const request = new Request("https://aptispace.edu/edge-status", {
      method: "POST",
      body: new URLSearchParams({ intent: "seed-d1" }),
    });
    try {
      await action({
        request,
        context: {},
        params: {},
      } as any);
      expect.unreachable("action should have thrown 403 Response");
    } catch (err) {
      expect(err).toBeInstanceOf(Response);
      expect((err as Response).status).toBe(403);
    }
  });
});


