import { describe, expect, test } from "vitest";
import {
  createAppError,
  err,
  httpStatusForErrorCode,
  ok,
} from "./app-error";

describe("app-error & Result", () => {
  test("creates typed AppError with defaults for fatal, warning, and recoverable codes", () => {
    const internal = createAppError({
      code: "INTERNAL_UNEXPECTED",
      timestamp: 1_700_000_000_000,
    });
    expect(internal.i18nKey).toBe("errors.internal_unexpected");
    expect(internal.severity).toBe("fatal");
    expect(internal.recoverable).toBe(false);
    expect(internal.traceId.startsWith("err_")).toBe(true);
    expect(internal.context).toBeUndefined();

    const offline = createAppError({
      code: "NETWORK_OFFLINE",
      timestamp: 1_700_000_000_100,
      context: { pending: 3 },
    });
    expect(offline.severity).toBe("warning");
    expect(offline.recoverable).toBe(true);
    expect(offline.context).toEqual({ pending: 3 });

    const forbidden = createAppError({ code: "AUTH_FORBIDDEN" });
    expect(forbidden.severity).toBe("error");
    expect(forbidden.recoverable).toBe(false);
  });

  test("maps all AppErrorCode values to deterministic HTTP status codes", () => {
    expect(httpStatusForErrorCode("VALIDATION_FAILED")).toBe(400);
    expect(httpStatusForErrorCode("STORAGE_INVALID_ASSET")).toBe(400);
    expect(httpStatusForErrorCode("TELEMETRY_BATCH_INVALID")).toBe(400);
    expect(httpStatusForErrorCode("AUTH_INVALID_CREDENTIALS")).toBe(401);
    expect(httpStatusForErrorCode("AUTH_UNAUTHORIZED")).toBe(401);
    expect(httpStatusForErrorCode("AUTH_FORBIDDEN")).toBe(403);
    expect(httpStatusForErrorCode("AUTH_CSRF_REJECTED")).toBe(403);
    expect(httpStatusForErrorCode("STORAGE_NOT_FOUND")).toBe(404);
    expect(httpStatusForErrorCode("AUTH_RATE_LIMITED")).toBe(429);
    expect(httpStatusForErrorCode("NETWORK_OFFLINE")).toBe(503);
    expect(httpStatusForErrorCode("NETWORK_TIMEOUT")).toBe(503);
    expect(httpStatusForErrorCode("INTERNAL_UNEXPECTED")).toBe(500);
  });

  test("constructs discriminated ok and err Result values", () => {
    const success = ok({ count: 42 });
    const failure = err(createAppError({ code: "VALIDATION_FAILED" }));
    expect(success).toEqual({ ok: true, data: { count: 42 } });
    expect(failure.ok).toBe(false);
    if (!failure.ok) {
      expect(failure.error.code).toBe("VALIDATION_FAILED");
    }
  });
});
