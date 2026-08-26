import React from "react";
import { useTranslation } from "react-i18next";
import { ShieldCheck, LogIn } from "lucide-react";
import { css, cx } from "styled-system/css";
import { vstack } from "styled-system/patterns";
import { Card } from "~/components/atoms/Card";
import { Button } from "~/components/atoms/Button";

export interface GithubLoginCardProps {
  onLogin?: () => void;
  onGuestExplore?: () => void;
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
  "data-testid"?: string;
}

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
  color: "solarized.cyan",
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
    <Card
      variant="elevated"
      rounded="2xl"
      data-testid={testId}
      className={cx(
        css({
          width: "full",
          maxWidth: "md",
          p: "6",
          sm: { p: "8" },
        }),
        className,
      )}
    >
      <div className={vstack({ gap: "6", alignItems: "center", textAlign: "center" })}>
        {/* Brand Icon */}
        <div className={iconBoxStyle}>
          <ShieldCheck size={28} />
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
          <Button
            variant="solid"
            size="lg"
            isLoading={isLoading}
            onClick={onLogin}
            leftIcon={<LogIn size={18} />}
            data-testid="github-auth-button"
            className={css({ width: "full" })}
          >
            {t("githubCard.buttonLabel", "Continue with GitHub")}
          </Button>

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

        {/* Security Footnote */}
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
    </Card>
  );
};
