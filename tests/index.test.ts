import { describe, expect, test } from "vitest";
import {
  computeErrorFingerprint,
  createAppError,
  createTraceId,
  createUuidV7,
  err,
  httpStatusForErrorCode,
  isUuidV7,
  LoginInputSchema,
  ok,
} from "../src/index";

describe("src/index public contracts", () => {
  test("exports UUIDv7, AppError, Result, fingerprint, and Zod contracts", () => {
    const id = createUuidV7(1_700_000_000_000);
    expect(isUuidV7(id)).toBe(true);
    expect(createTraceId(1_700_000_000_000).startsWith("err_")).toBe(true);

    const appErr = createAppError({ code: "AUTH_UNAUTHORIZED", timestamp: 100 });
    expect(httpStatusForErrorCode(appErr.code)).toBe(401);
    expect(ok(42)).toEqual({ ok: true, data: 42 });
    expect(err(appErr).ok).toBe(false);

    const fp = computeErrorFingerprint({
      code: "AUTH_UNAUTHORIZED",
      route: "/settings/profile",
      message: "Session missing",
    });
    expect(fp).toMatch(/^fp_[0-9a-f]{16}$/);
    expect(
      LoginInputSchema.safeParse({
        email: "ada@aptispace.io",
        password: "ValidPassword123!",
      }).success,
    ).toBe(true);
  });
});
