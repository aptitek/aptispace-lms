import { z } from "zod";
import { APP_ERROR_CODES, ERROR_SEVERITIES } from "../errors/app-error";

export const MAX_BREADCRUMBS_PER_EVENT = 20;
export const MAX_TELEMETRY_BATCH_ITEMS = 25;

export const BreadcrumbKindSchema = z.enum([
  "navigation",
  "action",
  "network",
  "lifecycle",
]);
export type BreadcrumbKind = z.infer<typeof BreadcrumbKindSchema>;

export const TelemetryBreadcrumbSchema = z.object({
  kind: BreadcrumbKindSchema,
  label: z.string().trim().min(1).max(160),
  timestamp: z.number().int().nonnegative(),
});
export type TelemetryBreadcrumb = z.infer<typeof TelemetryBreadcrumbSchema>;

export const TelemetryEventPayloadSchema = z.object({
  fingerprint: z
    .string()
    .regex(/^fp_[0-9a-f]{16}$/),
  traceId: z.string().min(8).max(80),
  code: z.enum(APP_ERROR_CODES),
  i18nKey: z.string().min(1).max(120),
  severity: z.enum(ERROR_SEVERITIES),
  recoverable: z.boolean(),
  route: z.string().min(1).max(160),
  normalizedMessage: z.string().min(1).max(240),
  occurrences: z.number().int().min(1).max(10_000),
  firstSeenAt: z.number().int().nonnegative(),
  lastSeenAt: z.number().int().nonnegative(),
  breadcrumbs: z.array(TelemetryBreadcrumbSchema).max(MAX_BREADCRUMBS_PER_EVENT),
});
export type TelemetryEventPayload = z.infer<typeof TelemetryEventPayloadSchema>;

export const TelemetryBatchRequestSchema = z.object({
  appVersion: z.string().trim().min(1).max(32),
  sentAt: z.number().int().nonnegative(),
  events: z
    .array(TelemetryEventPayloadSchema)
    .min(1)
    .max(MAX_TELEMETRY_BATCH_ITEMS),
});
export type TelemetryBatchRequest = z.infer<typeof TelemetryBatchRequestSchema>;

export const TelemetryBatchAckSchema = z.object({
  acceptedCount: z.number().int().nonnegative(),
  archivedTraces: z.array(z.string()),
  processedAt: z.number().int().nonnegative(),
});
export type TelemetryBatchAck = z.infer<typeof TelemetryBatchAckSchema>;
