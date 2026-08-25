import React, { type ReactNode, useId } from "react";
import { useTranslation } from "react-i18next";

export type HoloSecurityLogoSize = "xs" | "sm" | "md" | "lg" | "xl" | "full";
export type HoloSecurityLogoVariant = "crest" | "seal" | "shield" | "globe" | "kinegram" | "custom";
export type HoloSecurityLogoFinish = "hologram-rainbow" | "gold-foil" | "silver-foil" | "prismatic";
export type HoloSecurityLogoShape = "circle" | "rounded-rect" | "octagon";

export interface HoloSecurityLogoProps {
  /**
   * Size preset.
   * @default "md"
   */
  size?: HoloSecurityLogoSize;
  /**
   * Emblem / icon security style.
   * @default "crest"
   */
  variant?: HoloSecurityLogoVariant;
  /**
   * Optical foil finish.
   * @default "hologram-rainbow"
   */
  finish?: HoloSecurityLogoFinish;
  /**
   * Geometric badge silhouette shape.
   * @default "circle"
   */
  shape?: HoloSecurityLogoShape;
  /**
   * Text rendered in the circular micro-printed boundary ring.
   * @default "★ APTISPACE SECURE ID ★ OFFICIAL CREDENTIAL ★ AUTHENTIC ★"
   */
  ringText?: string;
  /**
   * Whether to display the circular microtext authentication ring.
   * @default true
   */
  showMicrotextRing?: boolean;
  /**
   * Whether to display the iridescent rainbow refraction layer.
   * @default true
   */
  showRefraction?: boolean;
  /**
   * Whether to display the specular spotlight sheen.
   * @default true
   */
  showSpotlight?: boolean;
  /**
   * Whether to display radial optical diffraction rays.
   * @default true
   */
  showDiffractionRays?: boolean;
  /**
   * Custom central logo icon or element (used when variant="custom" or as child override).
   */
  children?: ReactNode;
  /**
   * Additional custom CSS classes.
   */
  className?: string;
  /**
   * Accessible ARIA label.
   */
  "aria-label"?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const SIZE_MAP: Record<HoloSecurityLogoSize, string> = {
  xs: "w-6 h-6",
  sm: "w-8 h-8",
  md: "w-11 h-11",
  lg: "w-14 h-14",
  xl: "w-18 h-18",
  full: "w-full h-full",
};

const SHAPE_MAP: Record<HoloSecurityLogoShape, string> = {
  circle: "rounded-full",
  "rounded-rect": "rounded-lg",
  octagon: "rounded-xl",
};

const FINISH_BORDER_MAP: Record<HoloSecurityLogoFinish, string> = {
  "hologram-rainbow": "border-cyan-300/60 shadow-[0_0_8px_rgba(34,211,238,0.3)]",
  "gold-foil": "border-amber-300/80 shadow-[0_0_8px_rgba(251,191,36,0.3)]",
  "silver-foil": "border-slate-200/80 shadow-[0_0_8px_rgba(226,232,240,0.3)]",
  prismatic: "border-fuchsia-300/70 shadow-[0_0_8px_rgba(244,114,182,0.3)]",
};

const FINISH_BASE_MAP: Record<HoloSecurityLogoFinish, string> = {
  "hologram-rainbow": "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-cyan-200",
  "gold-foil": "bg-gradient-to-br from-amber-950 via-yellow-900 to-amber-950 text-amber-200",
  "silver-foil": "bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-slate-100",
  prismatic: "bg-gradient-to-br from-purple-950 via-fuchsia-950 to-slate-900 text-fuchsia-200",
};

export const HoloSecurityLogo: React.FC<HoloSecurityLogoProps> = ({
  size = "md",
  variant = "crest",
  finish = "hologram-rainbow",
  shape = "circle",
  ringText = "★ APTISPACE SECURE ID ★ OFFICIAL CREDENTIAL ★ AUTHENTIC ★",
  showMicrotextRing = true,
  showRefraction = true,
  showSpotlight = true,
  showDiffractionRays = true,
  children,
  className = "",
  "aria-label": ariaLabel,
  "data-testid": dataTestId = "holo-security-logo",
}) => {
  const { t } = useTranslation();
  const rawId = useId();
  const pathId = `holo-ring-path-${rawId.replace(/:/g, "")}`;
  const resolvedAriaLabel = ariaLabel || t("card.holoSealAlt");

  const sizeClass = SIZE_MAP[size];
  const shapeClass = SHAPE_MAP[shape];
  const borderClass = FINISH_BORDER_MAP[finish];
  const baseClass = FINISH_BASE_MAP[finish];

  return (
    <div
      data-testid={dataTestId}
      data-size={size}
      data-variant={variant}
      data-finish={finish}
      role="img"
      aria-label={resolvedAriaLabel}
      className={`relative inline-flex items-center justify-center select-none overflow-hidden border ${sizeClass} ${shapeClass} ${borderClass} ${baseClass} ${className}`.trim()}
    >
      {/* Dynamic Rainbow Holographic Conic & Refraction Sheen */}
      {showRefraction && (
        <div
          data-testid={`${dataTestId}-refraction`}
          aria-hidden="true"
          className="holo-seal-rainbow absolute inset-0 pointer-events-none opacity-40 mix-blend-color-dodge transition-opacity duration-300"
        />
      )}

      {/* Radial Specular Spotlight Sheen */}
      {showSpotlight && (
        <div
          data-testid={`${dataTestId}-spotlight`}
          aria-hidden="true"
          className="holo-ovd-sheen absolute inset-0 pointer-events-none opacity-80 mix-blend-overlay"
        />
      )}

      {/* Micro-Diffraction SVG Vector Layer */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Path for outer circular micro-text */}
          <path
            id={pathId}
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
          {/* Hologram metallic gradient definition */}
          <linearGradient id={`holo-grad-${rawId.replace(/:/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Optical Diffraction Rays / Concentric Kinetic Rings */}
        {showDiffractionRays && (
          <g opacity="0.35" stroke="currentColor" strokeWidth="0.5" fill="none">
            <circle cx="50" cy="50" r="46" strokeDasharray="1.5,1.5" />
            <circle cx="50" cy="50" r="42" />
            <circle cx="50" cy="50" r="28" />
            <circle cx="50" cy="50" r="24" strokeDasharray="2,1" />
            {/* Radial diffraction spokes */}
            <line x1="50" y1="4" x2="50" y2="18" />
            <line x1="50" y1="82" x2="50" y2="96" />
            <line x1="4" y1="50" x2="18" y2="50" />
            <line x1="82" y1="50" x2="96" y2="50" />
            <line x1="17" y1="17" x2="27" y2="27" />
            <line x1="73" y1="73" x2="83" y2="83" />
            <line x1="17" y1="83" x2="27" y2="73" />
            <line x1="73" y1="27" x2="83" y2="17" />
          </g>
        )}

        {/* Circular Microtext Ring */}
        {showMicrotextRing && (
          <text
            fontSize="5.2"
            fontWeight="bold"
            letterSpacing="0.1em"
            fill="currentColor"
            opacity="0.8"
            className="font-mono uppercase select-none"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {ringText}
            </textPath>
          </text>
        )}

        {/* Central Emblem Vector Shapes based on Variant */}
        {variant === "crest" && (
          <g
            data-testid={`${dataTestId}-crest`}
            transform="translate(27, 27) scale(0.46)"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Knowledge Torch & Star */}
            <path d="M50 15 L50 65" />
            <path d="M38 30 C38 45 62 45 62 30 C62 20 50 15 50 15 C50 15 38 20 38 30 Z" fill="currentColor" fillOpacity="0.4" />
            <polygon points="50,5 53,13 61,13 55,18 57,26 50,21 43,26 45,18 39,13 47,13" fill="currentColor" />
            {/* Academic Laurel Wreath */}
            <path d="M22 65 C15 45 20 25 35 15" strokeWidth="2.5" />
            <path d="M78 65 C85 45 80 25 65 15" strokeWidth="2.5" />
            <path d="M30 75 C40 85 60 85 70 75" strokeWidth="3" />
          </g>
        )}

        {variant === "seal" && (
          <g
            data-testid={`${dataTestId}-seal`}
            transform="translate(28, 28) scale(0.44)"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            {/* Multi-point Security Star Rosette */}
            <polygon
              points="50,5 63,22 85,15 82,38 99,50 82,62 85,85 63,78 50,95 37,78 15,85 18,62 1,50 18,38 15,15 37,22"
              fill="currentColor"
              fillOpacity="0.3"
            />
            <circle cx="50" cy="50" r="18" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="8" fill="currentColor" />
          </g>
        )}

        {variant === "shield" && (
          <g
            data-testid={`${dataTestId}-shield`}
            transform="translate(28, 28) scale(0.44)"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Security Shield */}
            <path
              d="M50 8 L85 22 V52 C85 74 50 92 50 92 C50 92 15 74 15 52 V22 Z"
              fill="currentColor"
              fillOpacity="0.35"
            />
            {/* Center Check / Lock icon */}
            <path d="M36 48 L46 58 L66 36" strokeWidth="4.5" />
          </g>
        )}

        {variant === "globe" && (
          <g
            data-testid={`${dataTestId}-globe`}
            transform="translate(28, 28) scale(0.44)"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <circle cx="50" cy="50" r="42" fill="currentColor" fillOpacity="0.2" />
            <ellipse cx="50" cy="50" rx="22" ry="42" />
            <line x1="8" y1="50" x2="92" y2="50" />
            <line x1="50" y1="8" x2="50" y2="92" />
            <path d="M16 28 C26 36 74 36 84 28" strokeWidth="2.5" />
            <path d="M16 72 C26 64 74 64 84 72" strokeWidth="2.5" />
          </g>
        )}

        {variant === "kinegram" && (
          <g
            data-testid={`${dataTestId}-kinegram`}
            transform="translate(27, 27) scale(0.46)"
            fill="currentColor"
          >
            {/* Multi-angle Kinegram Diffraction Facets */}
            <polygon points="50,10 85,50 50,50" opacity="0.6" />
            <polygon points="50,50 85,50 50,90" opacity="0.4" />
            <polygon points="50,90 15,50 50,50" opacity="0.75" />
            <polygon points="15,50 50,10 50,50" opacity="0.5" />
            <circle cx="50" cy="50" r="12" fill="#ffffff" opacity="0.9" />
          </g>
        )}
      </svg>

      {/* Custom Children / Slot Layer */}
      {children && (
        <div className="relative z-20 flex items-center justify-center pointer-events-none">
          {children}
        </div>
      )}

      {/* Tactile 3D Beveled Outer Ring Highlight */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${shapeClass} border border-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),inset_0_-1px_2px_rgba(0,0,0,0.5)] z-20`}
      />
    </div>
  );
};
