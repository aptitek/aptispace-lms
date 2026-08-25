import React, { type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { badge } from "styled-system/recipes";

export type BadgeVariant = "default" | "gold" | "success" | "outline" | "cyan";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const customVariantStyles: Record<BadgeVariant, string> = {
  default: css({
    bg: "solarized.bgHighlight",
    color: "solarized.text",
    borderColor: "solarized.border",
  }),
  gold: css({
    bg: "activity.adminBg",
    color: "solarized.yellow",
    borderColor: "activity.adminBorder",
  }),
  success: css({
    bg: "activity.successBg",
    color: "solarized.green",
    borderColor: "activity.successBorder",
  }),
  outline: css({
    bg: "transparent",
    color: "solarized.text",
    borderColor: "solarized.border",
  }),
  cyan: css({
    bg: "activity.studentBg",
    color: "solarized.cyan",
    borderColor: "activity.studentBorder",
  }),
};

const customSizeStyles: Record<BadgeSize, string> = {
  sm: css({
    px: "1.5",
    py: "0.5",
    fontSize: "10px",
    gap: "1",
  }),
  md: css({
    px: "2.5",
    py: "1",
    fontSize: "xs",
    gap: "1.5",
  }),
};

export const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  size = "sm",
  icon,
  children,
  className,
}) => {
  const baseBadge = badge({ size: size === "sm" ? "sm" : "md", variant: "subtle" });

  return (
    <span
      className={cx(
        baseBadge,
        css({
          display: "inline-flex",
          alignItems: "center",
          fontWeight: "medium",
          textTransform: "uppercase",
          letterSpacing: "wider",
          userSelect: "none",
          borderWidth: "1px",
          borderStyle: "solid",
        }),
        customVariantStyles[variant],
        customSizeStyles[size],
        className,
      )}
    >
      {icon && <span className={css({ display: "inline-flex", flexShrink: 0 })}>{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
