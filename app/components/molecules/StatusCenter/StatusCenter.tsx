import React, { useState } from "react";
import { Popover } from "@ark-ui/react/popover";
import { useTranslation } from "react-i18next";
import {
  Activity,
  Wifi,
  WifiOff,
  Server,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  Copy,
  Check,
  Trash2,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Bug,
  ShieldCheck,
} from "lucide-react";
import { css, cx } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";
import {
  useStatusCenter,
  type StatusSeverity,
  type StatusLogEntry,
  type BackendStatus,
  type OverallHealth,
} from "~/context/StatusCenterContext";

const COPIED_FEEDBACK_DURATION_MS = 2000;

const triggerButtonStyle = css({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1.5",
  height: "8",
  px: "2.5",
  borderRadius: "lg",
  backgroundColor: "caelestia.glassBg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "caelestia.glassBorder",
  color: "fg.default",
  fontSize: "xs",
  fontWeight: "medium",
  cursor: "pointer",
  backdropFilter: "blur(12px)",
  transition: "all 150ms ease",
  _hover: {
    borderColor: "caelestia.glassBorder",
    transform: "translateY(-1px)",
  },
  _focusVisible: {
    outline: "none",
    ringWidth: "2px",
    ringColor: "border.focus",
  },
});

const beaconDotBase = css({
  width: "2.5",
  height: "2.5",
  borderRadius: "full",
  flexShrink: 0,
  transition: "all 300ms ease",
});

const beaconHealthy = css({
  backgroundColor: "status.success.fg",
  boxShadow: "0 0 8px var(--colors-status-success-fg)",
});

const beaconWarning = css({
  backgroundColor: "status.warning.fg",
  boxShadow: "0 0 8px var(--colors-status-warning-fg)",
  animation: "pulse 2s infinite ease-in-out",
});

const beaconError = css({
  backgroundColor: "status.error.fg",
  boxShadow: "0 0 10px var(--colors-status-error-fg)",
  animation: "pulse 1.5s infinite ease-in-out",
});

const beaconOffline = css({
  backgroundColor: "fg.muted",
  boxShadow: "none",
});

const badgeCounterStyle = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  px: "1.5",
  py: "0.5",
  fontSize: "2xs",
  fontWeight: "bold",
  lineHeight: "1",
  borderRadius: "full",
  backgroundColor: "status.error.bg",
  color: "status.error.fg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "status.error.border",
});

const popoverContentStyle = css({
  zIndex: "100",
  width: { base: "320px", sm: "420px" },
  maxWidth: "calc(100vw - 32px)",
  maxHeight: "85vh",
  display: "flex",
  flexDirection: "column",
  backgroundColor: "caelestia.glassBg",
  backdropFilter: "blur(24px)",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "caelestia.glassBorder",
  borderRadius: "2xl",
  p: "4",
  boxShadow: "2xl",
  color: "fg.default",
  outline: "none",
  overflow: "hidden",
});

const serviceCardStyle = css({
  flex: "1",
  minWidth: "0",
  p: "2.5",
  borderRadius: "xl",
  backgroundColor: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  display: "flex",
  flexDirection: "column",
  gap: "1",
});

const actionBtnStyle = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1.5",
  px: "2.5",
  py: "1.5",
  borderRadius: "md",
  fontSize: "xs",
  fontWeight: "medium",
  backgroundColor: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  color: "fg.default",
  cursor: "pointer",
  transition: "all 150ms ease",
  _hover: {
    backgroundColor: "bg.surface",
    borderColor: "border.default",
    transform: "translateY(-1px)",
  },
  _active: {
    transform: "translateY(0)",
  },
  _disabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
});

const logItemStyle = css({
  p: "2.5",
  borderRadius: "lg",
  backgroundColor: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  transition: "background-color 150ms ease",
});

const clickableRowStyle = css({
  cursor: "pointer",
});

function getBeaconClass(health: OverallHealth): string {
  switch (health) {
    case "error":
      return beaconError;
    case "warning":
      return beaconWarning;
    case "offline":
      return beaconOffline;
    case "healthy":
    default:
      return beaconHealthy;
  }
}

function getBackendStatusColorClass(status: BackendStatus): string {
  if (status === "healthy") {
    return css({ color: "status.success.fg" });
  }
  if (status === "degraded") {
    return css({ color: "status.warning.fg" });
  }
  if (status === "checking") {
    return css({ color: "status.info.fg" });
  }
  return css({ color: "status.error.fg" });
}

function renderSeverityIcon(severity: StatusSeverity) {
  switch (severity) {
    case "error":
      return (
        <AlertCircle size={14} className={css({ color: "status.error.fg" })} />
      );
    case "warning":
      return (
        <AlertTriangle
          size={14}
          className={css({ color: "status.warning.fg" })}
        />
      );
    case "success":
      return (
        <CheckCircle2
          size={14}
          className={css({ color: "status.success.fg" })}
        />
      );
    case "info":
    default:
      return <Info size={14} className={css({ color: "status.info.fg" })} />;
  }
}

interface TelemetryCardsProps {
  isOnline: boolean;
  backendStatus: BackendStatus;
  backendLatency: number | null;
}

const TelemetryCards: React.FC<TelemetryCardsProps> = ({
  isOnline,
  backendStatus,
  backendLatency,
}) => {
  const { t } = useTranslation("common");
  const backendColorClass = getBackendStatusColorClass(backendStatus);

  return (
    <div className={hstack({ gap: "2", py: "3" })}>
      <div className={serviceCardStyle}>
        <div className={hstack({ justify: "space-between" })}>
          <span className={css({ fontSize: "2xs", color: "fg.muted" })}>
            {t("statusCenter.networkStatus", "Network")}
          </span>
          {isOnline ? (
            <Wifi size={13} className={css({ color: "status.success.fg" })} />
          ) : (
            <WifiOff size={13} className={css({ color: "status.error.fg" })} />
          )}
        </div>
        <span
          className={cx(
            css({ fontSize: "xs", fontWeight: "semibold" }),
            isOnline
              ? css({ color: "status.success.fg" })
              : css({ color: "status.error.fg" }),
          )}
        >
          {isOnline
            ? t("statusCenter.networkOnline", "Online")
            : t("statusCenter.networkOffline", "Offline")}
        </span>
      </div>

      <div className={serviceCardStyle}>
        <div className={hstack({ justify: "space-between" })}>
          <span className={css({ fontSize: "2xs", color: "fg.muted" })}>
            {t("statusCenter.edgeStatus", "Edge API")}
          </span>
          <Server size={13} className={backendColorClass} />
        </div>
        <div
          className={hstack({
            justify: "space-between",
            alignItems: "baseline",
          })}
        >
          <span
            className={cx(
              css({
                fontSize: "xs",
                fontWeight: "semibold",
                textTransform: "capitalize",
              }),
              backendColorClass,
            )}
          >
            {backendStatus}
          </span>
          {backendLatency !== null && (
            <span
              className={css({
                fontSize: "2xs",
                color: "fg.muted",
                fontFamily: "var(--font-mono)",
              })}
            >
              {t("statusCenter.latency", { ms: backendLatency })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

interface LogItemRowProps {
  log: StatusLogEntry;
  isExpanded: boolean;
  onToggle: () => void;
}

const LogItemRow: React.FC<LogItemRowProps> = ({
  log,
  isExpanded,
  onToggle,
}) => {
  return (
    <div className={logItemStyle}>
      <div
        className={cx(
          hstack({
            justify: "space-between",
            alignItems: "flex-start",
            gap: "2",
          }),
          clickableRowStyle,
        )}
        onClick={onToggle}
      >
        <div
          className={hstack({
            gap: "2",
            alignItems: "flex-start",
            flex: "1",
            minWidth: "0",
          })}
        >
          <span className={css({ mt: "0.5" })}>
            {renderSeverityIcon(log.severity)}
          </span>
          <div
            className={vstack({
              alignItems: "flex-start",
              gap: "0",
              flex: "1",
              minWidth: "0",
            })}
          >
            <span
              className={css({
                fontSize: "xs",
                fontWeight: "medium",
                color: "fg.emphasized",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                width: "full",
              })}
            >
              {log.title}
            </span>
            {log.description && (
              <span
                className={css({
                  fontSize: "2xs",
                  color: "fg.muted",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  width: "full",
                })}
              >
                {log.description}
              </span>
            )}
          </div>
        </div>

        <div className={hstack({ gap: "1" })}>
          <span
            className={css({
              fontSize: "2xs",
              color: "fg.muted",
              fontFamily: "var(--font-mono)",
            })}
          >
            {new Date(log.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </span>
          {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        </div>
      </div>

      {isExpanded && log.details && (
        <div
          className={css({
            mt: "2",
            pt: "2",
            borderTopWidth: "1px",
            borderTopStyle: "solid",
            borderTopColor: "border.default",
          })}
        >
          <pre
            className={css({
              fontSize: "2xs",
              fontFamily: "var(--font-mono)",
              backgroundColor: "bg.surface",
              p: "2",
              borderRadius: "md",
              overflowX: "auto",
              color: "fg.muted",
              maxHeight: "100px",
            })}
          >
            {typeof log.details === "string"
              ? log.details
              : JSON.stringify(log.details, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export interface StatusCenterProps {
  className?: string;
  "data-testid"?: string;
}

export const StatusCenter: React.FC<StatusCenterProps> = ({
  className,
  "data-testid": dataTestId = "status-center",
}) => {
  const { t } = useTranslation("common");
  const {
    logs,
    isOnline,
    backendStatus,
    backendLatency,
    overallHealth,
    activeIssueCount,
    isOpen,
    setIsOpen,
    reportError,
    reportSuccess,
    clearLogs,
    checkBackendHealth,
    getDiagnosticsReport,
  } = useStatusCenter();

  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(false);

  const handleCopyDiagnostics = () => {
    const report = getDiagnosticsReport();
    void navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_FEEDBACK_DURATION_MS);
  };

  const handlePingBackend = async () => {
    setIsChecking(true);
    await checkBackendHealth();
    setIsChecking(false);
  };

  return (
    <Popover.Root
      open={isOpen}
      onOpenChange={(details) => setIsOpen(details.open)}
      positioning={{ placement: "bottom-end", gutter: 8 }}
    >
      <Popover.Trigger
        className={cx(triggerButtonStyle, className)}
        data-testid={`${dataTestId}-trigger`}
        title={
          activeIssueCount > 0
            ? t("statusCenter.issuesDetected", { count: activeIssueCount })
            : t("statusCenter.allOperational", "All systems operational")
        }
        aria-label={t("statusCenter.triggerAria", "System Status Center")}
      >
        <span className={cx(beaconDotBase, getBeaconClass(overallHealth))} />
        <Activity size={14} className={css({ color: "fg.muted" })} />
        {activeIssueCount > 0 && (
          <span className={badgeCounterStyle}>{activeIssueCount}</span>
        )}
      </Popover.Trigger>

      <Popover.Positioner>
        <Popover.Content
          className={popoverContentStyle}
          data-testid={`${dataTestId}-popover`}
        >
          {/* Header */}
          <div
            className={hstack({
              justify: "space-between",
              pb: "3",
              borderBottomWidth: "1px",
              borderBottomStyle: "solid",
              borderBottomColor: "border.default",
            })}
          >
            <div className={vstack({ alignItems: "flex-start", gap: "0.5" })}>
              <div className={hstack({ gap: "1.5" })}>
                <ShieldCheck
                  size={16}
                  className={css({ color: "status.success.fg" })}
                />
                <h3
                  className={css({
                    fontSize: "sm",
                    fontWeight: "semibold",
                    color: "fg.emphasized",
                  })}
                >
                  {t("statusCenter.title", "System Status & Diagnostics")}
                </h3>
              </div>
              <p className={css({ fontSize: "2xs", color: "fg.muted" })}>
                {t(
                  "statusCenter.subtitle",
                  "Live telemetry & notification nexus",
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={handlePingBackend}
              disabled={isChecking}
              className={actionBtnStyle}
              title={t("statusCenter.pingBackend", "Ping Backend")}
              data-testid="status-ping-btn"
            >
              <RefreshCw
                size={12}
                className={
                  isChecking
                    ? css({ animation: "spin 1s linear infinite" })
                    : undefined
                }
              />
            </button>
          </div>

          {/* Telemetry Matrix */}
          <TelemetryCards
            isOnline={isOnline}
            backendStatus={backendStatus}
            backendLatency={backendLatency}
          />

          {/* Log History Header */}
          <div
            className={hstack({ justify: "space-between", pt: "2", pb: "1.5" })}
          >
            <span
              className={css({
                fontSize: "xs",
                fontWeight: "semibold",
                color: "fg.emphasized",
              })}
            >
              {t("statusCenter.recentLogs", "Recent Logs")} ({logs.length})
            </span>
            {logs.length > 0 && (
              <button
                type="button"
                onClick={clearLogs}
                className={cx(
                  actionBtnStyle,
                  css({ px: "1.5", py: "0.5", fontSize: "2xs" }),
                )}
                title={t("statusCenter.clearLogs", "Clear Logs")}
                data-testid="status-clear-logs-btn"
              >
                <Trash2 size={11} />
                <span>{t("statusCenter.clearLogs", "Clear")}</span>
              </button>
            )}
          </div>

          {/* Logs List */}
          <div
            className={vstack({
              gap: "2",
              alignItems: "stretch",
              maxHeight: "220px",
              overflowY: "auto",
              py: "1",
              pr: "1",
            })}
          >
            {logs.length === 0 ? (
              <div
                className={css({
                  p: "4",
                  textAlign: "center",
                  borderRadius: "lg",
                  backgroundColor: "bg.canvas",
                  borderWidth: "1px",
                  borderStyle: "dashed",
                  borderColor: "border.default",
                })}
              >
                <CheckCircle2
                  size={24}
                  className={css({
                    color: "status.success.fg",
                    mx: "auto",
                    mb: "1.5",
                  })}
                />
                <p className={css({ fontSize: "xs", color: "fg.muted" })}>
                  {t(
                    "statusCenter.noIssues",
                    "No errors reported. System healthy.",
                  )}
                </p>
              </div>
            ) : (
              logs.map((log: StatusLogEntry) => (
                <LogItemRow
                  key={log.id}
                  log={log}
                  isExpanded={expandedLogId === log.id}
                  onToggle={() =>
                    setExpandedLogId(expandedLogId === log.id ? null : log.id)
                  }
                />
              ))
            )}
          </div>

          {/* Action Footer */}
          <div
            className={hstack({
              justify: "space-between",
              pt: "3",
              mt: "2",
              borderTopWidth: "1px",
              borderTopStyle: "solid",
              borderTopColor: "border.default",
              gap: "2",
            })}
          >
            <button
              type="button"
              onClick={handleCopyDiagnostics}
              className={actionBtnStyle}
              data-testid="status-copy-diagnostics-btn"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>
                {copied
                  ? t("statusCenter.copied", "Copied!")
                  : t("statusCenter.copyDiagnostics", "Copy Diagnostics")}
              </span>
            </button>

            <div className={hstack({ gap: "1.5" })}>
              <button
                type="button"
                onClick={() =>
                  reportError(
                    t("errors.generic", "Simulated Diagnostic Error"),
                    {
                      description: "Handled error probe with stack trace",
                      details: {
                        code: "ERR_PROBE_TEST",
                        timestamp: Date.now(),
                      },
                    },
                  )
                }
                className={cx(
                  actionBtnStyle,
                  css({
                    color: "status.error.fg",
                    borderColor: "status.error.border",
                  }),
                )}
                title={t("statusCenter.testToast", "Test Error Toast")}
                data-testid="status-test-error-btn"
              >
                <Bug size={12} />
                <span>{t("status.error", "Error")}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  reportSuccess(t("status.success", "Operation Succeeded"), {
                    description: "Diagnostic telemetry probe verified",
                  })
                }
                className={cx(
                  actionBtnStyle,
                  css({
                    color: "status.success.fg",
                    borderColor: "status.success.border",
                  }),
                )}
                title={t("statusCenter.testToastSuccess", "Test Success Toast")}
                data-testid="status-test-success-btn"
              >
                <CheckCircle2 size={12} />
              </button>
            </div>
          </div>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  );
};
