import { describe, expect, test } from "vitest";
import { computeJitteredBackoffMs } from "./backoff";

describe("computeJitteredBackoffMs", () => {
  test("computes bounded equal-jitter exponential backoff in milliseconds", () => {
    expect(computeJitteredBackoffMs(0, 0.5)).toBe(0);
    expect(computeJitteredBackoffMs(-2, 0.5)).toBe(0);
    expect(computeJitteredBackoffMs(1, 0)).toBe(2_500);
    expect(computeJitteredBackoffMs(1, 1)).toBe(5_000);
    expect(computeJitteredBackoffMs(3, 0.5)).toBe(15_000);
    expect(computeJitteredBackoffMs(99, 1)).toBe(120_000);
  });
});
