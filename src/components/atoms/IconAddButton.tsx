import { Icon } from "reapti";

export function IconAddButton(props: {
  readonly ariaLabel: string;
  readonly onClick: () => void;
  readonly dataTestId?: string;
}) {
  return (
    <button
      type="button"
      className="schools-icon-add-btn"
      aria-label={props.ariaLabel}
      data-testid={props.dataTestId ?? "icon-add-btn"}
      onClick={props.onClick}
    >
      <Icon name="add" opticalSize={24} />
    </button>
  );
}
