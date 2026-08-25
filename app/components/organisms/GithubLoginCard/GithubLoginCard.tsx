import React from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { vstack } from "styled-system/patterns";
import { GithubAuthButton } from "~/components/molecules/GithubAuthButton";
import { OctocatIcon } from "~/components/atoms/OctocatIcon";

export interface GithubLoginCardProps {
  onLogin?: () => void;
  onGuestExplore?: () => void;
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
  "data-testid"?: string;
}

const cardContainerStyle = css({
  width: "full",
  maxWidth: "md",
  borderRadius: "2xl",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "solarized.border",
  backgroundColor: "solarized.bg",
  color: "solarized.text",
  p: "6",
  sm: { p: "8" },
  boxShadow: "sm",
  transition: "all 200ms ease",
});

const iconBoxStyle = css({
  width: "12",
  height: "12",
  borderRadius: "xl",
  backgroundColor: "solarized.bgHighlight",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "solarized.border",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "solarized.textEmphasized",
});

const guestBtnStyle = css({
  textAlign: "center",
  fontSize: "xs",
  fontWeight: "semibold",
  color: "solarized.text",
  py: "1",
  cursor: "pointer",
  transition: "color 150ms ease",
  _hover: {
    color: "solarized.cyan",
  },
});

export const GithubLoginCard: React.FC<GithubLoginCardProps> = ({
  onLogin,
  onGuestExplore,
  isLoading = false,
  title,
  subtitle,
  className,
  "data-testid": testId = "github-login-card",
}) => {
  const { t } = useTranslation("auth");

  const resolvedTitle =
    title || t("githubCard.cardTitle", "Sign In with GitHub");
  const resolvedSubtitle =
    subtitle ||
    t(
      "githubCard.cardSubtitle",
      "Access your learning workspace and course progress",
    );

  return (
    <div data-testid={testId} className={cx(cardContainerStyle, className)}>
      <div className={vstack({ gap: "6", alignItems: "center", textAlign: "center" })}>
        {/* Minimal Brand Icon */}
        <div className={iconBoxStyle}>
          <OctocatIcon size="md" />
        </div>

        {/* Header Text */}
        <div className={vstack({ gap: "1.5" })}>
          <h2
            data-testid="login-card-title"
            className={css({
              fontSize: "xl",
              sm: { fontSize: "2xl" },
              fontWeight: "bold",
              letterSpacing: "tight",
              color: "solarized.textEmphasized",
              fontFamily: "var(--font-sans)",
            })}
          >
            {resolvedTitle}
          </h2>
          <p
            data-testid="login-card-subtitle"
            className={css({
              fontSize: "xs",
              sm: { fontSize: "sm" },
              color: "solarized.text",
              lineHeight: "relaxed",
              fontWeight: "medium",
            })}
          >
            {resolvedSubtitle}
          </p>
        </div>

        {/* Primary Action Button */}
        <div className={cx(vstack({ gap: "3" }), css({ width: "full", pt: "1" }))}>
          <GithubAuthButton
            variant="primary"
            size="lg"
            isLoading={isLoading}
            onClick={onLogin}
            className={css({ width: "full" })}
          />

          {onGuestExplore && (
            <button
              type="button"
              onClick={onGuestExplore}
              data-testid="guest-explore-button"
              className={guestBtnStyle}
            >
              {t("githubCard.guestOption", "Explore as Guest")}
            </button>
          )}
        </div>

        {/* Subtle Security Footnote */}
        <div
          className={css({
            borderTopWidth: "1px",
            borderTopStyle: "solid",
            borderTopColor: "solarized.border",
            pt: "4",
            width: "full",
          })}
        >
          <span
            data-testid="security-notice"
            className={css({
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "solarized.text",
              opacity: "0.8",
              letterSpacing: "normal",
              display: "block",
            })}
          >
            {t(
              "githubCard.securityNotice",
              "Secured via OAuth 2.0 • End-to-end encrypted session",
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
