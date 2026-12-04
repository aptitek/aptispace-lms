import type { D1Database, D1DatabaseSession } from "@cloudflare/workers-types";
import { describe, expect, test, vi } from "vitest";
import {
  createD1SessionClient,
  extractD1Bookmark,
  formatD1BookmarkCookie,
} from "./client";

function createFakeD1(bookmarkToReturn: string | null) {
  const prepareSpy = vi.fn();
  const batchSpy = vi.fn(async () => []);
  const withSessionSpy = vi.fn(
    (): D1DatabaseSession => ({
      prepare: prepareSpy,
      batch: batchSpy,
      getBookmark: () => bookmarkToReturn,
    }),
  );
  const rawDb: D1Database = {
    prepare: vi.fn(),
    batch: vi.fn(async () => []),
    exec: vi.fn(async () => ({ count: 0, duration: 0 })),
    withSession: withSessionSpy,
    dump: vi.fn(async () => new ArrayBuffer(0)),
  };
  return { rawDb, withSessionSpy };
}

describe("D1 Session client", () => {
  test("anchors D1 session with bookmark or consistency constraint and exposes updated bookmark", () => {
    const { rawDb, withSessionSpy } = createFakeD1("bm_00001");
    const readHandle = createD1SessionClient(rawDb);
    expect(withSessionSpy).toHaveBeenCalledWith("first-unconstrained");
    expect(readHandle.readBookmark()).toBe("bm_00001");

    createD1SessionClient(rawDb, { mode: "primary" });
    expect(withSessionSpy).toHaveBeenCalledWith("first-primary");

    createD1SessionClient(rawDb, { bookmark: "bm_prev", mode: "primary" });
    expect(withSessionSpy).toHaveBeenCalledWith("bm_prev");
  });

  test("extracts and formats D1 bookmark headers and cookies", () => {
    const reqHeader = new Request("https://lms.aptispace.io/dashboard", {
      headers: { "x-d1-bookmark": "bm_hdr_42" },
    });
    expect(extractD1Bookmark(reqHeader.headers)).toBe("bm_hdr_42");

    const cookieHeaders = {
      get: (name: string) =>
        name.toLowerCase() === "cookie"
          ? "other=1; aptispace_d1_bm=bm_cookie_99"
          : null,
    };
    expect(extractD1Bookmark(cookieHeaders)).toBe("bm_cookie_99");
    expect(
      extractD1Bookmark(new Request("http://localhost:5173").headers),
    ).toBeNull();

    expect(formatD1BookmarkCookie(null, "https://lms.aptispace.io")).toBeNull();
    expect(formatD1BookmarkCookie("bm_1", "https://lms.aptispace.io")).toContain(
      "Secure",
    );
    expect(formatD1BookmarkCookie("bm_1", "http://localhost:5173")).not.toContain(
      "Secure",
    );
  });
});
