import type { PatchPreferencesInput } from "../core/contracts/settings";
import type { TelemetryBatchRequest } from "../core/contracts/telemetry";
import { createMemoryKvDriver, type LocalKvDriver } from "./cache/idb-adapter";
import { MutationOutbox } from "./cache/outbox";
import { purgeUserLocalCache } from "./cache/route-cache";
import { ConnectivityMonitor } from "./network/connectivity-monitor";
import { BreadcrumbRingBuffer } from "./telemetry/breadcrumbs";
import { ClientTelemetryCollector } from "./telemetry/collector";

const APP_VERSION = "0.1.0";
const BROWSER_RUNTIMES = new WeakMap<object, BrowserClientRuntime>();

export interface BrowserClientRuntime {
  readonly kvDriver: LocalKvDriver;
  readonly connectivity: ConnectivityMonitor;
  readonly outbox: MutationOutbox;
  readonly breadcrumbs: BreadcrumbRingBuffer;
  readonly telemetry: ClientTelemetryCollector;
}

async function sendPreferencesHttpPatch(
  payload: PatchPreferencesInput,
): Promise<boolean> {
  try {
    const res = await fetch("/settings/preferences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function sendTelemetryHttpBatch(
  batch: TelemetryBatchRequest,
): Promise<boolean> {
  try {
    const res = await fetch("/api/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(batch),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function sendTelemetryBeacon(batch: TelemetryBatchRequest): boolean {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.sendBeacon !== "function"
  ) {
    return false;
  }
  try {
    const blob = new Blob([JSON.stringify(batch)], {
      type: "application/json",
    });
    return navigator.sendBeacon("/api/telemetry", blob);
  } catch {
    return false;
  }
}

export function createBrowserClientRuntime(
  initialOnline = true,
): BrowserClientRuntime {
  const kvDriver = createMemoryKvDriver();
  const connectivity = new ConnectivityMonitor(initialOnline);
  const breadcrumbs = new BreadcrumbRingBuffer(20);
  const outbox = new MutationOutbox({
    driver: kvDriver,
    connectivity,
    sendPatch: sendPreferencesHttpPatch,
  });
  const telemetry = new ClientTelemetryCollector({
    appVersion: APP_VERSION,
    driver: kvDriver,
    connectivity,
    breadcrumbs,
    sendBatch: sendTelemetryHttpBatch,
    sendBeaconBatch: sendTelemetryBeacon,
  });

  connectivity.subscribe((state) => {
    if (state === "online") {
      void outbox.flushNow();
      void telemetry.flushNow();
    }
  });

  return { kvDriver, connectivity, outbox, breadcrumbs, telemetry };
}

export function getBrowserClientRuntime(): BrowserClientRuntime {
  const anchor: object =
    typeof window !== "undefined" ? window : globalThis;
  const cached = BROWSER_RUNTIMES.get(anchor);
  if (cached) return cached;

  const onlineNow =
    typeof navigator !== "undefined" ? navigator.onLine !== false : true;
  const created = createBrowserClientRuntime(onlineNow);
  BROWSER_RUNTIMES.set(anchor, created);
  return created;
}

export async function clearClientSessionState(
  runtime: BrowserClientRuntime,
): Promise<void> {
  await purgeUserLocalCache(runtime.kvDriver);
  runtime.outbox.resetAfterLogout();
  runtime.breadcrumbs.clear();
  runtime.telemetry.clearIncidents();
}
