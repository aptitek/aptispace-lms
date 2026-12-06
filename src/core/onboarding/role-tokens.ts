import type { AvatarShape, AvatarTone, SplitChipTone } from "reapti";
import type { OnboardingRole } from "./profile";

type RoleVisualToken = {
  readonly role: OnboardingRole;
  readonly shape: AvatarShape;
  readonly avatarTone: AvatarTone;
  readonly chipTone: SplitChipTone;
  readonly icon: string;
};

const ROLE_VISUAL_TOKENS: Readonly<Record<OnboardingRole, RoleVisualToken>> = {
  student: {
    role: "student",
    shape: "circle",
    avatarTone: "primary",
    chipTone: "primary",
    icon: "school",
  },
  instructor: {
    role: "instructor",
    shape: "square",
    avatarTone: "secondary",
    chipTone: "secondary",
    icon: "badge",
  },
  admin: {
    role: "admin",
    shape: "hexagon",
    avatarTone: "tertiary",
    chipTone: "tertiary",
    icon: "shield_person",
  },
};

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

export function resolveRoleVisualToken(role: OnboardingRole): RoleVisualToken {
  return ROLE_VISUAL_TOKENS[role];
}

export function resolveCohortDiplomaTone(diploma: string): SplitChipTone {
  const key = diploma.trim().toUpperCase();
  return DIPLOMA_TONE_MAP[key] ?? "primary";
}
