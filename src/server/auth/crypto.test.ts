import { describe, expect, test } from "vitest";
import {
  base64UrlToBytes,
  bytesToBase64Url,
  generateOpaqueToken,
  sha256Hex,
  timingSafeEqualBytes,
} from "./crypto";

describe("auth crypto primitives", () => {
  test("computes deterministic SHA-256 hex digests and round-trips Base64URL", async () => {
    const digest = await sha256Hex("aptispace-zero-trust");
    expect(digest).toHaveLength(64);
    expect(digest).toBe(await sha256Hex("aptispace-zero-trust"));
    expect(digest).not.toBe(await sha256Hex("aptispace-zero-trust-2"));

    const original = new Uint8Array([0, 1, 2, 253, 254, 255]);
    const encoded = bytesToBase64Url(original);
    expect(encoded).not.toContain("+");
    expect(encoded).not.toContain("/");
    expect(encoded).not.toContain("=");
    expect(base64UrlToBytes(encoded)).toEqual(original);
    expect(base64UrlToBytes("invalid$$$")).toBeNull();
  });

  test("generates CSPRNG opaque tokens and compares byte arrays in constant time", () => {
    const t1 = generateOpaqueToken(32);
    const t2 = generateOpaqueToken(32);
    expect(t1.length).toBeGreaterThanOrEqual(42);
    expect(t1).not.toBe(t2);

    const a = new Uint8Array([10, 20, 30, 40]);
    const b = new Uint8Array([10, 20, 30, 40]);
    const c = new Uint8Array([10, 20, 30, 41]);
    expect(timingSafeEqualBytes(a, b)).toBe(true);
    expect(timingSafeEqualBytes(a, c)).toBe(false);
    expect(timingSafeEqualBytes(a, new Uint8Array([10]))).toBe(false);
    expect(timingSafeEqualBytes(new Uint8Array([]), new Uint8Array([]))).toBe(
      false,
    );
  });
});
