import { memo, useCallback, useMemo, useRef } from "react";
import { strokeGuillochePolyline } from "../../client/hooks/holo-mask-canvas";
import { useThemeCanvasEffect } from "../../client/hooks/use-theme-canvas";
import {
  buildGuillocheGeometry,
  type GuillocheGeometry,
  type ProceduralRosette,
} from "../../core/onboarding/guilloche-geometry";

export type GuillocheCanvasCtx = Pick<
  CanvasRenderingContext2D,
  | "save"
  | "restore"
  | "setTransform"
  | "clearRect"
  | "beginPath"
  | "moveTo"
  | "lineTo"
  | "closePath"
  | "arc"
  | "stroke"
  | "setLineDash"
  | "lineWidth"
  | "globalAlpha"
> & {
  strokeStyle:
    | string
    | CanvasGradient
    | CanvasPattern
    | { readonly addColorStop: (offset: number, color: string) => void };
  readonly createLinearGradient: (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
  ) => { readonly addColorStop: (offset: number, color: string) => void };
};

interface GuillochePalette {
  readonly primary: string;
  readonly secondary: string;
  readonly warning: string;
  readonly accent: string;
}

const CANVAS_SCALE = 1;

function readGuillochePalette(el: HTMLElement): GuillochePalette {
  const styles = getComputedStyle(el);
  const read = (token: string) =>
    styles.getPropertyValue(token).trim() || "currentColor";
  return {
    primary: read("--theme-primary"),
    secondary: read("--theme-secondary"),
    warning: read("--theme-warning"),
    accent: read("--theme-tertiary"),
  };
}

function buildHoloStroke(
  ctx: GuillocheCanvasCtx,
  geo: GuillocheGeometry,
  palette: GuillochePalette,
  reverse: boolean,
) {
  const grad = reverse
    ? ctx.createLinearGradient(geo.viewWidth, 0, 0, geo.viewHeight)
    : ctx.createLinearGradient(0, 0, geo.viewWidth, geo.viewHeight);
  grad.addColorStop(0, palette.primary);
  grad.addColorStop(0.35, palette.secondary);
  grad.addColorStop(0.7, palette.warning);
  grad.addColorStop(1, palette.accent);
  return grad;
}

function resolveRosetteStroke(
  rosette: ProceduralRosette,
  palette: GuillochePalette,
  gradA: ReturnType<typeof buildHoloStroke>,
  gradB: ReturnType<typeof buildHoloStroke>,
) {
  if (rosette.paletteSlot === "accent") return palette.accent;
  if (rosette.paletteSlot === "secondary") return gradB;
  return gradA;
}

export function renderGuillocheCanvas(
  ctx: GuillocheCanvasCtx,
  geo: GuillocheGeometry,
  palette: GuillochePalette,
) {
  const holoA = buildHoloStroke(ctx, geo, palette, false);
  const holoB = buildHoloStroke(ctx, geo, palette, true);

  ctx.save();
  ctx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);
  ctx.clearRect(0, 0, geo.viewWidth, geo.viewHeight);

  ctx.globalAlpha = 0.76;
  ctx.lineWidth = 0.95;
  ctx.strokeStyle = holoA;
  for (const wave of geo.topWaves) {
    strokeGuillochePolyline(ctx, wave, false);
  }
  ctx.strokeStyle = holoB;
  for (const wave of geo.bottomWaves) {
    strokeGuillochePolyline(ctx, wave, false);
  }

  for (const rosette of geo.rosettes) {
    ctx.globalAlpha = rosette.opacity;
    ctx.lineWidth = rosette.strokeWidth;
    ctx.strokeStyle = resolveRosetteStroke(rosette, palette, holoA, holoB);
    strokeGuillochePolyline(ctx, rosette.points, true);
  }

  ctx.globalAlpha = 0.5;
  for (const rosette of geo.rosettes.slice(0, 3)) {
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 0.65;
    ctx.strokeStyle = palette.primary;
    ctx.beginPath();
    ctx.arc(rosette.cx, rosette.cy, rosette.r1 * 0.55, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = palette.secondary;
    ctx.beginPath();
    ctx.arc(rosette.cx, rosette.cy, rosette.r1 * 0.72, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export const CardGuilloche = memo(function CardGuilloche(props: {
  readonly seed: string;
  readonly dataTestId?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const geometry = useMemo(
    () => buildGuillocheGeometry(props.seed, "medium", 0.5),
    [props.seed],
  );
  const testId = props.dataTestId ?? "id-card-guilloche";
  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
      renderGuillocheCanvas(ctx, geometry, readGuillochePalette(canvas));
    },
    [geometry],
  );

  useThemeCanvasEffect(canvasRef, handleDraw);

  return (
    <canvas
      ref={canvasRef}
      width={Math.round(geometry.viewWidth * CANVAS_SCALE)}
      height={Math.round(geometry.viewHeight * CANVAS_SCALE)}
      className="id-card-guilloche-canvas"
      aria-hidden="true"
      data-seed={props.seed}
      data-testid={testId}
    />
  );
});
