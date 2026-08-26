import React, { type ButtonHTMLAttributes, type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { button, type ButtonVariantProps } from "styled-system/recipes";

export type ButtonVariant = "solid" | "outline" | "ghost" | "link" | "subtle";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface ButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    ButtonVariantProps {
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const springTactile = css({
  cursor: "pointer",
  userSelect: "none",
  fontFamily: "var(--font-casual)",
  transition:
    "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  _hover: {
    transform: "translateY(-2px)",
  },
  _active: {
    transform: "translateY(1px) scale(0.97)",
  },
  _disabled: {
    opacity: 0.5,
    cursor: "not-allowed",
    pointerEvents: "none",
    transform: "none",
  },
});

const spinnerStyle = css({
  display: "inline-block",
  animation: "spin 1s linear infinite",
  width: "1rem",
  height: "1rem",
  borderWidth: "2px",
  borderStyle: "solid",
  borderColor: "solarized.text",
  borderTopColor: "transparent",
  borderRadius: "full",
  flexShrink: 0,
});

const iconWrap = css({
  display: "inline-flex",
  flexShrink: 0,
  transition: "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  _groupHover: {
    transform: "scale(1.08)",
  },
});

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "solid",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const buttonClasses = button({ variant, size });

    const renderLeading = () => {
      if (isLoading) {
        return <span className={spinnerStyle} />;
      }
      if (leftIcon) {
        return <span className={iconWrap}>{leftIcon}</span>;
      }
      return null;
    };

    const renderTrailing = () => {
      if (!isLoading && rightIcon) {
        return <span className={iconWrap}>{rightIcon}</span>;
      }
      return null;
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cx(buttonClasses, springTactile, className)}
        {...props}
      >
        {renderLeading()}
        <span>{children}</span>
        {renderTrailing()}
      </button>
    );
  },
);

Button.displayName = "Button";
