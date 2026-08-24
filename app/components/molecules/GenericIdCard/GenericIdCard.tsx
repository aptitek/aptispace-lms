import React, {
  type ReactNode,
  useRef,
  useState,
  useCallback,
} from "react";
import { useTranslation } from "react-i18next";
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
import { type Td1MrzData } from "~/lib/icao9303";

export type GenericIdCardVariant =
  | "blank"
  | "chip-slot"
  | "blueprint"
  | "embossed"
  | "matte"
  | "glossy"
  | "glass"
  | "transparent";

export type GenericIdCardFace = "recto" | "verso";
export type GenericIdCardChipType = "empty-cavity" | "security-chip" | "blueprint";
export type GenericIdCardChipSide = "left" | "right";
export type GenericIdCardRotation = 0 | 180;

const DEFAULT_PIN_COUNT: SecurityChipPinCount = 8;
const DEFAULT_NFC_TURNS = 4;
const ROTATION_180 = 180;
const POINTER_DIVISOR = 2;
const BOUND_MIN = -1;
const BOUND_MAX = 1;
const CENTER_OFFSET = 0.5;
const COORDINATE_PRECISION = 3;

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

const variantStyles: Record<
  GenericIdCardVariant,
  {
    container: string;
    border: string;
    shadow: string;
  }
> = {
  blank: {
    container:
      "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100",
    border: "border border-neutral-200/90 dark:border-neutral-800",
    shadow:
      "shadow-[0_4px_20px_-2px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_-2px_rgba(0,0,0,0.5)]",
  },
  "chip-slot": {
    container:
      "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100",
    border: "border border-neutral-200/90 dark:border-neutral-800",
    shadow:
      "shadow-[0_4px_20px_-2px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_-2px_rgba(0,0,0,0.5)]",
  },
  blueprint: {
    container:
      "bg-blue-950 text-blue-100 dark:bg-slate-950 dark:text-cyan-200 font-mono",
    border: "border-2 border-dashed border-cyan-400/80 dark:border-cyan-500/80",
    shadow:
      "shadow-[0_0_24px_-4px_rgba(6,182,212,0.25)] ring-1 ring-cyan-500/30",
  },
  embossed: {
    container:
      "bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 text-neutral-900 dark:text-neutral-100",
    border:
      "border-2 border-neutral-300/80 dark:border-neutral-700/80 ring-1 ring-inset ring-white/60 dark:ring-white/10",
    shadow:
      "shadow-[0_6px_24px_-4px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.8)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.6)]",
  },
  matte: {
    container:
      "bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100",
    border: "border border-neutral-300 dark:border-neutral-700",
    shadow: "shadow-sm",
  },
  glossy: {
    container:
      "bg-gradient-to-br from-white via-neutral-50 to-neutral-200 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-950 text-neutral-900 dark:text-neutral-100",
    border: "border border-white/80 dark:border-neutral-700/80",
    shadow:
      "shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]",
  },
  glass: {
    container:
      "bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md text-neutral-900 dark:text-neutral-100",
    border: "border border-white/60 dark:border-white/10",
    shadow:
      "shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]",
  },
  transparent: {
    container:
      "bg-white/15 dark:bg-black/30 backdrop-blur-xl text-neutral-900 dark:text-neutral-100",
    border: "border border-white/50 dark:border-white/20",
    shadow:
      "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.6)]",
  },
};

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
  showHoloOverlay = false,
  holoStrength = 1,
  holoPattern,
  rounded = true,
  className = "",
  surfaceClassName = "",
  children,
  alt,
  "data-testid": dataTestId = "generic-id-card",
}) => {
  const { t } = useTranslation();
  const theme = variantStyles[variant];
  const isLandscape = orientation === "landscape";
  const resolvedAlt = alt || t("card.genericCardAria");
  const resolvedChipSide: GenericIdCardChipSide =
    chipSide === "right" || rotation === ROTATION_180 ? "right" : "left";

  const cardSurfaceRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardSurfaceRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const posX = e.clientX - bounds.left;
    const posY = e.clientY - bounds.top;

    const ratioX = posX / bounds.width - CENTER_OFFSET;
    const ratioY = posY / bounds.height - CENTER_OFFSET;

    const pointerX = Math.max(BOUND_MIN, Math.min(BOUND_MAX, ratioX * POINTER_DIVISOR));
    const pointerY = Math.max(BOUND_MIN, Math.min(BOUND_MAX, ratioY * POINTER_DIVISOR));

    card.style.setProperty("--sticker-pointer-x", pointerX.toFixed(COORDINATE_PRECISION));
    card.style.setProperty("--sticker-pointer-y", pointerY.toFixed(COORDINATE_PRECISION));
  }, []);

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    const card = cardSurfaceRef.current;
    if (card) {
      card.style.setProperty("--sticker-pointer-x", "0");
      card.style.setProperty("--sticker-pointer-y", "0");
    }
  }, []);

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
  const chipPositionClass = getChipSlotPositionClass(
    size,
    isLandscape,
    resolvedChipSide
  );

  return (
    <Id1Ratio
      orientation={orientation}
      size={size}
      rounded={rounded}
      className={className}
      data-testid={dataTestId}
    >
      <div
        ref={cardSurfaceRef}
        role="region"
        aria-label={resolvedAlt}
        data-variant={variant}
        data-face={face}
        data-chip-side={resolvedChipSide}
        data-rotation={rotation}
        data-hovered={isHovered}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between select-none ${theme.container} ${theme.border} ${theme.shadow} ${surfaceClassName}`.trim()}
      >
        {/* Holographic Security Overlay Layer (Strictly INSIDE the card substrate) */}
        {showHoloOverlay && (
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
                className="w-full h-full rounded-[3px] border border-neutral-300/90 dark:border-neutral-700/90 bg-neutral-100/90 dark:bg-neutral-800/80 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.25)] flex items-center justify-center p-0.5 overflow-hidden"
              >
                <div className="w-full h-full border border-dashed border-neutral-400/60 dark:border-neutral-600/60 rounded-[2px] grid grid-cols-2 gap-0 p-0.5 opacity-70">
                  {ISO_PINS.map((pin) => (
                    <span
                      key={pin.id}
                      className={`text-[5.5px] font-mono text-neutral-500 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700 flex items-center justify-center ${pin.border}`.trim()}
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
                className="w-full h-full rounded-[3px] border border-dashed border-cyan-400 bg-cyan-950/40 flex flex-col items-center justify-center p-0.5"
              >
                <span className="text-[6px] font-mono font-bold text-cyan-300 leading-tight">
                  7816-2
                </span>
                <span className="text-[5px] font-mono text-cyan-400 leading-none mt-0.5">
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
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border-2 border-dashed border-neutral-400 dark:border-neutral-600 flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-neutral-400 dark:text-neutral-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <line x1="7" y1="15" x2="11" y2="15" />
                </svg>
              </div>
              <span className="text-[11px] sm:text-xs font-mono font-medium tracking-wide text-neutral-600 dark:text-neutral-400">
                {t("card.id1Format")}
              </span>
              <span className="text-[9px] sm:text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">
                {t("card.emptyCardPlaceholder")}
              </span>
            </div>
          )}
      </div>
    </Id1Ratio>
  );
};
