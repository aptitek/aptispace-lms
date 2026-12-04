import { describe, expect, test } from "vitest";
import {
  MAX_BREADCRUMBS_PER_EVENT,
  MAX_TELEMETRY_BATCH_ITEMS,
  TelemetryBatchAckSchema,
  TelemetryBatchRequestSchema,
} from "./telemetry";

function makeValidEvent(idx: number) {
  return {
    fingerprint: `fp_${String(idx).padStart(16, "0")}`,
    traceId: `err_018bcfe5-6800-7abc-8def-1122334455${String(idx % 100).padStart(2, "0")}`,
    code: "INTERNAL_UNEXPECTED" as const,
    i18nKey: "errors.internal_unexpected",
    severity: "fatal" as const,
    recoverable: false,
    route: "/dashboard",
    normalizedMessage: "boom",
    occurrences: 3,
    firstSeenAt: 1000,
    lastSeenAt: 2000,
    breadcrumbs: [
      { kind: "navigation" as const, label: "/dashboard", timestamp: 950 },
    ],
  };
}

describe("telemetry contracts (Zod v4)", () => {
  test("accepts bounded batches and rejects oversized batches or breadcrumbs", () => {
    const valid = TelemetryBatchRequestSchema.safeParse({
      appVersion: "0.1.0",
      sentAt: 2500,
      events: [makeValidEvent(1)],
    });
    expect(valid.success).toBe(true);

    const empty = TelemetryBatchRequestSchema.safeParse({
      appVersion: "0.1.0",
      sentAt: 2500,
      events: [],
    });
    expect(empty.success).toBe(false);

    const tooManyEvents = TelemetryBatchRequestSchema.safeParse({
      appVersion: "0.1.0",
      sentAt: 2500,
      events: Array.from(
        { length: MAX_TELEMETRY_BATCH_ITEMS + 1 },
        (_, idx) => makeValidEvent(idx),
      ),
    });
    expect(tooManyEvents.success).toBe(false);

    const tooManyBreadcrumbs = TelemetryBatchRequestSchema.safeParse({
      appVersion: "0.1.0",
      sentAt: 2500,
      events: [
        {
          ...makeValidEvent(2),
          breadcrumbs: Array.from(
            { length: MAX_BREADCRUMBS_PER_EVENT + 1 },
            (_, idx) => ({
              kind: "action" as const,
              label: `step-${idx}`,
              timestamp: idx,
            }),
          ),
        },
      ],
    });
    expect(tooManyBreadcrumbs.success).toBe(false);

    expect(
      TelemetryBatchAckSchema.safeParse({
        acceptedCount: 1,
        archivedTraces: ["err_1"],
        processedAt: 3000,
      }).success,
    ).toBe(true);
  });
});
