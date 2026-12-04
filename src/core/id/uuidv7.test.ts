import { describe, expect, test } from "vitest";
import { createTraceId, createUuidV7, isUuidV7 } from "./uuidv7";

describe("uuidv7", () => {
  test("generates RFC 9562 compliant UUIDv7 values sorted chronologically", () => {
    const earlier = createUuidV7(1_700_000_000_000);
    const later = createUuidV7(1_700_000_005_000);

    expect(isUuidV7(earlier)).toBe(true);
    expect(isUuidV7(later)).toBe(true);
    expect(earlier < later).toBe(true);
    expect(earlier.slice(0, 13)).toBe("018bcfe5-6800");
    expect(earlier.charAt(14)).toBe("7");
    expect(["8", "9", "a", "b"]).toContain(earlier.charAt(19));
  });

  test("rejects malformed or non-v7 identifiers and clamps negative timestamps", () => {
    const zeroed = createUuidV7(-500);
    expect(zeroed.startsWith("00000000-0000-7")).toBe(true);
    expect(isUuidV7("550e8400-e29b-41d4-a716-446655440000")).toBe(false);
    expect(isUuidV7("not-a-uuid")).toBe(false);
  });

  test("creates err_-prefixed trace identifiers", () => {
    const traceId = createTraceId(1_700_000_000_000);
    expect(traceId.startsWith("err_018bcfe5-6800-7")).toBe(true);
    expect(isUuidV7(traceId.slice(4))).toBe(true);
  });
});
