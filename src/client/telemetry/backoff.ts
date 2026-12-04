import {
  MAX_TELEMETRY_BATCH_ITEMS,
  type TelemetryBreadcrumb,
  type TelemetryEventPayload,
} from "../../core/contracts/telemetry";
import type { AppError } from "../../core/errors/app-error";
import {
  computeErrorFingerprint,
  normalizeErrorMessage,
  normalizeRoutePath,
} from "../../core/errors/fingerprint";

export const MIN_IMMEDIATE_FLUSH_MS = 5_000;
export const BATCH_FLUSH_INTERVAL_MS = 30_000;
const BASE_BACKOFF_MS = 5_000;
const MAX_BACKOFF_MS = 120_000;

export type DiagnosticReportStatus =
  | "queued"
  | "sending"
  | "reported"
  | "circuit_open";

export interface DiagnosticIncident {
  readonly event: TelemetryEventPayload;
  readonly reportStatus: DiagnosticReportStatus;
}

export function computeJitteredBackoffMs(
  consecutiveFailures: number,
  randomZeroToOne = 0.5,
): number {
  if (consecutiveFailures <= 0) return 0;
  const exp = Math.min(6, consecutiveFailures - 1);
  const ceiling = Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * 2 ** exp);
  const clampedRandom = Math.max(0, Math.min(1, randomZeroToOne));
  const half = Math.floor(ceiling / 2);
  return half + Math.floor(half * clampedRandom);
}

export function buildNextTelemetryEvent(options: {
  readonly appError: AppError;
  readonly rawRoute: string;
  readonly rawDetailMessage: string | undefined;
  readonly previous: DiagnosticIncident | undefined;
  readonly breadcrumbs: TelemetryBreadcrumb[];
}): TelemetryEventPayload {
  const { appError, previous, breadcrumbs } = options;
  const route = normalizeRoutePath(options.rawRoute);
  const normalizedMessage = normalizeErrorMessage(
    options.rawDetailMessage ?? appError.code,
  );
  const fingerprint = computeErrorFingerprint({
    code: appError.code,
    route,
    message: normalizedMessage,
  });

  if (previous) {
    return {
      ...previous.event,
      traceId: appError.traceId,
      occurrences: previous.event.occurrences + 1,
      lastSeenAt: appError.timestamp,
      breadcrumbs,
    };
  }

  return {
    fingerprint,
    traceId: appError.traceId,
    code: appError.code,
    i18nKey: appError.i18nKey,
    severity: appError.severity,
    recoverable: appError.recoverable,
    route,
    normalizedMessage,
    occurrences: 1,
    firstSeenAt: appError.timestamp,
    lastSeenAt: appError.timestamp,
    breadcrumbs,
  };
}

export function selectPendingBatchEvents(
  incidents: Iterable<DiagnosticIncident>,
): TelemetryEventPayload[] {
  const out: TelemetryEventPayload[] = [];
  for (const inc of incidents) {
    if (inc.reportStatus !== "reported") {
      out.push(inc.event);
      if (out.length >= MAX_TELEMETRY_BATCH_ITEMS) break;
    }
  }
  return out;
}
