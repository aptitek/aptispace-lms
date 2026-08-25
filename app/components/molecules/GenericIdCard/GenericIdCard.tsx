import React, {
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { CreditCard } from "lucide-react";
import {
  Id1Ratio,
  ISO_7810_ID1_WIDTH_MM,
  ISO_7810_ID1_HEIGHT_MM,
  ISO_7816_CHIP_WIDTH_MM,
  ISO_7816_CHIP_HEIGHT_MM,
  type Id1Orientation,
  type Id1Size,
} from "~/components/atoms/Id1Ratio/Id1Ratio";
import {
  CardMaterial,
  type CardMaterialVariant,
} from "~/components/atoms/CardMaterial";
import {
  SecurityChip,
  type SecurityChipFinish,
  type SecurityChipPinCount,
} from "~/components/atoms/SecurityChip/SecurityChip";
import {
  NfcCircuit,
  type NfcCircuitFinish,
} from "~/components/atoms/NfcCircuit/NfcCircuit";
import {
  IcaoMrzZone,
} from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { HoloOverlay, type HoloPatternProps } from "~/components/atoms/HoloOverlay";
import {
  CardSecurityLayers,
  type CardSecurityLayersProps,
  type SecurityPreset,
  type HoloLogoPosition,
} from "~/components/molecules/CardSecurityLayers";
import {
  type HoloSecurityLogoProps,
} from "~/components/atoms/HoloSecurityLogo";
import { type GuillocheVariant } from "~/components/molecules/GuillocheBackground";
import { type Td1MrzData } from "~/lib/icao9303";

export type GenericIdCardVariant = CardMaterialVariant;

export type GenericIdCardFace = "recto" | "verso";
export type GenericIdCardChipType = "empty-cavity" | "security-chip" | "blueprint";
export type GenericIdCardChipSide = "left" | "right";
export type GenericIdCardRotation = 0 | 180;

const DEFAULT_PIN_COUNT: SecurityChipPinCount = 8;
const DEFAULT_NFC_TURNS = 4;
const ROTATION_180 = 180;

const ISO_PINS = [
  { id: "C1", border: "border-b border-r" },
  { id: "C5", border: "border-b" },
  { id: "C2", border: "border-b border-r" },
  { id: "C6", border: "border-b" },
  { id: "C3", border: "border-b border-r" },
  { id: "C7", border: "border-b" },
  { id: "C4", border: "border-r" },
  { id: "C8", border: "" },
] as const;

export interface GenericIdCardProps {
  /**
   * Visual aesthetic finish conforming to physical or technical standards.
   * @default "blank"
   */
  variant?: GenericIdCardVariant;
  /**
   * ID-1 standard orientation.
   * @default "landscape"
   */
  orientation?: Id1Orientation;
  /**
   * Display sizing preset or 1:1 physical millimeter scale.
   * @default "md"
   */
  size?: Id1Size;
  /**
   * Front (recto) or Back (verso) card face indicator.
   * @default "recto"
   */
  face?: GenericIdCardFace;
  /**
   * Whether to display the ISO/IEC 7816-2 chip slot / cavity.
   * Automatically enabled if variant is "chip-slot".
   * @default false
   */
  showChipSlot?: boolean;
  /**
   * Placement of the chip slot and NFC inner coupling loop ("left" or "right").
   * Supports 180° rotation / reverse orientation.
   * @default "left"
   */
  chipSide?: GenericIdCardChipSide;
  /**
   * Rotation angle (0 or 180 degrees).
   * Setting rotation to 180 automatically positions the chip and coupling coil on the right.
   * @default 0
   */
  rotation?: GenericIdCardRotation;
  /**
   * Render mode for the ISO/IEC 7816-2 chip slot:
   * - "empty-cavity": Milled physical substrate cavity with bonding pad indentation.
   * - "security-chip": Active EMV microchip contact plate.
   * - "blueprint": Technical contact isolation zones & C1-C8 pin labels.
   * @default "empty-cavity"
   */
  chipType?: GenericIdCardChipType;
  /**
   * Metal finish when chipType is "security-chip".
   * @default "gold"
   */
  chipFinish?: SecurityChipFinish;
  /**
   * Contact pad count when chipType is "security-chip" (6 or 8 pin).
   * @default 8
   */
  chipPinCount?: SecurityChipPinCount;
  /**
   * Whether to render the NFC / RFID continuous resonant coil antenna.
   * Automatically enabled if variant is "transparent".
   * @default false
   */
  showNfcCircuit?: boolean;
  /**
   * Metallic finish of the NFC antenna coil tracks.
   * @default "copper"
   */
  nfcVariant?: NfcCircuitFinish;
  /**
   * Number of concentric NFC coil turns.
   * @default 4
   */
  nfcTurns?: number;
  /**
   * Whether to display the ICAO Doc 9303 Part 5 TD1 (Type 1) Machine Readable Zone slot.
   * Standard 3 lines x 30 characters OCR-B at bottom of ID-1 card.
   * @default false
   */
  showMrzSlot?: boolean;
  /**
   * Structured identity data to generate ICAO 9303 TD1 MRZ lines and checksums.
   */
  mrzData?: Td1MrzData;
  /**
   * Raw 3x30 MRZ text lines. Overrides `mrzData` if supplied.
   */
  mrzLines?: [string, string, string];
  /**
   * Whether to display validation pass/fail badges on the MRZ zone.
   * @default false
   */
  showMrzValidation?: boolean;
  /**
   * Custom slot component to render inside the TD1 MRZ zone.
   */
  mrzSlot?: ReactNode;
  /**
   * Custom styling classes for the MRZ zone element.
   */
  mrzClassName?: string;
  /**
   * Show technical ISO/IEC 7810 & ISO/IEC 7816-2 & ICAO TD1 measurement guidelines.
   * @default false
   */
  showDimensionsGuide?: boolean;
  /**
   * Whether to display the modular multi-layer security features container.
   * Automatically enabled if showHoloLogo, showGuilloche, or securityPreset is defined.
   * @default false
   */
  showSecurityLayers?: boolean;
  /**
   * Security level preset configuration ("standard" | "enhanced" | "high-security" | "kinegram" | "custom").
   */
  securityPreset?: SecurityPreset;
  /**
   * Custom properties forwarded to CardSecurityLayers.
   */
  securityLayersProps?: Partial<CardSecurityLayersProps>;
  /**
   * Whether to display the Holographic Security Logo (OVD) seal.
   */
  showHoloLogo?: boolean;
  /**
   * Custom properties for the Holographic Security Logo.
   */
  holoLogoProps?: Partial<HoloSecurityLogoProps>;
  /**
   * Placement position of the Holographic Security Logo.
   * @default "top-right"
   */
  holoLogoPosition?: HoloLogoPosition;
  /**
   * Whether to display the anti-counterfeit Guilloche background pattern.
   */
  showGuilloche?: boolean;
  /**
   * Color theme variant for the Guilloche background pattern.
   * @default "blue-gold"
   */
  guillocheVariant?: GuillocheVariant;
  /**
   * Whether to display continuous microtext security printing bands.
   */
  showMicrotext?: boolean;
  /**
   * Custom microtext authentication string.
   */
  microtextContent?: string;
  /**
   * Whether to display the holographic optical sheen overlay strictly inside the card.
   * @default false
   */
  showHoloOverlay?: boolean;
  /**
   * Strength multiplier for holographic iridescent refraction (e.g. 0.5, 1, 1.5, 2).
   * @default 1
   */
  holoStrength?: number;
  /**
   * Custom holographic pattern configuration (texture URL, mask URL, mix blend mode, opacity).
   */
  holoPattern?: Omit<HoloPatternProps, "children">;
  /**
   * Whether to apply the nominal 3.18mm rounded corners.
   * @default true
   */
  rounded?: boolean;
  /**
   * Optional custom rounded corner class override.
   */
  roundedClassName?: string;
  /**
   * Optional custom classes for the outer wrapper.
   */
  className?: string;
  /**
   * Optional custom classes for the inner card surface.
   */
  surfaceClassName?: string;
  /**
   * Custom child layers (e.g. photo, badges, university details, or custom design).
   */
  children?: ReactNode;
  /**
   * Accessible card label.
   */
  alt?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

function getChipSlotPositionClass(
  size: Id1Size,
  isLandscape: boolean,
  chipSide: GenericIdCardChipSide
): string {
  const isRight = chipSide === "right";

  if (size === "physical") {
    if (isLandscape) {
      return isRight
        ? "right-[10.25mm] top-[19.23mm] w-[12.0mm] h-[10.5mm]"
        : "left-[10.25mm] top-[19.23mm] w-[12.0mm] h-[10.5mm]";
    }
    return isRight
      ? "right-[19.23mm] top-[10.25mm] w-[10.5mm] h-[12.0mm]"
      : "left-[19.23mm] top-[10.25mm] w-[10.5mm] h-[12.0mm]";
  }

  if (isLandscape) {
    return isRight
      ? "right-[11.97%] top-[35.62%] w-[14.02%] h-[19.45%]"
      : "left-[11.97%] top-[35.62%] w-[14.02%] h-[19.45%]";
  }

  return isRight
    ? "right-[35.62%] top-[11.97%] w-[19.45%] h-[14.02%]"
    : "left-[35.62%] top-[11.97%] w-[19.45%] h-[14.02%]";
}

function resolveRoundingClass(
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

export const GenericIdCard: React.FC<GenericIdCardProps> = ({
  variant = "blank",
  orientation = "landscape",
  size = "md",
  face = "recto",
  showChipSlot = false,
  chipSide = "left",
  rotation = 0,
  chipType = "empty-cavity",
  chipFinish = "gold",
  chipPinCount = DEFAULT_PIN_COUNT,
  showNfcCircuit = false,
  nfcVariant = "copper",
  nfcTurns = DEFAULT_NFC_TURNS,
  showMrzSlot = false,
  mrzData,
  mrzLines,
  showMrzValidation = false,
  mrzSlot,
  mrzClassName = "",
  showDimensionsGuide = false,
  showSecurityLayers = false,
  securityPreset,
  securityLayersProps,
  showHoloLogo = false,
  holoLogoProps,
  holoLogoPosition = "top-right",
  showGuilloche,
  guillocheVariant = "blue-gold",
  showMicrotext,
  microtextContent,
  showHoloOverlay,
  holoStrength = 1,
  holoPattern,
  rounded = true,
  roundedClassName,
  className = "",
  surfaceClassName = "",
  children,
  alt,
  "data-testid": dataTestId = "generic-id-card",
}) => {
  const { t } = useTranslation();
  const isLandscape = orientation === "landscape";
  const resolvedAlt = alt || t("card.genericCardAria");
  const resolvedChipSide: GenericIdCardChipSide =
    chipSide === "right" || rotation === ROTATION_180 ? "right" : "left";

  const widthDimension = isLandscape
    ? `${ISO_7810_ID1_WIDTH_MM.toFixed(2)} mm`
    : `${ISO_7810_ID1_HEIGHT_MM.toFixed(2)} mm`;

  const heightDimension = isLandscape
    ? `${ISO_7810_ID1_HEIGHT_MM.toFixed(2)} mm`
    : `${ISO_7810_ID1_WIDTH_MM.toFixed(2)} mm`;

  const isBlueprintMode = variant === "blueprint" || showDimensionsGuide;
  const isChipSlotActive = variant === "chip-slot" || showChipSlot || isBlueprintMode;
  const isNfcActive = variant === "transparent" || showNfcCircuit;
  const isMrzActive = showMrzSlot || Boolean(mrzData) || Boolean(mrzLines) || Boolean(mrzSlot);
  const isSecurityLayersActive =
    showSecurityLayers ||
    showHoloLogo ||
    Boolean(securityPreset) ||
    showGuilloche !== undefined ||
    showMicrotext !== undefined ||
    Boolean(securityLayersProps);

  const chipPositionClass = getChipSlotPositionClass(
    size,
    isLandscape,
    resolvedChipSide
  );

  const resolvedRoundingClass = resolveRoundingClass(
    rounded,
    size,
    roundedClassName
  );

  return (
    <Id1Ratio
      orientation={orientation}
      size={size}
      rounded={rounded}
      roundedClassName={resolvedRoundingClass}
      className={className}
      data-testid={dataTestId}
    >
      <CardMaterial
        variant={variant}
        role="region"
        aria-label={resolvedAlt}
        data-variant={variant}
        data-face={face}
        data-chip-side={resolvedChipSide}
        data-rotation={rotation}
        rounded={rounded}
        roundedClassName={resolvedRoundingClass}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between select-none ${surfaceClassName}`.trim()}
      >
        {/* Multi-Layer Modular Security Features Layer (Guilloche, Microtext, Holo Logo, Watermark) */}
        {isSecurityLayersActive && (
          <CardSecurityLayers
            preset={securityPreset}
            showGuilloche={showGuilloche}
            guillocheVariant={guillocheVariant}
            showMicrotext={showMicrotext}
            microtextContent={microtextContent}
            showHoloLogo={showHoloLogo || securityPreset !== undefined}
            holoLogoPosition={holoLogoPosition}
            holoLogoProps={holoLogoProps}
            showHoloOverlay={showHoloOverlay}
            holoStrength={holoStrength}
            holoPattern={holoPattern}
            {...securityLayersProps}
            data-testid="card-security-layers"
          />
        )}

        {/* Direct Holographic Security Overlay Layer (When standalone without full security layers) */}
        {!isSecurityLayersActive && showHoloOverlay && (
          <HoloOverlay
            holoStrength={holoStrength}
            pattern={holoPattern}
            data-testid="card-holo-overlay"
          />
        )}

        {/* NFC / RFID Antenna Coil Layer (Transparent Cards) */}
        {isNfcActive && (
          <NfcCircuit
            variant={nfcVariant}
            turns={nfcTurns}
            chipSide={resolvedChipSide}
            hasChipDie={!isChipSlotActive}
            data-testid="card-nfc-circuit"
          />
        )}

        {/* Technical Blueprint Grid & Guidelines Layer */}
        {isBlueprintMode && (
          <div
            data-testid="blueprint-overlay"
            className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-2 sm:p-3"
          >
            {/* Grid Pattern */}
            <svg
              className="absolute inset-0 w-full h-full opacity-15 dark:opacity-25"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="blueprint-grid"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 16 0 L 0 0 0 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
            </svg>

            {/* Top Dimension Markers */}
            <div className="flex items-center justify-between w-full text-[9px] sm:text-[10px] tracking-tight opacity-90">
              <span className="border-b border-l border-cyan-400 dark:border-cyan-300 px-1 py-0.5 font-mono">
                {t("card.id1Radius")}
              </span>
              <div
                data-testid="blueprint-width-marker"
                className="flex items-center gap-1 font-mono uppercase"
              >
                <span className="hidden sm:inline">↔</span>
                <span>{widthDimension}</span>
              </div>
              <span className="border-b border-r border-cyan-400 dark:border-cyan-300 px-1 py-0.5 font-mono">
                {t("card.id1Radius")}
              </span>
            </div>

            {/* Center Standard Badge & Chip Location */}
            <div className="flex flex-col items-center justify-center text-center opacity-80 pointer-events-none">
              <span className="text-[10px] sm:text-xs font-black tracking-widest uppercase font-mono">
                {t("card.blueprintTitle")}
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono tracking-tighter opacity-80 mt-0.5">
                {t("card.id1Dimensions")} • {t("card.blueprintThickness")}
              </span>
              <span
                data-testid="blueprint-chip-coords"
                className="text-[7.5px] sm:text-[8.5px] font-mono tracking-tight text-cyan-300 dark:text-cyan-400 mt-0.5"
              >
                {t("card.blueprintChipLocation")}
              </span>
              <span
                data-testid="blueprint-mrz-coords"
                className="text-[7px] sm:text-[8px] font-mono tracking-tight text-cyan-200 dark:text-cyan-300 mt-0.5"
              >
                {t("card.td1BlueprintZone")}
              </span>
            </div>

            {/* Bottom Dimension Markers */}
            <div className="flex items-center justify-between w-full text-[9px] sm:text-[10px] tracking-tight opacity-90">
              <span className="border-t border-l border-cyan-400 dark:border-cyan-300 px-1 py-0.5 font-mono">
                {t("card.id1Radius")}
              </span>
              <div
                data-testid="blueprint-height-marker"
                className="flex items-center gap-1 font-mono uppercase"
              >
                <span className="hidden sm:inline">↕</span>
                <span>{heightDimension}</span>
              </div>
              <span className="border-t border-r border-cyan-400 dark:border-cyan-300 px-1 py-0.5 font-mono">
                {t("card.id1Radius")}
              </span>
            </div>
          </div>
        )}

        {/* ISO/IEC 7816-2 Chip Slot / Cavity */}
        {isChipSlotActive && (
          <div
            data-testid="chip-slot-container"
            aria-label={t("card.chipSlot")}
            className={`absolute z-20 pointer-events-none select-none ${chipPositionClass}`.trim()}
          >
            {chipType === "security-chip" && (
              <SecurityChip
                size="full"
                finish={chipFinish}
                pinCount={chipPinCount}
              />
            )}

            {chipType === "empty-cavity" && (
              <div
                data-testid="chip-slot-cavity"
                className="w-full h-full rounded-[3px] border border-[var(--solarized-base1)]/40 dark:border-[var(--solarized-base01)]/50 bg-[var(--solarized-base2)]/70 dark:bg-[var(--solarized-base02)]/70 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.25)] flex items-center justify-center p-0.5 overflow-hidden"
              >
                <div className="w-full h-full border border-dashed border-[var(--solarized-base1)]/50 dark:border-[var(--solarized-base01)]/50 rounded-[2px] grid grid-cols-2 gap-0 p-0.5 opacity-70">
                  {ISO_PINS.map((pin) => (
                    <span
                      key={pin.id}
                      className={`text-[5.5px] font-mono text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] border-[var(--solarized-base1)]/30 dark:border-[var(--solarized-base01)]/40 flex items-center justify-center ${pin.border}`.trim()}
                    >
                      {pin.id}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {chipType === "blueprint" && (
              <div
                data-testid="chip-slot-blueprint"
                className="w-full h-full rounded-[3px] border border-dashed border-[var(--solarized-cyan)] bg-[var(--solarized-base03)]/60 flex flex-col items-center justify-center p-0.5"
              >
                <span className="text-[6px] font-mono font-bold text-[var(--solarized-cyan)] leading-tight">
                  7816-2
                </span>
                <span className="text-[5px] font-mono text-[var(--solarized-blue)] leading-none mt-0.5">
                  {ISO_7816_CHIP_WIDTH_MM}×{ISO_7816_CHIP_HEIGHT_MM}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Card Body Content */}
        {children && (
          <div className="relative z-0 w-full h-full flex flex-col justify-between">
            {children}
          </div>
        )}

        {/* ICAO Doc 9303 Part 5 TD1 (Type 1) MRZ Slot */}
        {isMrzActive && (
          <div
            data-testid="td1-mrz-slot-container"
            aria-label={t("card.td1Mrz")}
            className="relative z-20 w-full p-2 pt-0 mt-auto"
          >
            {mrzSlot || (
              <IcaoMrzZone
                data={mrzData}
                lines={mrzLines}
                showValidation={showMrzValidation}
                className={mrzClassName}
              />
            )}
          </div>
        )}

        {/* Empty Placeholder Slot (when no children, no blueprint, no chip, and no MRZ) */}
        {!children &&
          !isBlueprintMode &&
          !isChipSlotActive &&
          !isNfcActive &&
          !isMrzActive && (
            <div
              data-testid="empty-card-placeholder"
              className="w-full h-full flex flex-col items-center justify-center p-4 text-center opacity-40 hover:opacity-75 transition-opacity"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border-2 border-dashed border-[var(--solarized-base1)]/40 dark:border-[var(--solarized-base01)]/50 flex items-center justify-center mb-2">
                <CreditCard
                  className="w-5 h-5 text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)]"
                  aria-hidden="true"
                />
              </div>
              <span className="text-[11px] sm:text-xs font-mono font-medium tracking-wide text-[var(--solarized-base00)] dark:text-[var(--solarized-base0)]">
                {t("card.id1Format")}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[var(--solarized-base01)] dark:text-[var(--solarized-base01)] mt-0.5">
                {t("card.emptyCardPlaceholder")}
              </span>
            </div>
          )}
      </CardMaterial>
    </Id1Ratio>
  );
};
