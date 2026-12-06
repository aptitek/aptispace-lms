import { useTranslation } from "react-i18next";
import { Card, FancyBorder, Icon, SplitChip } from "reapti";
import type {
  OnboardingProgress,
  RequiredFieldKey,
} from "../../core/onboarding/profile";

export type OnboardingSubmissionState = "idle" | "saving" | "submitted";

function RequirementLabel(props: { readonly fieldKey: RequiredFieldKey }) {
  const { t } = useTranslation();
  if (props.fieldKey === "firstName") {
    return <span>{t("onboarding.requirements.first_name")}</span>;
  }
  if (props.fieldKey === "familyName") {
    return <span>{t("onboarding.requirements.family_name")}</span>;
  }
  return <span>{t("onboarding.requirements.email")}</span>;
}

function RequirementChecklist(props: {
  readonly progress: OnboardingProgress;
}) {
  const { t } = useTranslation();

  return (
    <ul
      className="onboarding-requirements-list"
      aria-label={t("onboarding.requirements.list_aria")}
      data-testid="onboarding-requirements-list"
    >
      {props.progress.items.map((item) => {
        const isDone = item.status === "complete";
        return (
          <li
            key={item.key}
            className="onboarding-requirement-pill"
            data-status={item.status}
            data-testid={`requirement-${item.key}`}
          >
            <RequirementLabel fieldKey={item.key} />
            <Icon
              name={isDone ? "check_circle" : "radio_button_unchecked"}
              opticalSize={18}
              dataTestId={`requirement-${item.key}-icon`}
            />
          </li>
        );
      })}
    </ul>
  );
}

function DockMetaRow(props: { readonly progress: OnboardingProgress }) {
  const { t, i18n } = useTranslation();
  const statusLabel = props.progress.isComplete
    ? t("onboarding.requirements.ready_chip")
    : t("onboarding.requirements.progress_chip", {
        completed: props.progress.completedCount,
        total: props.progress.totalCount,
      });

  return (
    <div className="onboarding-dock-meta">
      <SplitChip
        segments={[
          {
            id: "progress",
            label: statusLabel,
            tone: props.progress.isComplete ? "secondary" : "surface",
          },
          {
            id: "dev-mode",
            label: t("onboarding.dev_badge"),
            tone: "tertiary",
          },
        ]}
        shape="pill"
        variant="tonal"
        size="sm"
        separator="divider"
        locale={i18n.language}
        testId="onboarding-progress-chip"
      />
    </div>
  );
}

function DockSubmitAction(props: {
  readonly isComplete: boolean;
  readonly submissionState: OnboardingSubmissionState;
  readonly onValidate: () => void;
}) {
  const { t } = useTranslation();
  const isDisabled = !props.isComplete || props.submissionState === "saving";
  const ctaLabel =
    props.submissionState === "saving"
      ? t("onboarding.form.saving")
      : t("onboarding.form.submit");

  return (
    <FancyBorder
      display="block"
      radius="full"
      borderWidth={2}
      shineDuration={8}
      active={!isDisabled}
      className="github-signin-frame"
      dataTestId="onboarding-submit-fancy-border"
    >
      <button
        type="button"
        className="onboarding-submit-button"
        disabled={isDisabled}
        onClick={props.onValidate}
        data-testid="onboarding-submit-btn"
      >
        <span>{ctaLabel}</span>
        <Icon name="arrow_forward" opticalSize={20} />
      </button>
    </FancyBorder>
  );
}

function SubmittedDevBanner(props: {
  readonly fullName: string;
  readonly email: string;
}) {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      className="onboarding-dev-banner"
      data-testid="onboarding-dev-submitted"
    >
      <strong>{t("onboarding.form.submitted_title")}</strong>
      <span>
        {t("onboarding.form.submitted_body", {
          name: props.fullName,
          email: props.email,
        })}
      </span>
    </div>
  );
}

function DockHeader() {
  const { t } = useTranslation();
  return (
    <div>
      <h1 className="onboarding-dock-heading">{t("onboarding.title")}</h1>
      <p className="onboarding-dock-subtitle">
        {t("onboarding.requirements.subtitle")}
      </p>
    </div>
  );
}

export function OnboardingRequirementsDock(props: {
  readonly progress: OnboardingProgress;
  readonly submissionState: OnboardingSubmissionState;
  readonly submittedSummary?: {
    readonly fullName: string;
    readonly email: string;
  };
  readonly onValidate: () => void;
  readonly dataTestId?: string;
}) {
  return (
    <Card
      variant="elevated"
      size="lg"
      className="onboarding-dock-card"
      dataTestId={props.dataTestId ?? "onboarding-requirements-dock"}
    >
      <div className="onboarding-dock-content">
        <DockHeader />
        <RequirementChecklist progress={props.progress} />
        <DockMetaRow progress={props.progress} />
        <DockSubmitAction
          isComplete={props.progress.isComplete}
          submissionState={props.submissionState}
          onValidate={props.onValidate}
        />

        {props.submissionState === "submitted" && props.submittedSummary ? (
          <SubmittedDevBanner
            fullName={props.submittedSummary.fullName}
            email={props.submittedSummary.email}
          />
        ) : null}
      </div>
    </Card>
  );
}
