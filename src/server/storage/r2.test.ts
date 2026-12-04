import type { R2Object, R2ObjectBody } from "@cloudflare/workers-types";
import { describe, expect, test, vi } from "vitest";
import {
  archiveTelemetrySampleToR2,
  avatarKeyToPublicPath,
  MAX_AVATAR_BYTES,
  readAvatarFromR2,
  sanitizeR2ObjectKey,
  uploadUserAvatarToR2,
  type R2StorageClient,
} from "./r2";

function createFakeR2Bucket() {
  const store = new Map<string, string>();
  const putSpy = vi.fn(async (key: string): Promise<R2Object> => {
    store.set(key, "image/webp");
    return { key } as R2Object;
  });
  const getSpy = vi.fn(async (key: string): Promise<R2ObjectBody | null> => {
    const contentType = store.get(key);
    if (!contentType) return null;
    return {
      arrayBuffer: async () => new ArrayBuffer(4),
      httpMetadata: { contentType },
    } as R2ObjectBody;
  });
  const bucket: R2StorageClient = {
    put: putSpy as R2StorageClient["put"],
    get: getSpy as R2StorageClient["get"],
  };
  return { bucket, putSpy };
}

describe("R2 storage helpers & path traversal guards", () => {
  test("blocks path traversal, backslashes, and unsafe characters in R2 keys", () => {
    const validKey = ["avatars", "user_1", "avatar_blob"].join("/");
    expect(sanitizeR2ObjectKey(validKey)).toEqual({
      ok: true,
      data: validKey,
    });
    expect(sanitizeR2ObjectKey("../secrets/config.json").ok).toBe(false);
    expect(sanitizeR2ObjectKey("avatars/../../etc/passwd").ok).toBe(false);
    expect(sanitizeR2ObjectKey(["avatars", "evil"].join("\\")).ok).toBe(false);
    expect(avatarKeyToPublicPath(validKey)).toBe(`/api/${validKey}`);
    expect(avatarKeyToPublicPath("../etc/passwd")).toBeNull();
  });

  test("uploads valid avatars, rejects unsupported MIME or oversized files, and reads back", async () => {
    const { bucket, putSpy } = createFakeR2Bucket();
    const validUpload = await uploadUserAvatarToR2(bucket, {
      userId: "user_01",
      bytes: new Uint8Array([1, 2, 3, 4]),
      contentType: "image/webp",
      nowMs: 1_700_000_000_000,
    });
    expect(validUpload.ok).toBe(true);
    expect(putSpy).toHaveBeenCalledTimes(1);

    if (validUpload.ok) {
      const fileId = validUpload.data.avatarKey.split("/")[2] ?? "";
      const readRes = await readAvatarFromR2(bucket, "user_01", fileId);
      expect(readRes.ok).toBe(true);
    }

    const badMime = await uploadUserAvatarToR2(bucket, {
      userId: "user_01",
      bytes: new Uint8Array([1, 2]),
      contentType: "text/html",
    });
    expect(badMime.ok).toBe(false);

    const tooLarge = await uploadUserAvatarToR2(bucket, {
      userId: "user_01",
      bytes: new Uint8Array(MAX_AVATAR_BYTES + 1),
      contentType: "image/png",
    });
    expect(tooLarge.ok).toBe(false);
  });

  test("archives telemetry crash samples under date-partitioned R2 keys", async () => {
    const { bucket } = createFakeR2Bucket();
    const res = await archiveTelemetrySampleToR2(bucket, {
      archivedAt: Date.UTC(2026, 11, 4, 7, 30, 0),
      appVersion: "0.1.0",
      userAgent: "Firefox",
      userId: "u_1",
      event: {
        fingerprint: "fp_0123456789abcdef",
        traceId: "err_018bcfe5-6800-7abc-8def-112233445566",
        code: "INTERNAL_UNEXPECTED",
        i18nKey: "errors.internal_unexpected",
        severity: "fatal",
        recoverable: false,
        route: "/dashboard",
        normalizedMessage: "crash",
        occurrences: 1,
        firstSeenAt: 1000,
        lastSeenAt: 1000,
        breadcrumbs: [],
      },
    });
    expect(res).toEqual({
      ok: true,
      data: "telemetry/2026-12-04/fp_0123456789abcdef/err_018bcfe5-6800-7abc-8def-112233445566.json",
    });
  });
});
