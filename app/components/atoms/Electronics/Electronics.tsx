import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

export type ElectronicsType =
  | "chip"
  | "nfc-circuit"
  | "dual-interface"
  | "antenna"
  | "contact-plate"
  | "connector-bus";

export type ElectronicsFinish =
  "gold" | "silver" | "bronze" | "copper" | "cyan-laser";
export type ElectronicsChipSide = "left" | "right";
export type ElectronicsPinCount = 6 | 8;

export interface ElectronicPoint {
  x: number;
  y: number;
}

export type ElectronicAnchor =
  | "chip-C1"
  | "chip-C2"
  | "chip-C3"
  | "chip-C4"
  | "chip-C5"
  | "chip-C6"
  | "chip-C7"
  | "chip-C8"
  | "antenna-feed-top"
  | "antenna-feed-bottom"
  | "bus-rail-top"
  | "bus-rail-bottom"
  | "sensor-pad-1"
  | "sensor-pad-2";

export interface ElectronicTrace {
  id: string;
  from: ElectronicAnchor | ElectronicPoint;
  to: ElectronicAnchor | ElectronicPoint;
  pathType?: "orthogonal" | "direct" | "curved" | "bus";
  finish?: ElectronicsFinish;
  showVias?: boolean;
  strokeWidth?: number;
  label?: string;
}

export interface ElectronicsProps {
  /**
   * Component type rendering mode.
   * @default "dual-interface"
   */
  type?: ElectronicsType;
  /**
   * Conductive metal finish mapped to Solarized theme colors.
   * @default "gold"
   */
  finish?: ElectronicsFinish;
  /**
   * Chip slot placement ("left" | "right").
   * @default "left"
   */
  chipSide?: ElectronicsChipSide;
  /**
   * ISO 7816 contact pin configuration (6 or 8 pin).
   * @default 8
   */
  pinCount?: ElectronicsPinCount;
  /**
   * Number of outer antenna spiral turns.
   * @default 4
   */
  turns?: number;
  /**
   * Number of inner coupling coil turns.
   * @default 4
   */
  couplingTurns?: number;
  /**
   * Whether to render the IC silicon microchip die and bond wire pads.
   * @default true
   */
  hasChipDie?: boolean;
  /**
   * Whether to display the insulated crossover jumper bridge.
   * @default true
   */
  showBridgeJumper?: boolean;
  /**
   * Additional conductive traces / connector buses linking components.
   */
  connectors?: ElectronicTrace[];
  /**
   * Size preset for chip or container.
   * @default "full"
   */
  size?: "sm" | "md" | "lg" | "full";
  /**
   * Custom opacity class.
   * @default "opacity-90"
   */
  opacityClassName?: string;
  /**
   * Custom outer container class name.
   */
  className?: string;
  /**
   * Accessible description label.
   */
  alt?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

// Color Theme Palettes strictly using Panda CSS Semantic Theme Tokens
// Using light reflection highlights (bg.elevated / fg.inverted / specular) and crisp dark trace lines (fg.emphasized / fg.default / border.default)
const finishThemes: Record<
  ElectronicsFinish,
  {
    gradientStart: string;
    gradientMid: string;
    gradientEnd: string;
    strokeColor: string;
    antennaStroke: string;
    glowColor: string;
    viaColor: string;
    chipColor: string;
    dieColor: string;
    grooveColor: string;
  }
> = {
  gold: {
    gradientStart: "var(--colors-status-yellow-fg)",
    gradientMid: "var(--colors-bg-elevated)", // Light specular reflection
    gradientEnd: "var(--colors-status-yellow-fg)",
    strokeColor: "var(--colors-status-yellow-fg)",
    antennaStroke: "var(--colors-status-yellow-fg)",
    glowColor: "var(--colors-status-yellow-bg)",
    viaColor: "var(--colors-status-yellow-fg)",
    chipColor: "var(--colors-bg-surface)",
    dieColor: "var(--colors-status-yellow-fg)",
    grooveColor: "var(--colors-fg-emphasized)", // Crisp dark trace grooves
  },
  copper: {
    gradientStart: "var(--colors-status-orange-fg)",
    gradientMid: "var(--colors-bg-elevated)", // Light specular reflection
    gradientEnd: "var(--colors-status-orange-fg)",
    strokeColor: "var(--colors-status-orange-fg)",
    antennaStroke: "var(--colors-status-orange-fg)",
    glowColor: "var(--colors-status-orange-bg)",
    viaColor: "var(--colors-status-orange-fg)",
    chipColor: "var(--colors-bg-surface)",
    dieColor: "var(--colors-status-orange-fg)",
    grooveColor: "var(--colors-fg-emphasized)", // Crisp dark trace grooves
  },
  silver: {
    gradientStart: "var(--colors-fg-muted)",
    gradientMid: "var(--colors-bg-elevated)", // Light specular reflection
    gradientEnd: "var(--colors-fg-subtle)",
    strokeColor: "var(--colors-fg-emphasized)",
    antennaStroke: "var(--colors-fg-emphasized)",
    glowColor: "var(--colors-caelestia-glass-border)",
    viaColor: "var(--colors-fg-default)",
    chipColor: "var(--colors-bg-surface)",
    dieColor: "var(--colors-fg-default)",
    grooveColor: "var(--colors-fg-emphasized)", // Crisp dark trace grooves
  },
  bronze: {
    gradientStart: "var(--colors-status-orange-fg)",
    gradientMid: "var(--colors-bg-elevated)", // Light specular reflection
    gradientEnd: "var(--colors-status-yellow-fg)",
    strokeColor: "var(--colors-status-orange-fg)",
    antennaStroke: "var(--colors-status-orange-fg)",
    glowColor: "var(--colors-status-red-bg)",
    viaColor: "var(--colors-status-orange-fg)",
    chipColor: "var(--colors-bg-surface)",
    dieColor: "var(--colors-status-orange-fg)",
    grooveColor: "var(--colors-fg-emphasized)", // Crisp dark trace grooves
  },
  "cyan-laser": {
    gradientStart: "var(--colors-status-cyan-fg)",
    gradientMid: "var(--colors-bg-elevated)", // Light specular reflection
    gradientEnd: "var(--colors-status-cyan-fg)",
    strokeColor: "var(--colors-status-cyan-fg)",
    antennaStroke: "var(--colors-status-cyan-fg)",
    glowColor: "var(--colors-status-cyan-bg)",
    viaColor: "var(--colors-status-cyan-fg)",
    chipColor: "var(--colors-bg-surface)",
    dieColor: "var(--colors-status-cyan-fg)",
    grooveColor: "var(--colors-fg-emphasized)", // Crisp dark trace grooves
  },
};

const VIEW_W = 856;
const VIEW_H = 540;

const OUTER_COIL_BASE_X = 24;
const OUTER_COIL_BASE_Y = 24;
const OUTER_COIL_BASE_W = 808;
const OUTER_COIL_BASE_H = 492;
const OUTER_COIL_SPACING = 7;
const OUTER_COIL_BASE_RADIUS = 26;
const MIN_RADIUS = 6;
const BEZIER_CONTROL_FACTOR = 1.5;

const LEFT_CHIP_CENTER_X = 162.5;
const RIGHT_CHIP_CENTER_X = VIEW_W - LEFT_CHIP_CENTER_X;
const CHIP_CENTER_Y = 244.9;

const COUPLING_BASE_W = 177;
const COUPLING_BASE_H = 162;
const COUPLING_SPACING = 5.5;
const COUPLING_BASE_RADIUS = 16;

const ANCHOR_OFFSET_X = 20;
const ANCHOR_OFFSET_Y_1 = 14;
const ANCHOR_OFFSET_Y_2 = 22;
const FEED_OFFSET_X = 60;
const FEED_OFFSET_Y = 20;
const BUS_RAIL_Y = 36;
const SENSOR_PAD_OFFSET_Y = 50;

const JUMPER_OFFSET_X = 12;
const JUMPER_SPAN_Y = 45;
const JUMPER_RECT_OFFSET_X = 18;
const JUMPER_RECT_OFFSET_Y = 5;
const JUMPER_RECT_INSET_H = 10;
const CHIP_FRAME_OFFSET_X = 30;
const CHIP_FRAME_OFFSET_Y = 24;
const PIN_COUNT_8 = 8;
const DEFAULT_TURNS_COUNT = 4;

const PIN_OFFSET_X = 29;
const PIN_OFFSET_INNER_X = 8;
const PIN_OFFSET_INNER_Y = 8;
const PIN_OFFSET_Y = 23;
const PIN_OCT_X = 3;
const PIN_OCT_Y = 14;

const DEFAULT_CONNECTOR_STROKE = 1.6;
const CONNECTOR_CURVE_OFFSET = 20;
const CONNECTOR_LABEL_OFFSET = 4;

const CHIP_DIE_W = 54;
const CHIP_DIE_H = 46;
const SILICON_DIE_W = 26;
const SILICON_DIE_H = 22;

function generateSpiralCoilPath(
  turns: number,
  baseX: number,
  baseY: number,
  baseW: number,
  baseH: number,
  spacing: number,
  baseRadius: number,
): string {
  const commands: string[] = [];
  const startX = baseX + baseRadius;
  const startY = baseY;

  commands.push(`M ${startX.toFixed(2)} ${startY.toFixed(2)}`);

  for (let i = 0; i < turns; i++) {
    const x = baseX + i * spacing;
    const y = baseY + i * spacing;
    const w = baseW - 2 * i * spacing;
    const h = baseH - 2 * i * spacing;
    const r = Math.max(MIN_RADIUS, baseRadius - i * spacing);
    const nextY = y + spacing;
    const nextR = Math.max(MIN_RADIUS, baseRadius - (i + 1) * spacing);

    commands.push(`H ${(x + w - r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${(x + w).toFixed(2)} ${(y + r).toFixed(2)}`,
    );

    commands.push(`V ${(y + h - r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${(x + w - r).toFixed(2)} ${(y + h).toFixed(2)}`,
    );

    commands.push(`H ${(x + r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${x.toFixed(2)} ${(y + h - r).toFixed(2)}`,
    );

    commands.push(`V ${(y + r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${(x + r).toFixed(2)} ${y.toFixed(2)}`);

    if (i < turns - 1) {
      commands.push(
        `C ${(x + r * BEZIER_CONTROL_FACTOR).toFixed(2)} ${y.toFixed(2)}, ${(x + r * BEZIER_CONTROL_FACTOR).toFixed(2)} ${nextY.toFixed(2)}, ${(x + spacing + nextR).toFixed(2)} ${nextY.toFixed(2)}`,
      );
    }
  }

  return commands.join(" ");
}

const PERCENT_MAX = 100;

function resolveAnchorPosition(
  anchor: ElectronicAnchor | ElectronicPoint,
  chipCenterX: number,
): ElectronicPoint {
  if (typeof anchor === "object") {
    // If given as percentage (0-100 or 0-1), scale to card canvas viewbox (856 x 540)
    const rawX = anchor.x <= 1 ? anchor.x * PERCENT_MAX : anchor.x;
    const rawY = anchor.y <= 1 ? anchor.y * PERCENT_MAX : anchor.y;

    const scaledX =
      rawX <= PERCENT_MAX ? (rawX / PERCENT_MAX) * VIEW_W : anchor.x;
    const scaledY =
      rawY <= PERCENT_MAX ? (rawY / PERCENT_MAX) * VIEW_H : anchor.y;

    return { x: scaledX, y: scaledY };
  }

  switch (anchor) {
    case "chip-C1":
      return {
        x: chipCenterX - ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y - ANCHOR_OFFSET_Y_1,
      };
    case "chip-C2":
      return { x: chipCenterX - ANCHOR_OFFSET_X, y: CHIP_CENTER_Y };
    case "chip-C3":
      return {
        x: chipCenterX - ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y + ANCHOR_OFFSET_Y_1,
      };
    case "chip-C4":
      return {
        x: chipCenterX - ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y + ANCHOR_OFFSET_Y_2,
      };
    case "chip-C5":
      return {
        x: chipCenterX + ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y - ANCHOR_OFFSET_Y_1,
      };
    case "chip-C6":
      return { x: chipCenterX + ANCHOR_OFFSET_X, y: CHIP_CENTER_Y };
    case "chip-C7":
      return {
        x: chipCenterX + ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y + ANCHOR_OFFSET_Y_1,
      };
    case "chip-C8":
      return {
        x: chipCenterX + ANCHOR_OFFSET_X,
        y: CHIP_CENTER_Y + ANCHOR_OFFSET_Y_2,
      };
    case "antenna-feed-top":
      return {
        x: OUTER_COIL_BASE_X + FEED_OFFSET_X,
        y: OUTER_COIL_BASE_Y + FEED_OFFSET_Y,
      };
    case "antenna-feed-bottom":
      return {
        x: OUTER_COIL_BASE_X + FEED_OFFSET_X,
        y: VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y,
      };
    case "bus-rail-top":
      return { x: VIEW_W / 2, y: BUS_RAIL_Y };
    case "bus-rail-bottom":
      return { x: VIEW_W / 2, y: VIEW_H - BUS_RAIL_Y };
    case "sensor-pad-1":
      return { x: chipCenterX, y: CHIP_CENTER_Y - SENSOR_PAD_OFFSET_Y };
    case "sensor-pad-2":
      return { x: chipCenterX, y: CHIP_CENTER_Y + SENSOR_PAD_OFFSET_Y };
    default:
      return { x: 0, y: 0 };
  }
}

export const Electronics: React.FC<ElectronicsProps> = ({
  type = "dual-interface",
  finish = "gold",
  chipSide = "left",
  pinCount = PIN_COUNT_8,
  turns = DEFAULT_TURNS_COUNT,
  couplingTurns = DEFAULT_TURNS_COUNT,
  hasChipDie = true,
  showBridgeJumper = true,
  connectors = [],
  size = "full",
  opacityClassName = "opacity-90",
  className = "",
  alt,
  "data-testid": dataTestId = "electronics-container",
}) => {
  const { t } = useTranslation();
  const theme = finishThemes[finish] || finishThemes.gold;
  const isLeft = chipSide === "left";
  const chipCenterX = isLeft ? LEFT_CHIP_CENTER_X : RIGHT_CHIP_CENTER_X;
  const couplingBaseX = chipCenterX - COUPLING_BASE_W / 2;
  const couplingBaseY = CHIP_CENTER_Y - COUPLING_BASE_H / 2;

  const showAntenna =
    type === "nfc-circuit" || type === "dual-interface" || type === "antenna";
  const showChip =
    type === "chip" || type === "dual-interface" || type === "contact-plate";

  const outerCoilPath = useMemo(() => {
    if (!showAntenna) return "";
    return generateSpiralCoilPath(
      turns,
      OUTER_COIL_BASE_X,
      OUTER_COIL_BASE_Y,
      OUTER_COIL_BASE_W,
      OUTER_COIL_BASE_H,
      OUTER_COIL_SPACING,
      OUTER_COIL_BASE_RADIUS,
    );
  }, [showAntenna, turns]);

  const innerCouplingCoilPath = useMemo(() => {
    if (!showAntenna) return "";
    return generateSpiralCoilPath(
      couplingTurns,
      couplingBaseX,
      couplingBaseY,
      COUPLING_BASE_W,
      COUPLING_BASE_H,
      COUPLING_SPACING,
      COUPLING_BASE_RADIUS,
    );
  }, [showAntenna, couplingTurns, couplingBaseX, couplingBaseY]);

  const jumperX = isLeft
    ? couplingBaseX + COUPLING_BASE_W - JUMPER_OFFSET_X
    : couplingBaseX + JUMPER_OFFSET_X;
  const jumperY1 = CHIP_CENTER_Y - JUMPER_SPAN_Y;
  const jumperY2 = CHIP_CENTER_Y + JUMPER_SPAN_Y;

  const isStandalone = size !== "full" && type === "chip";
  const sizeClasses: Record<string, string> = {
    sm: "w-9 h-7",
    md: "w-12 h-9",
    lg: "w-14 h-11",
    full: "w-full h-full",
  };

  const containerClasses = isStandalone
    ? `relative inline-block ${sizeClasses[size] || sizeClasses.md} select-none ${opacityClassName} ${className}`.trim()
    : `absolute inset-0 pointer-events-none overflow-hidden select-none isolate ${opacityClassName} ${className}`.trim();

  const viewBox = isStandalone ? "0 0 60 48" : `0 0 ${VIEW_W} ${VIEW_H}`;
  const effectiveChipCenterX = isStandalone ? CHIP_FRAME_OFFSET_X : chipCenterX;
  const effectiveChipCenterY = isStandalone
    ? CHIP_FRAME_OFFSET_Y
    : CHIP_CENTER_Y;

  return (
    <div
      data-testid={dataTestId}
      data-type={type}
      data-finish={finish}
      data-variant={finish}
      data-chip-side={chipSide}
      aria-label={alt || t("card.securityChip")}
      className={containerClasses}
    >
      <svg
        viewBox={viewBox}
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`elec-grad-${finish}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={theme.gradientStart} />
            <stop offset="50%" stopColor={theme.gradientMid} />
            <stop offset="100%" stopColor={theme.gradientEnd} />
          </linearGradient>
          <filter
            id={`elec-glow-${finish}`}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="1.2"
              floodColor={theme.glowColor}
            />
          </filter>
        </defs>

        {/* 1. Main Outer Resonant Antenna Coils */}
        {showAntenna && (
          <path
            data-testid="electronics-main-antenna"
            d={outerCoilPath}
            fill="none"
            stroke={theme.strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#elec-glow-${finish})`}
          />
        )}

        {/* 2. Secondary Coupling Loop */}
        {showAntenna && (
          <path
            data-testid="electronics-coupling-antenna"
            d={innerCouplingCoilPath}
            fill="none"
            stroke={theme.strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#elec-glow-${finish})`}
          />
        )}

        {/* 3. Insulated Crossover Jumper Bridge */}
        {showAntenna && showBridgeJumper && (
          <g data-testid="electronics-jumper-bridge">
            <rect
              x={jumperX - JUMPER_RECT_OFFSET_X}
              y={jumperY1 + JUMPER_RECT_OFFSET_Y}
              width="36"
              height={jumperY2 - jumperY1 - JUMPER_RECT_INSET_H}
              rx="4"
              fill="var(--colors-bg-canvas)"
              fillOpacity="0.6"
              stroke={theme.viaColor}
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />
            <line
              x1={jumperX}
              y1={jumperY1}
              x2={jumperX}
              y2={jumperY2}
              stroke={theme.strokeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx={jumperX} cy={jumperY1} r="3" fill={theme.viaColor} />
            <circle cx={jumperX} cy={jumperY2} r="3" fill={theme.viaColor} />
          </g>
        )}

        {/* 4. Contact Chip / ISO 7816 Microchip Isolation Plate */}
        {showChip && (
          <g data-testid="electronics-chip-plate">
            {/* Outer Chip Frame */}
            <rect
              x={effectiveChipCenterX - CHIP_FRAME_OFFSET_X}
              y={effectiveChipCenterY - CHIP_FRAME_OFFSET_Y}
              width="60"
              height="48"
              rx="4"
              fill={`url(#elec-grad-${finish})`}
              stroke={theme.grooveColor}
              strokeWidth="1.2"
            />
            {/* Contact Grooves Pattern */}
            {pinCount === PIN_COUNT_8 ? (
              <g stroke={theme.grooveColor} strokeWidth="1.4" fill="none">
                {/* Horizontal isolation grooves */}
                <line
                  x1={effectiveChipCenterX - PIN_OFFSET_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                  x2={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                />
                <line
                  x1={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                  x2={effectiveChipCenterX + PIN_OFFSET_X}
                  y2={effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                />
                <line
                  x1={effectiveChipCenterX - PIN_OFFSET_X}
                  y1={effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                  x2={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                />
                <line
                  x1={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                  x2={effectiveChipCenterX + PIN_OFFSET_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                />
                {/* Vertical isolation grooves */}
                <line
                  x1={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_Y}
                  x2={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_Y}
                />
                <line
                  x1={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_Y}
                  x2={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_Y}
                />
                {/* Center Fuse Capsule / Die Inset */}
                <polygon
                  points={`
                    ${effectiveChipCenterX - PIN_OFFSET_INNER_X},${effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                    ${effectiveChipCenterX - PIN_OCT_X},${effectiveChipCenterY - PIN_OCT_Y}
                    ${effectiveChipCenterX + PIN_OCT_X},${effectiveChipCenterY - PIN_OCT_Y}
                    ${effectiveChipCenterX + PIN_OFFSET_INNER_X},${effectiveChipCenterY - PIN_OFFSET_INNER_Y}
                    ${effectiveChipCenterX + PIN_OFFSET_INNER_X},${effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                    ${effectiveChipCenterX + PIN_OCT_X},${effectiveChipCenterY + PIN_OCT_Y}
                    ${effectiveChipCenterX - PIN_OCT_X},${effectiveChipCenterY + PIN_OCT_Y}
                    ${effectiveChipCenterX - PIN_OFFSET_INNER_X},${effectiveChipCenterY + PIN_OFFSET_INNER_Y}
                  `}
                  fill={theme.dieColor}
                  fillOpacity="0.25"
                />
              </g>
            ) : (
              <g stroke={theme.grooveColor} strokeWidth="1.4" fill="none">
                {/* 6-Pin Contact Grooves */}
                <line
                  x1={effectiveChipCenterX - PIN_OFFSET_X}
                  y1={effectiveChipCenterY}
                  x2={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY}
                />
                <line
                  x1={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY}
                  x2={effectiveChipCenterX + PIN_OFFSET_X}
                  y2={effectiveChipCenterY}
                />
                <line
                  x1={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_Y}
                  x2={effectiveChipCenterX - PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_Y}
                />
                <line
                  x1={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y1={effectiveChipCenterY - PIN_OFFSET_Y}
                  x2={effectiveChipCenterX + PIN_OFFSET_INNER_X}
                  y2={effectiveChipCenterY + PIN_OFFSET_Y}
                />
              </g>
            )}
          </g>
        )}

        {/* 5. Silicon Die & Bonding Wire Pads (when active) */}
        {hasChipDie && showAntenna && !showChip && (
          <g data-testid="electronics-silicon-die">
            <rect
              x={chipCenterX - CHIP_DIE_W / 2}
              y={CHIP_CENTER_Y - CHIP_DIE_H / 2}
              width={CHIP_DIE_W}
              height={CHIP_DIE_H}
              rx="5"
              fill={theme.chipColor}
              fillOpacity="0.95"
              stroke={theme.strokeColor}
              strokeWidth="1"
            />
            <rect
              x={chipCenterX - SILICON_DIE_W / 2}
              y={CHIP_CENTER_Y - SILICON_DIE_H / 2}
              width={SILICON_DIE_W}
              height={SILICON_DIE_H}
              rx="2"
              fill={theme.dieColor}
              fillOpacity="0.3"
              stroke={theme.strokeColor}
              strokeWidth="0.8"
            />
            <text
              x={chipCenterX}
              y={CHIP_CENTER_Y}
              textAnchor="middle"
              dominantBaseline="central"
              fill={theme.dieColor}
              fontSize="6.5"
              fontFamily="monospace"
              fontWeight="bold"
            >
              NFC
            </text>
          </g>
        )}

        {/* 6. Extensible Conductive Connector & Trace System */}
        {connectors.length > 0 && (
          <g data-testid="electronics-connector-system">
            {connectors.map((trace) => {
              const pt1 = resolveAnchorPosition(trace.from, chipCenterX);
              const pt2 = resolveAnchorPosition(trace.to, chipCenterX);
              const traceTheme = finishThemes[trace.finish || finish] || theme;
              const width = trace.strokeWidth || DEFAULT_CONNECTOR_STROKE;

              let d = `M ${pt1.x} ${pt1.y} L ${pt2.x} ${pt2.y}`;
              if (trace.pathType === "orthogonal") {
                const midX = (pt1.x + pt2.x) / 2;
                d = `M ${pt1.x} ${pt1.y} H ${midX} V ${pt2.y} H ${pt2.x}`;
              } else if (trace.pathType === "curved") {
                const cx = (pt1.x + pt2.x) / 2;
                const cy = (pt1.y + pt2.y) / 2 - CONNECTOR_CURVE_OFFSET;
                d = `M ${pt1.x} ${pt1.y} Q ${cx} ${cy} ${pt2.x} ${pt2.y}`;
              }

              return (
                <g key={trace.id} data-testid={`connector-trace-${trace.id}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={traceTheme.strokeColor}
                    strokeWidth={width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {trace.showVias !== false && (
                    <>
                      <circle
                        cx={pt1.x}
                        cy={pt1.y}
                        r="2.5"
                        fill={traceTheme.viaColor}
                      />
                      <circle
                        cx={pt2.x}
                        cy={pt2.y}
                        r="2.5"
                        fill={traceTheme.viaColor}
                      />
                    </>
                  )}
                  {trace.label && (
                    <text
                      x={(pt1.x + pt2.x) / 2}
                      y={(pt1.y + pt2.y) / 2 - CONNECTOR_LABEL_OFFSET}
                      fill={traceTheme.viaColor}
                      fontSize="5"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {trace.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};

// Backward-compatibility aliases
export const SecurityChip: React.FC<
  Omit<ElectronicsProps, "type"> & {
    finish?: ElectronicsFinish;
    pinCount?: ElectronicsPinCount;
  }
> = (props) => <Electronics type="chip" {...props} />;

export const NfcCircuit: React.FC<
  Omit<ElectronicsProps, "type"> & { variant?: ElectronicsFinish }
> = ({ variant = "copper", ...props }) => (
  <Electronics type="nfc-circuit" finish={variant} {...props} />
);
