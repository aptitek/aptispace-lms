import type {
  R2Bucket,
  R2Object,
  R2ObjectBody,
  R2Objects,
  R2HTTPMetadata,
} from "@cloudflare/workers-types";

export interface UploadOptions {
  contentType?: string;
  customMetadata?: Record<string, string>;
}

export interface StoredFile {
  key: string;
  size: number;
  etag: string;
  uploadedAt: Date;
  contentType?: string;
  customMetadata?: Record<string, string>;
}

/**
 * Upload a file to Cloudflare R2 bucket
 */
export async function uploadToR2(
  bucket: R2Bucket,
  key: string,
  data: Parameters<R2Bucket["put"]>[1],
  options?: UploadOptions,
): Promise<R2Object> {
  const httpMetadata: R2HTTPMetadata = {};
  if (options?.contentType) {
    httpMetadata.contentType = options.contentType;
  }

  return (await bucket.put(key, data as Parameters<R2Bucket["put"]>[1], {
    httpMetadata,
    customMetadata: options?.customMetadata,
  })) as R2Object;
}

/**
 * Get a file from Cloudflare R2 bucket
 */
export async function getFromR2(
  bucket: R2Bucket,
  key: string,
): Promise<R2ObjectBody | null> {
  return bucket.get(key);
}

/**
 * Delete a file from Cloudflare R2 bucket
 */
export async function deleteFromR2(
  bucket: R2Bucket,
  key: string,
): Promise<void> {
  await bucket.delete(key);
}

/**
 * List files from Cloudflare R2 bucket
 */
export async function listFromR2(
  bucket: R2Bucket,
  options?: { prefix?: string; limit?: number; cursor?: string },
): Promise<R2Objects> {
  return bucket.list(options);
}
