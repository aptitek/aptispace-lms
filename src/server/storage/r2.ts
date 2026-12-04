import type { R2Bucket } from "@cloudflare/workers-types";
import type { TelemetryEventPayload } from "../../core/contracts/telemetry";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../../core/errors/app-error";
import { createUuidV7 } from "../../core/id/uuidv7";

export const MAX_AVATAR_BYTES = 512 * 1024;
const ALLOWED_AVATAR_MIMES: Readonly<Record<string, string>> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
};

const SAFE_KEY_SEGMENT_REGEX = /^[A-Za-z0-9._-]+$/;

export type R2StorageClient = Pick<R2Bucket, "put" | "get">;

export function sanitizeR2ObjectKey(rawKey: string): Result<string> {
  const trimmed = rawKey.trim().replace(/^\/+/, "");
  if (
    trimmed.length === 0 ||
    trimmed.length > 240 ||
    trimmed.includes("..") ||
    trimmed.includes("\\") ||
    trimmed.includes("\0")
  ) {
    return err(createAppError({ code: "STORAGE_INVALID_ASSET" }));
  }

  const segments = trimmed.split("/");
  const allValid = segments.every(
    (seg) => seg.length > 0 && SAFE_KEY_SEGMENT_REGEX.test(seg),
  );
  if (!allValid) {
    return err(createAppError({ code: "STORAGE_INVALID_ASSET" }));
  }
  return ok(segments.join("/"));
}

export function avatarKeyToPublicPath(avatarKey: string | null): string | null {
  if (!avatarKey) return null;
  const clean = sanitizeR2ObjectKey(avatarKey);
  if (!clean.ok || !clean.data.startsWith("avatars/")) {
    return null;
  }
  return `/api/${clean.data}`;
}

export async function uploadUserAvatarToR2(
  bucket: R2StorageClient,
  input: {
    readonly userId: string;
    readonly bytes: Uint8Array;
    readonly contentType: string;
    readonly nowMs?: number;
  },
): Promise<Result<{ readonly avatarKey: string; readonly avatarUrl: string }>> {
  const ext = ALLOWED_AVATAR_MIMES[input.contentType.toLowerCase()];
  if (
    !ext ||
    input.bytes.byteLength === 0 ||
    input.bytes.byteLength > MAX_AVATAR_BYTES
  ) {
    return err(
      createAppError({
        code: "STORAGE_INVALID_ASSET",
        context: { byteLength: input.bytes.byteLength },
      }),
    );
  }

  const fileId = `${createUuidV7(input.nowMs)}.${ext}`;
  const keyResult = sanitizeR2ObjectKey(`avatars/${input.userId}/${fileId}`);
  if (!keyResult.ok) return keyResult;

  const payload = new Uint8Array(input.bytes.byteLength);
  payload.set(input.bytes);
  await bucket.put(keyResult.data, payload.buffer, {
    httpMetadata: {
      contentType: input.contentType.toLowerCase(),
      cacheControl: "public, max-age=31536000, immutable",
    },
  });

  return ok({
    avatarKey: keyResult.data,
    avatarUrl: `/api/${keyResult.data}`,
  });
}

export async function readAvatarFromR2(
  bucket: R2StorageClient,
  userId: string,
  fileId: string,
): Promise<
  Result<{ readonly bytes: ArrayBuffer; readonly contentType: string }>
> {
  const keyResult = sanitizeR2ObjectKey(`avatars/${userId}/${fileId}`);
  if (!keyResult.ok) return keyResult;

  const object = await bucket.get(keyResult.data);
  if (!object) {
    return err(createAppError({ code: "STORAGE_NOT_FOUND" }));
  }
  const bytes = await object.arrayBuffer();
  return ok({
    bytes,
    contentType: object.httpMetadata?.contentType ?? "application/octet-stream",
  });
}

function formatUtcDay(timestampMs: number): string {
  return new Date(timestampMs).toISOString().slice(0, 10);
}

export async function archiveTelemetrySampleToR2(
  bucket: R2StorageClient,
  sample: {
    readonly event: TelemetryEventPayload;
    readonly appVersion: string;
    readonly userAgent: string | null;
    readonly userId: string | null;
    readonly archivedAt: number;
  },
): Promise<Result<string>> {
  const day = formatUtcDay(sample.archivedAt);
  const rawKey = `telemetry/${day}/${sample.event.fingerprint}/${sample.event.traceId}.json`;
  const keyResult = sanitizeR2ObjectKey(rawKey);
  if (!keyResult.ok) return keyResult;

  await bucket.put(keyResult.data, JSON.stringify(sample), {
    httpMetadata: { contentType: "application/json; charset=utf-8" },
  });
  return ok(keyResult.data);
}
