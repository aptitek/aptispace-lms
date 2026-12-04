import { describe, expect, test } from "vitest";
import {
  computeErrorFingerprint,
  normalizeErrorMessage,
  normalizeRoutePath,
} from "./fingerprint";

describe("error fingerprint & normalization", () => {
  test("collapses dynamic UUIDs, emails, hex digests, and numbers into identical fingerprints", () => {
    const fpA = computeErrorFingerprint({
      code: "INTERNAL_UNEXPECTED",
      route: "/settings/profile?tab=1",
      message:
        "Failed loading user 018bcfe5-6800-7abc-8def-112233445566 (alice@example.edu) after 350ms",
    });
    const fpB = computeErrorFingerprint({
      code: "internal_unexpected",
      route: "/settings/profile?tab=2#top",
      message:
        "Failed loading user 0195aaaa-bbbb-7ccc-9ddd-ffffffffffff (bob@school.fr) after 910ms",
    });

    expect(fpA).toBe(fpB);
    expect(fpA).toMatch(/^fp_[0-9a-f]{16}$/);
  });

  test("distinguishes different error codes or different routes", () => {
    const base = computeErrorFingerprint({
      code: "NETWORK_TIMEOUT",
      route: "/settings/preferences",
      message: "Request timed out",
    });
    const otherCode = computeErrorFingerprint({
      code: "NETWORK_OFFLINE",
      route: "/settings/preferences",
      message: "Request timed out",
    });
    const otherRoute = computeErrorFingerprint({
      code: "NETWORK_TIMEOUT",
      route: "/settings/security",
      message: "Request timed out",
    });

    expect(base).not.toBe(otherCode);
    expect(base).not.toBe(otherRoute);
  });

  test("normalizes route params and strips sensitive tokens in messages", () => {
    expect(
      normalizeRoutePath("api/avatars/018bcfe5-6800-7abc-8def-112233445566/42?sig=secret"),
    ).toBe("/api/avatars/:id/:n");
    expect(
      normalizeErrorMessage("Token 0123456789abcdef0123456789abcdef rejected"),
    ).toBe("token <hex> rejected");
  });
});
