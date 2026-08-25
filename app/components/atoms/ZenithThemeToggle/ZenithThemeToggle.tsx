import React, { forwardRef, type ButtonHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "~/context/ThemeContext";

export type ZenithToggleSize = "sm" | "md" | "lg";

export interface ZenithThemeToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "size" | "onChange" | "onToggle"> {
  size?: ZenithToggleSize;
  isDark?: boolean;
  onToggle?: (isDark: boolean) => void;
  showLabels?: boolean;
  className?: string;
}

const ICON_SIZE_SM = 14;
const ICON_SIZE_MD = 18;
const ICON_SIZE_LG = 22;

const SVG_W_SM = 56;
const SVG_H_SM = 28;
const SVG_W_MD = 72;
const SVG_H_MD = 36;
const SVG_W_LG = 88;
const SVG_H_LG = 44;

const sizeConfig: Record<
  ZenithToggleSize,
  {
    trackClass: string;
    iconSize: number;
    svgWidth: number;
    svgHeight: number;
    starCX1: number;
    starCY1: number;
    starCX2: number;
    starCY2: number;
    starCX3: number;
    starCY3: number;
    sunRayCX1: number;
    sunRayCY1: number;
    sunRayCX2: number;
    sunRayCY2: number;
  }
> = {
  sm: {
    trackClass: "w-14 h-7 p-0.5 zenith-toggle--sm",
    iconSize: ICON_SIZE_SM,
    svgWidth: SVG_W_SM,
    svgHeight: SVG_H_SM,
    starCX1: 12,
    starCY1: 10,
    starCX2: 22,
    starCY2: 18,
    starCX3: 44,
    starCY3: 11,
    sunRayCX1: 42,
    sunRayCY1: 13,
    sunRayCX2: 14,
    sunRayCY2: 16,
  },
  md: {
    trackClass: "w-18 h-9 p-1 zenith-toggle--md",
    iconSize: ICON_SIZE_MD,
    svgWidth: SVG_W_MD,
    svgHeight: SVG_H_MD,
    starCX1: 16,
    starCY1: 13,
    starCX2: 28,
    starCY2: 24,
    starCX3: 56,
    starCY3: 15,
    sunRayCX1: 55,
    sunRayCY1: 16,
    sunRayCX2: 18,
    sunRayCY2: 20,
  },
  lg: {
    trackClass: "w-22 h-11 p-1.5 zenith-toggle--lg",
    iconSize: ICON_SIZE_LG,
    svgWidth: SVG_W_LG,
    svgHeight: SVG_H_LG,
    starCX1: 19,
    starCY1: 15,
    starCX2: 34,
    starCY2: 29,
    starCX3: 68,
    starCY3: 18,
    sunRayCX1: 67,
    sunRayCY1: 20,
    sunRayCX2: 21,
    sunRayCY2: 24,
  },
};

/**
 * Clean SVG Standard Sun Icon in Solarized Orange
 */
function SunIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity="0.25" />
      <line x1="12" y1="1.5" x2="12" y2="4.5" />
      <line x1="12" y1="19.5" x2="12" y2="22.5" />
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
      <line x1="1.5" y1="12" x2="4.5" y2="12" />
      <line x1="19.5" y1="12" x2="22.5" y2="12" />
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
    </svg>
  );
}

/**
 * Clean SVG Standard Moon Icon in Solarized Blue
 */
function MoonIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        fill="currentColor"
        fillOpacity="0.25"
      />
    </svg>
  );
}

const ARC_INSET = 6;
const ARC_CONTROL_Y = 3;

export const ZenithThemeToggle = forwardRef<HTMLButtonElement, ZenithThemeToggleProps>(
  (
    {
      size = "md",
      isDark: controlledIsDark,
      onToggle,
      showLabels = false,
      className = "",
      disabled = false,
      ...buttonProps
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const { resolvedTheme, toggleTheme } = useTheme();

    const isDarkMode =
      controlledIsDark !== undefined ? controlledIsDark : resolvedTheme === "dark";

    const config = sizeConfig[size];

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (e.defaultPrevented) {
        return;
      }
      if (onToggle) {
        onToggle(!isDarkMode);
      } else {
        toggleTheme();
      }
    };

    const label = isDarkMode ? t("theme.switchToLight") : t("theme.switchToDark");

    const sunClass = isDarkMode ? "zenith-sun--submerged" : "zenith-sun--at-zenith";
    const moonClass = isDarkMode ? "zenith-moon--at-zenith" : "zenith-moon--submerged";

    const halfW = config.svgWidth / 2;
    const arcEndY = config.svgHeight - ARC_INSET;
    const arcEndX = config.svgWidth - ARC_INSET;
    const arcD = `M ${ARC_INSET} ${arcEndY} Q ${halfW} ${ARC_CONTROL_Y} ${arcEndX} ${arcEndY}`;

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isDarkMode}
        aria-label={label}
        title={label}
        disabled={disabled}
        onClick={handleClick}
        className={`group relative inline-flex items-center justify-between select-none cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed zenith-toggle-track ${config.trackClass} ${className}`.trim()}
        {...buttonProps}
      >
        {/* SVG Orbital Track Guide Arc & Celestial Atmosphere */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox={`0 0 ${config.svgWidth} ${config.svgHeight}`}
          fill="none"
          aria-hidden="true"
        >
          {/* Celestial Zenith Arc Orbit */}
          <path
            d={arcD}
            stroke={isDarkMode ? "rgba(88, 110, 117, 0.35)" : "rgba(147, 161, 161, 0.4)"}
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />

          {/* Night-time Star Dust in Dark Mode */}
          {isDarkMode ? (
            <g className="transition-opacity duration-500 ease-out opacity-90">
              <circle cx={config.starCX1} cy={config.starCY1} r="0.9" fill="#2aa198" />
              <circle cx={config.starCX2} cy={config.starCY2} r="0.7" fill="#93a1a1" />
              <circle cx={config.starCX3} cy={config.starCY3} r="0.8" fill="#268bd2" />
            </g>
          ) : (
            /* Daytime Solar Rays in Light Mode */
            <g className="transition-opacity duration-500 ease-out opacity-75">
              <circle cx={config.sunRayCX1} cy={config.sunRayCY1} r="1" fill="#b58900" opacity="0.4" />
              <circle cx={config.sunRayCX2} cy={config.sunRayCY2} r="0.8" fill="#cb4b16" opacity="0.3" />
            </g>
          )}
        </svg>

        {/* Celestial Sun in Solarized Orange */}
        <div
          className={`absolute flex items-center justify-center pointer-events-none zenith-sun ${sunClass}`}
          aria-hidden="true"
        >
          <SunIcon size={config.iconSize} />
        </div>

        {/* Celestial Moon in Solarized Blue */}
        <div
          className={`absolute flex items-center justify-center pointer-events-none zenith-moon ${moonClass}`}
          aria-hidden="true"
        >
          <MoonIcon size={config.iconSize} />
        </div>

        {/* Optional accessible text indicator */}
        {showLabels && (
          <span
            className={`sr-only sm:not-sr-only text-[10px] font-mono uppercase tracking-wider font-semibold ${
              isDarkMode ? "text-[var(--solarized-base1)]" : "text-[var(--solarized-base00)]"
            }`}
          >
            {isDarkMode ? t("theme.darkMode") : t("theme.lightMode")}
          </span>
        )}
      </button>
    );
  },
);

ZenithThemeToggle.displayName = "ZenithThemeToggle";
