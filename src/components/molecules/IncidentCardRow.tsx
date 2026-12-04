import { useTranslation } from "react-i18next";
import { Badge, Card } from "reapti";
import { css } from "styled-system/css";
import type { AppErrorCode } from "../../core/errors/app-error";
import { ActionButton } from "../atoms/ActionButton";

type IncidentDeliveryState =
  | "queued"
  | "sending"
  | "reported"
  | "circuit_open";

export interface DiagnosticIncidentView {
  readonly fingerprint: string;
  readonly traceId: string;
  readonly code: AppErrorCode;
  readonly explanation: string;
  readonly route: string;
  readonly occurrences: number;
  readonly deliveryState: IncidentDeliveryState;
}

const rowToolbarStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
});

function IncidentCardActions(props: {
  readonly item: DiagnosticIncidentView;
  readonly isCopied: boolean;
  readonly onCopy: (traceId: string) => void;
  readonly onRetry: () => void;
}) {
  const { t } = useTranslation();
  const copyLabel = props.isCopied
    ? t("diagnostic.trace_copied")
    : t("diagnostic.copy_trace", { traceId: props.item.traceId });

  return (
    <div className={rowToolbarStyle}>
      <ActionButton
        tone="secondary"
        label={copyLabel}
        dataTestId={`copy-trace-${props.item.fingerprint}`}
        onClick={() => props.onCopy(props.item.traceId)}
      />
      {props.item.deliveryState !== "reported" ? (
        <ActionButton
          tone="primary"
          label={t("diagnostic.retry_now")}
          dataTestId={`retry-incident-${props.item.fingerprint}`}
          onClick={props.onRetry}
        />
      ) : null}
    </div>
  );
}

export function IncidentCardRow(props: {
  readonly item: DiagnosticIncidentView;
  readonly copiedTrace: string | null;
  readonly onCopy: (traceId: string) => void;
  readonly onRetry: () => void;
}) {
  const { t } = useTranslation();
  const { item } = props;
  const deliveryLabels: Readonly<Record<IncidentDeliveryState, string>> = {
    reported: t("diagnostic.delivery_reported"),
    sending: t("diagnostic.delivery_sending"),
    queued: t("diagnostic.delivery_queued"),
    circuit_open: t("diagnostic.delivery_circuit_open"),
  };

  return (
    <div role="listitem">
      <Card
        size="sm"
        dataTestId={`incident-card-${item.fingerprint}`}
        header={
          <div className={rowToolbarStyle}>
            <Badge tone="error" size="small">
              {String(item.occurrences)}
            </Badge>
            <strong>{item.code}</strong>
            <span>{item.route}</span>
          </div>
        }
        actions={
          <IncidentCardActions
            item={item}
            isCopied={props.copiedTrace === item.traceId}
            onCopy={props.onCopy}
            onRetry={props.onRetry}
          />
        }
      >
        <p>{item.explanation}</p>
        <p>{deliveryLabels[item.deliveryState]}</p>
      </Card>
    </div>
  );
}
