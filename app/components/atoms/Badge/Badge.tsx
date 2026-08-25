import React, { type ReactNode } from "react";

export type BadgeVariant = "default" | "gold" | "success" | "outline" | "cyan";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--solarized-base2)] text-[var(--solarized-base03)] dark:bg-[var(--solarized-base02)] dark:text-[var(--solarized-base3)] border-[var(--solarized-base1)]/50 dark:border-[var(--solarized-base01)]/60",
  gold:
    "bg-[var(--solarized-yellow)]/15 text-[var(--solarized-yellow)] border-[var(--solarized-yellow)]/40",
  success:
    "bg-[var(--solarized-green)]/15 text-[var(--solarized-green)] border-[var(--solarized-green)]/40",
  outline:
    "bg-transparent text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/60",
  cyan:
    "bg-[var(--solarized-cyan)]/15 text-[var(--solarized-cyan)] border-[var(--solarized-cyan)]/40",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-1.5 py-0.5 text-[10px] gap-1",
  md: "px-2.5 py-1 text-xs gap-1.5",
};

export const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  size = "sm",
  icon,
  children,
  className = "",
}) => {
  return (
    <span
      className={`inline-flex items-center font-medium rounded border uppercase tracking-wider select-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
