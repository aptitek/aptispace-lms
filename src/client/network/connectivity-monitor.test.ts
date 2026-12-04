import { describe, expect, test, vi } from "vitest";
import { ConnectivityMonitor } from "./connectivity-monitor";

describe("ConnectivityMonitor", () => {
  test("transitions across online, degraded (after repeated timeouts), and offline states", () => {
    const monitor = new ConnectivityMonitor(true);
    const states: string[] = [];
    const unsubscribe = monitor.subscribe((next) => states.push(next));

    expect(monitor.getState()).toBe("online");
    monitor.recordOutcome("timeout");
    expect(monitor.getState()).toBe("online");

    monitor.recordOutcome("timeout");
    expect(monitor.getState()).toBe("degraded");

    monitor.recordOutcome("success");
    expect(monitor.getState()).toBe("online");

    monitor.handleBrowserOffline();
    expect(monitor.getState()).toBe("offline");

    monitor.handleBrowserOnline();
    expect(monitor.getState()).toBe("online");
    expect(states).toEqual(["degraded", "online", "offline", "online"]);

    unsubscribe();
  });

  test("attaches and detaches DOM online/offline event listeners", () => {
    const target = new EventTarget();
    const monitor = new ConnectivityMonitor(true);
    const detach = monitor.attachWindowEvents(target);
    const spy = vi.fn();
    monitor.subscribe(spy);

    target.dispatchEvent(new Event("offline"));
    expect(monitor.getState()).toBe("offline");
    target.dispatchEvent(new Event("online"));
    expect(monitor.getState()).toBe("online");
    expect(spy).toHaveBeenCalledTimes(2);

    detach();
    target.dispatchEvent(new Event("offline"));
    expect(monitor.getState()).toBe("online");
  });
});
