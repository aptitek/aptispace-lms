import { describe, expect, test, vi } from "vitest";
import {
  extractRawSessionToken,
  formatClearSessionCookie,
  formatSessionCookie,
  resolveSessionCookieName,
  SESSION_TTL_MS,
  shouldExtendSession,
  summarizeDeviceLabel,
} from "./session";

describe("Zero-Trust opaque session helpers & sliding window", () => {
  test("uses __Host-session with Secure on HTTPS and safe dev fallback on HTTP", () => {
    expect(resolveSessionCookieName("https://lms.aptispace.io/login")).toBe(
      "__Host-session",
    );
    expect(resolveSessionCookieName("http://localhost:5173/login")).toBe(
      "aptispace_dev_session",
    );

    const httpsCookie = formatSessionCookie(
      "abcdefghijklmnopqrstuvwxyz012345",
      "https://lms.aptispace.io",
    );
    expect(httpsCookie).toContain("__Host-session=");
    expect(httpsCookie).toContain("HttpOnly");
    expect(httpsCookie).toContain("SameSite=Lax");
    expect(httpsCookie).toContain("Path=/");
    expect(httpsCookie).toContain("Secure");

    const httpCookie = formatSessionCookie(
      "abcdefghijklmnopqrstuvwxyz012345",
      "http://localhost:5173",
    );
    expect(httpCookie).toContain("aptispace_dev_session=");
    expect(httpCookie).not.toContain("Secure");

    expect(formatClearSessionCookie("https://lms.aptispace.io")).toContain(
      "Max-Age=0",
    );
  });

  test("extracts valid opaque tokens only from matching scheme cookie", () => {
    const raw = "abcdefghijklmnopqrstuvwxyz0123456789ABCDEF";
    expect(
      extractRawSessionToken(
        `__Host-session=${raw}; theme=dark`,
        "https://lms.aptispace.io",
      ),
    ).toBe(raw);
    expect(
      extractRawSessionToken(
        `aptispace_dev_session=${raw}`,
        "https://lms.aptispace.io",
      ),
    ).toBeNull();
    expect(
      extractRawSessionToken("__Host-session=too_short", "https://lms.aptispace.io"),
    ).toBeNull();
  });

  test("enforces strict <50% remaining lifetime rule before extending session in D1", () => {
    const issued = 1_000_000;
    const expires = issued + SESSION_TTL_MS;
    const exactHalfway = issued + SESSION_TTL_MS / 2;

    expect(shouldExtendSession(issued, expires, issued + 60_000)).toBe(false);
    expect(shouldExtendSession(issued, expires, exactHalfway)).toBe(false);
    expect(shouldExtendSession(issued, expires, exactHalfway + 1)).toBe(true);
    expect(shouldExtendSession(issued, expires, expires)).toBe(false);
    expect(shouldExtendSession(issued, expires, expires + 500)).toBe(false);
  });

  test("summarizes user-agent strings into concise device labels", () => {
    expect(
      summarizeDeviceLabel(
        "Mozilla/5.0 (X11; Linux x86_64; rv:135.0) Gecko/20100101 Firefox/135.0",
      ),
    ).toBe("Firefox • Linux");
    expect(summarizeDeviceLabel(null)).toBe("Unknown Browser");
    expect(vi.isMockFunction(shouldExtendSession)).toBe(false);
  });
});
