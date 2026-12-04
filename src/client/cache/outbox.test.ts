import { describe, expect, test, vi } from "vitest";
import { ConnectivityMonitor } from "../network/connectivity-monitor";
import { createMemoryKvDriver } from "./idb-adapter";
import { MutationOutbox } from "./outbox";

describe("MutationOutbox (coalesced debounced PATCH & offline resilience)", () => {
  test("coalesces rapid preference changes into a single debounced PATCH call", async () => {
    vi.useFakeTimers();
    const driver = createMemoryKvDriver();
    const connectivity = new ConnectivityMonitor(true);
    const sendPatch = vi.fn(async () => true);

    const outbox = new MutationOutbox({
      driver,
      connectivity,
      sendPatch,
      debounceMs: 300,
    });

    await outbox.enqueuePreferencesPatch({ locale: "en" }, 1000);
    await outbox.enqueuePreferencesPatch({ themeMode: "dark" }, 1050);
    await outbox.enqueuePreferencesPatch({ motionPreference: "reduced" }, 1100);

    expect(sendPatch).toHaveBeenCalledTimes(0);
    expect(outbox.getSnapshot()).toEqual({
      syncState: "syncing",
      pendingCount: 1,
    });

    await vi.advanceTimersByTimeAsync(350);
    expect(sendPatch).toHaveBeenCalledTimes(1);
    expect(sendPatch).toHaveBeenCalledWith({
      locale: "en",
      themeMode: "dark",
      motionPreference: "reduced",
    });
    expect(outbox.getSnapshot()).toEqual({
      syncState: "synced",
      pendingCount: 0,
    });
    vi.useRealTimers();
  });

  test("queues mutations in IndexedDB while offline and flushes on reconnect", async () => {
    const driver = createMemoryKvDriver();
    const connectivity = new ConnectivityMonitor(false);
    const sendPatch = vi.fn(async () => true);

    const outbox = new MutationOutbox({ driver, connectivity, sendPatch });
    await outbox.enqueuePreferencesPatch({ contrastPreference: "high" }, 2000);

    expect(sendPatch).not.toHaveBeenCalled();
    expect(outbox.getSnapshot()).toEqual({
      syncState: "queued_offline",
      pendingCount: 1,
    });

    connectivity.handleBrowserOnline();
    const okFlush = await outbox.flushNow();
    expect(okFlush).toBe(true);
    expect(sendPatch).toHaveBeenCalledWith({ contrastPreference: "high" });
    expect(outbox.getSnapshot()).toEqual({
      syncState: "synced",
      pendingCount: 0,
    });
  });
});
