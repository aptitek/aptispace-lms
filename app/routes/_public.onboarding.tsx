import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useOutletContext, useSearchParams } from "react-router";
import "../../styles/identity-card.css";
import "../../styles/identity-card-fields.css";
import "../../styles/mrz.css";
import "../../styles/onboarding.css";
import "../../styles/onboarding-responsive.css";
import { useToast } from "../../src/client/state/toast-context";
import {
  OnboardingRequirementsDock,
  type OnboardingSubmissionState,
} from "../../src/components/molecules/OnboardingRequirementsDock";
import {
  EditableIdentityCard,
  type EditableIdentityField,
} from "../../src/components/organisms/EditableIdentityCard";
import {
  buildOnboardingMrzData,
  composeOnboardingEmail,
  DEV_ONBOARDING_PROFILE,
  DEV_ONBOARDING_SCHOOL,
  DEV_TEACHER_ONBOARDING_PROFILE,
  evaluateOnboardingProgress,
  resolveOnboardingRole,
  type OnboardingProfile,
  type OnboardingRole,
} from "../../src/core/onboarding/profile";
import type { PublicOutletContext } from "./_public";

function applyProfileFieldChange(
  prev: OnboardingProfile,
  field: EditableIdentityField,
  value: string,
  emailDomain: string,
): OnboardingProfile {
  if (field === "firstName") return { ...prev, firstName: value };
  if (field === "familyName") {
    return { ...prev, familyName: value.toUpperCase() };
  }
  return { ...prev, email: composeOnboardingEmail(value, emailDomain) };
}

function useSyncedOnboardingProfile(requestedRole: OnboardingRole) {
  const outlet = useOutletContext<PublicOutletContext | null>();
  const fallbackProfile =
    requestedRole === "instructor"
      ? DEV_TEACHER_ONBOARDING_PROFILE
      : DEV_ONBOARDING_PROFILE;
  const [localProfile, setLocalProfile] =
    useState<OnboardingProfile>(fallbackProfile);
  const profile = outlet?.onboardingProfile ?? localProfile;
  const setProfile = outlet?.setOnboardingProfile ?? setLocalProfile;

  useEffect(() => {
    if (profile.role !== requestedRole) {
      setProfile((prev) => ({ ...prev, role: requestedRole }));
    }
  }, [profile.role, requestedRole, setProfile]);

  return { profile, setProfile };
}

function useOnboardingCallbacks(
  emailDomain: string,
  isComplete: boolean,
  setProfile: Dispatch<SetStateAction<OnboardingProfile>>,
  setSubmissionState: Dispatch<SetStateAction<OnboardingSubmissionState>>,
) {
  const { t } = useTranslation();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const handleFieldChange = useCallback(
    (field: EditableIdentityField, value: string) => {
      setSubmissionState("idle");
      setProfile((prev) =>
        applyProfileFieldChange(prev, field, value, emailDomain),
      );
    },
    [emailDomain, setProfile, setSubmissionState],
  );
  const handleAvatarChange = useCallback(
    (avatarUrl: string) => {
      setProfile((prev) => ({ ...prev, avatarUrl }));
    },
    [setProfile],
  );
  const handleValidate = useCallback(() => {
    if (!isComplete) return;
    setSubmissionState("submitted");
    pushToast({
      id: "onboarding-submit",
      message: t("toasts.onboarding_submitted"),
      severity: "success",
    });
    void navigate("/schools");
  }, [isComplete, navigate, pushToast, setSubmissionState, t]);

  return { handleFieldChange, handleAvatarChange, handleValidate };
}

function useDevOnboardingState() {
  const [searchParams] = useSearchParams();
  const requestedRole = resolveOnboardingRole(searchParams.get("role"));
  const school = DEV_ONBOARDING_SCHOOL;
  const { profile, setProfile } = useSyncedOnboardingProfile(requestedRole);
  const [submissionState, setSubmissionState] =
    useState<OnboardingSubmissionState>("idle");

  const progress = useMemo(
    () => evaluateOnboardingProgress(profile, school.emailDomain),
    [profile, school.emailDomain],
  );
  const mrzData = useMemo(
    () =>
      buildOnboardingMrzData({
        schoolId: school.slug,
        firstName: profile.firstName,
        familyName: profile.familyName,
      }),
    [school.slug, profile.firstName, profile.familyName],
  );
  const handlers = useOnboardingCallbacks(
    school.emailDomain,
    progress.isComplete,
    setProfile,
    setSubmissionState,
  );

  return { school, profile, progress, mrzData, submissionState, ...handlers };
}

export default function OnboardingRoute() {
  const state = useDevOnboardingState();
  const isTeacher = state.profile.role === "instructor";
  const cohortProps = isTeacher
    ? {}
    : {
        cohort: state.school.defaultCohort,
        year: state.school.cohortYear,
      };
  const submittedSummary =
    state.submissionState === "submitted"
      ? {
          fullName:
            `${state.profile.firstName} ${state.profile.familyName}`.trim(),
          email: state.profile.email,
        }
      : undefined;

  return (
    <div className="onboarding-workspace" data-testid="onboarding-workspace">
      <div className="onboarding-card-stage">
        <EditableIdentityCard
          institutionName={state.school.name}
          schoolLogoUrl={state.school.logoUrl}
          {...cohortProps}
          emailDomain={state.school.emailDomain}
          usernamePattern={state.school.usernamePattern}
          profile={state.profile}
          mrzData={state.mrzData}
          onFieldChange={state.handleFieldChange}
          onAvatarChange={state.handleAvatarChange}
        />
      </div>

      <OnboardingRequirementsDock
        progress={state.progress}
        submissionState={state.submissionState}
        {...(submittedSummary ? { submittedSummary } : {})}
        onValidate={state.handleValidate}
      />
    </div>
  );
}
