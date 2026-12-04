import { describe, expect, test } from "vitest";
import {
  consolidateBatchByFingerprint,
  shouldArchiveTelemetrySample,
  TELEMETRY_SAMPLE_STRIDE,
} from "./ingest";

describe("server telemetry deduplication & R2 sampling policy", () => {
  test("archives first occurrence and every 50th threshold crossing only", () => {
    expect(shouldArchiveTelemetrySample(null, 1)).toBe(true);
    expect(shouldArchiveTelemetrySample(1, 1)).toBe(false);
    expect(shouldArchiveTelemetrySample(10, 39)).toBe(false);
    expect(shouldArchiveTelemetrySample(49, 1)).toBe(true);
    expect(shouldArchiveTelemetrySample(TELEMETRY_SAMPLE_STRIDE, 5)).toBe(false);
    expect(shouldArchiveTelemetrySample(98, 5)).toBe(true);
  });

  test("consolidates duplicate fingerprints inside a single incoming batch", () => {
    const base = {
      fingerprint: "fp_0000111122223333",
      traceId: "err_1",
      code: "NETWORK_TIMEOUT" as const,
      i18nKey: "errors.network_timeout",
      severity: "warning" as const,
      recoverable: true,
      route: "/settings/preferences",
      normalizedMessage: "timeout",
      occurrences: 2,
      firstSeenAt: 1000,
      lastSeenAt: 1200,
      breadcrumbs: [],
    };
    const merged = consolidateBatchByFingerprint([
      base,
      { ...base, traceId: "err_2", occurrences: 4, firstSeenAt: 900, lastSeenAt: 1800 },
    ]);

    expect(merged).toHaveLength(1);
    expect(merged[0]?.occurrences).toBe(6);
    expect(merged[0]?.firstSeenAt).toBe(900);
    expect(merged[0]?.lastSeenAt).toBe(1800);
    expect(merged[0]?.traceId).toBe("err_2");
  });
});
