import { inArray, sql } from "drizzle-orm";
import {
  TelemetryBatchRequestSchema,
  type TelemetryBatchAck,
  type TelemetryEventPayload,
} from "../../core/contracts/telemetry";
import {
  createAppError,
  err,
  ok,
  type Result,
} from "../../core/errors/app-error";
import { createUuidV7 } from "../../core/id/uuidv7";
import type { AppDatabase } from "../db/client";
import { errorGroups } from "../db/schema";
import {
  archiveTelemetrySampleToR2,
  type R2StorageClient,
} from "../storage/r2";
import { emitStructuredServerLog } from "./logger";

export const TELEMETRY_SAMPLE_STRIDE = 50;

export function shouldArchiveTelemetrySample(
  previousOccurrences: number | null,
  incomingOccurrences: number,
): boolean {
  if (previousOccurrences === null) {
    return true;
  }
  const previousBucket = Math.floor(
    previousOccurrences / TELEMETRY_SAMPLE_STRIDE,
  );
  const nextBucket = Math.floor(
    (previousOccurrences + incomingOccurrences) / TELEMETRY_SAMPLE_STRIDE,
  );
  return nextBucket > previousBucket;
}

export function consolidateBatchByFingerprint(
  events: readonly TelemetryEventPayload[],
): TelemetryEventPayload[] {
  const byFp = new Map<string, TelemetryEventPayload>();
  for (const item of events) {
    const existing = byFp.get(item.fingerprint);
    if (!existing) {
      byFp.set(item.fingerprint, item);
      continue;
    }
    byFp.set(item.fingerprint, {
      ...item,
      occurrences: existing.occurrences + item.occurrences,
      firstSeenAt: Math.min(existing.firstSeenAt, item.firstSeenAt),
      lastSeenAt: Math.max(existing.lastSeenAt, item.lastSeenAt),
    });
  }
  return [...byFp.values()];
}

function buildErrorGroupUpsertQuery(
  db: AppDatabase,
  options: {
    readonly event: TelemetryEventPayload;
    readonly sampleR2Key: string | null;
    readonly userId: string | null;
    readonly nowMs: number;
  },
) {
  const { event, sampleR2Key, userId, nowMs } = options;
  return db
    .insert(errorGroups)
    .values({
      id: createUuidV7(nowMs),
      fingerprint: event.fingerprint,
      code: event.code,
      severity: event.severity,
      route: event.route,
      normalizedMessage: event.normalizedMessage,
      occurrences: event.occurrences,
      firstSeenAt: event.firstSeenAt,
      lastSeenAt: event.lastSeenAt,
      lastTraceId: event.traceId,
      sampleR2Key,
      lastUserId: userId,
      status: "open",
    })
    .onConflictDoUpdate({
      target: errorGroups.fingerprint,
      set: {
        occurrences: sql`${errorGroups.occurrences} + excluded.occurrences`,
        lastSeenAt: sql`MAX(${errorGroups.lastSeenAt}, excluded.last_seen_at)`,
        lastTraceId: sql`excluded.last_trace_id`,
        sampleR2Key: sql`COALESCE(excluded.sample_r2_key, ${errorGroups.sampleR2Key})`,
        lastUserId: sql`COALESCE(excluded.last_user_id, ${errorGroups.lastUserId})`,
      },
    });
}

async function archiveAndLogSamples(options: {
  readonly events: readonly TelemetryEventPayload[];
  readonly existingCounts: ReadonlyMap<string, number>;
  readonly bucket: R2StorageClient;
  readonly appVersion: string;
  readonly userAgent: string | null;
  readonly userId: string | null;
  readonly nowMs: number;
}) {
  const archivedTraces: string[] = [];
  const sampleKeys = new Map<string, string>();

  for (const event of options.events) {
    const prevCount = options.existingCounts.get(event.fingerprint) ?? null;
    if (shouldArchiveTelemetrySample(prevCount, event.occurrences)) {
      const archiveRes = await archiveTelemetrySampleToR2(options.bucket, {
        event,
        appVersion: options.appVersion,
        userAgent: options.userAgent,
        userId: options.userId,
        archivedAt: options.nowMs,
      });
      if (archiveRes.ok) {
        sampleKeys.set(event.fingerprint, archiveRes.data);
        archivedTraces.push(event.traceId);
      }
    }

    emitStructuredServerLog({
      service: "aptispace-lms",
      event: "telemetry.ingested",
      severity: event.severity,
      traceId: event.traceId,
      timestamp: options.nowMs,
      details: {
        fingerprint: event.fingerprint,
        code: event.code,
        route: event.route,
        occurrences: event.occurrences,
      },
    });
  }

  return { archivedTraces, sampleKeys };
}

async function loadExistingCounts(
  db: AppDatabase,
  events: readonly TelemetryEventPayload[],
): Promise<Map<string, number>> {
  const rows = await db
    .select({
      fingerprint: errorGroups.fingerprint,
      occurrences: errorGroups.occurrences,
    })
    .from(errorGroups)
    .where(
      inArray(
        errorGroups.fingerprint,
        events.map((e) => e.fingerprint),
      ),
    );
  return new Map(rows.map((row) => [row.fingerprint, row.occurrences]));
}

export async function ingestTelemetryBatch(options: {
  readonly db: AppDatabase;
  readonly bucket: R2StorageClient;
  readonly rawBody: unknown;
  readonly userAgent: string | null;
  readonly userId: string | null;
  readonly nowMs?: number;
}): Promise<Result<TelemetryBatchAck>> {
  const parsed = TelemetryBatchRequestSchema.safeParse(options.rawBody);
  if (!parsed.success) {
    return err(createAppError({ code: "TELEMETRY_BATCH_INVALID" }));
  }

  const nowMs = options.nowMs ?? Date.now();
  const dedupedEvents = consolidateBatchByFingerprint(parsed.data.events);
  const existingCounts = await loadExistingCounts(options.db, dedupedEvents);

  const { archivedTraces, sampleKeys } = await archiveAndLogSamples({
    events: dedupedEvents,
    existingCounts,
    bucket: options.bucket,
    appVersion: parsed.data.appVersion,
    userAgent: options.userAgent,
    userId: options.userId,
    nowMs,
  });

  const queries = dedupedEvents.map((event) =>
    buildErrorGroupUpsertQuery(options.db, {
      event,
      sampleR2Key: sampleKeys.get(event.fingerprint) ?? null,
      userId: options.userId,
      nowMs,
    }),
  );

  const firstQuery = queries[0];
  if (firstQuery) {
    await options.db.batch([firstQuery, ...queries.slice(1)]);
  }

  return ok({
    acceptedCount: dedupedEvents.length,
    archivedTraces,
    processedAt: nowMs,
  });
}
