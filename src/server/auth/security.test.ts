import { describe, expect, test } from "vitest";
import {
  deriveRateLimitScopeKey,
  extractClientIp,
  requireRole,
  verifyCsrfOrigin,
} from "./security";

describe("CSRF Origin guard, RBAC & rate-limit key derivation", () => {
  test("allows GET requests and same-origin POSTs while rejecting missing or cross-site Origins", () => {
    const getReq = new Request("https://lms.aptispace.io/settings");
    expect(verifyCsrfOrigin(getReq).ok).toBe(true);

    const sameOriginPost = {
      method: "POST",
      url: "https://lms.aptispace.io/logout",
      headers: {
        get: (name: string) =>
          name.toLowerCase() === "origin" ? "https://lms.aptispace.io" : null,
      },
    };
    expect(verifyCsrfOrigin(sameOriginPost).ok).toBe(true);

    const missingOriginPost = new Request("https://lms.aptispace.io/logout", {
      method: "POST",
    });
    const missingRes = verifyCsrfOrigin(missingOriginPost);
    expect(missingRes.ok).toBe(false);
    if (!missingRes.ok) {
      expect(missingRes.error.code).toBe("AUTH_CSRF_REJECTED");
    }

    const crossOriginPost = {
      method: "POST",
      url: "https://lms.aptispace.io/logout",
      headers: {
        get: (name: string) =>
          name.toLowerCase() === "origin" ? "https://attacker.example" : null,
      },
    };
    const crossRes = verifyCsrfOrigin(crossOriginPost);
    expect(crossRes.ok).toBe(false);
    if (!crossRes.ok) {
      expect(crossRes.error.code).toBe("AUTH_CSRF_REJECTED");
    }
  });

  test("enforces RBAC role membership and extracts client IP deterministically", async () => {
    expect(requireRole("admin", ["admin", "instructor"]).ok).toBe(true);
    const denied = requireRole("student", ["admin"]);
    expect(denied.ok).toBe(false);
    if (!denied.ok) {
      expect(denied.error.code).toBe("AUTH_FORBIDDEN");
    }

    const cfHeaders = new Headers({
      "CF-Connecting-IP": "203.0.113.9",
      "X-Forwarded-For": "10.0.0.1",
    });
    expect(extractClientIp(cfHeaders)).toBe("203.0.113.9");
    expect(
      extractClientIp(new Headers({ "X-Forwarded-For": "198.51.100.4, 10.0.0.2" })),
    ).toBe("198.51.100.4");

    const k1 = await deriveRateLimitScopeKey("Alice@Edu.FR", "203.0.113.9");
    const k2 = await deriveRateLimitScopeKey("alice@edu.fr", "203.0.113.9");
    expect(k1).toBe(k2);
    expect(k1.startsWith("rl_")).toBe(true);
  });
});
