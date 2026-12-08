import { useTranslation } from "react-i18next";
import {
  SplitChip,
  type SplitChipSegment,
  type SplitChipSize,
} from "reapti";
import type {
  CohortConfig,
  OnboardingRole,
} from "../../core/onboarding/profile";
import {
  ACADEMIC_YEAR_TONE,
  resolveCohortDiplomaTone,
} from "../../core/onboarding/role-tokens";

type IdentityCardHeaderProps = {
  readonly institutionName: string;
  readonly schoolLogoUrl?: string;
  readonly role: OnboardingRole;
  readonly cohort?: CohortConfig;
  readonly year?: string;
  readonly chipSize?: SplitChipSize;
  readonly dataTestId?: string;
};

function buildCohortSegments(
  cohort?: CohortConfig,
  year?: string,
): readonly SplitChipSegment[] {
  const segments: SplitChipSegment[] = [];
  if (cohort?.diploma) {
    const levelLabel =
      cohort.year !== undefined
        ? `${cohort.diploma}${cohort.year}`
        : cohort.diploma;
    segments.push({
      id: "level",
      label: levelLabel,
      tone: resolveCohortDiplomaTone(cohort.diploma),
    });
  } else if (cohort?.year !== undefined) {
    segments.push({
      id: "cohort-year",
      label: String(cohort.year),
      tone: "primary",
    });
  }
  for (const tag of cohort?.tags ?? []) {
    segments.push({
      id: `tag-${tag.toLowerCase()}`,
      label: tag,
      tone: "surface",
    });
  }
  if (segments.length === 0 && cohort?.name) {
    segments.push({ id: "cohort-name", label: cohort.name, tone: "primary" });
  }
  if (year) {
    segments.push({
      id: "academic-year",
      label: year,
      tone: ACADEMIC_YEAR_TONE,
    });
  }
  return segments;
}

function HeaderChips(props: {
  readonly role: OnboardingRole;
  readonly cohort?: CohortConfig | undefined;
  readonly year?: string | undefined;
  readonly chipSize: SplitChipSize;
}) {
  const { t, i18n } = useTranslation();

  if (props.role === "admin") {
    return null;
  }

  const cohortSegments = buildCohortSegments(props.cohort, props.year);
  if (cohortSegments.length > 0) {
    return (
      <div className="id-card-header-chips">
        <SplitChip
          segments={cohortSegments}
          shape="pill"
          variant="filled"
          size={props.chipSize}
          separator="divider"
          locale={i18n.language}
          ariaLabel={t("onboarding.card.cohort_aria")}
          testId="profile-cohort-chip"
        />
      </div>
    );
  }

  if (props.role === "instructor") {
    return (
      <div className="id-card-header-chips">
        <SplitChip
          segments={[
            {
              id: "all-cohorts",
              label: t("onboarding.card.all_cohorts"),
              tone: "secondary",
            },
          ]}
          shape="pill"
          variant="outlined"
          size={props.chipSize}
          locale={i18n.language}
          ariaLabel={t("onboarding.card.cohort_aria")}
          testId="profile-all-cohorts-chip"
        />
      </div>
    );
  }

  return null;
}

export function IdentityCardHeader(props: IdentityCardHeaderProps) {
  const { t } = useTranslation();
  const logoSrc = props.schoolLogoUrl ?? "/aptitek-logo.svg";

  return (
    <header
      className="id-card-header"
      data-testid={props.dataTestId ?? "identity-card-header"}
    >
      <img
        src={logoSrc}
        alt={t("onboarding.card.institution_logo_alt", {
          name: props.institutionName,
        })}
        className="id-card-institution-logo"
        data-testid="profile-institution-logo"
      />
      <HeaderChips
        role={props.role}
        cohort={props.cohort}
        year={props.year}
        chipSize={props.chipSize ?? "sm"}
      />
    </header>
  );
}
