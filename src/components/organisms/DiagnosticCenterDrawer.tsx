import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CollectionHeader, GridTrackLayout } from "reapti";
import { css } from "styled-system/css";
import { ActionButton } from "../atoms/ActionButton";
import {
  IncidentCardRow,
  type DiagnosticIncidentView,
} from "../molecules/IncidentCardRow";

const backdropStyle = css({
  position: "fixed",
  inset: "0",
  display: "flex",
  justifyContent: "flex-end",
  bg: "surfaceDim",
  color: "onSurface",
  padding: { base: "2", sm: "4" },
});

const drawerPanelStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  width: "full",
  maxWidth: "lg",
  bg: "surfaceContainerLow",
  color: "onSurface",
  padding: { base: "4", sm: "6" },
  borderRadius: "extraLarge",
  borderWidth: "thin",
  borderStyle: "solid",
  borderColor: "outlineVariant",
  overflowY: "auto",
  overscrollBehavior: "contain",
});

const rowToolbarStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
});

const guaranteeBoxStyle = css({
  padding: "4",
  borderRadius: "large",
  bg: "secondaryContainer",
  color: "onSecondaryContainer",
});

function IncidentListRegion(props: {
  readonly incidents: readonly DiagnosticIncidentView[];
  readonly copiedTrace: string | null;
  readonly onCopy: (traceId: string) => void;
  readonly onRetry: () => void;
  readonly onClear: () => void;
}) {
  const { t } = useTranslation();
  return (
    <GridTrackLayout
      ariaLabel={t("diagnostic.incidents_list_aria")}
      header={
        <CollectionHeader
          title={t("diagnostic.incidents_heading")}
          count={props.incidents.length}
          actions={
            props.incidents.length > 0 ? (
              <ActionButton
                tone="secondary"
                label={t("diagnostic.clear_all")}
                dataTestId="diagnostic-clear-btn"
                onClick={props.onClear}
              />
            ) : null
          }
        />
      }
      empty={<p>{t("diagnostic.empty_incidents")}</p>}
    >
      {props.incidents.length > 0
        ? props.incidents.map((item) => (
            <IncidentCardRow
              key={item.fingerprint}
              item={item}
              copiedTrace={props.copiedTrace}
              onCopy={props.onCopy}
              onRetry={props.onRetry}
            />
          ))
        : null}
    </GridTrackLayout>
  );
}

function dispatchTraceCopy(
  traceId: string,
  customCopy: ((id: string) => void) | undefined,
): void {
  if (customCopy) {
    customCopy(traceId);
    return;
  }
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    void navigator.clipboard.writeText(traceId);
  }
}

function GuaranteeSummaryPanel(props: {
  readonly connectivityLabel: string;
  readonly pendingMutations: number;
  readonly onClose: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div>
      <header className={rowToolbarStyle}>
        <h2 id="diagnostic-center-heading">{t("diagnostic.title")}</h2>
        <ActionButton
          tone="secondary"
          label={t("diagnostic.close")}
          dataTestId="diagnostic-close-btn"
          onClick={props.onClose}
        />
      </header>
      <aside className={guaranteeBoxStyle} data-testid="local-data-guarantee">
        <p>{t("diagnostic.data_guarantee")}</p>
        <small>
          {t("diagnostic.outbox_summary", {
            connectivity: props.connectivityLabel,
            count: props.pendingMutations,
          })}
        </small>
      </aside>
    </div>
  );
}

function useEscapeToClose(isOpen: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);
}

export function DiagnosticCenterDrawer(props: {
  readonly isOpen: boolean;
  readonly connectivityLabel: string;
  readonly pendingMutations: number;
  readonly incidents: readonly DiagnosticIncidentView[];
  readonly onClose: () => void;
  readonly onRetryFlush: () => void;
  readonly onClearIncidents: () => void;
  readonly onCopyTraceId?: (traceId: string) => void;
}) {
  const [copiedTrace, setCopiedTrace] = useState<string | null>(null);
  useEscapeToClose(props.isOpen, props.onClose);

  if (!props.isOpen) return null;

  const handleCopy = (traceId: string) => {
    setCopiedTrace(traceId);
    dispatchTraceCopy(traceId, props.onCopyTraceId);
  };

  return (
    <div
      className={`${backdropStyle} diagnostic-drawer-layer`}
      data-testid="diagnostic-center-backdrop"
    >
      <section
        id="diagnostic-center-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-center-heading"
        className={drawerPanelStyle}
      >
        <GuaranteeSummaryPanel
          connectivityLabel={props.connectivityLabel}
          pendingMutations={props.pendingMutations}
          onClose={props.onClose}
        />
        <IncidentListRegion
          incidents={props.incidents}
          copiedTrace={copiedTrace}
          onCopy={handleCopy}
          onRetry={props.onRetryFlush}
          onClear={props.onClearIncidents}
        />
      </section>
    </div>
  );
}
