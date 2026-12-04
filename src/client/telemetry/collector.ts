import type {
  TelemetryBatchRequest,
  TelemetryEventPayload,
} from "../../core/contracts/telemetry";
import { createAppError, type AppError } from "../../core/errors/app-error";
import {
  kvDelete,
  kvListValues,
  kvPut,
  type LocalKvDriver,
} from "../cache/idb-adapter";
import type { ConnectivityMonitor } from "../network/connectivity-monitor";
import {
  BATCH_FLUSH_INTERVAL_MS,
  buildNextTelemetryEvent,
  computeJitteredBackoffMs,
  MIN_IMMEDIATE_FLUSH_MS,
  selectPendingBatchEvents,
  type DiagnosticIncident,
  type DiagnosticReportStatus,
} from "./backoff";
import type { BreadcrumbRingBuffer } from "./breadcrumbs";

type TelemetryBatchSender = (batch: TelemetryBatchRequest) => Promise<boolean>;
type TelemetryBeaconSender = (batch: TelemetryBatchRequest) => boolean;

function applyStatusUpdates(
  map: Map<string, DiagnosticIncident>,
  events: readonly TelemetryEventPayload[],
  status: DiagnosticReportStatus,
  listeners: ReadonlySet<(items: readonly DiagnosticIncident[]) => void>,
): void {
  for (const ev of events) {
    const curr = map.get(ev.fingerprint);
    if (curr) {
      map.set(ev.fingerprint, { ...curr, reportStatus: status });
    }
  }
  const sorted = [...map.values()].sort(
    (a, b) => b.event.lastSeenAt - a.event.lastSeenAt,
  );
  for (const listener of listeners) {
    listener(sorted);
  }
}

export class ClientTelemetryCollector {
  private readonly incidents = new Map<string, DiagnosticIncident>();
  private readonly listeners = new Set<
    (items: readonly DiagnosticIncident[]) => void
  >();
  private lastImmediateFlushAt = 0;
  private circuitBlockedUntil = 0;
  private consecutiveFailures = 0;
  private batchTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly appVersion: string;
  private readonly driver: LocalKvDriver;
  private readonly connectivity: ConnectivityMonitor;
  private readonly breadcrumbs: BreadcrumbRingBuffer;
  private readonly sendBatch: TelemetryBatchSender;
  private readonly sendBeaconBatch: TelemetryBeaconSender | undefined;
  private readonly randomFn: () => number;

  constructor(options: {
    readonly appVersion: string;
    readonly driver: LocalKvDriver;
    readonly connectivity: ConnectivityMonitor;
    readonly breadcrumbs: BreadcrumbRingBuffer;
    readonly sendBatch: TelemetryBatchSender;
    readonly sendBeaconBatch?: TelemetryBeaconSender;
    readonly randomFn?: () => number;
  }) {
    this.appVersion = options.appVersion;
    this.driver = options.driver;
    this.connectivity = options.connectivity;
    this.breadcrumbs = options.breadcrumbs;
    this.sendBatch = options.sendBatch;
    this.sendBeaconBatch = options.sendBeaconBatch;
    this.randomFn = options.randomFn ?? (() => Math.random());
  }

  getIncidents(): readonly DiagnosticIncident[] {
    return [...this.incidents.values()].sort(
      (a, b) => b.event.lastSeenAt - a.event.lastSeenAt,
    );
  }

  subscribe(
    listener: (items: readonly DiagnosticIncident[]) => void,
  ): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async hydrateOfflineQueue(): Promise<void> {
    const stored = await kvListValues<TelemetryEventPayload>(
      this.driver,
      "telemetry_outbox",
    );
    for (const event of stored) {
      this.incidents.set(event.fingerprint, { event, reportStatus: "queued" });
    }
    if (stored.length > 0) {
      applyStatusUpdates(this.incidents, [], "queued", this.listeners);
    }
  }

  async captureAppError(
    appError: AppError,
    rawRoute: string,
    rawDetailMessage?: string,
  ): Promise<DiagnosticIncident> {
    const probe = buildNextTelemetryEvent({
      appError,
      rawRoute,
      rawDetailMessage,
      previous: undefined,
      breadcrumbs: this.breadcrumbs.snapshot(),
    });
    const nextEvent = buildNextTelemetryEvent({
      appError,
      rawRoute,
      rawDetailMessage,
      previous: this.incidents.get(probe.fingerprint),
      breadcrumbs: this.breadcrumbs.snapshot(),
    });

    const incident: DiagnosticIncident = {
      event: nextEvent,
      reportStatus: "queued",
    };
    this.incidents.set(nextEvent.fingerprint, incident);
    await kvPut(this.driver, "telemetry_outbox", nextEvent.fingerprint, nextEvent);
    applyStatusUpdates(this.incidents, [], "queued", this.listeners);

    if (
      appError.severity === "fatal" &&
      (this.lastImmediateFlushAt === 0 ||
        appError.timestamp - this.lastImmediateFlushAt >= MIN_IMMEDIATE_FLUSH_MS)
    ) {
      this.lastImmediateFlushAt = appError.timestamp;
      await this.flushNow(appError.timestamp);
      return this.incidents.get(nextEvent.fingerprint) ?? incident;
    }

    if (this.batchTimer === null) {
      this.batchTimer = setTimeout(() => {
        this.batchTimer = null;
        void this.flushNow();
      }, BATCH_FLUSH_INTERVAL_MS);
    }
    return this.incidents.get(nextEvent.fingerprint) ?? incident;
  }

  async captureUnknownException(
    caught: unknown,
    rawRoute: string,
    nowMs = Date.now(),
  ): Promise<DiagnosticIncident> {
    const rawMsg =
      caught instanceof Error ? caught.message : "unhandled_client_error";
    const appErr = createAppError({
      code: "INTERNAL_UNEXPECTED",
      timestamp: nowMs,
    });
    return this.captureAppError(appErr, rawRoute, rawMsg);
  }

  async flushNow(nowMs = Date.now()): Promise<boolean> {
    if (this.batchTimer !== null) {
      clearTimeout(this.batchTimer);
      this.batchTimer = null;
    }
    if (this.connectivity.getState() === "offline") return false;
    const pending = selectPendingBatchEvents(this.incidents.values());
    if (pending.length === 0) return true;
    if (nowMs < this.circuitBlockedUntil) {
      applyStatusUpdates(this.incidents, pending, "circuit_open", this.listeners);
      return false;
    }

    applyStatusUpdates(this.incidents, pending, "sending", this.listeners);
    const okSend = await this.sendBatch({
      appVersion: this.appVersion,
      sentAt: nowMs,
      events: pending,
    });

    if (okSend) {
      this.consecutiveFailures = 0;
      this.circuitBlockedUntil = 0;
      for (const item of pending) {
        await kvDelete(this.driver, "telemetry_outbox", item.fingerprint);
      }
      applyStatusUpdates(this.incidents, pending, "reported", this.listeners);
      this.connectivity.recordOutcome("success");
      return true;
    }

    this.consecutiveFailures += 1;
    this.circuitBlockedUntil =
      nowMs +
      computeJitteredBackoffMs(this.consecutiveFailures, this.randomFn());
    applyStatusUpdates(this.incidents, pending, "circuit_open", this.listeners);
    this.connectivity.recordOutcome("timeout");
    return false;
  }

  flushViaBeaconOnHide(nowMs = Date.now()): boolean {
    if (!this.sendBeaconBatch || this.connectivity.getState() === "offline") {
      return false;
    }
    const pending = selectPendingBatchEvents(this.incidents.values());
    if (pending.length === 0) return false;
    const sent = this.sendBeaconBatch({
      appVersion: this.appVersion,
      sentAt: nowMs,
      events: pending,
    });
    if (sent) {
      applyStatusUpdates(this.incidents, pending, "reported", this.listeners);
    }
    return sent;
  }

  clearIncidents(): void {
    if (this.batchTimer !== null) {
      clearTimeout(this.batchTimer);
      this.batchTimer = null;
    }
    this.incidents.clear();
    applyStatusUpdates(this.incidents, [], "queued", this.listeners);
  }
}
