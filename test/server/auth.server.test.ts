import { describe, it, expect } from "vitest";
import {
  signData,
  verifyAndExtract,
  createSessionCookie,
  parseSessionCookie,
  destroySessionCookie,
  createOauthStateCookie,
  verifyOauthStateCookie,
  destroyOauthStateCookie,
  getAuthSession,
  requireUser,
  requireAdmin,
  type AuthSession,
  SESSION_COOKIE_NAME,
  OAUTH_STATE_COOKIE_NAME,
} from "~/lib/auth.server";

describe("Edge Auth & Session Security Suite", () => {
  const testSecret = "super-secret-key-for-vitest-auth-testing-32-bytes";

  describe("HMAC-SHA256 Cryptographic Signing & Tamper Verification", () => {
    it("should sign and verify valid data payload", async () => {
      const payload = JSON.stringify({ user: "ada", role: "admin" });
      const signed = await signData(payload, testSecret);

      expect(signed).toContain(".");
      const verified = await verifyAndExtract(signed, testSecret);
      expect(verified).toBe(payload);
    });

    it("should reject tampered payload", async () => {
      const payload = JSON.stringify({ user: "ada", role: "student" });
      const signed = await signData(payload, testSecret);
      const [, signature] = signed.split(".");

      const tamperedPayload = btoa(JSON.stringify({ user: "ada", role: "admin" }))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/={1,2}$/, "");
      const tamperedToken = `${tamperedPayload}.${signature}`;

      const verified = await verifyAndExtract(tamperedToken, testSecret);
      expect(verified).toBeNull();
    });

    it("should reject verification when secret is different", async () => {
      const payload = "test-sensitive-payload";
      const signed = await signData(payload, testSecret);

      const verified = await verifyAndExtract(signed, "completely-different-secret-key");
      expect(verified).toBeNull();
    });

    it("should safely handle malformed or empty token strings", async () => {
      expect(await verifyAndExtract("", testSecret)).toBeNull();
      expect(await verifyAndExtract("not-a-token", testSecret)).toBeNull();
      expect(await verifyAndExtract("invalid.payload.signature", testSecret)).toBeNull();
    });
  });

  describe("Session Cookie Lifecycle", () => {
    it("should serialize a signed session cookie with secure flags", async () => {
      const sessionData: Omit<AuthSession, "expiresAt"> = {
        userId: "usr-ada-1",
        displayName: "Ada Lovelace",
        email: "ada@aptispace.edu",
        role: "admin",
        isImpersonating: false,
      };

      const cookieHeader = await createSessionCookie(sessionData, testSecret);
      expect(cookieHeader).toContain(`${SESSION_COOKIE_NAME}=`);
      expect(cookieHeader).toContain("HttpOnly");
      expect(cookieHeader).toContain("SameSite=Lax");
      expect(cookieHeader).toContain("Path=/");
      expect(cookieHeader).toContain("Secure");
    });

    it("should parse and verify session from request headers", async () => {
      const sessionData: Omit<AuthSession, "expiresAt"> = {
        userId: "usr-alan-2",
        displayName: "Alan Turing",
        email: "alan@aptispace.edu",
        role: "instructor",
        isImpersonating: false,
      };

      const cookieHeader = await createSessionCookie(sessionData, testSecret);
      const cookieValue = cookieHeader.split(";")[0]; // aptispace_session=...

      const mockRequest = new Request("https://aptispace.edu/dashboard", {
        headers: {
          Cookie: cookieValue,
        },
      });

      const parsed = await parseSessionCookie(mockRequest, testSecret);
      expect(parsed).not.toBeNull();
      expect(parsed?.userId).toBe("usr-alan-2");
      expect(parsed?.displayName).toBe("Alan Turing");
      expect(parsed?.role).toBe("instructor");
    });

    it("should reject expired session cookies", async () => {
      const expiredSession: AuthSession = {
        userId: "usr-expired-3",
        displayName: "Expired User",
        email: "expired@aptispace.edu",
        role: "student",
        isImpersonating: false,
        expiresAt: Date.now() - 10000, // 10 seconds ago
      };

      const signed = await signData(JSON.stringify(expiredSession), testSecret);
      const mockRequest = new Request("https://aptispace.edu/", {
        headers: {
          Cookie: `${SESSION_COOKIE_NAME}=${signed}`,
        },
      });

      const parsed = await parseSessionCookie(mockRequest, testSecret);
      expect(parsed).toBeNull();
    });

    it("should produce a destroy cookie header with Max-Age=0", () => {
      const destroyHeader = destroySessionCookie();
      expect(destroyHeader).toContain(`${SESSION_COOKIE_NAME}=`);
      expect(destroyHeader).toContain("Max-Age=0");
    });
  });

  describe("CSRF OAuth State Parameter Security", () => {
    it("should create and verify matching state cookie", async () => {
      const state = "random-csrf-nonce-123456789";
      const stateCookieHeader = await createOauthStateCookie(state, testSecret);
      const cookieValue = stateCookieHeader.split(";")[0];

      const validRequest = new Request("https://aptispace.edu/auth/github/callback?state=" + state, {
        headers: {
          Cookie: cookieValue,
        },
      });

      const isValid = await verifyOauthStateCookie(validRequest, state, testSecret);
      expect(isValid).toBe(true);
    });

    it("should reject when query state does not match cookie state", async () => {
      const originalState = "legitimate-state-nonce";
      const stateCookieHeader = await createOauthStateCookie(originalState, testSecret);
      const cookieValue = stateCookieHeader.split(";")[0];

      const attackRequest = new Request("https://aptispace.edu/auth/github/callback?state=malicious-attacker-state", {
        headers: {
          Cookie: cookieValue,
        },
      });

      const isValid = await verifyOauthStateCookie(attackRequest, "malicious-attacker-state", testSecret);
      expect(isValid).toBe(false);
    });

    it("should return destroy header for OAuth state cookie", () => {
      const destroyHeader = destroyOauthStateCookie();
      expect(destroyHeader).toContain(`${OAUTH_STATE_COOKIE_NAME}=`);
      expect(destroyHeader).toContain("Max-Age=0");
    });
  });

  describe("Role-Based Access Control (RBAC) Guards", () => {
    it("requireUser should return session when valid", async () => {
      const sessionData: Omit<AuthSession, "expiresAt"> = {
        userId: "usr-student-1",
        displayName: "Student Test",
        email: "student@aptispace.edu",
        role: "student",
        isImpersonating: false,
      };

      const cookieHeader = await createSessionCookie(sessionData, testSecret);
      const request = new Request("https://aptispace.edu/courses", {
        headers: { Cookie: cookieHeader.split(";")[0] },
      });

      const session = await requireUser(request, testSecret);
      expect(session.userId).toBe("usr-student-1");
    });

    it("requireUser should throw 403 when session is missing", async () => {
      const request = new Request("https://aptispace.edu/courses");
      try {
        await requireUser(request, testSecret);
        expect.unreachable("should have thrown 403 Response");
      } catch (err) {
        expect(err).toBeInstanceOf(Response);
        expect((err as Response).status).toBe(403);
      }
    });


    it("requireAdmin should succeed for admin role", async () => {
      const adminData: Omit<AuthSession, "expiresAt"> = {
        userId: "usr-admin-1",
        displayName: "Admin Master",
        email: "admin@aptispace.edu",
        role: "admin",
        isImpersonating: false,
      };

      const cookieHeader = await createSessionCookie(adminData, testSecret);
      const request = new Request("https://aptispace.edu/admin", {
        headers: { Cookie: cookieHeader.split(";")[0] },
      });

      const session = await requireAdmin(request, testSecret);
      expect(session.role).toBe("admin");
    });

    it("requireAdmin should throw 403 when role is student", async () => {
      const studentData: Omit<AuthSession, "expiresAt"> = {
        userId: "usr-student-1",
        displayName: "Student Test",
        email: "student@aptispace.edu",
        role: "student",
        isImpersonating: false,
      };

      const cookieHeader = await createSessionCookie(studentData, testSecret);
      const request = new Request("https://aptispace.edu/admin", {
        headers: { Cookie: cookieHeader.split(";")[0] },
      });

      await expect(requireAdmin(request, testSecret)).rejects.toThrow();
    });

    it("getAuthSession should return null when not logged in", async () => {
      const request = new Request("https://aptispace.edu/");
      const session = await getAuthSession(request, testSecret);
      expect(session).toBeNull();
    });
  });
});
