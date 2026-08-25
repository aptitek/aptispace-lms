import React, { type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  GuillocheBackground,
  type GuillocheVariant,
} from "~/components/molecules/GuillocheBackground";
import {
  HoloSecurityLogo,
  type HoloSecurityLogoProps,
} from "~/components/atoms/HoloSecurityLogo";
import {
  HoloOverlay,
  type HoloPatternProps,
} from "~/components/atoms/HoloOverlay";

export type SecurityPreset = "standard" | "enhanced" | "high-security" | "kinegram" | "custom";
export type HoloLogoPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left" | "center-right" | "center";

export interface CardSecurityLayersProps {
  /**
   * Security level preset configuring default sub-layers.
   * @default "enhanced"
   */
  preset?: SecurityPreset;
  /**
   * Whether to display the anti-counterfeit Guilloche ("gavoche") spirograph background.
   */
  showGuilloche?: boolean;
  /**
   * Color theme variant for the Guilloche background.
   * @default "blue-gold"
   */
  guillocheVariant?: GuillocheVariant;
  /**
   * Opacity CSS class for the Guilloche background.
   * @default "opacity-70"
   */
  guillocheOpacity?: string;
  /**
   * Whether to display continuous microtext authentication bands.
   */
  showMicrotext?: boolean;
  /**
   * Custom text string for continuous micro-printing bands.
   */
  microtextContent?: string;
  /**
   * Whether to display subtle latent watermark patterns.
   */
  showWatermark?: boolean;
  /**
   * Whether to display the Optically Variable Device (OVD) / Holographic Security Logo seal.
   */
  showHoloLogo?: boolean;
  /**
   * Preset placement position for the holographic security logo.
   * @default "top-right"
   */
  holoLogoPosition?: HoloLogoPosition;
  /**
   * Custom props forwarded to the HoloSecurityLogo component.
   */
  holoLogoProps?: Partial<HoloSecurityLogoProps>;
  /**
   * Whether to display the full holographic optical refraction sheen & specular spotlight overlay.
   */
  showHoloOverlay?: boolean;
  /**
   * Refraction strength multiplier (e.g. 1, 1.2, 1.5).
   * @default 1
   */
  holoStrength?: number;
  /**
   * Custom pattern texture/mask configuration for the holographic overlay.
   */
  holoPattern?: Omit<HoloPatternProps, "children">;
  /**
   * Whether to trigger the entry glare light sweep animation.
   * @default true
   */
  showGlare?: boolean;
  /**
   * Custom additional children layers.
   */
  children?: ReactNode;
  /**
   * Custom CSS classes for the outer container.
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

const DEFAULT_MICROTEXT =
  "APTISPACE LMS • VERIFIED IDENTITY • ISO/IEC 7810 ID-1 • ICAO 9303 • SECURE CREDENTIAL • OFFICIAL DOCUMENT • ";
const MICROTEXT_REPEAT_COUNT = 3;

const POSITION_CLASSES: Record<HoloLogoPosition, string> = {
  "top-right": "top-3 right-3 sm:top-3.5 sm:right-3.5",
  "top-left": "top-3 left-3 sm:top-3.5 sm:left-3.5",
  "bottom-right": "bottom-3 right-3 sm:bottom-3.5 sm:right-3.5",
  "bottom-left": "bottom-3 left-3 sm:bottom-3.5 sm:left-3.5",
  "center-right": "top-1/2 -translate-y-1/2 right-3 sm:right-4",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

export const CardSecurityLayers: React.FC<CardSecurityLayersProps> = ({
  preset = "enhanced",
  showGuilloche,
  guillocheVariant = "blue-gold",
  guillocheOpacity = "opacity-70",
  showMicrotext,
  microtextContent = DEFAULT_MICROTEXT,
  showWatermark,
  showHoloLogo,
  holoLogoPosition = "top-right",
  holoLogoProps,
  showHoloOverlay,
  holoStrength = 1,
  holoPattern,
  showGlare = true,
  children,
  className = "",
  "aria-label": ariaLabel,
  "data-testid": dataTestId = "card-security-layers",
}) => {
  const { t } = useTranslation();

  // Resolve preset defaults unless explicitly overridden by props
  const resolvedGuilloche =
    showGuilloche !== undefined ? showGuilloche : preset !== "custom";
  const resolvedMicrotext =
    showMicrotext !== undefined
      ? showMicrotext
      : preset === "enhanced" || preset === "high-security";
  const resolvedWatermark =
    showWatermark !== undefined
      ? showWatermark
      : preset === "high-security";
  const resolvedHoloLogo =
    showHoloLogo !== undefined
      ? showHoloLogo
      : preset === "enhanced" || preset === "high-security" || preset === "kinegram";
  const resolvedHoloOverlay =
    showHoloOverlay !== undefined
      ? showHoloOverlay
      : preset === "high-security" || preset === "kinegram";

  const resolvedAriaLabel = ariaLabel || t("card.securityLayers");
  const positionClass = POSITION_CLASSES[holoLogoPosition];

  return (
    <div
      data-testid={dataTestId}
      data-preset={preset}
      aria-label={resolvedAriaLabel}
      className={`absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden select-none z-10 ${className}`.trim()}
    >
      {/* 1. Anti-Counterfeit Guilloche Spirograph Background Layer */}
      {resolvedGuilloche && (
        <GuillocheBackground
          variant={guillocheVariant}
          opacityClassName={guillocheOpacity}
          data-testid={`${dataTestId}-guilloche`}
        />
      )}

      {/* 2. Latent Watermark & Fine-Line Security Grid Layer */}
      {resolvedWatermark && (
        <div
          data-testid={`${dataTestId}-watermark`}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-30 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 400 250"
            className="w-full h-full object-cover"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4">
              <circle cx="200" cy="125" r="90" strokeDasharray="3 3" />
              <circle cx="200" cy="125" r="75" />
              <circle cx="200" cy="125" r="60" strokeDasharray="2 2" />
              <circle cx="200" cy="125" r="45" />
              <polygon points="200,45 270,125 200,205 130,125" />
            </g>
          </svg>
        </div>
      )}

      {/* 3. Continuous Microtext Security Printing Band */}
      {resolvedMicrotext && (
        <div
          data-testid={`${dataTestId}-microtext`}
          aria-hidden="true"
          className="absolute inset-x-2 top-1.5 flex justify-between overflow-hidden opacity-60 text-[5px] sm:text-[6px] font-mono tracking-widest uppercase text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] pointer-events-none"
        >
          <span className="truncate">{microtextContent.repeat(MICROTEXT_REPEAT_COUNT)}</span>
        </div>
      )}

      {/* 4. Optically Variable Device (OVD) / Holographic Security Logo Seal */}
      {resolvedHoloLogo && (
        <div
          data-testid={`${dataTestId}-logo-container`}
          className={`absolute z-20 pointer-events-none select-none ${positionClass}`.trim()}
        >
          <HoloSecurityLogo
            size="sm"
            variant={preset === "kinegram" ? "kinegram" : "crest"}
            finish={preset === "kinegram" ? "prismatic" : "hologram-rainbow"}
            {...holoLogoProps}
            data-testid={`${dataTestId}-holo-logo`}
          />
        </div>
      )}

      {/* 5. Holographic Optical Sheen & Refraction Sheen Overlay */}
      {resolvedHoloOverlay && (
        <HoloOverlay
          holoStrength={holoStrength}
          pattern={holoPattern}
          showGlare={showGlare}
          data-testid={`${dataTestId}-holo-overlay`}
        />
      )}

      {/* Additional Custom Security Layer Slots */}
      {children}
    </div>
  );
};
