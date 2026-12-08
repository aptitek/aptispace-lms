import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Timeline, type TimelineEntry } from "reapti";
import { ACADEMIC_YEAR_TONE } from "../../core/onboarding/role-tokens";
import {
  resolveDefaultYearIndex,
  type AcademicYearEntry,
  type CohortItem,
  type SchoolCatalogEntry,
} from "../../core/schools/catalog";
import { CohortChip } from "../atoms/CohortChip";
import { IconAddButton } from "../atoms/IconAddButton";

function YearCohortChipGroup(props: {
  readonly schoolName: string;
  readonly year: AcademicYearEntry;
  readonly selectedCohortId: string | null;
  readonly onSelectCohort: (
    cohort: CohortItem,
    year: AcademicYearEntry,
  ) => void;
  readonly onAddCohort: (year: AcademicYearEntry) => void;
}) {
  const { t } = useTranslation();
  const { schoolName, year, selectedCohortId, onSelectCohort, onAddCohort } =
    props;

  return (
    <div
      className="schools-year-cohorts"
      role="group"
      aria-label={t("schools.cohorts_group_aria", { year: year.label })}
      data-testid={`year-cohorts-${year.label}`}
    >
      {year.cohorts.map((cohort) => (
        <CohortChip
          key={cohort.id}
          cohort={cohort}
          selected={cohort.id === selectedCohortId}
          onSelect={(selected) => onSelectCohort(selected, year)}
        />
      ))}
      <IconAddButton
        ariaLabel={t("schools.add_cohort_aria", {
          year: year.label,
          school: schoolName,
        })}
        dataTestId={`add-cohort-btn-${year.label}`}
        onClick={() => onAddCohort(year)}
      />
    </div>
  );
}

function buildTimelineEntry(
  schoolName: string,
  year: AcademicYearEntry,
  selectedCohortId: string | null,
  handlers: {
    readonly isLast: boolean;
    readonly onSelectCohort: (cohort: CohortItem, year: AcademicYearEntry) => void;
    readonly onAddCohort: (year: AcademicYearEntry) => void;
  },
): TimelineEntry {
  return {
    id: year.id,
    label: year.startYear,
    ...(handlers.isLast ? { endLabel: year.endYear } : {}),
    tone: ACADEMIC_YEAR_TONE,
    icon: year.isCurrent ? "school" : "calendar_month",
    children: (
      <YearCohortChipGroup
        schoolName={schoolName}
        year={year}
        selectedCohortId={selectedCohortId}
        onSelectCohort={handlers.onSelectCohort}
        onAddCohort={handlers.onAddCohort}
      />
    ),
  };
}

export function SchoolCohortTimeline(props: {
  readonly school: SchoolCatalogEntry;
  readonly selectedCohortId: string | null;
  readonly orientation: "horizontal" | "vertical";
  readonly onSelectCohort: (
    cohort: CohortItem,
    year: AcademicYearEntry,
  ) => void;
  readonly onAddCohort: (year: AcademicYearEntry) => void;
}) {
  const { t, i18n } = useTranslation();
  const { school, selectedCohortId, orientation, onSelectCohort, onAddCohort } =
    props;

  const initialIndex = useMemo(
    () => resolveDefaultYearIndex(school.academicYears),
    [school.academicYears],
  );

  const entries = useMemo<readonly TimelineEntry[]>(
    () =>
      school.academicYears.map((year, idx) =>
        buildTimelineEntry(school.name, year, selectedCohortId, {
          isLast: idx === school.academicYears.length - 1,
          onSelectCohort,
          onAddCohort,
        }),
      ),
    [onAddCohort, onSelectCohort, school.academicYears, school.name, selectedCohortId],
  );

  return (
    <Timeline
      key={`${school.id}-${orientation}`}
      entries={entries}
      orientation={orientation}
      variant={orientation === "vertical" ? "compact" : "default"}
      interaction="interactive"
      scrollMode="free"
      labelPlacement="between"
      initialIndex={initialIndex}
      locale={i18n.language}
      ariaLabel={t("schools.timeline_aria", { school: school.name })}
      className="schools-academic-timeline"
      dataTestId="schools-cohort-timeline"
    />
  );
}
