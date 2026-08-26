import React, { useMemo } from "react";

export type GuillocheVariant = "blue-gold" | "emerald" | "violet" | "slate";

export interface GuillocheProps {
  variant?: GuillocheVariant;
  opacityClassName?: string;
  className?: string;
  "data-testid"?: string;
}

const variantStyles: Record<
  GuillocheVariant,
  {
    bgGradient: string;
    primaryStroke: string;
    secondaryStroke: string;
    accentStroke: string;
  }
> = {
  "blue-gold": {
    bgGradient:
      "from-[var(--solarized-base3)] via-[var(--solarized-base2)] to-[var(--solarized-base3)] dark:from-[var(--solarized-base03)] dark:via-[var(--solarized-base02)] dark:to-[var(--solarized-base03)]",
    primaryStroke: "rgba(38, 139, 210, 0.2)",
    secondaryStroke: "rgba(181, 137, 0, 0.18)",
    accentStroke: "rgba(42, 161, 152, 0.15)",
  },
  emerald: {
    bgGradient:
      "from-[var(--solarized-base3)] via-[var(--solarized-base2)] to-[var(--solarized-base3)] dark:from-[var(--solarized-base03)] dark:via-[var(--solarized-base02)] dark:to-[var(--solarized-base03)]",
    primaryStroke: "rgba(133, 153, 0, 0.2)",
    secondaryStroke: "rgba(42, 161, 152, 0.18)",
    accentStroke: "rgba(181, 137, 0, 0.15)",
  },
  violet: {
    bgGradient:
      "from-[var(--solarized-base3)] via-[var(--solarized-base2)] to-[var(--solarized-base3)] dark:from-[var(--solarized-base03)] dark:via-[var(--solarized-base02)] dark:to-[var(--solarized-base03)]",
    primaryStroke: "rgba(108, 113, 196, 0.2)",
    secondaryStroke: "rgba(211, 54, 130, 0.18)",
    accentStroke: "rgba(38, 139, 210, 0.15)",
  },
  slate: {
    bgGradient:
      "from-[var(--solarized-base3)] via-[var(--solarized-base2)] to-[var(--solarized-base3)] dark:from-[var(--solarized-base03)] dark:via-[var(--solarized-base02)] dark:to-[var(--solarized-base03)]",
    primaryStroke: "rgba(88, 110, 117, 0.2)",
    secondaryStroke: "rgba(101, 123, 131, 0.18)",
    accentStroke: "rgba(131, 148, 150, 0.15)",
  },
};

const DEFAULT_STEPS = 300;
const WAVE_STEPS = 80;
const WAVE_COUNT = 4;
const WAVE_SPACING = 4;
const CIRCLE_DEGREES_FACTOR = 2;
const CARD_VIEW_WIDTH = 856;
const CARD_VIEW_HEIGHT = 540;

const R1_CENTER = 428;
const R1_CY = 270;
const R1_RADIUS = 180;
const R1_INNER = 42;
const R1_PETALS = 7;
const R1_STEPS = 360;

const R2_CENTER = 650;
const R2_CY = 140;
const R2_RADIUS = 130;
const R2_INNER = 32;
const R2_PETALS = 5;
const R2_STEPS = 240;

const R3_CENTER = 180;
const R3_CY = 400;
const R3_RADIUS = 140;
const R3_INNER = 35;
const R3_PETALS = 6;
const R3_STEPS = 260;

const TOP_WAVE_Y = 40;
const TOP_WAVE_FREQ = 0.2;
const TOP_WAVE_AMP = 8;

const BOT_WAVE_Y = 490;
const BOT_WAVE_FREQ = 0.25;
const BOT_WAVE_AMP = 6;

function generateRosettePath(
  cx: number,
  cy: number,
  r1: number,
  r2: number,
  p: number,
  steps = DEFAULT_STEPS,
): string {
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * CIRCLE_DEGREES_FACTOR * p;
    const x =
      cx +
      (r1 - r2) * Math.cos(theta) +
      r2 * Math.cos(((r1 - r2) / r2) * theta);
    const y =
      cy +
      (r1 - r2) * Math.sin(theta) -
      r2 * Math.sin(((r1 - r2) / r2) * theta);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(" ");
}

function generateWaveBand(
  startX: number,
  endX: number,
  baseY: number,
  freq: number,
  amp: number,
  count = WAVE_COUNT,
  spacing = WAVE_SPACING,
): string[] {
  const paths: string[] = [];
  for (let c = 0; c < count; c++) {
    const yOffset = baseY + c * spacing;
    const points: string[] = [];
    for (let i = 0; i <= WAVE_STEPS; i++) {
      const x = startX + (i / WAVE_STEPS) * (endX - startX);
      const y = yOffset + Math.sin(i * freq) * amp;
      points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    paths.push(points.join(" "));
  }
  return paths;
}

export const Guilloche: React.FC<GuillocheProps> = ({
  variant = "blue-gold",
  opacityClassName = "opacity-70",
  className = "",
  "data-testid": dataTestId = "guilloche-background",
}) => {
  const theme = variantStyles[variant];

  const { rosette1, rosette2, rosette3, wavesTop, wavesBottom } =
    useMemo(() => {
      return {
        rosette1: generateRosettePath(
          R1_CENTER,
          R1_CY,
          R1_RADIUS,
          R1_INNER,
          R1_PETALS,
          R1_STEPS,
        ),
        rosette2: generateRosettePath(
          R2_CENTER,
          R2_CY,
          R2_RADIUS,
          R2_INNER,
          R2_PETALS,
          R2_STEPS,
        ),
        rosette3: generateRosettePath(
          R3_CENTER,
          R3_CY,
          R3_RADIUS,
          R3_INNER,
          R3_PETALS,
          R3_STEPS,
        ),
        wavesTop: generateWaveBand(
          0,
          CARD_VIEW_WIDTH,
          TOP_WAVE_Y,
          TOP_WAVE_FREQ,
          TOP_WAVE_AMP,
        ),
        wavesBottom: generateWaveBand(
          0,
          CARD_VIEW_WIDTH,
          BOT_WAVE_Y,
          BOT_WAVE_FREQ,
          BOT_WAVE_AMP,
        ),
      };
    }, []);

  return (
    <div
      data-testid={dataTestId}
      data-variant={variant}
      className={`absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit] bg-gradient-to-br ${theme.bgGradient} ${opacityClassName} ${className}`.trim()}
    >
      <svg
        viewBox={`0 0 ${CARD_VIEW_WIDTH} ${CARD_VIEW_HEIGHT}`}
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g strokeWidth="0.85" fill="none">
          {wavesTop.map((d, idx) => (
            <path key={`wt-${idx}`} d={d} stroke={theme.secondaryStroke} />
          ))}
          {wavesBottom.map((d, idx) => (
            <path key={`wb-${idx}`} d={d} stroke={theme.accentStroke} />
          ))}
          <path d={rosette1} stroke={theme.primaryStroke} strokeWidth="1" />
          <path d={rosette2} stroke={theme.secondaryStroke} strokeWidth="0.8" />
          <path d={rosette3} stroke={theme.accentStroke} strokeWidth="0.8" />
        </g>
      </svg>
    </div>
  );
};

export const GuillocheBackground = Guilloche;
