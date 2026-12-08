import {
  cleanDomainName,
  DEFAULT_EMAIL_DOMAIN,
  DEFAULT_USERNAME_PATTERN,
  validateFixedDomainEmail,
} from "./email-format";
import type { Td1MrzData } from "./icao9303";

export type OnboardingRole = "student" | "instructor" | "admin";
export type RequiredFieldKey = "firstName" | "familyName" | "email";
type RequirementStatus = "complete" | "pending";

export interface CohortConfig {
  readonly diploma?: string;
  readonly year?: number;
  readonly tags?: readonly string[];
  readonly name?: string;
}

interface SchoolConfig {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly logoUrl: string;
  readonly emailDomain: string;
  readonly usernamePattern: string;
  readonly cohortYear: string;
  readonly defaultCohort: CohortConfig;
}

export interface OnboardingProfile {
  readonly firstName: string;
  readonly familyName: string;
  readonly email: string;
  readonly avatarUrl: string;
  readonly role: OnboardingRole;
  readonly githubUsername?: string;
}

interface RequirementCheckItem {
  readonly key: RequiredFieldKey;
  readonly status: RequirementStatus;
}

export interface OnboardingProgress {
  readonly items: readonly RequirementCheckItem[];
  readonly completedCount: number;
  readonly totalCount: number;
  readonly missingKeys: readonly RequiredFieldKey[];
  readonly isComplete: boolean;
}

export const DEV_ONBOARDING_SCHOOL: SchoolConfig = {
  id: "school-aptitek",
  name: "Aptitek",
  slug: "aptitek",
  logoUrl: "/aptitek-logo.svg",
  emailDomain: DEFAULT_EMAIL_DOMAIN,
  usernamePattern: DEFAULT_USERNAME_PATTERN,
  cohortYear: "2026-2027",
  defaultCohort: {
    diploma: "M",
    year: 1,
    tags: ["IA", "Dev"],
  },
};

export const DEV_ONBOARDING_PROFILE: OnboardingProfile = {
  firstName: "",
  familyName: "",
  email: "",
  avatarUrl: "",
  role: "student",
  githubUsername: "dev-cadet",
};

export const DEV_TEACHER_ONBOARDING_PROFILE: OnboardingProfile = {
  firstName: "",
  familyName: "",
  email: "",
  avatarUrl: "",
  role: "instructor",
  githubUsername: "dev-instructor",
};

export const DEV_APTITEK_ADMIN_PROFILE: OnboardingProfile = {
  firstName: "Aptitek",
  familyName: "DEV",
  email: "dev@aptitek.io",
  avatarUrl: "",
  role: "admin",
  githubUsername: "aptitek-dev",
};

export function resolveOnboardingRole(param: string | null): OnboardingRole {
  if (param === "instructor" || param === "teacher") return "instructor";
  if (param === "admin") return "admin";
  return "student";
}

export function extractEmailPrefix(email?: string): string {
  if (!email) return "";
  const atIndex = email.indexOf("@");
  return atIndex >= 0 ? email.slice(0, atIndex) : email;
}

export function composeOnboardingEmail(
  prefixOrEmail: string,
  emailDomain?: string,
): string {
  const cleanDomain = cleanDomainName(emailDomain);
  const trimmed = prefixOrEmail.trim();
  if (!trimmed) return "";
  if (!cleanDomain) return trimmed;
  const local = extractEmailPrefix(trimmed).trim();
  return local ? `${local}@${cleanDomain}` : "";
}

export function buildOnboardingMrzData(input: {
  readonly schoolId?: string;
  readonly userId?: number | string;
  readonly firstName?: string;
  readonly familyName?: string;
}): Td1MrzData {
  const issuingState = (input.schoolId ?? "APT").slice(0, 3).toUpperCase();
  return {
    documentCode: "I",
    issuingState,
    documentNumber: String(input.userId ?? 942).padStart(4, "0"),
    birthDate: "000101",
    sex: "X",
    expiryDate: "300828",
    nationality: "APT",
    surname: (input.familyName || "CADET").trim().toUpperCase(),
    givenNames: (input.firstName || "STUDENT").trim().toUpperCase(),
  };
}

export function evaluateOnboardingProgress(
  profile: OnboardingProfile,
  emailDomain?: string,
): OnboardingProgress {
  const firstComplete = profile.firstName.trim().length > 0;
  const familyComplete = profile.familyName.trim().length > 0;
  const emailComplete = validateFixedDomainEmail(
    profile.email,
    emailDomain || undefined,
  ).isValid;

  const items: readonly RequirementCheckItem[] = [
    { key: "firstName", status: firstComplete ? "complete" : "pending" },
    { key: "familyName", status: familyComplete ? "complete" : "pending" },
    { key: "email", status: emailComplete ? "complete" : "pending" },
  ];

  const missingKeys = items
    .filter((item) => item.status === "pending")
    .map((item) => item.key);
  const completedCount = items.length - missingKeys.length;

  return {
    items,
    completedCount,
    totalCount: items.length,
    missingKeys,
    isComplete: missingKeys.length === 0,
  };
}
