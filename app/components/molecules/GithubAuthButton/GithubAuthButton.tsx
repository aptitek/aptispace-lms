import React, { type ButtonHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { css, cx } from "styled-system/css";
import { button } from "styled-system/recipes";
import { IconBrandGithub } from "@tabler/icons-react";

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

const customVariantStyles: Record<GithubAuthButtonVariant, string> = {
  primary: css({
    backgroundColor: "solarized.base03",
    color: "solarized.base3",
    borderColor: "solarized.border",
    _hover: {
      backgroundColor: "solarized.base02",
      borderColor: "solarized.cyan",
    },
    _dark: {
      backgroundColor: "solarized.base2",
      color: "solarized.base03",
      _hover: {
        backgroundColor: "solarized.base3",
        borderColor: "solarized.cyan",
      },
    },
  }),
  secondary: css({
    backgroundColor: "solarized.bgHighlight",
    color: "solarized.text",
    borderColor: "solarized.border",
    _hover: {
      borderColor: "solarized.cyan",
    },
  }),
  outline: css({
    backgroundColor: "transparent",
    color: "solarized.text",
    borderColor: "solarized.border",
    _hover: {
      backgroundColor: "solarized.bgHighlight",
      borderColor: "solarized.cyan",
    },
  }),
};

const iconSizes: Record<GithubAuthButtonSize, number> = {
  sm: 14,
  md: 18,
  lg: 22,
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
      className,
      children,
      disabled,
      "data-testid": testId = "github-auth-button",
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation("auth");
    const sizeMap: Record<GithubAuthButtonSize, "sm" | "md" | "lg"> = {
      sm: "sm",
      md: "md",
      lg: "lg",
    };
    const parkButton = button({
      size: sizeMap[size],
      variant: "solid",
    });

    const labelText =
      children || t("githubCard.continueWithGithub", "Continue with GitHub");
    const loadingText =
      loadingLabel || t("githubCard.authenticating", "Connecting to GitHub...");

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        data-testid={testId}
        className={cx(
          parkButton,
          "group motion-tactile",
          css({
            fontFamily: "var(--font-sans)",
            fontWeight: "semibold",
            cursor: "pointer",
            borderWidth: "1px",
            borderStyle: "solid",
            transition: "all 150ms ease",
          }),
          customVariantStyles[variant],
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2
            data-testid="github-auth-spinner"
            className={css({
              animation: "spin 1s linear infinite",
              width: "4",
              height: "4",
              flexShrink: 0,
            })}
            aria-hidden="true"
          />
        ) : (
          <span className={css({ display: "inline-flex", flexShrink: 0 })}>
            <IconBrandGithub
              data-testid="github-auth-icon"
              size={iconSizes[size]}
              className={css({ flexShrink: 0 })}
            />
          </span>
        )}
        <span>{isLoading ? loadingText : labelText}</span>
      </button>
    );
  },
);

GithubAuthButton.displayName = "GithubAuthButton";
