import React, { type ReactNode } from "react";

export type Id1Orientation = "landscape" | "portrait";
export type Id1Size = "sm" | "md" | "lg" | "full" | "physical";

export interface Id1RatioProps {
  /**
   * Card orientation conforming to ISO/IEC 7810.
   * Landscape is the standard ID-1 orientation (85.60mm x 53.98mm).
   * @default "landscape"
   */
  orientation?: Id1Orientation;
  /**
   * Predefined size presets or physical 1:1 millimetre dimensions.
   * @default "md"
   */
  size?: Id1Size;
  /**
   * Whether to apply the ISO/IEC 7810 standard 3.18mm (1/8 in) rounded corner radius.
   * @default true
   */
  rounded?: boolean;
  /**
   * Optional custom rounded corner class override.
   */
  roundedClassName?: string;
  /**
   * Optional custom class names for outer container.
   */
  className?: string;
  /**
   * Content rendered inside the ISO/IEC 7810 card container.
   */
  children?: ReactNode;
  /**
   * Optional accessible label.
   */
  "aria-label"?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

/**
 * ISO/IEC 7810 ID-1 Standard Dimensions:
 * - Width: 85.60 mm (3.370 in)
 * - Height: 53.98 mm (2.125 in)
 * - Ratio: 85.60 / 53.98 = 4280 / 2699 ≈ 1.58577 (landscape)
 * - Portrait Ratio: 53.98 / 85.60 = 2699 / 4280 ≈ 0.63061 (portrait)
 * - Corner Radius: 3.18 mm (1/8 in, tolerance 2.88mm – 3.48mm)
 * - Thickness: 0.76 mm (tolerance 0.68mm – 0.84mm)
 */
export const ISO_7810_ID1_WIDTH_MM = 85.6;
export const ISO_7810_ID1_HEIGHT_MM = 53.98;
export const ISO_7810_ID1_RADIUS_MM = 3.18;
export const ISO_7810_ID1_THICKNESS_MM = 0.76;
export const ISO_7810_ID1_ASPECT_RATIO_LANDSCAPE = "85.60 / 53.98";
export const ISO_7810_ID1_ASPECT_RATIO_PORTRAIT = "53.98 / 85.60";

/**
 * ISO/IEC 7816-2 Contact Location & Dimensions:
 * - Left offset (X_MIN): 10.25 mm (boundary minimum 9.62 mm)
 * - Right boundary (X_MAX): 19.87 mm
 * - Top offset (Y_MIN): 19.23 mm
 * - Bottom boundary (Y_MAX): 28.55 mm
 * - Nominal Milled Cavity: 12.0 mm (W) x 10.5 mm (H)
 */
export const ISO_7816_CHIP_LEFT_MM = 10.25;
export const ISO_7816_CHIP_TOP_MM = 19.23;
export const ISO_7816_CHIP_WIDTH_MM = 12.0;
export const ISO_7816_CHIP_HEIGHT_MM = 10.5;

/**
 * ICAO Doc 9303 Part 5 TD1 (Type 1) Machine Readable Official Travel Document Standards:
 * - Physical Document: ISO/IEC 7810 ID-1 standard (85.60 mm x 53.98 mm)
 * - MRZ Nominal Height (Zone 7): 21.50 mm (approx. 39.83% of ID-1 card height)
 * - MRZ Format: 3 lines x 30 characters each
 * - Font: OCR-B at 10 cpi (characters per inch) and 6 lpi (lines per inch)
 */
export const ICAO_9303_TD1_MRZ_HEIGHT_MM = 21.5;
export const ICAO_9303_TD1_MRZ_LINES = 3;
export const ICAO_9303_TD1_MRZ_CHARS_PER_LINE = 30;


const sizeClassesLandscape: Record<Id1Size, string> = {
  sm: "w-full max-w-[320px]",
  md: "w-full max-w-[430px]",
  lg: "w-full max-w-[560px]",
  full: "w-full",
  physical: "w-[85.60mm] h-[53.98mm] shrink-0",
};

const sizeClassesPortrait: Record<Id1Size, string> = {
  sm: "w-full max-w-[200px]",
  md: "w-full max-w-[270px]",
  lg: "w-full max-w-[350px]",
  full: "w-full",
  physical: "w-[53.98mm] h-[85.60mm] shrink-0",
};

function getAspectClass(size: Id1Size, isLandscape: boolean): string {
  if (size === "physical") {
    return "";
  }
  return isLandscape ? "aspect-[85.60/53.98]" : "aspect-[53.98/85.60]";
}

function getRoundedClass(
  rounded: boolean,
  size: Id1Size,
  roundedClassName?: string
): string {
  if (roundedClassName) {
    return roundedClassName;
  }
  if (!rounded) {
    return "";
  }
  if (size === "physical") {
    return "rounded-[3.18mm]";
  }
  return "rounded-[3.7%] sm:rounded-[14px] md:rounded-[16px]";
}

export const Id1Ratio: React.FC<Id1RatioProps> = ({
  orientation = "landscape",
  size = "md",
  rounded = true,
  roundedClassName,
  className = "",
  children,
  "aria-label": ariaLabel,
  "data-testid": dataTestId = "id1-ratio-container",
}) => {
  const isLandscape = orientation === "landscape";
  const sizeClass = isLandscape ? sizeClassesLandscape[size] : sizeClassesPortrait[size];
  const aspectClass = getAspectClass(size, isLandscape);
  const roundedClass = getRoundedClass(rounded, size, roundedClassName);

  return (
    <div
      data-testid={dataTestId}
      data-orientation={orientation}
      data-size={size}
      aria-label={ariaLabel}
      className={`relative box-border select-none isolate ${aspectClass} ${sizeClass} ${roundedClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
