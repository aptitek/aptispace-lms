import React, { type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { CreditCard } from "lucide-react";
import {
  Card,
  type CardVariant,
  type CardOrientation,
} from "~/components/atoms/Card";
import {
  Electronics,
  type ElectronicsFinish,
  type ElectronicsPinCount,
} from "~/components/atoms/Electronics";
import { Guilloche, type GuillocheVariant } from "~/components/atoms/Guilloche";
import { HoloSticker } from "~/components/atoms/HoloSticker";
import { IcaoMrzZone } from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { type Td1MrzData } from "~/lib/icao9303";

export type GenericIdCardVariant = CardVariant | "chip-slot";
export type GenericIdCardFace = "recto" | "verso";
export type GenericIdCardChipType =
  "empty-cavity" | "security-chip" | "blueprint";
export type GenericIdCardChipSide = "left" | "right";
export type GenericIdCardRotation = 0 | 180;
export type HoloLogoPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "center-right"
  | "center";

export interface GenericIdCardProps {
  variant?: GenericIdCardVariant;
  size?: "sm" | "md" | "lg" | "physical" | "full" | string;
  orientation?: CardOrientation;
  face?: GenericIdCardFace;
  showChipSlot?: boolean;
  chipSide?: GenericIdCardChipSide;
  rotation?: GenericIdCardRotation;
  chipType?: GenericIdCardChipType;
  chipFinish?: ElectronicsFinish;
  chipPinCount?: ElectronicsPinCount;
  showNfcCircuit?: boolean;
  nfcVariant?: ElectronicsFinish;
  nfcTurns?: number;
  showMrzSlot?: boolean;
  mrzData?: Td1MrzData;
  mrzLines?: [string, string, string];
  showMrzValidation?: boolean;
  mrzSlot?: ReactNode;
  mrzClassName?: string;
  showDimensionsGuide?: boolean;
  showSecurityLayers?: boolean;
  securityPreset?: string;
  showGuilloche?: boolean;
  guillocheVariant?: GuillocheVariant;
  showMicrotext?: boolean;
  microtextContent?: string;
  showHoloLogo?: boolean;
  holoLogoPosition?: HoloLogoPosition;
  showHoloOverlay?: boolean;
  holoStrength?: number;
  rounded?: boolean;
  className?: string;
  surfaceClassName?: string;
  children?: ReactNode;
  alt?: string;
  "data-testid"?: string;
}

const ISO_7816_CHIP_WIDTH_MM = 12.0;
const ISO_7816_CHIP_HEIGHT_MM = 10.5;
const DEFAULT_PIN_COUNT: ElectronicsPinCount = 8;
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

const POSITION_CLASSES: Record<HoloLogoPosition, string> = {
  "top-right": "top-3 right-3 sm:top-3.5 sm:right-3.5",
  "top-left": "top-3 left-3 sm:top-3.5 sm:left-3.5",
  "bottom-right": "bottom-3 right-3 sm:bottom-3.5 sm:right-3.5",
  "bottom-left": "bottom-3 left-3 sm:bottom-3.5 sm:left-3.5",
  "center-right": "top-1/2 -translate-y-1/2 right-3 sm:right-4",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

const MICROTEXT_REPEAT = 4;

function resolveChipPositionClass(
  isLandscape: boolean,
  isRight: boolean,
): string {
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
  showGuilloche = false,
  guillocheVariant = "blue-gold",
  showMicrotext = false,
  microtextContent = "APTISPACE LMS • VERIFIED IDENTITY • ISO/IEC 7810 ID-1 • ICAO 9303 • ",
  showHoloLogo = false,
  holoLogoPosition = "top-right",
  showHoloOverlay = false,
  holoStrength = 1,
  rounded = true,
  className = "",
  surfaceClassName = "",
  children,
  alt,
  "data-testid": dataTestId = "generic-id-card",
}) => {
  const { t } = useTranslation();
  const isLandscape = orientation === "landscape";
  const resolvedAlt =
    alt || t("card.genericCardAria", "ID-1 Identification Card");
  const resolvedChipSide: GenericIdCardChipSide =
    chipSide === "right" || rotation === ROTATION_180 ? "right" : "left";

  const isBlueprintMode = variant === "blueprint" || showDimensionsGuide;
  const isChipSlotActive = showChipSlot || isBlueprintMode;
  const isNfcActive = variant === "transparent" || showNfcCircuit;
  const isMrzActive =
    showMrzSlot || Boolean(mrzData) || Boolean(mrzLines) || Boolean(mrzSlot);
  const chipPositionClass = resolveChipPositionClass(
    isLandscape,
    resolvedChipSide === "right",
  );

  return (
    <Card
      ratio="id-1"
      orientation={orientation}
      variant={variant}
      rounded={rounded ? "xl" : "none"}
      role="region"
      aria-label={resolvedAlt}
      data-testid={dataTestId}
      data-variant={variant}
      data-face={face}
      data-rotation={rotation}
      data-chip-side={resolvedChipSide}
      className={`relative overflow-hidden flex flex-col justify-between select-none ${className} ${surfaceClassName}`.trim()}
    >
      {/* 1. Modular Guilloche Spirograph Layer */}
      {showGuilloche && (
        <Guilloche
          variant={guillocheVariant}
          data-testid="card-guilloche-layer"
        />
      )}

      {/* 2. Microtext Security Printing Band */}
      {showMicrotext && (
        <div
          data-testid="card-microtext-layer"
          aria-hidden="true"
          className="absolute inset-x-2 top-1.5 flex justify-between overflow-hidden opacity-60 text-[5px] sm:text-[6px] font-mono tracking-widest uppercase text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] pointer-events-none z-10"
        >
          <span className="truncate">
            {microtextContent.repeat(MICROTEXT_REPEAT)}
          </span>
        </div>
      )}

      {/* 3. Holographic Security Logo (OVD) */}
      {showHoloLogo && (
        <div
          className={`absolute z-20 pointer-events-none select-none ${POSITION_CLASSES[holoLogoPosition]}`}
        >
          <HoloSticker
            className="w-7 h-7 sm:w-8 sm:h-8"
            roundedClassName="rounded-full"
            refractionStrength={1.4}
            spotlightIntensity={1.2}
            data-testid="card-holo-logo"
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[var(--solarized-yellow)] via-[var(--solarized-orange)] to-[var(--solarized-red)] flex items-center justify-center border border-white/30 shadow-sm">
              <span className="text-[6px] font-mono font-bold text-[var(--solarized-base03)]">
                OVD
              </span>
            </div>
          </HoloSticker>
        </div>
      )}

      {/* 4. Holographic Sheen Overlay */}
      {showHoloOverlay && (
        <HoloSticker
          refractionStrength={holoStrength}
          tilt={false}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          data-testid="card-holo-overlay"
        />
      )}

      {/* 5. Electronics (NFC Coil / RFID) */}
      {isNfcActive && (
        <Electronics
          type="nfc-circuit"
          finish={nfcVariant}
          turns={nfcTurns}
          chipSide={resolvedChipSide}
          hasChipDie={!isChipSlotActive}
          data-testid="card-nfc-circuit"
        />
      )}

      {/* 6. ISO 7816-2 Chip Slot Cavity or Contact Chip */}
      {isChipSlotActive && (
        <div
          data-testid="chip-slot-container"
          aria-label={t("card.chipSlot", "Smart Card Chip")}
          className={`absolute z-20 pointer-events-none select-none ${chipPositionClass}`.trim()}
        >
          {chipType === "security-chip" && (
            <Electronics
              type="chip"
              finish={chipFinish}
              pinCount={chipPinCount}
              data-testid="card-contact-chip"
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
              className="w-full h-full rounded-[3px] border border-dashed border-[var(--solarized-cyan)] bg-[var(--solarized-base02)]/80 flex flex-col items-center justify-center p-0.5"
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
        <div className="relative z-10 w-full h-full flex flex-col justify-between">
          {children}
        </div>
      )}

      {/* ICAO Doc 9303 TD1 MRZ Slot */}
      {isMrzActive && (
        <div
          data-testid="td1-mrz-slot-container"
          aria-label={t("card.td1Mrz", "MRZ Zone")}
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

      {/* Empty Card State */}
      {!children &&
        !isBlueprintMode &&
        !isChipSlotActive &&
        !isNfcActive &&
        !isMrzActive && (
          <div
            data-testid="empty-card-placeholder"
            className="w-full h-full flex flex-col items-center justify-center p-4 text-center opacity-40 hover:opacity-75 transition-opacity"
          >
            <CreditCard
              className="w-8 h-8 text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] mb-2"
              aria-hidden="true"
            />
            <span className="text-xs font-mono font-medium text-[var(--solarized-base00)] dark:text-[var(--solarized-base0)]">
              {t("card.id1Format", "ISO/IEC 7810 ID-1")}
            </span>
          </div>
        )}
    </Card>
  );
};
