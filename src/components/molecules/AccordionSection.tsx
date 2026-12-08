import type { ReactNode } from "react";
import { Icon } from "reapti";

function AccordionHeaderButton(props: {
  readonly headerId: string;
  readonly panelId: string;
  readonly tid: string;
  readonly title: string;
  readonly summary?: string | undefined;
  readonly count?: number | undefined;
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}) {
  return (
    <h2 className="schools-accordion-heading">
      <button
        type="button"
        id={props.headerId}
        className="schools-accordion-trigger"
        aria-expanded={props.isOpen}
        aria-controls={props.panelId}
        data-testid={`${props.tid}-trigger`}
        onClick={props.onToggle}
      >
        <span className="schools-accordion-title-group">
          <span className="schools-accordion-title">{props.title}</span>
          {props.count !== undefined ? (
            <span className="schools-accordion-count">{props.count}</span>
          ) : null}
        </span>
        <span className="schools-accordion-meta">
          {props.summary ? (
            <span
              className="schools-accordion-summary"
              data-testid={`${props.tid}-summary`}
            >
              {props.summary}
            </span>
          ) : null}
          <span className="schools-accordion-chevron" aria-hidden="true">
            <Icon name="expand_more" opticalSize={24} />
          </span>
        </span>
      </button>
    </h2>
  );
}

export function AccordionSection(props: {
  readonly id: string;
  readonly title: string;
  readonly summary?: string;
  readonly count?: number;
  readonly isOpen: boolean;
  readonly onToggle: () => void;
  readonly children: ReactNode;
  readonly dataTestId?: string;
}) {
  const headerId = `${props.id}-header`;
  const panelId = `${props.id}-panel`;
  const tid = props.dataTestId ?? `accordion-${props.id}`;

  return (
    <section
      className="schools-accordion-item"
      data-open={String(props.isOpen)}
      data-testid={tid}
    >
      <AccordionHeaderButton
        headerId={headerId}
        panelId={panelId}
        tid={tid}
        title={props.title}
        summary={props.summary}
        count={props.count}
        isOpen={props.isOpen}
        onToggle={props.onToggle}
      />
      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        className="schools-accordion-panel"
        hidden={!props.isOpen}
        data-testid={`${tid}-panel`}
      >
        <div className="schools-accordion-body">{props.children}</div>
      </div>
    </section>
  );
}
