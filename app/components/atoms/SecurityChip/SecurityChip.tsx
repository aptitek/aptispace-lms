import React from "react";
import { useTranslation } from "react-i18next";

export type SecurityChipSize = "sm" | "md" | "lg" | "full";
export type SecurityChipFinish = "gold" | "silver" | "bronze";
export type SecurityChipPinCount = 6 | 8;

export interface SecurityChipProps {
  size?: SecurityChipSize;
  finish?: SecurityChipFinish;
  pinCount?: SecurityChipPinCount;
  className?: string;
  alt?: string;
}

const PIN_COUNT_8: SecurityChipPinCount = 8;

const sizeClasses: Record<SecurityChipSize, string> = {
  sm: "w-9 h-7", // 36px x 28px
  md: "w-12 h-9", // 48px x 36px
  lg: "w-14 h-11", // 56px x 44px
  full: "w-full h-full",
};

const finishThemes: Record<
  SecurityChipFinish,
  {
    base: string;
    border: string;
    gradientStart: string;
    gradientMid: string;
    gradientEnd: string;
    grooveColor: string;
    dieColor: string;
  }
> = {
  gold: {
    base: "bg-amber-400",
    border: "border-amber-600/70",
    gradientStart: "#fde047",
    gradientMid: "#d97706",
    gradientEnd: "#b45309",
    grooveColor: "#78350f",
    dieColor: "#92400e",
  },
  silver: {
    base: "bg-slate-300",
    border: "border-slate-500/70",
    gradientStart: "#f1f5f9",
    gradientMid: "#94a3b8",
    gradientEnd: "#475569",
    grooveColor: "#334155",
    dieColor: "#1e293b",
  },
  bronze: {
    base: "bg-amber-700",
    border: "border-amber-900/70",
    gradientStart: "#fcd34d",
    gradientMid: "#b45309",
    gradientEnd: "#78350f",
    grooveColor: "#451a03",
    dieColor: "#292524",
  },
};

export const SecurityChip: React.FC<SecurityChipProps> = ({
  size = "md",
  finish = "gold",
  pinCount = PIN_COUNT_8,
  className = "",
  alt,
}) => {
  const { t } = useTranslation();
  const resolvedAlt = alt || t("card.securityChip");
  const theme = finishThemes[finish];
  const sizeClass = sizeClasses[size];

  const gradId = `chip-metal-${finish}-${pinCount}-${size}`;

  return (
    <div
      role="img"
      aria-label={resolvedAlt}
      data-finish={finish}
      className={`relative inline-block select-none rounded-[4px] border ${theme.border} overflow-hidden shadow-sm shadow-black/20 ${sizeClass} ${className}`.trim()}
    >
      <svg
        viewBox="0 0 100 78"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.gradientStart} />
            <stop offset="35%" stopColor={theme.gradientMid} />
            <stop offset="70%" stopColor={theme.gradientStart} />
            <stop offset="100%" stopColor={theme.gradientEnd} />
          </linearGradient>
        </defs>

        {/* Outer Background */}
        <rect
          x="1"
          y="1"
          width="98"
          height="76"
          rx="6"
          fill={`url(#${gradId})`}
          stroke={theme.grooveColor}
          strokeWidth="1.2"
        />

        {/* ISO 7816 Contact Isolations */}
        {pinCount === PIN_COUNT_8 ? (
          <g data-testid="chip-contacts-8" stroke={theme.grooveColor} strokeWidth="1.5" fill="none">
            {/* Horizontal dividing grooves */}
            <line x1="2" y1="26" x2="35" y2="26" />
            <line x1="65" y1="26" x2="98" y2="26" />

            <line x1="2" y1="52" x2="35" y2="52" />
            <line x1="65" y1="52" x2="98" y2="52" />

            {/* Vertical dividing grooves */}
            <line x1="35" y1="2" x2="35" y2="76" />
            <line x1="65" y1="2" x2="65" y2="76" />

            {/* Center Die shape */}
            <path
              d="M35,26 L45,18 L55,18 L65,26 L65,52 L55,60 L45,60 L35,52 Z"
              fill={theme.dieColor}
              fillOpacity="0.15"
            />
            {/* Center horizontal bridge */}
            <line x1="35" y1="39" x2="65" y2="39" />
          </g>
        ) : (
          <g data-testid="chip-contacts-6" stroke={theme.grooveColor} strokeWidth="1.5" fill="none">
            {/* 6 Pin Configuration */}
            <line x1="2" y1="39" x2="38" y2="39" />
            <line x1="62" y1="39" x2="98" y2="39" />

            <line x1="38" y1="2" x2="38" y2="76" />
            <line x1="62" y1="2" x2="62" y2="76" />

            <path
              d="M38,28 L46,20 L54,20 L62,28 L62,50 L54,58 L46,58 L38,50 Z"
              fill={theme.dieColor}
              fillOpacity="0.15"
            />
          </g>
        )}

        {/* Micro-chamfer highlights */}
        <circle cx="50" cy="39" r="4.5" fill={theme.dieColor} fillOpacity="0.3" stroke={theme.grooveColor} strokeWidth="0.8" />
      </svg>
    </div>
  );
};
