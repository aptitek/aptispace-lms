import type {
  D1Database,
  D1DatabaseSession,
  R2Bucket,
} from "@cloudflare/workers-types";
import { describe, expect, test, vi } from "vitest";
import { action as loginAction } from "../app/routes/_public.login";
import { loader as avatarLoader } from "../app/routes/api.avatars";
import { action as telemetryAction } from "../app/routes/api.telemetry";
import { action as logoutAction } from "../app/routes/logout";
import { buildWorkerLoadContext } from "../src/server/context";

function createMinimalWorkerContext() {
  const session: D1DatabaseSession = {
    prepare: vi.fn(),
    batch: vi.fn(async () => []),
    getBookmark: () => "bm_test",
  };
  const db: D1Database = {
    prepare: vi.fn(),
    batch: vi.fn(async () => []),
    exec: vi.fn(async () => ({ count: 0, duration: 0 })),
    withSession: () => session,
    dump: vi.fn(async () => new ArrayBuffer(0)),
  };
  const bucket = {
    get: vi.fn(async () => null),
    put: vi.fn(),
    head: vi.fn(async () => null),
    delete: vi.fn(async () => {}),
    list: vi.fn(),
    createMultipartUpload: vi.fn(),
    resumeMultipartUpload: vi.fn(),
  } satisfies R2Bucket;

  return buildWorkerLoadContext({ DB: db, STORAGE_BUCKET: bucket });
}

describe("Server route actions & loaders security gates", () => {
  test("rejects POST /login without Origin header via CSRF guard", async () => {
    const context = createMinimalWorkerContext();
    const url = new URL("https://lms.aptispace.io/login");
    const res = await loginAction({
      request: new Request(url, { method: "POST" }),
      url,
      pattern: "/login",
      context,
      params: {},
    });
    expect(res.status).toBe(403);
    const json = (await res.json()) as { error: { code: string } };
    expect(json.error.code).toBe("AUTH_CSRF_REJECTED");
  });

  test("rejects GET /logout with 405 Method Not Allowed", async () => {
    const context = createMinimalWorkerContext();
    const url = new URL("https://lms.aptispace.io/logout");
    const res = await logoutAction({
      request: new Request(url, { method: "GET" }),
      url,
      pattern: "/logout",
      context,
      params: {},
    });
    expect(res.status).toBe(405);
  });

  test("rejects malformed JSON on POST /api/telemetry with 400 TELEMETRY_BATCH_INVALID", async () => {
    const context = createMinimalWorkerContext();
    const url = new URL("https://lms.aptispace.io/api/telemetry");
    const res = await telemetryAction({
      request: new Request(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{not-valid-json",
      }),
      url,
      pattern: "/api/telemetry",
      context,
      params: {},
    });
    expect(res.status).toBe(400);
    const json = (await res.json()) as { error: { code: string } };
    expect(json.error.code).toBe("TELEMETRY_BATCH_INVALID");
  });

  test("blocks path traversal on GET /api/avatars/:userId/:fileId", async () => {
    const context = createMinimalWorkerContext();
    const url = new URL("https://lms.aptispace.io/api/avatars/u1/..secret");
    const res = await avatarLoader({
      request: new Request(url),
      url,
      pattern: "/api/avatars/:userId/:fileId",
      context,
      params: { userId: "u1", fileId: "..secret" },
    });
    expect(res.status).toBe(400);
  });
});
