import { describe, expect, test } from "vitest";
import { z } from "zod";
import {
  ActiveSessionSummarySchema,
  createResultSchema,
  LoginInputSchema,
  RevokeSessionsInputSchema,
} from "./auth";

describe("auth contracts (Zod v4)", () => {
  test("validates and normalizes login credentials while blocking open redirects", () => {
    const parsed = LoginInputSchema.safeParse({
      email: "  Student.One@AptiSpace.Edu ",
      password: "CorrectHorseBattery9!",
      redirectTo: "/settings/security",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.email).toBe("student.one@aptispace.edu");
      expect(parsed.data.redirectTo).toBe("/settings/security");
    }

    const openRedirect = LoginInputSchema.safeParse({
      email: "user@example.com",
      password: "CorrectHorseBattery9!",
      redirectTo: "//evil.example.com",
    });
    expect(openRedirect.success).toBe(false);

    const shortPassword = LoginInputSchema.safeParse({
      email: "user@example.com",
      password: "short",
    });
    expect(shortPassword.success).toBe(false);
  });

  test("validates active session summaries, revocation intents, and Result envelopes", () => {
    expect(
      ActiveSessionSummarySchema.safeParse({
        id: "sess_1",
        deviceLabel: "Firefox Linux",
        issuedAt: 100,
        expiresAt: 200,
        lastExtendedAt: 100,
        isCurrent: true,
      }).success,
    ).toBe(true);

    expect(
      RevokeSessionsInputSchema.safeParse({ intent: "revoke_others" }).success,
    ).toBe(true);

    const Envelope = createResultSchema(z.object({ userId: z.string() }));
    expect(Envelope.safeParse({ ok: true, data: { userId: "u1" } }).success).toBe(
      true,
    );
    expect(
      Envelope.safeParse({
        ok: false,
        error: {
          code: "AUTH_UNAUTHORIZED",
          i18nKey: "errors.auth_unauthorized",
          severity: "error",
          recoverable: true,
          traceId: "err_12345678",
          timestamp: 1000,
        },
      }).success,
    ).toBe(true);
  });
});
