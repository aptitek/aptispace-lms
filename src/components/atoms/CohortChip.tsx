import { useTranslation } from "react-i18next";
import { SplitChip, type SplitChipSegment } from "reapti";
import { resolveCohortDiplomaTone } from "../../core/onboarding/role-tokens";
import type { CohortItem } from "../../core/schools/catalog";

function buildCohortSegments(
  cohort: CohortItem,
  selected: boolean,
): readonly SplitChipSegment[] {
  const levelLabel =
    cohort.year !== undefined ? `${cohort.diploma}${cohort.year}` : cohort.diploma;
  const levelSegment: SplitChipSegment = {
    id: "level",
    label: levelLabel,
    tone: resolveCohortDiplomaTone(cohort.diploma),
    ...(selected ? { icon: "check" } : {}),
  };
  const tagSegments: SplitChipSegment[] = cohort.tags.map((tag) => ({
    id: `tag-${tag.toLowerCase()}`,
    label: tag,
    tone: "surface",
  }));
  return [levelSegment, ...tagSegments];
}

export function CohortChip(props: {
  readonly cohort: CohortItem;
  readonly selected: boolean;
  readonly onSelect: (cohort: CohortItem) => void;
}) {
  const { i18n } = useTranslation();
  const { cohort, selected, onSelect } = props;
  const segments = buildCohortSegments(cohort, selected);

  return (
    <button
      type="button"
      className="schools-cohort-chip"
      aria-label={cohort.name}
      aria-pressed={selected}
      data-selected={String(selected)}
      data-testid={`cohort-chip-${cohort.id}`}
      onClick={() => onSelect(cohort)}
    >
      <SplitChip
        segments={segments}
        shape="pill"
        variant="filled"
        size="md"
        separator="divider"
        locale={i18n.language}
      />
    </button>
  );
}
