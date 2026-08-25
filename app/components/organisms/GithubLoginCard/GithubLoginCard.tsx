import React from "react";
import { useTranslation } from "react-i18next";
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

export const GithubLoginCard: React.FC<GithubLoginCardProps> = ({
  onLogin,
  onGuestExplore,
  isLoading = false,
  title,
  subtitle,
  className = "",
  "data-testid": testId = "github-login-card",
}) => {
  const { t } = useTranslation("auth");

  const resolvedTitle =
    title || t("githubCard.cardTitle", "Sign In with GitHub");
  const resolvedSubtitle =
    subtitle ||
    t(
      "githubCard.cardSubtitle",
      "Access your learning workspace and course progress"
    );

  return (
    <div
      data-testid={testId}
      className={`w-full max-w-md rounded-2xl border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/70 bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] p-6 sm:p-8 shadow-sm transition-all duration-200 ${className}`.trim()}
    >
      <div className="flex flex-col items-center text-center gap-6">
        {/* Minimal Brand Icon */}
        <div className="w-12 h-12 rounded-xl bg-[var(--solarized-base2)] dark:bg-[var(--solarized-base02)] border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/70 flex items-center justify-center text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]">
          <OctocatIcon size="md" />
        </div>

        {/* Header Text */}
        <div className="space-y-1.5">
          <h2
            data-testid="login-card-title"
            className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] font-sans"
          >
            {resolvedTitle}
          </h2>
          <p
            data-testid="login-card-subtitle"
            className="text-xs sm:text-sm text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] leading-relaxed font-medium"
          >
            {resolvedSubtitle}
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="w-full flex flex-col gap-3 pt-1">
          <GithubAuthButton
            variant="primary"
            size="lg"
            isLoading={isLoading}
            onClick={onLogin}
            className="w-full"
          />

          {onGuestExplore && (
            <button
              type="button"
              onClick={onGuestExplore}
              data-testid="guest-explore-button"
              className="text-center text-xs font-semibold text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] hover:text-[var(--solarized-blue)] dark:hover:text-[var(--solarized-cyan)] transition-colors py-1 cursor-pointer"
            >
              {t("githubCard.guestOption", "Explore as Guest")}
            </button>
          )}
        </div>

        {/* Subtle Security Footnote */}
        <div className="border-t border-[var(--solarized-base1)]/40 dark:border-[var(--solarized-base01)]/50 pt-4 w-full">
          <span
            data-testid="security-notice"
            className="text-[11px] font-mono text-[var(--solarized-base00)] dark:text-[var(--solarized-base1)] tracking-normal block"
          >
            {t(
              "githubCard.securityNotice",
              "Secured via OAuth 2.0 • End-to-end encrypted session"
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
