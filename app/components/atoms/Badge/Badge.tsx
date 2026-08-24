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
    "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700",
  gold:
    "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-700",
  success:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
  outline:
    "bg-transparent text-neutral-700 dark:text-neutral-300 border-neutral-400/80 dark:border-neutral-600",
  cyan:
    "bg-cyan-100 text-cyan-800 dark:bg-cyan-950/80 dark:text-cyan-300 border-cyan-300 dark:border-cyan-700",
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
