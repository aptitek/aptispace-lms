import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--solarized-blue)] text-[var(--solarized-base3)] border border-transparent hover:border-[var(--solarized-cyan)]/60 shadow-sm focus-visible:ring-[var(--solarized-blue)]",
  secondary:
    "bg-[var(--solarized-base2)] text-[var(--solarized-base03)] hover:bg-[var(--solarized-base3)] hover:border-[var(--solarized-cyan)]/70 dark:bg-[var(--solarized-base02)] dark:text-[var(--solarized-base3)] dark:hover:bg-[var(--solarized-base03)] dark:hover:border-[var(--solarized-cyan)]/70 border border-[var(--solarized-base1)]/50 dark:border-[var(--solarized-base01)]/60 shadow-sm",
  danger:
    "bg-[var(--solarized-red)] text-[var(--solarized-base3)] border border-transparent hover:border-[var(--solarized-orange)]/80 shadow-sm focus-visible:ring-[var(--solarized-red)]",
  outline:
    "border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/60 bg-transparent text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] hover:bg-[var(--solarized-base2)] dark:hover:bg-[var(--solarized-base02)] hover:border-[var(--solarized-cyan)] dark:hover:border-[var(--solarized-cyan)] focus-visible:ring-[var(--solarized-cyan)]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-2.5 py-1.5 text-xs rounded-md gap-1.5",
  md: "px-3.5 py-2 text-sm rounded-lg gap-2",
  lg: "px-5 py-2.5 text-base rounded-xl gap-2.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const baseStyle =
      "group spring-tactile inline-flex items-center justify-center font-medium font-[var(--font-casual)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none select-none cursor-pointer";
    const variantStyle = variantStyles[variant];
    const sizeStyle = sizeStyles[size];

    const renderLeftIcon = () => {
      if (isLoading) {
        return (
          <span className="inline-block animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full shrink-0" />
        );
      }
      if (leftIcon) {
        return <span className="inline-flex shrink-0 icon-nudge">{leftIcon}</span>;
      }
      return null;
    };

    const renderRightIcon = () => {
      if (!isLoading && rightIcon) {
        return <span className="inline-flex shrink-0 icon-nudge">{rightIcon}</span>;
      }
      return null;
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyle} ${variantStyle} ${sizeStyle} ${className}`.trim()}
        {...props}
      >
        {renderLeftIcon()}
        <span>{children}</span>
        {renderRightIcon()}
      </button>
    );
  },
);

Button.displayName = "Button";
