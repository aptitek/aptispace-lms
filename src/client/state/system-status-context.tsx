import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import type { DiagnosticIncidentView } from "../../components/molecules/IncidentCardRow";
import type { SystemIndicatorKind } from "../../components/molecules/SystemStatusBadge";
import { DiagnosticCenterDrawer } from "../../components/organisms/DiagnosticCenterDrawer";
import type {
  PatchPreferencesInput,
  UserPreferences,
} from "../../core/contracts/settings";
import type { AppError } from "../../core/errors/app-error";
import { translateAppErrorCode } from "../i18n/error-messages";
import type { ConnectivityState } from "../network/connectivity-monitor";
import {
  getBrowserClientRuntime,
  type BrowserClientRuntime,
} from "../runtime";
import type { DiagnosticIncident } from "../telemetry/backoff";
import {
  applyBrowserM3eTheme,
  applyOptimisticVisualPatch,
  subscribeRuntimeStatus,
} from "./status-listeners";

export function resolveSystemIndicator(options: {
  readonly connectivity: ConnectivityState;
  readonly syncState: string;
  readonly incidentCount: number;
}): SystemIndicatorKind {
  if (options.connectivity === "offline") return "offline";
  if (options.incidentCount > 0) return "incident";
  if (options.connectivity === "degraded") return "degraded";
  if (options.syncState === "syncing") return "syncing";
  return "synced";
}

function buildSystemController(options: {
  readonly runtime: BrowserClientRuntime;
  readonly connectivity: ConnectivityState;
  readonly indicator: SystemIndicatorKind;
  readonly pendingMutations: number;
  readonly incidentCount: number;
  readonly isDrawerOpen: boolean;
  readonly setIsDrawerOpen: (open: boolean) => void;
  readonly currentLanguage: string;
  readonly changeLanguage: (lng: string) => Promise<unknown>;
}) {
  return {
    state: {
      connectivity: options.connectivity,
      indicator: options.indicator,
      pendingMutations: options.pendingMutations,
      incidentCount: options.incidentCount,
      isDrawerOpen: options.isDrawerOpen,
    },
    openDrawer: () => options.setIsDrawerOpen(true),
    closeDrawer: () => options.setIsDrawerOpen(false),
    recordAppError: (errObj: AppError, route: string) => {
      void options.runtime.telemetry.captureAppError(errObj, route);
    },
    enqueuePreferenceChange: (patch: PatchPreferencesInput) => {
      if (patch.locale) void options.changeLanguage(patch.locale);
      applyOptimisticVisualPatch(patch);
      void options.runtime.outbox.enqueuePreferencesPatch(patch);
    },
    syncVisualPreferences: (
      prefs: Pick<UserPreferences, "locale" | "themeName" | "themeMode">,
    ) => {
      if (options.currentLanguage !== prefs.locale) {
        void options.changeLanguage(prefs.locale);
      }
      applyBrowserM3eTheme(prefs.themeName, prefs.themeMode);
    },
  };
}

type SystemControllerValue = ReturnType<typeof buildSystemController>;

const SystemStatusReactContext = createContext<SystemControllerValue | null>(
  null,
);

function useRuntimeSubscriptions(runtime: BrowserClientRuntime) {
  const [connectivity, setConnectivity] = useState<ConnectivityState>(() =>
    runtime.connectivity.getState(),
  );
  const [outboxSnap, setOutbox] = useState(() => runtime.outbox.getSnapshot());
  const [incidents, setIncidents] = useState<readonly DiagnosticIncident[]>(() =>
    runtime.telemetry.getIncidents(),
  );

  useEffect(
    () =>
      subscribeRuntimeStatus(runtime, {
        setConnectivity,
        setOutbox,
        setIncidents,
      }),
    [runtime],
  );

  return { connectivity, outboxSnap, incidents };
}

function ConnectedDiagnosticDrawer(props: {
  readonly isOpen: boolean;
  readonly connectivity: ConnectivityState;
  readonly pendingMutations: number;
  readonly incidents: readonly DiagnosticIncident[];
  readonly runtime: BrowserClientRuntime;
  readonly onClose: () => void;
}) {
  const { t } = useTranslation();
  const incidentViews: DiagnosticIncidentView[] = props.incidents.map((inc) => ({
    fingerprint: inc.event.fingerprint,
    traceId: inc.event.traceId,
    code: inc.event.code,
    explanation: translateAppErrorCode(t, inc.event.code),
    route: inc.event.route,
    occurrences: inc.event.occurrences,
    deliveryState: inc.reportStatus,
  }));

  const connectivityLabels: Readonly<Record<ConnectivityState, string>> = {
    online: t("status.synced"),
    degraded: t("status.degraded"),
    offline: t("status.offline_short"),
  };

  return (
    <DiagnosticCenterDrawer
      isOpen={props.isOpen}
      connectivityLabel={connectivityLabels[props.connectivity]}
      pendingMutations={props.pendingMutations}
      incidents={incidentViews}
      onClose={props.onClose}
      onRetryFlush={() => {
        void props.runtime.outbox.flushNow();
        void props.runtime.telemetry.flushNow();
      }}
      onClearIncidents={() => props.runtime.telemetry.clearIncidents()}
    />
  );
}

export function SystemStatusProvider(props: {
  readonly children: ReactNode;
  readonly runtime?: BrowserClientRuntime;
}) {
  const { i18n } = useTranslation();
  const runtime = useMemo(
    () => props.runtime ?? getBrowserClientRuntime(),
    [props.runtime],
  );
  const { connectivity, outboxSnap, incidents } =
    useRuntimeSubscriptions(runtime);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const indicator = resolveSystemIndicator({
    connectivity,
    syncState: outboxSnap.syncState,
    incidentCount: incidents.length,
  });

  const controller = useMemo(
    () =>
      buildSystemController({
        runtime,
        connectivity,
        indicator,
        pendingMutations: outboxSnap.pendingCount,
        incidentCount: incidents.length,
        isDrawerOpen,
        setIsDrawerOpen,
        currentLanguage: i18n.language,
        changeLanguage: (lng) => i18n.changeLanguage(lng),
      }),
    [connectivity, i18n, incidents.length, indicator, isDrawerOpen, outboxSnap.pendingCount, runtime],
  );

  return (
    <SystemStatusReactContext.Provider value={controller}>
      {props.children}
      <ConnectedDiagnosticDrawer
        isOpen={isDrawerOpen}
        connectivity={connectivity}
        pendingMutations={outboxSnap.pendingCount}
        incidents={incidents}
        runtime={runtime}
        onClose={() => setIsDrawerOpen(false)}
      />
    </SystemStatusReactContext.Provider>
  );
}

export function useSystemStatus(): SystemControllerValue {
  const ctx = useContext(SystemStatusReactContext);
  if (!ctx) {
    throw new Error("useSystemStatus requires SystemStatusProvider");
  }
  return ctx;
}
