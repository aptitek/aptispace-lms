import { describe, expect, test } from "vitest";
import { createBrowserClientRuntime } from "../runtime";
import {
  applyBrowserM3eTheme,
  applyOptimisticVisualPatch,
  resolveEffectiveColorMode,
  subscribeRuntimeStatus,
} from "./status-listeners";

describe("status-listeners & M3E theme application", () => {
  test("applies M3E theme attributes and subscribes/cleans up runtime events", () => {
    expect(resolveEffectiveColorMode("dark")).toBe("dark");
    expect(resolveEffectiveColorMode("light")).toBe("light");

    applyBrowserM3eTheme("debug", "dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("debug");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("dark");

    applyOptimisticVisualPatch({ themeName: "solarized" });
    expect(document.documentElement.getAttribute("data-theme")).toBe("solarized");

    const runtime = createBrowserClientRuntime(true);
    let currentNet = runtime.connectivity.getState();
    const cleanupFn = subscribeRuntimeStatus(runtime, {
      setConnectivity: (next) => {
        currentNet = next;
      },
      setOutbox: () => {},
      setIncidents: () => {},
    });

    runtime.connectivity.handleBrowserOffline();
    expect(currentNet).toBe("offline");
    cleanupFn();
  });
});
