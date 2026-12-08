export interface CohortItem {
  readonly id: string;
  readonly name: string;
  readonly diploma: string;
  readonly year?: number;
  readonly tags: readonly string[];
}

export interface AcademicYearEntry {
  readonly id: string;
  readonly label: string;
  readonly startYear: string;
  readonly endYear: string;
  readonly isCurrent: boolean;
  readonly cohorts: readonly CohortItem[];
}

export interface SchoolCatalogEntry {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly logoUrl?: string;
  readonly academicYears: readonly AcademicYearEntry[];
}

export const DEV_SCHOOLS_CATALOG: readonly SchoolCatalogEntry[] = [
  {
    id: "school-aptitek",
    name: "Aptitek",
    slug: "aptitek",
    logoUrl: "/aptitek-logo.svg",
    academicYears: [
      {
        id: "aptitek-2025-2026",
        label: "2025-2026",
        startYear: "2025",
        endYear: "2026",
        isCurrent: false,
        cohorts: [
          { id: "apt-25-b3", name: "B3 Full-Stack", diploma: "B", year: 3, tags: ["Full-Stack"] },
          { id: "apt-25-m1", name: "M1 AI Systems", diploma: "M", year: 1, tags: ["AI", "Sys"] },
        ],
      },
      {
        id: "aptitek-2026-2027",
        label: "2026-2027",
        startYear: "2026",
        endYear: "2027",
        isCurrent: true,
        cohorts: [
          { id: "apt-26-m1", name: "M1 IA & Dev", diploma: "M", year: 1, tags: ["IA", "Dev"] },
          { id: "apt-26-m2", name: "M2 Cloud Edge", diploma: "M", year: 2, tags: ["Cloud", "Edge"] },
          { id: "apt-26-b3", name: "B3 Cyber Ops", diploma: "B", year: 3, tags: ["Cyber"] },
        ],
      },
      {
        id: "aptitek-2027-2028",
        label: "2027-2028",
        startYear: "2027",
        endYear: "2028",
        isCurrent: false,
        cohorts: [
          { id: "apt-27-m2", name: "M2 IA & Dev", diploma: "M", year: 2, tags: ["IA", "Dev"] },
          { id: "apt-27-b1", name: "B1 Core CS", diploma: "B", year: 1, tags: ["CS"] },
        ],
      },
    ],
  },
  {
    id: "school-nova-tech",
    name: "Nova Tech Institute",
    slug: "nova-tech",
    academicYears: [
      {
        id: "nova-2025-2026",
        label: "2025-2026",
        startYear: "2025",
        endYear: "2026",
        isCurrent: false,
        cohorts: [
          { id: "nova-25-l3", name: "L3 Data Science", diploma: "L", year: 3, tags: ["Data"] },
        ],
      },
      {
        id: "nova-2026-2027",
        label: "2026-2027",
        startYear: "2026",
        endYear: "2027",
        isCurrent: true,
        cohorts: [
          { id: "nova-26-m1", name: "M1 Distributed Web", diploma: "M", year: 1, tags: ["Web", "Edge"] },
          { id: "nova-26-m2", name: "M2 ML Engineering", diploma: "M", year: 2, tags: ["ML"] },
        ],
      },
      {
        id: "nova-2027-2028",
        label: "2027-2028",
        startYear: "2027",
        endYear: "2028",
        isCurrent: false,
        cohorts: [
          { id: "nova-27-m2", name: "M2 Distributed Web", diploma: "M", year: 2, tags: ["Web"] },
        ],
      },
    ],
  },
  {
    id: "school-helios-digital",
    name: "Helios Digital",
    slug: "helios-digital",
    academicYears: [
      {
        id: "helios-2026-2027",
        label: "2026-2027",
        startYear: "2026",
        endYear: "2027",
        isCurrent: true,
        cohorts: [
          { id: "hel-26-ux", name: "B3 Design Systems", diploma: "B", year: 3, tags: ["UX", "UI"] },
          { id: "hel-26-fe", name: "M1 Creative Dev", diploma: "M", year: 1, tags: ["Front"] },
        ],
      },
      {
        id: "helios-2027-2028",
        label: "2027-2028",
        startYear: "2027",
        endYear: "2028",
        isCurrent: false,
        cohorts: [
          { id: "hel-27-fe", name: "M2 Creative Dev", diploma: "M", year: 2, tags: ["Front"] },
        ],
      },
    ],
  },
  {
    id: "school-orion-eng",
    name: "Orion Engineering",
    slug: "orion-engineering",
    academicYears: [
      {
        id: "orion-2025-2026",
        label: "2025-2026",
        startYear: "2025",
        endYear: "2026",
        isCurrent: false,
        cohorts: [
          { id: "ori-25-emb", name: "I2 Embedded Rust", diploma: "I", year: 2, tags: ["Rust"] },
        ],
      },
      {
        id: "orion-2026-2027",
        label: "2026-2027",
        startYear: "2026",
        endYear: "2027",
        isCurrent: true,
        cohorts: [
          { id: "ori-26-aero", name: "I3 Orbital Systems", diploma: "I", year: 3, tags: ["Orbital"] },
          { id: "ori-26-sec", name: "I3 Zero-Trust", diploma: "I", year: 3, tags: ["Sec"] },
        ],
      },
    ],
  },
];

export function findSchoolById(
  schools: readonly SchoolCatalogEntry[],
  schoolId: string | null,
): SchoolCatalogEntry | undefined {
  if (!schoolId) return undefined;
  return schools.find((school) => school.id === schoolId);
}

export function findCohortInSchool(
  school: SchoolCatalogEntry | undefined,
  cohortId: string | null,
): { readonly year: AcademicYearEntry; readonly cohort: CohortItem } | undefined {
  if (!school || !cohortId) return undefined;
  for (const year of school.academicYears) {
    const cohort = year.cohorts.find((entry) => entry.id === cohortId);
    if (cohort) {
      return { year, cohort };
    }
  }
  return undefined;
}

export function resolveDefaultYearIndex(
  years: readonly AcademicYearEntry[],
): number {
  const currentIdx = years.findIndex((year) => year.isCurrent);
  return currentIdx >= 0 ? currentIdx : 0;
}
