import type {
  AvatarShape,
  AvatarTone,
  SplitChipShape,
  SplitChipTone,
} from "reapti";
import type { OnboardingRole } from "./profile";

type RoleVisualToken = {
  readonly role: OnboardingRole;
  readonly shape: AvatarShape;
  readonly chipShape: SplitChipShape;
  readonly avatarTone: AvatarTone;
  readonly chipTone: SplitChipTone;
  readonly icon: string;
};

const ROLE_VISUAL_TOKENS: Readonly<Record<OnboardingRole, RoleVisualToken>> = {
  student: {
    role: "student",
    shape: "pill",
    chipShape: "asymmetric",
    avatarTone: "primary",
    chipTone: "primary",
    icon: "school",
  },
  instructor: {
    role: "instructor",
    shape: "ghost-ish",
    chipShape: "arch",
    avatarTone: "secondary",
    chipTone: "secondary",
    icon: "badge",
  },
  admin: {
    role: "admin",
    shape: "9-sided-cookie",
    chipShape: "bun",
    avatarTone: "tertiary",
    chipTone: "tertiary",
    icon: "shield_person",
  },
};

export function normalizeRole(role?: string | null): OnboardingRole {
  const norm = (role ?? "").toLowerCase().trim();
  if (norm === "admin" || norm === "administrator") return "admin";
  if (
    norm === "instructor" ||
    norm === "teacher" ||
    norm === "editingteacher" ||
    norm === "faculty"
  ) {
    return "instructor";
  }
  return "student";
}

const DIPLOMA_TONE_MAP: Readonly<Record<string, SplitChipTone>> = {
  B: "secondary",
  BACHELOR: "secondary",
  BTS: "info",
  BUT: "info",
  L: "info",
  LICENCE: "info",
  M: "tertiary",
  MASTER: "tertiary",
  D: "error",
  DOCTORAT: "error",
  PHD: "error",
};

export function resolveRoleVisualToken(
  role?: string | null,
): RoleVisualToken {
  return ROLE_VISUAL_TOKENS[normalizeRole(role)];
}

export const ACADEMIC_YEAR_TONE = "primary" as const;

export function resolveCohortDiplomaTone(diploma: string): SplitChipTone {
  const key = diploma.trim().toUpperCase();
  return DIPLOMA_TONE_MAP[key] ?? "primary";
}
