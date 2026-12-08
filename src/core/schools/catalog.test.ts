import { describe, expect, test } from "vitest";
import {
  DEV_SCHOOLS_CATALOG,
  findCohortInSchool,
  findSchoolById,
  resolveDefaultYearIndex,
} from "./catalog";

describe("schools dev catalog", () => {
  test("provides schools with both logo and name fallback plus academic year bounds", () => {
    expect(DEV_SCHOOLS_CATALOG.length).toBeGreaterThanOrEqual(3);
    expect(DEV_SCHOOLS_CATALOG.some((s) => Boolean(s.logoUrl))).toBe(true);
    expect(DEV_SCHOOLS_CATALOG.some((s) => !s.logoUrl)).toBe(true);
    for (const school of DEV_SCHOOLS_CATALOG) {
      expect(school.academicYears.length).toBeGreaterThan(0);
      for (const year of school.academicYears) {
        expect(year.startYear.length).toBe(4);
        expect(year.endYear.length).toBe(4);
      }
    }
  });

  test("finds schools and cohorts by id and resolves current academic year index", () => {
    const aptitek = findSchoolById(DEV_SCHOOLS_CATALOG, "school-aptitek");
    expect(aptitek?.name).toBe("Aptitek");
    expect(findSchoolById(DEV_SCHOOLS_CATALOG, null)).toBeUndefined();
    expect(findSchoolById(DEV_SCHOOLS_CATALOG, "unknown")).toBeUndefined();

    const foundCohort = findCohortInSchool(aptitek, "apt-26-m1");
    expect(foundCohort?.cohort.name).toBe("M1 IA & Dev");
    expect(foundCohort?.cohort.diploma).toBe("M");
    expect(foundCohort?.year.label).toBe("2026-2027");
    expect(findCohortInSchool(aptitek, "missing")).toBeUndefined();
    expect(findCohortInSchool(undefined, "apt-26-m1")).toBeUndefined();

    expect(resolveDefaultYearIndex(aptitek?.academicYears ?? [])).toBe(1);
    expect(resolveDefaultYearIndex([])).toBe(0);
  });
});
