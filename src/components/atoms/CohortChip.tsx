import { Icon } from "reapti";
import type { CohortItem } from "../../core/schools/catalog";

export function CohortChip(props: {
  readonly cohort: CohortItem;
  readonly selected: boolean;
  readonly onSelect: (cohort: CohortItem) => void;
}) {
  const { cohort, selected, onSelect } = props;

  return (
    <button
      type="button"
      className="schools-cohort-chip"
      aria-pressed={selected}
      data-selected={String(selected)}
      data-testid={`cohort-chip-${cohort.id}`}
      onClick={() => onSelect(cohort)}
    >
      {selected ? <Icon name="check" opticalSize={20} /> : null}
      <span className="schools-cohort-chip-name">{cohort.name}</span>
      <span className="schools-cohort-chip-code">{cohort.code}</span>
    </button>
  );
}
