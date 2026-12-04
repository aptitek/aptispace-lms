import { applyTheme, resolveThemeMode, resolveThemeName } from "reapti";
import type { PatchPreferencesInput } from "../../core/contracts/settings";
import { createAppError } from "../../core/errors/app-error";
import type { ConnectivityState } from "../network/connectivity-monitor";
import type { BrowserClientRuntime } from "../runtime";
import type { DiagnosticIncident } from "../telemetry/backoff";

export function resolveEffectiveColorMode(
  themeMode: "light" | "dark" | "system",
): "light" | "dark" {
  if (themeMode !== "system") {
    return resolveThemeMode(themeMode);
  }
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

export function applyBrowserM3eTheme(
  themeName: string,
  themeMode: "light" | "dark" | "system",
): void {
  if (typeof document === "undefined") return;
  applyTheme(
    document.documentElement,
    resolveThemeName(themeName),
    resolveEffectiveColorMode(themeMode),
  );
}

export function applyOptimisticVisualPatch(patch: PatchPreferencesInput): void {
  if (!patch.themeName && !patch.themeMode) return;
  const docEl =
    typeof document !== "undefined" ? document.documentElement : null;
  const currentTheme = docEl?.getAttribute("data-theme") ?? "solarized";
  const currentModeAttr = docEl?.getAttribute("data-color-mode");
  const currentMode = currentModeAttr === "dark" ? "dark" : "light";
  applyBrowserM3eTheme(
    patch.themeName ?? currentTheme,
    patch.themeMode ?? currentMode,
  );
}

function attachDomWindowEvents(runtime: BrowserClientRuntime): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const detachWin = runtime.connectivity.attachWindowEvents(window);
  const onRejection = (ev: PromiseRejectionEvent) => {
    void runtime.telemetry.captureUnknownException(
      ev.reason,
      window.location.pathname,
    );
  };
  const onVisibility = () => {
    if (document.visibilityState === "hidden") {
      runtime.telemetry.flushViaBeaconOnHide();
    }
  };
  window.addEventListener("unhandledrejection", onRejection);
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    detachWin();
    window.removeEventListener("unhandledrejection", onRejection);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

export function subscribeRuntimeStatus(
  runtime: BrowserClientRuntime,
  handlers: {
    readonly setConnectivity: (next: ConnectivityState) => void;
    readonly setOutbox: (
      snap: ReturnType<BrowserClientRuntime["outbox"]["getSnapshot"]>,
    ) => void;
    readonly setIncidents: (items: readonly DiagnosticIncident[]) => void;
  },
): () => void {
  void runtime.outbox.hydrateFromStorage();
  void runtime.telemetry.hydrateOfflineQueue();
  const unsubNet = runtime.connectivity.subscribe((next) => {
    handlers.setConnectivity(next);
    if (next === "offline") {
      const path =
        typeof window !== "undefined" ? window.location.pathname : "/";
      void runtime.telemetry.captureAppError(
        createAppError({ code: "NETWORK_OFFLINE" }),
        path,
      );
    }
  });
  const unsubOutbox = runtime.outbox.subscribe(handlers.setOutbox);
  const unsubTelemetry = runtime.telemetry.subscribe(handlers.setIncidents);
  const detachDom = attachDomWindowEvents(runtime);

  return () => {
    unsubNet();
    unsubOutbox();
    unsubTelemetry();
    detachDom();
  };
}
