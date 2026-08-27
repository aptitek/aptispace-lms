import React, { useState } from "react";
import { Popover } from "@ark-ui/react/popover";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { hstack } from "styled-system/patterns";
import { Icon } from "~/components/atoms/Icon";
import {
  useStatusCenter,
  type StatusSeverity,
  type StatusLogEntry,
  type BackendStatus,
  type OverallHealth,
} from "~/context/StatusCenterContext";

const COPIED_TIMEOUT_MS = 2000;
const ISSUE_THRESHOLD_HIGH = 2;
const ISSUE_THRESHOLD_CRITICAL = 3;
const MAX_VISIBLE_RECENT_LOGS = 3;

/**
 * Smooth, rounded Material-style ECG Bezier waveforms.
 * The horizontal sweep rate stays constant; the pulses get closer together as error stress rises.
 */
const ECG_NOMINAL_PATH =
  "M 0,12 L 80,12 C 85,12 90,5 95,5 C 100,5 103,19 107,19 C 111,19 114,2 118,2 C 122,2 125,22 129,22 C 133,22 138,12 145,12 L 260,12 C 265,12 270,5 275,5 C 280,5 283,19 287,19 C 291,19 294,2 298,2 C 302,2 305,22 309,22 C 313,22 318,12 325,12 L 400,12";

const ECG_ELEVATED_PATH =
  "M 0,12 L 30,12 C 35,12 40,5 45,5 C 50,5 53,19 57,19 C 61,19 64,2 68,2 C 72,2 75,22 79,22 C 83,22 88,12 95,12 L 130,12 C 135,12 140,5 145,5 C 150,5 153,19 157,19 C 161,19 164,2 168,2 C 172,2 175,22 179,22 C 183,22 188,12 195,12 L 230,12 C 235,12 240,5 245,5 C 250,5 253,19 257,19 C 261,19 264,2 268,2 C 272,2 275,22 279,22 C 283,22 288,12 295,12 L 330,12 C 335,12 340,5 345,5 C 350,5 353,19 357,19 C 361,19 364,2 368,2 C 372,2 375,22 379,22 C 383,22 388,12 395,12 L 400,12";

const ECG_HIGH_PATH =
  "M 0,12 L 15,12 C 20,12 24,5 28,5 C 32,5 35,19 38,19 C 41,19 44,2 47,2 C 50,2 53,22 56,22 C 60,22 64,12 70,12 L 85,12 C 90,12 94,5 98,5 C 102,5 105,19 108,19 C 111,19 114,2 117,2 C 120,2 123,22 126,22 C 130,22 134,12 140,12 L 155,12 C 160,12 164,5 168,5 C 172,5 175,19 178,19 C 181,19 184,2 187,2 C 190,2 193,22 196,22 C 200,22 204,12 210,12 L 225,12 C 230,12 234,5 238,5 C 242,5 245,19 248,19 C 251,19 254,2 257,2 C 260,2 263,22 266,22 C 270,22 274,12 280,12 L 295,12 C 300,12 304,5 308,5 C 312,5 315,19 318,19 C 321,19 324,2 327,2 C 330,2 333,22 336,22 C 340,22 344,12 350,12 L 365,12 C 370,12 374,5 378,5 C 382,5 385,19 388,19 C 391,19 394,2 397,2 L 400,12";

const ECG_CRITICAL_PATH =
  "M 0,12 L 8,12 C 12,12 15,5 18,5 C 21,5 23,19 26,19 C 29,19 31,2 34,2 C 37,2 39,22 42,22 C 45,22 48,12 52,12 L 58,12 C 62,12 65,5 68,5 C 71,5 73,19 76,19 C 79,19 81,2 84,2 C 87,2 89,22 92,22 C 95,22 98,12 102,12 L 108,12 C 112,12 115,5 118,5 C 121,5 123,19 126,19 C 129,19 131,2 134,2 C 137,2 139,22 142,22 C 145,22 148,12 152,12 L 158,12 C 162,12 165,5 168,5 C 171,5 173,19 176,19 C 179,19 181,2 184,2 C 187,2 189,22 192,22 C 195,22 198,12 202,12 L 208,12 C 212,12 215,5 218,5 C 221,5 223,19 226,19 C 229,19 231,2 234,2 C 237,2 239,22 242,22 C 245,22 248,12 252,12 L 258,12 C 262,12 265,5 268,5 C 271,5 273,19 276,19 C 279,19 281,2 284,2 C 287,2 289,22 292,22 C 295,22 298,12 302,12 L 308,12 C 312,12 315,5 318,5 C 321,5 323,19 326,19 C 329,19 331,2 334,2 C 337,2 339,22 342,22 C 345,22 348,12 352,12 L 358,12 C 362,12 365,5 368,5 C 371,5 373,19 376,19 C 379,19 381,2 384,2 C 387,2 389,22 392,22 L 400,12";

const ECG_FLATLINE_PATH = "M 0,12 L 400,12";

import { styled } from "styled-system/jsx";

const StyledTrigger = styled(Popover.Trigger, {
  base: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1.5",
    height: "8",
    px: "2.5",
    borderRadius: "lg",
    bg: "caelestia.glassBg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "caelestia.glassBorder",
    color: "fg.default",
    fontSize: "xs",
    fontWeight: "medium",
    cursor: "pointer",
    backdropFilter: "blur(12px)",
    overflow: "hidden",
    transition:
      "transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms ease, background-color 200ms ease",
    _hover: {
      borderColor: "border.focus",
      boxShadow: "sm",
      opacity: 0.95,
    },
    _active: {
      transform: "scale(0.96)",
      transition: "transform 100ms cubic-bezier(0.2, 0, 0, 1)",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
});

const StyledBeaconDot = styled("span", {
  base: {
    width: "2.5",
    height: "2.5",
    borderRadius: "full",
    flexShrink: 0,
    transition: "all 300ms ease",
  },
  variants: {
    health: {
      nominal: {
        bg: "status.success.fg",
      },
      warning: {
        bg: "status.warning.fg",
      },
      error: {
        bg: "status.error.fg",
      },
      offline: {
        bg: "fg.muted",
      },
    },
  },
  defaultVariants: {
    health: "nominal",
  },
});

const StyledIssueCount = styled("span", {
  base: {
    px: "1.5",
    py: "0.5",
    fontSize: "2xs",
    fontWeight: "bold",
    borderRadius: "full",
    bg: "status.error.bg",
    color: "status.error.fg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "status.error.border",
  },
});

const StyledTerminalWindow = styled(Popover.Content, {
  base: {
    zIndex: "100",
    width: { base: "280px", sm: "320px" },
    maxWidth: "calc(100vw - 32px)",
    display: "flex",
    flexDirection: "column",
    bg: "bg.canvas",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    borderRadius: "xl",
    boxShadow: "2xl",
    fontFamily: "var(--font-mono)",
    color: "fg.default",
    outline: "none",
    overflow: "hidden",
    animation:
      "m3ContainerTransformEnter 250ms cubic-bezier(0.05, 0.7, 0.1, 1) forwards",
    transformOrigin: "top right",
  },
});

const StyledTerminalTitlebar = styled("div", {
  base: {
    px: "3",
    py: "1.5",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    bg: "bg.surface",
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: "border.default",
    fontSize: "2xs",
  },
});

const StyledTerminalDot = styled("span", {
  base: {
    width: "2",
    height: "2",
    borderRadius: "full",
  },
  variants: {
    status: {
      error: { bg: "status.error.fg" },
      warning: { bg: "status.warning.fg" },
      success: { bg: "status.success.fg" },
    },
  },
  defaultVariants: {
    status: "success",
  },
});

const StyledTerminalBody = styled("div", {
  base: {
    p: "2.5",
    display: "flex",
    flexDirection: "column",
    gap: "2",
    fontSize: "2xs",
    lineHeight: "1.3",
  },
});

const StyledLogsStream = styled("div", {
  base: {
    maxHeight: "90px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "1",
    p: "1.5",
    borderRadius: "md",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledTerminalBtn = styled("button", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1",
    px: "2",
    py: "1",
    borderRadius: "md",
    fontSize: "2xs",
    fontFamily: "var(--font-mono)",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    color: "fg.default",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    transition:
      "transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 150ms ease, box-shadow 150ms ease",
    _hover: {
      borderColor: "border.focus",
      boxShadow: "sm",
    },
    _active: {
      transform: "scale(0.96)",
    },
    _disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
    },
  },
  variants: {
    tone: {
      default: {
        color: "fg.default",
      },
      error: {
        color: "status.error.fg",
      },
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

const StyledEcgContainer = styled("div", {
  base: {
    py: "0.5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  variants: {
    health: {
      nominal: { color: "status.success.fg" },
      warning: { color: "status.warning.fg" },
      error: { color: "status.error.fg" },
    },
  },
  defaultVariants: {
    health: "nominal",
  },
});

const StyledEcgSvg = styled("svg", {
  base: {
    width: "full",
    height: "6",
  },
});

function resolveBeaconHealth(
  health: OverallHealth,
): "nominal" | "warning" | "error" | "offline" {
  if (health === "error") return "error";
  if (health === "warning") return "warning";
  if (health === "offline") return "offline";
  return "nominal";
}

function resolveEcgHealth(
  isFlatline: boolean,
  health: OverallHealth,
): "nominal" | "warning" | "error" {
  if (isFlatline || health === "error" || health === "offline") {
    return "error";
  }
  if (health === "warning") {
    return "warning";
  }
  return "nominal";
}

function getEcgPath(isFlatline: boolean, activeIssueCount: number): string {
  if (isFlatline) {
    return ECG_FLATLINE_PATH;
  }
  if (activeIssueCount >= ISSUE_THRESHOLD_CRITICAL) {
    return ECG_CRITICAL_PATH;
  }
  if (activeIssueCount === ISSUE_THRESHOLD_HIGH) {
    return ECG_HIGH_PATH;
  }
  if (activeIssueCount === 1) {
    return ECG_ELEVATED_PATH;
  }
  return ECG_NOMINAL_PATH;
}

function getSeverityBadge(severity: StatusSeverity): string {
  switch (severity) {
    case "error":
      return "[ERR]";
    case "warning":
      return "[WARN]";
    case "success":
      return "[OK]";
    case "info":
    default:
      return "[INFO]";
  }
}

function getSeverityColor(severity: StatusSeverity): string {
  switch (severity) {
    case "error":
      return css({ color: "status.error.fg" });
    case "warning":
      return css({ color: "status.warning.fg" });
    case "success":
      return css({ color: "status.success.fg" });
    case "info":
    default:
      return css({ color: "status.info.fg" });
  }
}

interface TelemetryStreamProps {
  isOnline: boolean;
  backendStatus: BackendStatus;
  backendLatency: number | null;
  activeIssueCount: number;
}

const TelemetryStream: React.FC<TelemetryStreamProps> = ({
  isOnline,
  backendStatus,
  backendLatency,
  activeIssueCount,
}) => {
  const { t } = useTranslation("common");

  const isDisconnected = !isOnline || backendStatus === "unreachable";
  const isDegraded = backendStatus === "degraded";

  const networkText = isDisconnected
    ? t("statusCenter.networkOffline", "OFFLINE")
    : t("statusCenter.networkOnline", "ONLINE");

  let edgeStatusText = backendStatus.toUpperCase();
  if (isDisconnected) {
    edgeStatusText = t("statusCenter.unavailable", "DISCONNECTED");
  } else if (backendLatency !== null) {
    edgeStatusText = `${backendLatency}ms`;
  }

  let edgeColorClass = css({
    color: "status.success.fg",
    fontWeight: "semibold",
  });
  if (isDisconnected) {
    edgeColorClass = css({
      color: "status.error.fg",
      fontWeight: "semibold",
    });
  } else if (isDegraded) {
    edgeColorClass = css({
      color: "status.warning.fg",
      fontWeight: "semibold",
    });
  }

  const issueText =
    activeIssueCount > 0
      ? t("statusCenter.errShort", {
          count: activeIssueCount,
          defaultValue: `${activeIssueCount} ERR`,
        })
      : t("statusCenter.nominal", "NOMINAL");

  return (
    <div
      className={hstack({
        justify: "space-between",
        alignItems: "center",
        fontSize: "2xs",
        px: "0.5",
      })}
    >
      <div className={hstack({ gap: "2" })}>
        <span
          className={
            isDisconnected
              ? css({ color: "status.error.fg", fontWeight: "semibold" })
              : css({ color: "status.success.fg", fontWeight: "semibold" })
          }
        >
          {networkText}
        </span>
        <span className={css({ color: "border.default" })}>
          {t("statusCenter.separator", "|")}
        </span>
        <span className={edgeColorClass}>
          {t("statusCenter.edge", "EDGE")} {edgeStatusText}
        </span>
      </div>

      <span
        className={
          activeIssueCount > 0
            ? css({ color: "status.error.fg", fontWeight: "bold" })
            : css({ color: "status.success.fg", fontWeight: "semibold" })
        }
      >
        {issueText}
      </span>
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
    clearLogs,
    checkBackendHealth,
    getDiagnosticsReport,
  } = useStatusCenter();

  const [copied, setCopied] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(false);

  const handleCopy = () => {
    const report = getDiagnosticsReport();
    void navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_TIMEOUT_MS);
  };

  const handlePing = async () => {
    setIsChecking(true);
    await checkBackendHealth();
    setIsChecking(false);
  };

  const isFlatline = !isOnline || backendStatus === "unreachable";
  const ecgPath = getEcgPath(isFlatline, activeIssueCount);

  return (
    <Popover.Root
      open={isOpen}
      onOpenChange={(details) => setIsOpen(details.open)}
      positioning={{ placement: "bottom-end", gutter: 8 }}
    >
      <StyledTrigger
        className={className}
        data-testid={`${dataTestId}-trigger`}
        title={
          activeIssueCount > 0
            ? t("statusCenter.issuesDetected", { count: activeIssueCount })
            : t("statusCenter.allOperational", "All systems operational")
        }
        aria-label={t("statusCenter.triggerAria", "System Status Center")}
      >
        <StyledBeaconDot health={resolveBeaconHealth(overallHealth)} />
        <Icon
          name="Activity"
          size="sm"
          className={css({ color: "fg.muted" })}
        />
        {activeIssueCount > 0 && (
          <StyledIssueCount>{activeIssueCount}</StyledIssueCount>
        )}
      </StyledTrigger>

      <Popover.Positioner>
        <StyledTerminalWindow data-testid={`${dataTestId}-popover`}>
          {/* Terminal Titlebar */}
          <StyledTerminalTitlebar>
            <div className={hstack({ gap: "1.5" })}>
              <StyledTerminalDot status="error" />
              <StyledTerminalDot status="warning" />
              <StyledTerminalDot status="success" />
            </div>

            <div className={hstack({ gap: "1" })}>
              <Icon
                name="Terminal"
                size="xs"
                className={css({ color: "fg.muted" })}
              />
              <span
                className={css({
                  color: "fg.emphasized",
                  fontWeight: "semibold",
                  fontSize: "2xs",
                })}
              >
                {t("statusCenter.telemetry", "telemetry")}
              </span>
            </div>

            <StyledTerminalBtn
              type="button"
              onClick={handlePing}
              disabled={isChecking}
              title={t("statusCenter.pingBackend", "Ping Backend")}
              data-testid="status-ping-btn"
            >
              <Icon
                name="RefreshCw"
                size="xs"
                className={
                  isChecking
                    ? css({ animation: "spin 1s linear infinite" })
                    : undefined
                }
              />
            </StyledTerminalBtn>
          </StyledTerminalTitlebar>

          {/* Terminal Body */}
          <StyledTerminalBody>
            <TelemetryStream
              isOnline={isOnline}
              backendStatus={backendStatus}
              backendLatency={backendLatency}
              activeIssueCount={activeIssueCount}
            />

            {/* Recent Alerts (Shown when errors/logs exist) */}
            {logs.length > 0 && (
              <StyledLogsStream>
                {logs
                  .slice(0, MAX_VISIBLE_RECENT_LOGS)
                  .map((log: StatusLogEntry) => (
                    <div
                      key={log.id}
                      className={hstack({
                        justify: "space-between",
                        gap: "1.5",
                        fontSize: "2xs",
                        overflow: "hidden",
                      })}
                    >
                      <div
                        className={hstack({
                          gap: "1",
                          overflow: "hidden",
                          flex: "1",
                          minWidth: "0",
                        })}
                      >
                        <span
                          className={cx(
                            getSeverityColor(log.severity),
                            css({ fontWeight: "bold", flexShrink: 0 }),
                          )}
                        >
                          {getSeverityBadge(log.severity)}
                        </span>
                        <span
                          className={css({
                            color: "fg.default",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          })}
                        >
                          {log.title}
                        </span>
                      </div>
                      <span
                        className={css({
                          color: "fg.muted",
                          fontFamily: "var(--font-mono)",
                          fontSize: "3xs",
                          flexShrink: 0,
                        })}
                      >
                        {new Date(log.timestamp).toLocaleTimeString([], {
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </span>
                    </div>
                  ))}
              </StyledLogsStream>
            )}

            {/* Round Material Design ECG Sensor Wave (Continuous Phosphor Redraw Sweep) */}
            <StyledEcgContainer
              health={resolveEcgHealth(isFlatline, overallHealth)}
            >
              <StyledEcgSvg viewBox="0 0 400 24" aria-hidden="true">
                {/* Faint Phosphor Trail */}
                <path
                  d={ecgPath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.2"
                />
                {/* Active Sweeping / Redrawing Beam */}
                <path
                  data-testid="ecg-sensor-path"
                  d={ecgPath}
                  pathLength="100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={
                    isFlatline ? "ecg-sensor-flatline" : "ecg-sensor-line"
                  }
                />
              </StyledEcgSvg>
            </StyledEcgContainer>

            {/* Minimal Actions Footer */}
            <div
              className={hstack({
                justify: "space-between",
                pt: "1",
                borderTopWidth: "1px",
                borderTopStyle: "solid",
                borderTopColor: "border.subtle",
              })}
            >
              <StyledTerminalBtn
                type="button"
                onClick={handleCopy}
                data-testid="status-copy-diagnostics-btn"
                title={t(
                  "statusCenter.copyDiagnostics",
                  "Copy Diagnostic Report",
                )}
              >
                {copied ? (
                  <Icon name="Check" size="xs" />
                ) : (
                  <Icon name="Copy" size="xs" />
                )}
                <span>
                  {copied
                    ? t("statusCenter.copied", "Copied to clipboard!")
                    : t("statusCenter.copyDiagnostics", "Report")}
                </span>
              </StyledTerminalBtn>

              <div className={hstack({ gap: "1" })}>
                {logs.length > 0 && (
                  <StyledTerminalBtn
                    type="button"
                    onClick={clearLogs}
                    data-testid="status-clear-logs-btn"
                    title={t("statusCenter.clearLogs", "Clear")}
                  >
                    <Icon name="Trash2" size="xs" />
                  </StyledTerminalBtn>
                )}

                <StyledTerminalBtn
                  type="button"
                  tone="error"
                  onClick={() =>
                    reportError(
                      t("errors.simulated", "Simulated Diagnostic Error"),
                      {
                        description: t(
                          "errors.simulatedDesc",
                          "Telemetry anomaly simulated",
                        ),
                      },
                    )
                  }
                  data-testid="status-test-error-btn"
                  title={t("statusCenter.simulateError", "Simulate Error")}
                >
                  <Icon name="Bug" size="xs" />
                </StyledTerminalBtn>
              </div>
            </div>
          </StyledTerminalBody>
        </StyledTerminalWindow>
      </Popover.Positioner>
    </Popover.Root>
  );
};
