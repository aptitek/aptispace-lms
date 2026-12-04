import { RouterContextProvider } from "react-router";
import { describe, expect, test, vi } from "vitest";
import { createAppError } from "../core/errors/app-error";
import {
  jsonErrorResponse,
  openAuthenticatedScope,
  runSafeServerHandler,
} from "./http-helpers";

describe("server http-helpers", () => {
  test("formats AppError JSON responses and sanitizes unhandled exceptions", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const rateRes = jsonErrorResponse(
      createAppError({ code: "AUTH_RATE_LIMITED", timestamp: 1000 }),
    );
    expect(rateRes.status).toBe(429);

    const passThroughRedirect = await runSafeServerHandler("/app", async () => {
      throw new Response(null, { status: 302, headers: { Location: "/login" } });
    });
    expect(passThroughRedirect.status).toBe(302);

    const caughtCrash = await runSafeServerHandler("/login", async () => {
      throw new Error("SELECT * FROM secret_table failed");
    });
    expect(caughtCrash.status).toBe(500);
    const body = (await caughtCrash.json()) as {
      ok: boolean;
      error: { code: string; traceId: string };
    };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("INTERNAL_UNEXPECTED");
    expect(JSON.stringify(body)).not.toContain("secret_table");

    const emptyCtx = new RouterContextProvider();
    const scopeRes = await openAuthenticatedScope(
      new Request("https://lms.aptispace.io/"),
      emptyCtx,
    );
    expect(scopeRes.ok).toBe(false);

    errSpy.mockRestore();
  });
});
