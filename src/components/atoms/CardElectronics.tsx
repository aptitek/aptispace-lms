import { memo, useCallback, useMemo, useRef } from "react";
import { useThemeCanvasEffect } from "../../client/hooks/use-theme-canvas";
import {
  buildElectronicsGeometry,
  type ElectronicsGeometry,
} from "../../core/onboarding/electronics-geometry";

export type ElectronicsCanvasCtx = Pick<
  CanvasRenderingContext2D,
  | "save"
  | "restore"
  | "setTransform"
  | "clearRect"
  | "translate"
  | "scale"
  | "beginPath"
  | "roundRect"
  | "arc"
  | "fill"
  | "stroke"
  | "setLineDash"
  | "lineWidth"
  | "lineCap"
  | "lineJoin"
  | "globalAlpha"
  | "strokeStyle"
> & {
  fillStyle:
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

interface ChipPalette {
  readonly primary: string;
  readonly highlight: string;
  readonly glow: string;
  readonly groove: string;
}

const CANVAS_SCALE = 1;

function readTokenPalette(el: HTMLElement): ChipPalette {
  const styles = getComputedStyle(el);
  const read = (token: string) =>
    styles.getPropertyValue(token).trim() || "currentColor";
  return {
    primary: read("--id-chip-primary"),
    highlight: read("--id-chip-highlight"),
    glow: read("--id-chip-glow"),
    groove: read("--id-chip-groove"),
  };
}

const PATH_CACHE = new Map<string, Path2D>();
function getCachedPath(d: string): Path2D {
  const hit = PATH_CACHE.get(d) ?? new Path2D(d);
  if (!PATH_CACHE.has(d) && PATH_CACHE.size < 64) PATH_CACHE.set(d, hit);
  return hit;
}

function strokeSvgPath(
  ctx: ElectronicsCanvasCtx,
  pathData: string,
  width: number,
  alpha: number,
) {
  if (typeof Path2D === "undefined") return;
  ctx.save();
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalAlpha = alpha;
  ctx.stroke(getCachedPath(pathData));
  ctx.restore();
}

function drawFrontContacts(
  ctx: ElectronicsCanvasCtx,
  geo: ElectronicsGeometry,
  palette: ChipPalette,
) {
  const x = geo.chipCenterX - geo.chipWidth / 2;
  const y = geo.chipCenterY - geo.chipHeight / 2;
  const grad = ctx.createLinearGradient(
    x,
    y,
    x + geo.chipWidth,
    y + geo.chipHeight,
  );
  grad.addColorStop(0, palette.primary);
  grad.addColorStop(0.45, palette.highlight);
  grad.addColorStop(0.7, palette.primary);
  grad.addColorStop(1, palette.glow);

  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = palette.groove;
  ctx.beginPath();
  ctx.roundRect(x - 2, y - 2, geo.chipWidth + 4, geo.chipHeight + 4, 10);
  ctx.fill();

  ctx.globalAlpha = 0.95;
  ctx.fillStyle = grad;
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, geo.chipWidth, geo.chipHeight, 8);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = palette.groove;
  ctx.lineWidth = 1.3;
  for (const pad of geo.contactPads) {
    ctx.beginPath();
    ctx.roundRect(pad.x, pad.y, pad.width, pad.height, 3);
    ctx.stroke();
  }

  ctx.setLineDash([2, 2]);
  ctx.strokeStyle = palette.highlight;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(geo.chipCenterX - 18, geo.chipCenterY - 22, 36, 44, 4);
  ctx.stroke();
  ctx.restore();
}

function drawBackCavity(
  ctx: ElectronicsCanvasCtx,
  geo: ElectronicsGeometry,
  palette: ChipPalette,
) {
  const x = geo.chipCenterX - geo.chipWidth / 2;
  const y = geo.chipCenterY - geo.chipHeight / 2;

  ctx.save();
  ctx.fillStyle = palette.groove;
  ctx.strokeStyle = palette.primary;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 2]);
  ctx.globalAlpha = 0.68;
  ctx.beginPath();
  ctx.roundRect(x, y, geo.chipWidth, geo.chipHeight, 8);
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.globalAlpha = 0.32;
  ctx.fillStyle = palette.primary;
  ctx.beginPath();
  ctx.roundRect(x + 6, y + 6, 24, geo.chipHeight - 12, 4);
  ctx.roundRect(x + geo.chipWidth - 30, y + 6, 24, geo.chipHeight - 12, 4);
  ctx.fill();

  ctx.globalAlpha = 0.9;
  ctx.fillStyle = palette.groove;
  ctx.strokeStyle = palette.primary;
  ctx.beginPath();
  ctx.arc(geo.chipCenterX, geo.chipCenterY, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = palette.highlight;
  ctx.beginPath();
  ctx.roundRect(geo.chipCenterX - 11, geo.chipCenterY - 13, 22, 26, 2);
  ctx.stroke();

  for (const bond of geo.wireBondPaths) {
    strokeSvgPath(ctx, bond, 1, 0.85);
  }
  ctx.restore();
}

export function renderElectronicsCanvas(
  ctx: ElectronicsCanvasCtx,
  geo: ElectronicsGeometry,
  chipView: "front" | "back",
  palette: ChipPalette,
) {
  ctx.save();
  ctx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);
  ctx.clearRect(0, 0, geo.viewWidth, geo.viewHeight);

  if (geo.mirrored) {
    ctx.translate(geo.viewWidth, 0);
    ctx.scale(-1, 1);
  }

  ctx.strokeStyle = palette.primary;
  strokeSvgPath(ctx, geo.outerCoilPath, 1.8, 0.72);
  strokeSvgPath(ctx, geo.connectorPaths[0], 1.5, 0.75);
  strokeSvgPath(ctx, geo.connectorPaths[1], 1.5, 0.75);
  strokeSvgPath(ctx, geo.innerCoilPath, 1.4, 0.58);

  if (chipView === "front") {
    drawFrontContacts(ctx, geo, palette);
  } else {
    drawBackCavity(ctx, geo, palette);
  }
  ctx.restore();
}

export const CardElectronics = memo(function CardElectronics(props: {
  readonly side: "front" | "back";
  readonly chipView: "front" | "back";
  readonly dataTestId?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const geometry = useMemo(
    () => buildElectronicsGeometry(props.side),
    [props.side],
  );
  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
      renderElectronicsCanvas(
        ctx,
        geometry,
        props.chipView,
        readTokenPalette(canvas),
      );
    },
    [geometry, props.chipView],
  );

  useThemeCanvasEffect(canvasRef, handleDraw);

  return (
    <canvas
      ref={canvasRef}
      width={Math.round(geometry.viewWidth * CANVAS_SCALE)}
      height={Math.round(geometry.viewHeight * CANVAS_SCALE)}
      className="id-card-electronics-layer"
      aria-hidden="true"
      data-side={props.side}
      data-chip-view={props.chipView}
      data-testid={props.dataTestId ?? `id-card-electronics-${props.side}`}
    />
  );
});
