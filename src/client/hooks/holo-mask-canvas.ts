import type {
  GuillocheGeometry,
  RosettePoint,
} from "../../core/onboarding/guilloche-geometry";

type PolylineStrokeCtx = Pick<
  CanvasRenderingContext2D,
  "beginPath" | "moveTo" | "lineTo" | "closePath" | "stroke"
>;

export type HoloMaskCanvasCtx = PolylineStrokeCtx &
  Pick<
    CanvasRenderingContext2D,
    | "save"
    | "restore"
    | "clearRect"
    | "arc"
    | "fillText"
    | "drawImage"
    | "lineWidth"
    | "globalAlpha"
    | "font"
    | "textBaseline"
  > & {
    strokeStyle: string | CanvasGradient | CanvasPattern;
    fillStyle: string | CanvasGradient | CanvasPattern;
  };

export type CanvasMaskRect = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

const MASK_STROKE_SCALE = 2.2;

export function strokeGuillochePolyline(
  ctx: PolylineStrokeCtx,
  points: readonly RosettePoint[],
  closed: boolean,
) {
  const first = points[0];
  if (!first) return;
  ctx.beginPath();
  ctx.moveTo(first.x, first.y);
  for (let i = 1; i < points.length; i += 1) {
    const pt = points[i];
    if (pt) ctx.lineTo(pt.x, pt.y);
  }
  if (closed) ctx.closePath();
  ctx.stroke();
}

export function renderGuillocheMask(
  ctx: HoloMaskCanvasCtx,
  geo: GuillocheGeometry,
  inkColor: string,
) {
  ctx.save();
  ctx.clearRect(0, 0, geo.viewWidth, geo.viewHeight);
  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;
  ctx.globalAlpha = 1;
  ctx.lineWidth = 2.1;
  for (const wave of geo.topWaves) strokeGuillochePolyline(ctx, wave, false);
  for (const wave of geo.bottomWaves) strokeGuillochePolyline(ctx, wave, false);

  for (const rosette of geo.rosettes) {
    ctx.lineWidth = Math.max(1.8, rosette.strokeWidth * MASK_STROKE_SCALE);
    strokeGuillochePolyline(ctx, rosette.points, true);
  }

  for (const rosette of geo.rosettes.slice(0, 3)) {
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rosette.cx, rosette.cy, rosette.r1 * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rosette.cx, rosette.cy, rosette.r1 * 0.72, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function measureRectInFace(
  face: Element | null,
  target: Element | null,
  geo: GuillocheGeometry,
  fallback: CanvasMaskRect,
): CanvasMaskRect {
  if (!(face instanceof HTMLElement) || !(target instanceof HTMLElement)) {
    return fallback;
  }
  const fw = face.offsetWidth;
  const fh = face.offsetHeight;
  const tw = target.offsetWidth;
  const th = target.offsetHeight;
  if (fw <= 0 || fh <= 0 || tw <= 0 || th <= 0) return fallback;

  let left = 0;
  let top = 0;
  let node: HTMLElement | null = target;
  while (node && node !== face) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  const sx = geo.viewWidth / fw;
  const sy = geo.viewHeight / fh;
  return { x: left * sx, y: top * sy, width: tw * sx, height: th * sy };
}

export function drawBackWordmarkSpan(input: {
  readonly ctx: CanvasRenderingContext2D;
  readonly face: Element | null;
  readonly span: Element | null;
  readonly geo: GuillocheGeometry;
  readonly fallback: CanvasMaskRect;
}) {
  const rect = measureRectInFace(
    input.face,
    input.span,
    input.geo,
    input.fallback,
  );
  const styles = input.span ? getComputedStyle(input.span) : null;
  const faceHeight =
    input.face instanceof HTMLElement && input.face.offsetHeight > 0
      ? input.face.offsetHeight
      : input.geo.viewHeight;
  const rawSize = styles ? Number.parseFloat(styles.fontSize) : 28;
  const scaledSize = Math.round(rawSize * (input.geo.viewHeight / faceHeight));
  const weight = styles?.fontWeight || "700";
  const family = styles?.fontFamily || "sans-serif";
  input.ctx.font = `${weight} ${scaledSize}px ${family}`;
  input.ctx.textBaseline = "top";
  input.ctx.fillText(input.span?.textContent ?? "AptiSpace", rect.x, rect.y);
}
