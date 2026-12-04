import { describe, expect, test, vi } from "vitest";
import { createAppError } from "../../core/errors/app-error";
import { createMemoryKvDriver } from "../cache/idb-adapter";
import { ConnectivityMonitor } from "../network/connectivity-monitor";
import { BreadcrumbRingBuffer } from "./breadcrumbs";
import {
  computeJitteredBackoffMs,
  MIN_IMMEDIATE_FLUSH_MS,
} from "./backoff";
import { ClientTelemetryCollector } from "./collector";

describe("ClientTelemetryCollector (dedup, 5s rate-gate, circuit-breaker & beacon)", () => {
  test("deduplicates identical errors by fingerprint and rate-limits immediate fatal flushes", async () => {
    const driver = createMemoryKvDriver();
    const connectivity = new ConnectivityMonitor(true);
    const breadcrumbs = new BreadcrumbRingBuffer(20);
    breadcrumbs.push("navigation", "/dashboard", 900);
    const sendBatch = vi.fn(async () => true);

    const collector = new ClientTelemetryCollector({
      appVersion: "0.1.0",
      driver,
      connectivity,
      breadcrumbs,
      sendBatch,
    });

    const firstFatal = createAppError({
      code: "INTERNAL_UNEXPECTED",
      timestamp: 10_000,
    });
    await collector.captureAppError(firstFatal, "/dashboard", "Crash on item 1");
    expect(sendBatch).toHaveBeenCalledTimes(1);

    const secondFatalWithin5s = createAppError({
      code: "INTERNAL_UNEXPECTED",
      timestamp: 10_000 + MIN_IMMEDIATE_FLUSH_MS - 500,
    });
    const inc = await collector.captureAppError(
      secondFatalWithin5s,
      "/dashboard",
      "Crash on item 2",
    );
    expect(inc.event.occurrences).toBe(2);
    expect(sendBatch).toHaveBeenCalledTimes(1);

    collector.clearIncidents();
  });

  test("opens circuit-breaker with jittered exponential backoff when server fails, and persists offline", async () => {
    expect(computeJitteredBackoffMs(0, 0.5)).toBe(0);
    expect(computeJitteredBackoffMs(1, 0)).toBe(2_500);
    expect(computeJitteredBackoffMs(1, 1)).toBe(5_000);
    expect(computeJitteredBackoffMs(3, 0.5)).toBe(15_000);

    const driver = createMemoryKvDriver();
    const connectivity = new ConnectivityMonitor(true);
    const breadcrumbs = new BreadcrumbRingBuffer(20);
    const sendBatch = vi.fn(async () => false);
    const sendBeaconBatch = vi.fn(() => true);

    const collector = new ClientTelemetryCollector({
      appVersion: "0.1.0",
      driver,
      connectivity,
      breadcrumbs,
      sendBatch,
      sendBeaconBatch,
      randomFn: () => 0.5,
    });

    await collector.captureUnknownException(
      new Error("Render exploded"),
      "/settings",
      20_000,
    );
    expect(sendBatch).toHaveBeenCalledTimes(1);
    expect(collector.getIncidents()[0]?.reportStatus).toBe("circuit_open");

    const blockedRetry = await collector.flushNow(21_000);
    expect(blockedRetry).toBe(false);
    expect(sendBatch).toHaveBeenCalledTimes(1);

    const beaconSent = collector.flushViaBeaconOnHide(22_000);
    expect(beaconSent).toBe(true);
    expect(sendBeaconBatch).toHaveBeenCalledTimes(1);
  });
});
