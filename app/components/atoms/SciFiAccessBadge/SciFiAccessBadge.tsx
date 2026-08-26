import React from "react";

export type SciFiBadgeVariant =
  | "cyan"
  | "blue"
  | "green"
  | "yellow"
  | "orange"
  | "magenta"
  | "violet";

export type SciFiBadgeSize = "xs" | "sm" | "md";

export interface SciFiAccessBadgeProps {
  children: React.ReactNode;
  variant?: SciFiBadgeVariant;
  size?: SciFiBadgeSize;
  showDot?: boolean;
  pulseDot?: boolean;
  className?: string;
  "data-testid"?: string;
}

const variantStyles: Record<
  SciFiBadgeVariant,
  {
    container: string;
    dot: string;
  }
> = {
  cyan: {
    container:
      "border-[var(--solarized-cyan)]/40 bg-[var(--solarized-cyan)]/10 text-[var(--solarized-cyan)]",
    dot: "bg-[var(--solarized-cyan)]",
  },
  blue: {
    container:
      "border-[var(--solarized-blue)]/40 bg-[var(--solarized-blue)]/10 text-[var(--solarized-blue)]",
    dot: "bg-[var(--solarized-blue)]",
  },
  green: {
    container:
      "border-[var(--solarized-green)]/40 bg-[var(--solarized-green)]/10 text-[var(--solarized-green)]",
    dot: "bg-[var(--solarized-green)]",
  },
  yellow: {
    container:
      "border-[var(--solarized-yellow)]/40 bg-[var(--solarized-yellow)]/10 text-[var(--solarized-yellow)]",
    dot: "bg-[var(--solarized-yellow)]",
  },
  orange: {
    container:
      "border-[var(--solarized-orange)]/40 bg-[var(--solarized-orange)]/10 text-[var(--solarized-orange)]",
    dot: "bg-[var(--solarized-orange)]",
  },
  magenta: {
    container:
      "border-[var(--solarized-magenta)]/40 bg-[var(--solarized-magenta)]/10 text-[var(--solarized-magenta)]",
    dot: "bg-[var(--solarized-magenta)]",
  },
  violet: {
    container:
      "border-[var(--solarized-violet)]/40 bg-[var(--solarized-violet)]/10 text-[var(--solarized-violet)]",
    dot: "bg-[var(--solarized-violet)]",
  },
};

const sizeStyles: Record<
  SciFiBadgeSize,
  {
    badge: string;
    dot: string;
  }
> = {
  xs: {
    badge: "text-[10px] px-1.5 py-0.5 gap-1 rounded-sm",
    dot: "w-1 h-1",
  },
  sm: {
    badge: "text-xs px-2 py-0.5 gap-1.5 rounded",
    dot: "w-1.5 h-1.5",
  },
  md: {
    badge: "text-sm px-2.5 py-1 gap-2 rounded-md",
    dot: "w-2 h-2",
  },
};

export const SciFiAccessBadge: React.FC<SciFiAccessBadgeProps> = ({
  children,
  variant = "cyan",
  size = "sm",
  showDot = true,
  pulseDot = false,
  className = "",
  "data-testid": testId = "scifi-access-badge",
}) => {
  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];

  return (
    <span
      data-testid={testId}
      className={`inline-flex items-center font-mono font-medium tracking-wider uppercase border select-none motion-tactile transition-all duration-200 ${currentVariant.container} ${currentSize.badge} ${className}`.trim()}
    >
      {showDot && (
        <span
          data-testid="scifi-badge-dot"
          className={`shrink-0 rounded-full ${currentVariant.dot} ${currentSize.dot} ${
            pulseDot ? "animate-pulse" : ""
          }`}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
};

