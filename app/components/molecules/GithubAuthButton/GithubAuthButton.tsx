import React, { type ButtonHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { OctocatIcon } from "~/components/atoms/OctocatIcon";

export type GithubAuthButtonVariant = "primary" | "secondary" | "outline";
export type GithubAuthButtonSize = "sm" | "md" | "lg";

export interface GithubAuthButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GithubAuthButtonVariant;
  size?: GithubAuthButtonSize;
  isLoading?: boolean;
  loadingLabel?: string;
  className?: string;
  "data-testid"?: string;
}

const variantStyles: Record<GithubAuthButtonVariant, string> = {
  primary:
    "bg-[var(--solarized-base03)] text-[var(--solarized-base3)] hover:bg-[var(--solarized-base02)] hover:border-[var(--solarized-cyan)]/70 dark:bg-[var(--solarized-base2)] dark:text-[var(--solarized-base03)] dark:hover:bg-[var(--solarized-base3)] dark:hover:border-[var(--solarized-cyan)]/70 border border-[var(--solarized-base01)]/40 dark:border-[var(--solarized-base1)]/60 shadow-sm",
  secondary:
    "bg-[var(--solarized-base2)] text-[var(--solarized-base03)] hover:bg-[var(--solarized-base3)] hover:border-[var(--solarized-cyan)]/70 dark:bg-[var(--solarized-base02)] dark:text-[var(--solarized-base3)] dark:hover:bg-[var(--solarized-base03)] dark:hover:border-[var(--solarized-cyan)]/70 border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/50 shadow-sm",
  outline:
    "bg-transparent text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] border border-[var(--solarized-base1)] dark:border-[var(--solarized-base01)] hover:bg-[var(--solarized-base2)] dark:hover:bg-[var(--solarized-base02)] hover:border-[var(--solarized-cyan)] dark:hover:border-[var(--solarized-cyan)]",
};

const sizeStyles: Record<
  GithubAuthButtonSize,
  {
    button: string;
    iconSize: "sm" | "md" | "lg";
  }
> = {
  sm: {
    button: "px-3.5 py-2 text-xs rounded-lg gap-2",
    iconSize: "sm",
  },
  md: {
    button: "px-4 py-2.5 text-sm rounded-xl gap-2.5",
    iconSize: "md",
  },
  lg: {
    button: "px-5 py-3 text-base rounded-xl gap-3",
    iconSize: "lg",
  },
};

export const GithubAuthButton = React.forwardRef<
  HTMLButtonElement,
  GithubAuthButtonProps
>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingLabel,
      className = "",
      children,
      disabled,
      "data-testid": testId = "github-auth-button",
      ...props
    },
    ref
  ) => {
    const { t } = useTranslation("auth");
    const currentSize = sizeStyles[size];
    const currentVariant = variantStyles[variant];

    const labelText =
      children || t("githubCard.continueWithGithub", "Continue with GitHub");
    const loadingText =
      loadingLabel || t("githubCard.authenticating", "Connecting to GitHub...");

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        data-testid={testId}
        className={`group spring-tactile inline-flex items-center justify-center font-sans font-semibold tracking-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solarized-cyan)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none cursor-pointer ${currentVariant} ${currentSize.button} ${className}`.trim()}
        {...props}
      >
        {isLoading ? (
          <Loader2
            data-testid="github-auth-spinner"
            className="animate-spin h-4 w-4 shrink-0"
            aria-hidden="true"
          />
        ) : (
          <span className="inline-flex shrink-0 icon-nudge">
            <OctocatIcon
              size={currentSize.iconSize}
              className="shrink-0 text-current"
            />
          </span>
        )}
        <span>{isLoading ? loadingText : labelText}</span>
      </button>
    );
  }
);

GithubAuthButton.displayName = "GithubAuthButton";
