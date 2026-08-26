import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

export type StatusSeverity = "info" | "success" | "warning" | "error";

export interface StatusLogEntry {
  id: string;
  timestamp: number;
  severity: StatusSeverity;
  title: string;
  description?: string;
  details?: string | Record<string, unknown>;
  source?: string;
}

export type BackendStatus =
  "healthy" | "degraded" | "unreachable" | "checking" | "unknown";

export type OverallHealth = "healthy" | "warning" | "error" | "offline";

export interface ReportOptions {
  description?: string;
  details?: string | Record<string, unknown>;
  source?: string;
  notifyToast?: boolean;
}

export interface StatusCenterContextType {
  logs: StatusLogEntry[];
  isOnline: boolean;
  backendStatus: BackendStatus;
  backendLatency: number | null;
  overallHealth: OverallHealth;
  activeIssueCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  reportError: (title: string, options?: ReportOptions) => string;
  reportWarning: (title: string, options?: ReportOptions) => string;
  reportSuccess: (title: string, options?: ReportOptions) => string;
  reportInfo: (title: string, options?: ReportOptions) => string;
  clearLogs: () => void;
  removeLog: (id: string) => void;
  checkBackendHealth: () => Promise<void>;
  getDiagnosticsReport: () => string;
}

const StatusCenterContext = createContext<StatusCenterContextType | null>(null);

export interface StatusCenterProviderProps {
  children: ReactNode;
}

let nextLogIndex = 0;
const MAX_LOG_HISTORY = 50;

function createUniqueLogId(): string {
  nextLogIndex += 1;
  return `log-${Date.now()}-${nextLogIndex}`;
}

export const StatusCenterProvider: React.FC<StatusCenterProviderProps> = ({
  children,
}) => {
  const { t } = useTranslation("common");
  const [logs, setLogs] = useState<StatusLogEntry[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );
  const [backendStatus, setBackendStatus] = useState<BackendStatus>("unknown");
  const [backendLatency, setBackendLatency] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Ping backend health check
  const checkBackendHealth = useCallback(async () => {
    setBackendStatus("checking");
    const start = Date.now();
    try {
      const res = await fetch("/api/health", {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      const latency = Date.now() - start;
      setBackendLatency(latency);

      if (!res.ok) {
        setBackendStatus("degraded");
        return;
      }

      const data = (await res.json()) as {
        status?: string;
        database?: string;
      };
      if (data.status === "degraded" || data.database === "error") {
        setBackendStatus("degraded");
      } else {
        setBackendStatus("healthy");
      }
    } catch {
      setBackendStatus("unreachable");
      setBackendLatency(null);
    }
  }, []);

  // Monitor network connectivity
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const handleOnline = () => {
      setIsOnline(true);
      void checkBackendHealth();
      toast.success(t("statusCenter.networkOnline", "Online"), {
        description: t(
          "statusCenter.allOperational",
          "All systems operational",
        ),
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      setBackendStatus("unreachable");
      setBackendLatency(null);
      toast.error(t("statusCenter.networkOffline", "Offline"), {
        description: t(
          "statusCenter.networkStatus",
          "Browser network disconnected",
        ),
      });
    };

    const handleFocus = () => {
      void checkBackendHealth();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("focus", handleFocus);
    };
  }, [t, checkBackendHealth]);

  // Initial check on mount
  useEffect(() => {
    void checkBackendHealth();
  }, [checkBackendHealth]);

  const addLog = useCallback(
    (
      severity: StatusSeverity,
      title: string,
      options?: ReportOptions,
    ): string => {
      const id = createUniqueLogId();
      const newEntry: StatusLogEntry = {
        id,
        timestamp: Date.now(),
        severity,
        title,
        description: options?.description,
        details: options?.details,
        source: options?.source,
      };

      setLogs((prev) => [newEntry, ...prev.slice(0, MAX_LOG_HISTORY - 1)]);

      const shouldToast = options?.notifyToast ?? true;
      if (shouldToast) {
        const actionPayload = {
          label: t("statusCenter.toastViewDetails", "Inspect"),
          onClick: () => setIsOpen(true),
        };

        switch (severity) {
          case "error":
            toast.error(title, {
              description: options?.description,
              action: actionPayload,
            });
            break;
          case "warning":
            toast.warning(title, {
              description: options?.description,
              action: actionPayload,
            });
            break;
          case "success":
            toast.success(title, {
              description: options?.description,
            });
            break;
          case "info":
          default:
            toast.info(title, {
              description: options?.description,
            });
            break;
        }
      }

      return id;
    },
    [t],
  );

  const reportError = useCallback(
    (title: string, options?: ReportOptions) => addLog("error", title, options),
    [addLog],
  );

  const reportWarning = useCallback(
    (title: string, options?: ReportOptions) =>
      addLog("warning", title, options),
    [addLog],
  );

  const reportSuccess = useCallback(
    (title: string, options?: ReportOptions) =>
      addLog("success", title, options),
    [addLog],
  );

  const reportInfo = useCallback(
    (title: string, options?: ReportOptions) => addLog("info", title, options),
    [addLog],
  );

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const removeLog = useCallback((id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Compute active issue count
  const activeIssueCount = useMemo(() => {
    const errorOrWarnCount = logs.filter(
      (l) => l.severity === "error" || l.severity === "warning",
    ).length;
    let systemIssues = 0;
    if (!isOnline) {
      systemIssues += 1;
    }
    if (backendStatus === "unreachable" || backendStatus === "degraded") {
      systemIssues += 1;
    }
    return errorOrWarnCount + systemIssues;
  }, [logs, isOnline, backendStatus]);

  // Compute overall system health
  const overallHealth: OverallHealth = useMemo(() => {
    if (!isOnline) {
      return "offline";
    }
    if (
      backendStatus === "unreachable" ||
      logs.some((l) => l.severity === "error")
    ) {
      return "error";
    }
    if (
      backendStatus === "degraded" ||
      logs.some((l) => l.severity === "warning")
    ) {
      return "warning";
    }
    return "healthy";
  }, [isOnline, backendStatus, logs]);

  // Clipboard diagnostic report generator
  const getDiagnosticsReport = useCallback((): string => {
    const report = {
      app: "AptiSpace LMS",
      timestamp: new Date().toISOString(),
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "N/A",
      network: {
        online: isOnline,
      },
      backend: {
        status: backendStatus,
        latencyMs: backendLatency,
      },
      activeIssues: activeIssueCount,
      overallHealth,
      recentLogs: logs.map((l) => ({
        id: l.id,
        time: new Date(l.timestamp).toISOString(),
        severity: l.severity,
        title: l.title,
        description: l.description,
        source: l.source,
        details: l.details,
      })),
    };
    return JSON.stringify(report, null, 2);
  }, [
    isOnline,
    backendStatus,
    backendLatency,
    activeIssueCount,
    overallHealth,
    logs,
  ]);

  const value = useMemo<StatusCenterContextType>(
    () => ({
      logs,
      isOnline,
      backendStatus,
      backendLatency,
      overallHealth,
      activeIssueCount,
      isOpen,
      setIsOpen,
      reportError,
      reportWarning,
      reportSuccess,
      reportInfo,
      clearLogs,
      removeLog,
      checkBackendHealth,
      getDiagnosticsReport,
    }),
    [
      logs,
      isOnline,
      backendStatus,
      backendLatency,
      overallHealth,
      activeIssueCount,
      isOpen,
      reportError,
      reportWarning,
      reportSuccess,
      reportInfo,
      clearLogs,
      removeLog,
      checkBackendHealth,
      getDiagnosticsReport,
    ],
  );

  return (
    <StatusCenterContext.Provider value={value}>
      {children}
    </StatusCenterContext.Provider>
  );
};

const defaultStatusCenterContext: StatusCenterContextType = {
  logs: [],
  isOnline: true,
  backendStatus: "healthy",
  backendLatency: null,
  overallHealth: "healthy",
  activeIssueCount: 0,
  isOpen: false,
  setIsOpen: () => {},
  reportError: () => "",
  reportWarning: () => "",
  reportSuccess: () => "",
  reportInfo: () => "",
  clearLogs: () => {},
  removeLog: () => {},
  checkBackendHealth: async () => {},
  getDiagnosticsReport: () => "{}",
};

export const useStatusCenter = (): StatusCenterContextType => {
  const context = useContext(StatusCenterContext);
  return context ?? defaultStatusCenterContext;
};
