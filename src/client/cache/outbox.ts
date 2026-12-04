import type { PatchPreferencesInput } from "../../core/contracts/settings";
import { createUuidV7 } from "../../core/id/uuidv7";
import type { ConnectivityMonitor } from "../network/connectivity-monitor";
import {
  kvDelete,
  kvGet,
  kvListValues,
  kvPut,
  type LocalKvDriver,
} from "./idb-adapter";

const OUTBOX_DEBOUNCE_MS = 600;
const PREFERENCES_MUTATION_KEY = "mutation:settings.preferences";

type OutboxSyncState = "synced" | "syncing" | "queued_offline" | "failed";

interface PendingPreferenceMutation {
  readonly id: string;
  readonly endpoint: "/settings/preferences";
  readonly method: "PATCH";
  readonly payload: PatchPreferencesInput;
  readonly updatedAt: number;
  readonly attempts: number;
}

interface OutboxSnapshot {
  readonly syncState: OutboxSyncState;
  readonly pendingCount: number;
}

type PreferencePatchSender = (
  payload: PatchPreferencesInput,
) => Promise<boolean>;

export class MutationOutbox {
  private syncState: OutboxSyncState = "synced";
  private pendingCount = 0;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly listeners = new Set<(snap: OutboxSnapshot) => void>();
  private readonly driver: LocalKvDriver;
  private readonly connectivity: ConnectivityMonitor;
  private readonly sendPatch: PreferencePatchSender;
  private readonly debounceMs: number;

  constructor(options: {
    readonly driver: LocalKvDriver;
    readonly connectivity: ConnectivityMonitor;
    readonly sendPatch: PreferencePatchSender;
    readonly debounceMs?: number;
  }) {
    this.driver = options.driver;
    this.connectivity = options.connectivity;
    this.sendPatch = options.sendPatch;
    this.debounceMs = options.debounceMs ?? OUTBOX_DEBOUNCE_MS;
  }

  getSnapshot(): OutboxSnapshot {
    return {
      syncState: this.syncState,
      pendingCount: this.pendingCount,
    };
  }

  subscribe(listener: (snap: OutboxSnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async hydrateFromStorage(): Promise<OutboxSnapshot> {
    const items = await kvListValues<PendingPreferenceMutation>(
      this.driver,
      "pending_mutations",
    );
    this.pendingCount = items.length;
    if (items.length > 0) {
      this.syncState =
        this.connectivity.getState() === "offline"
          ? "queued_offline"
          : "syncing";
    }
    this.emit();
    return this.getSnapshot();
  }

  async enqueuePreferencesPatch(
    patch: PatchPreferencesInput,
    nowMs = Date.now(),
  ): Promise<void> {
    const existing = await kvGet<PendingPreferenceMutation>(
      this.driver,
      "pending_mutations",
      PREFERENCES_MUTATION_KEY,
    );

    const mergedPayload: PatchPreferencesInput = {
      ...existing?.payload,
      ...patch,
    };

    const nextRecord: PendingPreferenceMutation = {
      id: existing?.id ?? createUuidV7(nowMs),
      endpoint: "/settings/preferences",
      method: "PATCH",
      payload: mergedPayload,
      updatedAt: nowMs,
      attempts: existing?.attempts ?? 0,
    };

    await kvPut(
      this.driver,
      "pending_mutations",
      PREFERENCES_MUTATION_KEY,
      nextRecord,
    );
    this.pendingCount = 1;

    if (this.connectivity.getState() === "offline") {
      this.clearTimer();
      this.syncState = "queued_offline";
      this.emit();
      return;
    }

    this.syncState = "syncing";
    this.emit();
    this.scheduleDebouncedFlush();
  }

  async flushNow(): Promise<boolean> {
    this.clearTimer();
    const record = await kvGet<PendingPreferenceMutation>(
      this.driver,
      "pending_mutations",
      PREFERENCES_MUTATION_KEY,
    );
    if (!record) {
      this.pendingCount = 0;
      this.syncState = "synced";
      this.emit();
      return true;
    }

    if (this.connectivity.getState() === "offline") {
      this.pendingCount = 1;
      this.syncState = "queued_offline";
      this.emit();
      return false;
    }

    this.syncState = "syncing";
    this.emit();

    const succeeded = await this.sendPatch(record.payload);
    if (succeeded) {
      await kvDelete(
        this.driver,
        "pending_mutations",
        PREFERENCES_MUTATION_KEY,
      );
      this.pendingCount = 0;
      this.syncState = "synced";
      this.connectivity.recordOutcome("success");
      this.emit();
      return true;
    }

    await kvPut(this.driver, "pending_mutations", PREFERENCES_MUTATION_KEY, {
      ...record,
      attempts: record.attempts + 1,
    });
    this.pendingCount = 1;
    this.syncState = "failed";
    this.connectivity.recordOutcome("timeout");
    this.emit();
    return false;
  }

  resetAfterLogout(): void {
    this.clearTimer();
    this.pendingCount = 0;
    this.syncState = "synced";
    this.emit();
  }

  private scheduleDebouncedFlush(): void {
    this.clearTimer();
    this.debounceTimer = setTimeout(() => {
      void this.flushNow();
    }, this.debounceMs);
  }

  private clearTimer(): void {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snap);
    }
  }
}
