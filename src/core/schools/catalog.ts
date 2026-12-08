export interface CohortItem {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly memberCount: number;
}

export interface AcademicYearEntry {
  readonly id: string;
  readonly label: string;
  readonly isCurrent: boolean;
  readonly cohorts: readonly CohortItem[];
}

export interface SchoolCatalogEntry {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly city: string;
  readonly logoUrl?: string;
  readonly academicYears: readonly AcademicYearEntry[];
}

export const DEV_SCHOOLS_CATALOG: readonly SchoolCatalogEntry[] = [
  {
    id: "school-aptitek",
    name: "Aptitek",
    slug: "aptitek",
    city: "Paris",
    logoUrl: "/aptitek-logo.svg",
    academicYears: [
      {
        id: "aptitek-2025-2026",
        label: "2025-2026",
        isCurrent: false,
        cohorts: [
          { id: "apt-25-b3", name: "B3 Full-Stack", code: "B3-FS", memberCount: 28 },
          { id: "apt-25-m1", name: "M1 AI Systems", code: "M1-AI", memberCount: 24 },
        ],
      },
      {
        id: "aptitek-2026-2027",
        label: "2026-2027",
        isCurrent: true,
        cohorts: [
          { id: "apt-26-m1", name: "M1 IA & Dev", code: "M1-IAD", memberCount: 32 },
          { id: "apt-26-m2", name: "M2 Cloud Edge", code: "M2-CE", memberCount: 26 },
          { id: "apt-26-b3", name: "B3 Cyber Ops", code: "B3-CYB", memberCount: 30 },
        ],
      },
      {
        id: "aptitek-2027-2028",
        label: "2027-2028",
        isCurrent: false,
        cohorts: [
          { id: "apt-27-m2", name: "M2 IA & Dev", code: "M2-IAD", memberCount: 32 },
          { id: "apt-27-b1", name: "B1 Core CS", code: "B1-CS", memberCount: 40 },
        ],
      },
    ],
  },
  {
    id: "school-nova-tech",
    name: "Nova Tech Institute",
    slug: "nova-tech",
    city: "Lyon",
    academicYears: [
      {
        id: "nova-2025-2026",
        label: "2025-2026",
        isCurrent: false,
        cohorts: [
          { id: "nova-25-l3", name: "L3 Data Science", code: "L3-DS", memberCount: 22 },
        ],
      },
      {
        id: "nova-2026-2027",
        label: "2026-2027",
        isCurrent: true,
        cohorts: [
          { id: "nova-26-m1", name: "M1 Distributed Web", code: "M1-DW", memberCount: 29 },
          { id: "nova-26-m2", name: "M2 ML Engineering", code: "M2-ML", memberCount: 21 },
        ],
      },
      {
        id: "nova-2027-2028",
        label: "2027-2028",
        isCurrent: false,
        cohorts: [
          { id: "nova-27-m2", name: "M2 Distributed Web", code: "M2-DW", memberCount: 29 },
        ],
      },
    ],
  },
  {
    id: "school-helios-digital",
    name: "Helios Digital",
    slug: "helios-digital",
    city: "Bordeaux",
    academicYears: [
      {
        id: "helios-2026-2027",
        label: "2026-2027",
        isCurrent: true,
        cohorts: [
          { id: "hel-26-ux", name: "B3 Design Systems", code: "B3-UX", memberCount: 19 },
          { id: "hel-26-fe", name: "M1 Creative Dev", code: "M1-CD", memberCount: 25 },
        ],
      },
      {
        id: "helios-2027-2028",
        label: "2027-2028",
        isCurrent: false,
        cohorts: [
          { id: "hel-27-fe", name: "M2 Creative Dev", code: "M2-CD", memberCount: 25 },
        ],
      },
    ],
  },
  {
    id: "school-orion-eng",
    name: "Orion Engineering",
    slug: "orion-engineering",
    city: "Toulouse",
    academicYears: [
      {
        id: "orion-2025-2026",
        label: "2025-2026",
        isCurrent: false,
        cohorts: [
          { id: "ori-25-emb", name: "ING2 Embedded Rust", code: "I2-RS", memberCount: 27 },
        ],
      },
      {
        id: "orion-2026-2027",
        label: "2026-2027",
        isCurrent: true,
        cohorts: [
          { id: "ori-26-aero", name: "ING3 Orbital Systems", code: "I3-ORB", memberCount: 18 },
          { id: "ori-26-sec", name: "ING3 Zero-Trust", code: "I3-ZT", memberCount: 24 },
        ],
      },
    ],
  },
];

export function resolveSchoolInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (words.length === 0) return "?";
  if (words.length === 1) {
    return (words[0] ?? "").slice(0, 2).toUpperCase();
  }
  const first = words[0]?.[0] ?? "";
  const second = words[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
}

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
