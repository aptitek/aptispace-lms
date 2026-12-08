import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  findCohortInSchool,
  findSchoolById,
  type AcademicYearEntry,
  type CohortItem,
  type SchoolCatalogEntry,
} from "../../core/schools/catalog";

export interface SchoolsToastPayload {
  readonly id: string;
  readonly message: string;
}

export function useTimelineOrientation(): "horizontal" | "vertical" {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return isMobile ? "vertical" : "horizontal";
}

function useSchoolsToastCallbacks(
  schoolName: string,
  onNotify?: (toast: SchoolsToastPayload) => void,
) {
  const { t } = useTranslation();

  const notifySchool = useCallback(
    (name: string) => {
      onNotify?.({
        id: "school-selected",
        message: t("toasts.school_selected", { name }),
      });
    },
    [onNotify, t],
  );

  const notifyCohort = useCallback(
    (cohort: CohortItem) => {
      onNotify?.({
        id: "cohort-selected",
        message: t("toasts.cohort_selected", {
          cohort: cohort.name,
          school: schoolName,
        }),
      });
    },
    [onNotify, schoolName, t],
  );

  const notifyAddSchool = useCallback(() => {
    onNotify?.({ id: "add-school", message: t("toasts.add_school_dev") });
  }, [onNotify, t]);

  const notifyAddCohort = useCallback(
    (year: AcademicYearEntry) => {
      onNotify?.({
        id: "add-cohort",
        message: t("toasts.add_cohort_dev", {
          year: year.label,
          school: schoolName,
        }),
      });
    },
    [onNotify, schoolName, t],
  );

  return { notifySchool, notifyCohort, notifyAddSchool, notifyAddCohort };
}

export function useSchoolsDirectoryState(
  schools: readonly SchoolCatalogEntry[],
  onNotify?: (toast: SchoolsToastPayload) => void,
) {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(
    schools[0]?.id ?? null,
  );
  const [selectedCohortId, setSelectedCohortId] = useState<string | null>(null);
  const [isSchoolsOpen, setIsSchoolsOpen] = useState(true);
  const [isTimelineOpen, setIsTimelineOpen] = useState(true);

  const selectedSchool = useMemo(
    () => findSchoolById(schools, selectedSchoolId),
    [schools, selectedSchoolId],
  );
  const selectedCohortMatch = useMemo(
    () => findCohortInSchool(selectedSchool, selectedCohortId),
    [selectedCohortId, selectedSchool],
  );
  const toasts = useSchoolsToastCallbacks(selectedSchool?.name ?? "", onNotify);

  const handleSelectSchool = useCallback(
    (school: SchoolCatalogEntry) => {
      setSelectedSchoolId(school.id);
      setSelectedCohortId(null);
      setIsTimelineOpen(true);
      toasts.notifySchool(school.name);
    },
    [toasts],
  );

  const handleSelectCohort = useCallback(
    (cohort: CohortItem, _year: AcademicYearEntry) => {
      setSelectedCohortId(cohort.id);
      toasts.notifyCohort(cohort);
    },
    [toasts],
  );

  return {
    selectedSchool,
    selectedSchoolId,
    selectedCohortId,
    selectedCohortMatch,
    isSchoolsOpen,
    isTimelineOpen,
    toggleSchools: () => setIsSchoolsOpen((open) => !open),
    toggleTimeline: () => setIsTimelineOpen((open) => !open),
    handleSelectSchool,
    handleSelectCohort,
    handleAddSchool: toasts.notifyAddSchool,
    handleAddCohort: toasts.notifyAddCohort,
  };
}
