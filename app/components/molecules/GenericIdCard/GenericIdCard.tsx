import React, { type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { CreditCard } from "lucide-react";
import { css, cx } from "styled-system/css";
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
          className={cx(
            "absolute inset-x-2 top-1.5 flex justify-between overflow-hidden opacity-60 font-mono tracking-widest uppercase pointer-events-none z-10",
            css({ fontSize: "3xs", color: "fg.muted" }),
          )}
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
            <div
              className={cx(
                "w-full h-full rounded-full flex items-center justify-center",
                css({
                  bg: "status.warning.fg",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "border.subtle",
                  boxShadow: "sm",
                }),
              )}
            >
              <span
                className={cx(
                  css({
                    fontFamily: "var(--font-mono)",
                    fontWeight: "bold",
                    fontSize: "3xs",
                    color: "fg.inverted",
                  }),
                )}
              >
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
              className={cx(
                "w-full h-full rounded-[3px] flex items-center justify-center p-0.5 overflow-hidden",
                css({
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "border.default",
                  bg: "bg.surface",
                }),
              )}
            >
              <div
                className={cx(
                  "w-full h-full grid grid-cols-2 gap-0 p-0.5 opacity-70",
                  css({
                    borderWidth: "1px",
                    borderStyle: "dashed",
                    borderColor: "border.default",
                    borderRadius: "2px",
                  }),
                )}
              >
                {ISO_PINS.map((pin) => (
                  <span
                    key={pin.id}
                    className={cx(
                      `flex items-center justify-center ${pin.border}`.trim(),
                      css({
                        fontFamily: "var(--font-mono)",
                        fontSize: "3xs",
                        color: "fg.muted",
                        borderColor: "border.default",
                      }),
                    )}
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
              className={cx(
                "w-full h-full rounded-[3px] flex flex-col items-center justify-center p-0.5",
                css({
                  borderWidth: "1px",
                  borderStyle: "dashed",
                  borderColor: "accent.default",
                  bg: "bg.surface",
                }),
              )}
            >
              <span
                className={cx(
                  css({
                    fontFamily: "var(--font-mono)",
                    fontWeight: "bold",
                    lineHeight: "tight",
                    fontSize: "3xs",
                    color: "accent.default",
                  }),
                )}
              >
                7816-2
              </span>
              <span
                className={cx(
                  css({
                    fontFamily: "var(--font-mono)",
                    lineHeight: "none",
                    mt: "0.5",
                    fontSize: "3xs",
                    color: "status.primary.fg",
                  }),
                )}
              >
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
              className={cx("w-8 h-8 mb-2", css({ color: "fg.muted" }))}
              aria-hidden="true"
            />
            <span
              className={cx(
                "text-xs font-mono font-medium",
                css({ color: "fg.default" }),
              )}
            >
              {t("card.id1Format", "ISO/IEC 7810 ID-1")}
            </span>
          </div>
        )}
    </Card>
  );
};
