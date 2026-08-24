import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

export type NfcCircuitFinish = "copper" | "gold" | "silver" | "cyan-laser";
export type NfcChipSide = "left" | "right";

export interface NfcCircuitProps {
  /**
   * Metallic finish of the conductive antenna tracks.
   * @default "copper"
   */
  variant?: NfcCircuitFinish;
  /**
   * Position of the microchip coupling loop (matches ISO/IEC 7816-2 chip slot).
   * @default "left"
   */
  chipSide?: NfcChipSide;
  /**
   * Number of concentric outer spiral antenna coil turns.
   * @default 4
   */
  turns?: number;
  /**
   * Number of concentric inner coupling coil turns surrounding the chip.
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
   * Whether to render the secondary inductive chip-coupling coil module.
   * @default true
   */
  showCouplingLoop?: boolean;
  /**
   * Custom opacity class.
   * @default "opacity-90"
   */
  opacityClassName?: string;
  /**
   * Custom class names for outer container.
   */
  className?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const finishStyles: Record<
  NfcCircuitFinish,
  {
    gradientStart: string;
    gradientMid: string;
    gradientEnd: string;
    strokeColor: string;
    glowColor: string;
    viaColor: string;
    chipColor: string;
  }
> = {
  copper: {
    gradientStart: "#f59e0b",
    gradientMid: "#b45309",
    gradientEnd: "#78350f",
    strokeColor: "url(#nfc-trace-copper)",
    glowColor: "rgba(217, 119, 6, 0.25)",
    viaColor: "#d97706",
    chipColor: "#1c1917",
  },
  gold: {
    gradientStart: "#fef08a",
    gradientMid: "#ca8a04",
    gradientEnd: "#854d0e",
    strokeColor: "url(#nfc-trace-gold)",
    glowColor: "rgba(202, 138, 4, 0.3)",
    viaColor: "#eab308",
    chipColor: "#0f172a",
  },
  silver: {
    gradientStart: "#f8fafc",
    gradientMid: "#94a3b8",
    gradientEnd: "#475569",
    strokeColor: "url(#nfc-trace-silver)",
    glowColor: "rgba(148, 163, 184, 0.25)",
    viaColor: "#cbd5e1",
    chipColor: "#020617",
  },
  "cyan-laser": {
    gradientStart: "#67e8f9",
    gradientMid: "#06b6d4",
    gradientEnd: "#0e7490",
    strokeColor: "url(#nfc-trace-cyan)",
    glowColor: "rgba(6, 182, 212, 0.4)",
    viaColor: "#22d3ee",
    chipColor: "#082f49",
  },
};

const VIEW_W = 856;
const VIEW_H = 540;

// Outer perimeter resonant antenna coil constants
const OUTER_COIL_BASE_X = 24;
const OUTER_COIL_BASE_Y = 24;
const OUTER_COIL_BASE_W = 808;
const OUTER_COIL_BASE_H = 492;
const OUTER_COIL_SPACING = 7;
const OUTER_COIL_BASE_RADIUS = 26;
const MIN_RADIUS = 6;
const DEFAULT_TURNS = 4;
const DEFAULT_COUPLING_TURNS = 4;
const BEZIER_CONTROL_FACTOR = 1.5;

// Exact ISO/IEC 7816-2 Chip Center & Surrounding Inner Coupling Coil Constants
// Chip left: 102.5, top: 192.4, width: 120, height: 105 -> Center: (162.5, 244.9)
const LEFT_CHIP_CENTER_X = 162.5;
const RIGHT_CHIP_CENTER_X = VIEW_W - LEFT_CHIP_CENTER_X; // 693.5
const CHIP_CENTER_Y = 244.9;

const COUPLING_BASE_W = 177;
const COUPLING_BASE_H = 162;
const COUPLING_SPACING = 5.5;
const COUPLING_BASE_RADIUS = 16;

const CHIP_DIE_W = 56;
const CHIP_DIE_H = 44;
const SILICON_DIE_W = 28;
const SILICON_DIE_H = 24;

const JUMPER_OFFSET_X = 12;
const JUMPER_SPAN_Y = 45;
const JUMPER_DIELECTRIC_PAD_X = 18;
const JUMPER_DIELECTRIC_PAD_Y = 5;
const JUMPER_DIELECTRIC_PAD_HEIGHT_DIFF = 10;

const FEED_OFFSET_X1 = 60;
const FEED_OFFSET_X2 = 24;
const FEED_OFFSET_X3 = 32;
const FEED_OFFSET_Y1 = 20;
const FEED_OFFSET_Y2 = 28;

const WIRE_BOND_OFFSET_X = 4;
const WIRE_BOND_TOP_Y = 9;
const WIRE_BOND_BOTTOM_Y = 5;

/**
 * Builds a continuous, perfectly-spaced rectangular spiral path with rounded corners.
 */
function generateSpiralCoilPath(
  turns: number,
  baseX: number,
  baseY: number,
  baseW: number,
  baseH: number,
  spacing: number,
  baseRadius: number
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

    // 1. Top edge -> top-right corner
    commands.push(`H ${(x + w - r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${(x + w).toFixed(2)} ${(y + r).toFixed(2)}`);

    // 2. Right edge -> bottom-right corner
    commands.push(`V ${(y + h - r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${(x + w - r).toFixed(2)} ${(y + h).toFixed(2)}`);

    // 3. Bottom edge -> bottom-left corner
    commands.push(`H ${(x + r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${x.toFixed(2)} ${(y + h - r).toFixed(2)}`);

    // 4. Left edge -> top-left corner
    commands.push(`V ${(y + r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${(x + r).toFixed(2)} ${y.toFixed(2)}`);

    // 5. Inward transition step to the next concentric turn
    if (i < turns - 1) {
      commands.push(
        `C ${(x + r * BEZIER_CONTROL_FACTOR).toFixed(2)} ${y.toFixed(2)}, ${(x + r * BEZIER_CONTROL_FACTOR).toFixed(2)} ${nextY.toFixed(2)}, ${(x + spacing + nextR).toFixed(2)} ${nextY.toFixed(2)}`
      );
    }
  }

  return commands.join(" ");
}

export const NfcCircuit: React.FC<NfcCircuitProps> = ({
  variant = "copper",
  chipSide = "left",
  turns = DEFAULT_TURNS,
  couplingTurns = DEFAULT_COUPLING_TURNS,
  hasChipDie = true,
  showBridgeJumper = true,
  showCouplingLoop = true,
  opacityClassName = "opacity-90",
  className = "",
  "data-testid": dataTestId = "nfc-circuit-container",
}) => {
  const { t } = useTranslation();
  const theme = finishStyles[variant];
  const gradId = `nfc-trace-${variant}`;

  const isLeft = chipSide === "left";
  const chipCenterX = isLeft ? LEFT_CHIP_CENTER_X : RIGHT_CHIP_CENTER_X;
  const couplingBaseX = chipCenterX - COUPLING_BASE_W / 2;
  const couplingBaseY = CHIP_CENTER_Y - COUPLING_BASE_H / 2;

  // Memoize outer perimeter spiral coil
  const outerCoilPath = useMemo(() => {
    return generateSpiralCoilPath(
      turns,
      OUTER_COIL_BASE_X,
      OUTER_COIL_BASE_Y,
      OUTER_COIL_BASE_W,
      OUTER_COIL_BASE_H,
      OUTER_COIL_SPACING,
      OUTER_COIL_BASE_RADIUS
    );
  }, [turns]);

  // Memoize inner coupling coil perfectly surrounding the chip
  const innerCouplingCoilPath = useMemo(() => {
    if (!showCouplingLoop) return "";
    return generateSpiralCoilPath(
      couplingTurns,
      couplingBaseX,
      couplingBaseY,
      COUPLING_BASE_W,
      COUPLING_BASE_H,
      COUPLING_SPACING,
      COUPLING_BASE_RADIUS
    );
  }, [showCouplingLoop, couplingTurns, couplingBaseX, couplingBaseY]);

  // Jumper bridge coordinates relative to coupling coil
  const jumperX = isLeft
    ? couplingBaseX + COUPLING_BASE_W - JUMPER_OFFSET_X
    : couplingBaseX + JUMPER_OFFSET_X;
  const jumperY1 = CHIP_CENTER_Y - JUMPER_SPAN_Y;
  const jumperY2 = CHIP_CENTER_Y + JUMPER_SPAN_Y;

  return (
    <div
      data-testid={dataTestId}
      data-variant={variant}
      data-chip-side={chipSide}
      aria-label={t("card.nfcCircuit")}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none isolate ${opacityClassName} ${className}`.trim()}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full h-full object-cover"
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

          <filter id={`nfc-glow-${variant}`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor={theme.glowColor} />
          </filter>
        </defs>

        {/* 1. Main Outer 13.56 MHz Resonant Spiral Coil */}
        <path
          data-testid="nfc-main-coil"
          d={outerCoilPath}
          fill="none"
          stroke={theme.strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#nfc-glow-${variant})`}
        />

        {/* 2. Secondary Inductive Module Coupling Loop (Surrounds the Chip Perfectly) */}
        {showCouplingLoop && (
          <path
            data-testid="nfc-coupling-coil"
            d={innerCouplingCoilPath}
            fill="none"
            stroke={theme.strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#nfc-glow-${variant})`}
          />
        )}

        {/* 3. Feed Tracks Connecting Outer Coil to Inner Chip Module */}
        <g data-testid="nfc-feed-tracks" stroke={theme.strokeColor} strokeWidth="1.6" fill="none">
          {isLeft ? (
            <>
              {/* Top Feed */}
              <path
                d={`M ${OUTER_COIL_BASE_X + FEED_OFFSET_X1} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y1} L ${couplingBaseX + FEED_OFFSET_X2} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y1} A 8 8 0 0 1 ${couplingBaseX + FEED_OFFSET_X3} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y2} L ${couplingBaseX + FEED_OFFSET_X3} ${couplingBaseY}`}
                strokeLinecap="round"
              />
              {/* Bottom Return Feed */}
              <path
                d={`M ${couplingBaseX + FEED_OFFSET_X3} ${couplingBaseY + COUPLING_BASE_H} L ${couplingBaseX + FEED_OFFSET_X3} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y2} A 8 8 0 0 1 ${couplingBaseX + FEED_OFFSET_X2} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y1} L ${OUTER_COIL_BASE_X + FEED_OFFSET_X1} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y1}`}
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {/* Right Side Top Feed */}
              <path
                d={`M ${VIEW_W - OUTER_COIL_BASE_X - FEED_OFFSET_X1} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y1} L ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X2} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y1} A 8 8 0 0 0 ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X3} ${OUTER_COIL_BASE_Y + FEED_OFFSET_Y2} L ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X3} ${couplingBaseY}`}
                strokeLinecap="round"
              />
              {/* Right Side Bottom Return Feed */}
              <path
                d={`M ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X3} ${couplingBaseY + COUPLING_BASE_H} L ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X3} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y2} A 8 8 0 0 0 ${couplingBaseX + COUPLING_BASE_W - FEED_OFFSET_X2} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y1} L ${VIEW_W - OUTER_COIL_BASE_X - FEED_OFFSET_X1} ${VIEW_H - OUTER_COIL_BASE_Y - FEED_OFFSET_Y1}`}
                strokeLinecap="round"
              />
            </>
          )}
        </g>

        {/* 4. Insulated Crossover Jumper Bridge */}
        {showBridgeJumper && (
          <g data-testid="nfc-jumper-bridge">
            {/* Insulator dielectric patch */}
            <rect
              x={jumperX - JUMPER_DIELECTRIC_PAD_X}
              y={jumperY1 + JUMPER_DIELECTRIC_PAD_Y}
              width="36"
              height={jumperY2 - jumperY1 - JUMPER_DIELECTRIC_PAD_HEIGHT_DIFF}
              rx="4"
              fill="#000000"
              fillOpacity="0.4"
              stroke={theme.viaColor}
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />
            {/* Top bridge trace */}
            <line
              x1={jumperX}
              y1={jumperY1}
              x2={jumperX}
              y2={jumperY2}
              stroke={theme.strokeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Contact Vias */}
            <circle cx={jumperX} cy={jumperY1} r="3.2" fill={theme.viaColor} />
            <circle cx={jumperX} cy={jumperY2} r="3.2" fill={theme.viaColor} />
            <circle cx={jumperX} cy={jumperY1} r="1.2" fill="#1e293b" />
            <circle cx={jumperX} cy={jumperY2} r="1.2" fill="#1e293b" />
          </g>
        )}

        {/* 5. IC Microchip Silicon Die (Centered Exactly Inside the Inner Coil) */}
        {hasChipDie && (
          <g data-testid="nfc-chip-die">
            {/* Epoxy potting encapsulation module */}
            <rect
              x={chipCenterX - CHIP_DIE_W / 2}
              y={CHIP_CENTER_Y - CHIP_DIE_H / 2}
              width={CHIP_DIE_W}
              height={CHIP_DIE_H}
              rx="5"
              fill={theme.chipColor}
              fillOpacity="0.92"
              stroke={theme.viaColor}
              strokeWidth="1"
            />
            {/* Silicon IC Die */}
            <rect
              x={chipCenterX - SILICON_DIE_W / 2}
              y={CHIP_CENTER_Y - SILICON_DIE_H / 2}
              width={SILICON_DIE_W}
              height={SILICON_DIE_H}
              rx="2"
              fill="#0f172a"
              stroke={theme.viaColor}
              strokeWidth="0.8"
            />
            {/* Die Gold Wire Bonding Marks */}
            <line
              x1={chipCenterX - CHIP_DIE_W / 2 + WIRE_BOND_OFFSET_X}
              y1={CHIP_CENTER_Y - WIRE_BOND_TOP_Y}
              x2={chipCenterX - SILICON_DIE_W / 2}
              y2={CHIP_CENTER_Y - WIRE_BOND_TOP_Y}
              stroke={theme.viaColor}
              strokeWidth="0.8"
            />
            <line
              x1={chipCenterX - CHIP_DIE_W / 2 + WIRE_BOND_OFFSET_X}
              y1={CHIP_CENTER_Y + WIRE_BOND_BOTTOM_Y}
              x2={chipCenterX - SILICON_DIE_W / 2}
              y2={CHIP_CENTER_Y + WIRE_BOND_BOTTOM_Y}
              stroke={theme.viaColor}
              strokeWidth="0.8"
            />
            <line
              x1={chipCenterX + SILICON_DIE_W / 2}
              y1={CHIP_CENTER_Y - WIRE_BOND_TOP_Y}
              x2={chipCenterX + CHIP_DIE_W / 2 - WIRE_BOND_OFFSET_X}
              y2={CHIP_CENTER_Y - WIRE_BOND_TOP_Y}
              stroke={theme.viaColor}
              strokeWidth="0.8"
            />
            <line
              x1={chipCenterX + SILICON_DIE_W / 2}
              y1={CHIP_CENTER_Y + WIRE_BOND_BOTTOM_Y}
              x2={chipCenterX + CHIP_DIE_W / 2 - WIRE_BOND_OFFSET_X}
              y2={CHIP_CENTER_Y + WIRE_BOND_BOTTOM_Y}
              stroke={theme.viaColor}
              strokeWidth="0.8"
            />
            {/* IC Identification Mark */}
            <text
              x={chipCenterX}
              y={CHIP_CENTER_Y}
              textAnchor="middle"
              dominantBaseline="central"
              fill={theme.viaColor}
              fontSize="6.5"
              fontFamily="monospace"
              fontWeight="bold"
            >
              NFC
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
