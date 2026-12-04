import { useTranslation } from "react-i18next";
import { Badge, type BadgeTone } from "reapti";
import { css } from "styled-system/css";

export type SystemIndicatorKind =
  | "synced"
  | "syncing"
  | "offline"
  | "degraded"
  | "incident";

const triggerContainerStyle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  minHeight: "touch",
  paddingInline: "4",
  paddingBlock: "1",
  borderRadius: "full",
  borderWidth: "thin",
  borderStyle: "solid",
  borderColor: "outlineVariant",
  bg: "surfaceContainerHigh",
  color: "onSurface",
  cursor: "pointer",
  fontSize: "md",
});

function resolveBadgeTone(status: SystemIndicatorKind): BadgeTone {
  if (status === "incident") return "error";
  if (status === "offline" || status === "degraded") return "warning";
  if (status === "syncing") return "secondary";
  return "primary";
}

export function SystemStatusBadge(props: {
  readonly status: SystemIndicatorKind;
  readonly pendingCount: number;
  readonly incidentCount: number;
  readonly isCenterOpen: boolean;
  readonly onOpenCenter: () => void;
}) {
  const { t } = useTranslation();

  const labelByStatus: Readonly<Record<SystemIndicatorKind, string>> = {
    synced: t("status.synced"),
    syncing: t("status.syncing"),
    offline: t("status.offline_pending", { count: props.pendingCount }),
    degraded: t("status.degraded"),
    incident: t("status.incident_reported", { count: props.incidentCount }),
  };

  const label = labelByStatus[props.status];
  const counter =
    props.status === "incident" ? props.incidentCount : props.pendingCount;

  return (
    <button
      type="button"
      className={triggerContainerStyle}
      aria-expanded={props.isCenterOpen}
      aria-controls="diagnostic-center-dialog"
      aria-label={t("status.open_center_aria", { status: label })}
      data-testid="system-status-trigger"
      data-status={props.status}
      onClick={props.onOpenCenter}
    >
      <Badge
        tone={resolveBadgeTone(props.status)}
        size="small"
        testId="status-dot"
      >
        {counter > 0 ? String(counter) : "•"}
      </Badge>
      <span>{label}</span>
    </button>
  );
}
