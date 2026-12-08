import { useTranslation } from "react-i18next";
import { Badge } from "reapti";
import type {
  AcademicYearEntry,
  CohortItem,
  SchoolCatalogEntry,
} from "../../core/schools/catalog";
import { AccordionSection } from "../molecules/AccordionSection";
import { SchoolCohortTimeline } from "../molecules/SchoolCohortTimeline";
import { SchoolHorizontalGrid } from "../molecules/SchoolHorizontalGrid";
import {
  useSchoolsDirectoryState,
  useTimelineOrientation,
  type SchoolsToastPayload,
} from "./use-schools-directory";

export type { SchoolsToastPayload };

function WorkspaceHeader() {
  const { t } = useTranslation();
  return (
    <header className="schools-header">
      <div className="schools-header-copy">
        <h1 className="schools-title">{t("schools.title")}</h1>
        <p className="schools-subtitle">{t("schools.subtitle")}</p>
      </div>
      <Badge tone="tertiary" size="medium" testId="schools-admin-dev-badge">
        {t("schools.admin_dev_badge")}
      </Badge>
    </header>
  );
}

function TimelineSectionBody(props: {
  readonly selectedSchool: SchoolCatalogEntry | undefined;
  readonly selectedCohortId: string | null;
  readonly orientation: "horizontal" | "vertical";
  readonly onSelectCohort: (
    cohort: CohortItem,
    year: AcademicYearEntry,
  ) => void;
  readonly onAddCohort: (year: AcademicYearEntry) => void;
}) {
  const { t } = useTranslation();
  if (!props.selectedSchool) {
    return (
      <p className="schools-empty-prompt">
        {t("schools.empty_school_prompt")}
      </p>
    );
  }
  return (
    <SchoolCohortTimeline
      school={props.selectedSchool}
      selectedCohortId={props.selectedCohortId}
      orientation={props.orientation}
      onSelectCohort={props.onSelectCohort}
      onAddCohort={props.onAddCohort}
    />
  );
}

function resolveTimelineSummary(
  schoolName: string | undefined,
  cohortName: string | undefined,
): string | undefined {
  if (!schoolName) return undefined;
  return cohortName ? `${schoolName} · ${cohortName}` : schoolName;
}

function SchoolsFilterPanel(props: {
  readonly schools: readonly SchoolCatalogEntry[];
  readonly selectedSchoolId: string | null;
  readonly summary: string | undefined;
  readonly isOpen: boolean;
  readonly onToggle: () => void;
  readonly onSelectSchool: (school: SchoolCatalogEntry) => void;
  readonly onAddSchool: () => void;
}) {
  const { t } = useTranslation();
  return (
    <AccordionSection
      id="schools-filter"
      title={t("schools.filter_section_title")}
      count={props.schools.length}
      {...(props.summary ? { summary: props.summary } : {})}
      isOpen={props.isOpen}
      onToggle={props.onToggle}
      dataTestId="accordion-schools-filter"
    >
      <SchoolHorizontalGrid
        schools={props.schools}
        selectedSchoolId={props.selectedSchoolId}
        onSelectSchool={props.onSelectSchool}
        onAddSchool={props.onAddSchool}
      />
    </AccordionSection>
  );
}

export function SchoolsDirectoryWorkspace(props: {
  readonly schools: readonly SchoolCatalogEntry[];
  readonly onNotify?: (toast: SchoolsToastPayload) => void;
}) {
  const { t } = useTranslation();
  const orientation = useTimelineOrientation();
  const state = useSchoolsDirectoryState(props.schools, props.onNotify);
  const schoolSummary = state.selectedSchool?.name;
  const timelineSummary = resolveTimelineSummary(
    schoolSummary,
    state.selectedCohortMatch?.cohort.name,
  );
  const yearCount = state.selectedSchool?.academicYears.length;

  return (
    <div className="schools-workspace" data-testid="schools-workspace">
      <WorkspaceHeader />
      <div className="schools-accordion" data-testid="schools-accordion">
        <SchoolsFilterPanel
          schools={props.schools}
          selectedSchoolId={state.selectedSchoolId}
          summary={schoolSummary}
          isOpen={state.isSchoolsOpen}
          onToggle={state.toggleSchools}
          onSelectSchool={state.handleSelectSchool}
          onAddSchool={state.handleAddSchool}
        />
        <AccordionSection
          id="schools-timeline"
          title={t("schools.timeline_section_title")}
          {...(yearCount !== undefined ? { count: yearCount } : {})}
          {...(timelineSummary ? { summary: timelineSummary } : {})}
          isOpen={state.isTimelineOpen}
          onToggle={state.toggleTimeline}
          dataTestId="accordion-schools-timeline"
        >
          <TimelineSectionBody
            selectedSchool={state.selectedSchool}
            selectedCohortId={state.selectedCohortId}
            orientation={orientation}
            onSelectCohort={state.handleSelectCohort}
            onAddCohort={state.handleAddCohort}
          />
        </AccordionSection>
      </div>
    </div>
  );
}
