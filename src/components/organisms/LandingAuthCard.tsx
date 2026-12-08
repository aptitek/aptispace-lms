import { useTranslation } from "react-i18next";
import { BlackHole, Card } from "reapti";
import { css } from "styled-system/css";
import { BrandWordmark } from "../atoms/BrandWordmark";
import { GitHubSignInButton } from "../atoms/GitHubSignInButton";
import { DevLoginActions } from "../molecules/DevLoginActions";

const taglineStyle = css({
  fontSize: "md",
  margin: "0",
  color: "onSurfaceVariant",
});

const offlineBannerStyle = css({
  width: "full",
  padding: "3",
  borderRadius: "medium",
  bg: "warningContainer",
  color: "onWarningContainer",
  fontSize: "md",
});

const errorBannerStyle = css({
  width: "full",
  padding: "3",
  borderRadius: "medium",
  bg: "errorContainer",
  color: "onErrorContainer",
  fontSize: "md",
  overflowWrap: "anywhere",
});

function ErrorAlertBanner(props: {
  readonly message: string;
  readonly traceId?: string | undefined;
}) {
  return (
    <div
      role="alert"
      className={errorBannerStyle}
      data-testid="login-error-alert"
    >
      <p>{props.message}</p>
      {props.traceId ? <small>{props.traceId}</small> : null}
    </div>
  );
}

function CardHeroBrand() {
  const { t, i18n } = useTranslation();
  return (
    <div className="landing-card-hero">
      <BlackHole
        className="landing-blackhole-stage"
        locale={i18n.language}
        ariaLabel={t("landing.blackhole_aria")}
        dataTestId="landing-blackhole"
      />
      <h1 className="landing-card-heading">
        <span>{t("landing.welcome_prefix")}</span>{" "}
        <BrandWordmark dataTestId="landing-card-wordmark" />
      </h1>
    </div>
  );
}

export function LandingAuthCard(props: {
  readonly isOffline: boolean;
  readonly errorMessage?: string;
  readonly errorTraceId?: string;
  readonly onGitHubSignIn?: () => void;
  readonly onDevAptitekSignIn?: () => void;
  readonly onNewTeacherOnboarding?: () => void;
}) {
  const { t } = useTranslation();

  return (
    <Card
      variant="elevated"
      size="lg"
      className="landing-glass-card"
      dataTestId="login-card"
    >
      <div className="landing-card-body">
        <CardHeroBrand />
        <p className={taglineStyle}>{t("landing.tagline")}</p>
        {props.isOffline ? (
          <div
            role="alert"
            className={offlineBannerStyle}
            data-testid="login-offline-banner"
          >
            {t("login.offline_banner")}
          </div>
        ) : null}
        {props.errorMessage ? (
          <ErrorAlertBanner
            message={props.errorMessage}
            traceId={props.errorTraceId}
          />
        ) : null}
        <GitHubSignInButton
          disabled={props.isOffline}
          dataTestId="login-submit-btn"
          {...(props.onGitHubSignIn ? { onClick: props.onGitHubSignIn } : {})}
        />
        {props.onDevAptitekSignIn && props.onNewTeacherOnboarding ? (
          <DevLoginActions
            disabled={props.isOffline}
            onDevAptitekSignIn={props.onDevAptitekSignIn}
            onNewTeacherOnboarding={props.onNewTeacherOnboarding}
          />
        ) : null}
      </div>
    </Card>
  );
}
