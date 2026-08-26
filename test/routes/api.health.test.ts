import { describe, it, expect, vi } from "vitest";
import { loader } from "~/routes/api.health";

describe("API Health Endpoint", () => {
  it("returns healthy status response when no errors", async () => {
    const mockDb = {
      select: vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: "usr-1" }]),
        }),
      }),
    };

    const context: any = {
      db: mockDb,
      cloudflare: {
        env: {
          DB: {},
        },
      },
    };

    const request = new Request("https://aptispace.edu/api/health");
    const response = await loader({
      request,
      params: {},
      context,
    } as any);
    const data = await response.json();

    expect(data.status).toBe("healthy");
    expect(data.isCloudflare).toBe(true);
    expect(data.database).toBe("healthy");
    expect(typeof data.responseTimeMs).toBe("number");
    expect(typeof data.timestamp).toBe("string");
  });

  it("handles database errors gracefully and marks status as degraded", async () => {
    const mockDb = {
      select: vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          limit: vi.fn().mockRejectedValue(new Error("D1 connection refused")),
        }),
      }),
    };

    const context: any = {
      db: mockDb,
      cloudflare: {
        env: {
          DB: {},
        },
      },
    };

    const request = new Request("https://aptispace.edu/api/health");
    const response = await loader({
      request,
      params: {},
      context,
    } as any);
    const data = await response.json();

    expect(data.status).toBe("degraded");
    expect(data.database).toBe("error");
    expect(data.databaseError).toContain("D1 connection refused");
  });
});
