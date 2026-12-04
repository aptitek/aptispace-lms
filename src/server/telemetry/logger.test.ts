import { describe, expect, test, vi } from "vitest";
import {
  captureUnhandledServerError,
  emitStructuredServerLog,
} from "./logger";

describe("Structured Workers logger & zero-leak server error sanitizer", () => {
  test("logs structured JSON and hides raw SQL/stack details from returned AppError", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const warnLine = emitStructuredServerLog({
      service: "aptispace-lms",
      event: "auth.rate_limited",
      severity: "warning",
      traceId: "err_1",
      timestamp: 1000,
      details: { scope: "rl_abc" },
    });
    expect(warnSpy).toHaveBeenCalledWith(warnLine);

    const sanitized = captureUnhandledServerError(
      new Error("D1_ERROR: SQLITE_CONSTRAINT: UNIQUE constraint failed: users.email"),
      "/login",
      1_700_000_000_000,
    );
    expect(sanitized.code).toBe("INTERNAL_UNEXPECTED");
    expect(sanitized.traceId.startsWith("err_")).toBe(true);
    expect(JSON.stringify(sanitized)).not.toContain("SQLITE_CONSTRAINT");
    expect(errorSpy).toHaveBeenCalledTimes(1);

    errorSpy.mockRestore();
    warnSpy.mockRestore();
  });
});
