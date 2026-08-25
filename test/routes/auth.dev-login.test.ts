import { describe, it, expect } from "vitest";
import { action } from "~/routes/auth.dev-login";
import { parseSessionCookie } from "~/lib/auth.server";

describe("Dev Persona Login Route (/auth/dev-login)", () => {
  const testSecret = "test-session-secret-for-vitest-testing-only";

  it("redirects to '/' and issues session cookie when admin persona is clicked in dev mode", async () => {
    const formData = new FormData();
    formData.append("personaKey", "admin");

    const request = new Request("https://aptispace.edu/auth/dev-login", {
      method: "POST",
      body: formData,
    });

    const response = await action({
      request,
      context: {
        cloudflare: {
          env: {
            ENVIRONMENT: "development",
            SESSION_SECRET: testSecret,
          },
        },
      },
      params: {},
    } as any);

    expect(response).toBeInstanceOf(Response);
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/");

    const cookieHeader = response.headers.get("Set-Cookie");
    expect(cookieHeader).not.toBeNull();

    // Verify the issued session cookie
    const verificationReq = new Request("https://aptispace.edu/", {
      headers: {
        Cookie: cookieHeader!.split(";")[0],
      },
    });

    const parsedSession = await parseSessionCookie(verificationReq, testSecret);
    expect(parsedSession).not.toBeNull();
    expect(parsedSession?.role).toBe("admin");
    expect(parsedSession?.displayName).toBe("Aptitek (Administrator)");
  });

  it("redirects to '/' and issues student session cookie when student persona is clicked in dev mode", async () => {
    const formData = new FormData();
    formData.append("personaKey", "student");

    const request = new Request("https://aptispace.edu/auth/dev-login", {
      method: "POST",
      body: formData,
    });

    const response = await action({
      request,
      context: {
        cloudflare: {
          env: {
            ENVIRONMENT: "development",
            SESSION_SECRET: testSecret,
          },
        },
      },
      params: {},
    } as any);

    expect(response).toBeInstanceOf(Response);
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/");

    const cookieHeader = response.headers.get("Set-Cookie");
    expect(cookieHeader).not.toBeNull();

    const verificationReq = new Request("https://aptispace.edu/", {
      headers: {
        Cookie: cookieHeader!.split(";")[0],
      },
    });

    const parsedSession = await parseSessionCookie(verificationReq, testSecret);
    expect(parsedSession).not.toBeNull();
    expect(parsedSession?.role).toBe("student");
    expect(parsedSession?.displayName).toBe("Elena Rostova");
  });

  it("returns 403 Forbidden in production mode (safety first)", async () => {
    const formData = new FormData();
    formData.append("personaKey", "admin");

    const request = new Request("https://aptispace.edu/auth/dev-login", {
      method: "POST",
      body: formData,
    });

    const response = await action({
      request,
      context: {
        cloudflare: {
          env: {
            ENVIRONMENT: "production",
            SESSION_SECRET: testSecret,
          },
        },
      },
      params: {},
    } as any);

    expect(response.status).toBe(403);
    const bodyText = await response.text();
    expect(bodyText).toContain("Dev persona login is disabled in production");
  });
});
