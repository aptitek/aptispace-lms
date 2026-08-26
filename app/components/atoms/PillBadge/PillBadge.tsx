import React, { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "styled-system/css";

export type PillBadgeVariant =
  | "cyan"
  | "blue"
  | "gold"
  | "green"
  | "magenta"
  | "violet"
  | "glass";

export type PillBadgeSize = "xs" | "sm" | "md";

export interface PillBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PillBadgeVariant;
  size?: PillBadgeSize;
  icon?: ReactNode;
  showDot?: boolean;
  pulseDot?: boolean;
  interactive?: boolean;
  children: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const variantClassMap: Record<PillBadgeVariant, string> = {
  cyan: "pill-badge--cyan",
  blue: "pill-badge--blue",
  gold: "pill-badge--gold",
  green: "pill-badge--green",
  magenta: "pill-badge--magenta",
  violet: "pill-badge--violet",
  glass: "pill-badge--glass",
};

const sizeClassMap: Record<PillBadgeSize, string> = {
  xs: "pill-badge--xs",
  sm: "pill-badge--sm",
  md: "pill-badge--md",
};

export const PillBadge = forwardRef<HTMLSpanElement, PillBadgeProps>(
  (
    {
      variant = "cyan",
      size = "sm",
      icon,
      showDot = false,
      pulseDot = false,
      interactive = false,
      children,
      className,
      "data-testid": dataTestId = "pill-badge",
      ...props
    },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        data-testid={dataTestId}
        data-variant={variant}
        data-size={size}
        className={cx(
          "pill-badge motion-tactile",
          variantClassMap[variant],
          sizeClassMap[size],
          interactive && "pill-badge--interactive",
          className,
        )}
        {...props}
      >
        {showDot && (
          <span
            data-testid="pill-badge-dot"
            className={cx(
              "pill-badge__dot",
              pulseDot && "pill-badge__dot--pulse",
            )}
            aria-hidden="true"
          />
        )}
        {icon && <span className="shrink-0 inline-flex items-center" data-testid="pill-badge-icon">{icon}</span>}
        <span>{children}</span>
      </span>
    );
  },
);

PillBadge.displayName = "PillBadge";
