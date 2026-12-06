import { useEffect, useState, type RefObject } from "react";
import { buildGuillocheGeometry } from "../../core/onboarding/guilloche-geometry";
import {
  drawBackWordmarkSpan,
  measureRectInFace,
  renderGuillocheMask,
  type CanvasMaskRect,
} from "./holo-mask-canvas";

const FALLBACK_FRONT_LOGO: CanvasMaskRect = {
  x: 47,
  y: 37,
  width: 152,
  height: 45,
};
const FALLBACK_BACK_ICON: CanvasMaskRect = {
  x: 47,
  y: 95,
  width: 47,
  height: 47,
};
const FALLBACK_BACK_WORDMARK: CanvasMaskRect = {
  x: 106,
  y: 98,
  width: 196,
  height: 42,
};

function readMaskInkColor(): string {
  if (typeof document === "undefined") return "currentColor";
  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue("--theme-on-surface")
      .trim() || "currentColor"
  );
}

const SVG_IMG_CACHE = new WeakMap<
  Document,
  Map<string, Promise<HTMLImageElement | null>>
>();

function canvasToBlobUrl(canvas: HTMLCanvasElement): Promise<string | null> {
  return new Promise((resolve) => {
    if (typeof canvas.toBlob !== "function") {
      resolve(null);
      return;
    }
    canvas.toBlob(
      (blob) => {
        resolve(blob ? URL.createObjectURL(blob) : null);
      },
      "image/webp",
      0.85,
    );
  });
}

function loadSvgImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof document === "undefined") return Promise.resolve(null);
  let docMap = SVG_IMG_CACHE.get(document);
  if (!docMap) {
    docMap = new Map<string, Promise<HTMLImageElement | null>>();
    SVG_IMG_CACHE.set(document, docMap);
  }
  const hit = docMap.get(src);
  if (hit) return hit;
  const pending = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  docMap.set(src, pending);
  return pending;
}

const MASK_SCALE = 0.65;

async function buildFrontHoloMask(
  host: HTMLDivElement | null,
  seed: string,
  logoUrl: string,
  inkColor: string,
): Promise<string | null> {
  const geo = buildGuillocheGeometry(seed, "medium", 0.5);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(geo.viewWidth * MASK_SCALE);
  canvas.height = Math.round(geo.viewHeight * MASK_SCALE);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(MASK_SCALE, MASK_SCALE);

  renderGuillocheMask(ctx, geo, inkColor);
  const face =
    host?.querySelector('[data-testid="id-card-front-face"]') ?? null;
  const logoEl =
    host?.querySelector('[data-testid="profile-institution-logo"]') ?? null;
  const rect = measureRectInFace(face, logoEl, geo, FALLBACK_FRONT_LOGO);
  const logoImg = await loadSvgImage(logoUrl);
  if (logoImg) {
    ctx.drawImage(logoImg, rect.x, rect.y, rect.width, rect.height);
  }
  return canvasToBlobUrl(canvas);
}

function drawBackBrandMask(
  ctx: CanvasRenderingContext2D,
  host: HTMLDivElement | null,
  face: Element | null,
  geo: ReturnType<typeof buildGuillocheGeometry>,
) {
  const aptiEl =
    host?.querySelector(
      '[data-testid="id-card-back-wordmark"] .brand-wordmark-apti',
    ) ?? null;
  const spaceEl =
    host?.querySelector(
      '[data-testid="id-card-back-wordmark"] .brand-wordmark-space',
    ) ?? null;
  const spans = aptiEl && spaceEl ? [aptiEl, spaceEl] : [null];
  for (const span of spans) {
    drawBackWordmarkSpan({
      ctx,
      face,
      span,
      geo,
      fallback: FALLBACK_BACK_WORDMARK,
    });
  }
}

async function buildBackHoloMask(
  host: HTMLDivElement | null,
  seed: string,
  inkColor: string,
): Promise<string | null> {
  const geo = buildGuillocheGeometry(seed, "medium", 0.5);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(geo.viewWidth * MASK_SCALE);
  canvas.height = Math.round(geo.viewHeight * MASK_SCALE);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(MASK_SCALE, MASK_SCALE);

  renderGuillocheMask(ctx, geo, inkColor);
  const face = host?.querySelector('[data-testid="id-card-back-face"]') ?? null;
  const iconEl =
    host?.querySelector('[data-testid="id-card-back-icon"]') ?? null;
  const iconRect = measureRectInFace(face, iconEl, geo, FALLBACK_BACK_ICON);
  const iconImg = await loadSvgImage("/favicon.svg");
  if (iconImg) {
    ctx.drawImage(
      iconImg,
      iconRect.x,
      iconRect.y,
      iconRect.width,
      iconRect.height,
    );
  }

  ctx.save();
  ctx.fillStyle = inkColor;
  drawBackBrandMask(ctx, host, face, geo);
  ctx.restore();
  return canvasToBlobUrl(canvas);
}

export function useCardHoloMasks(
  frameRef: RefObject<HTMLDivElement | null>,
  frontSeed: string,
  schoolLogoUrl?: string,
) {
  const [masks, setMasks] = useState<{
    readonly front?: string;
    readonly back?: string;
  }>({});

  useEffect(() => {
    if (typeof document === "undefined" || typeof URL === "undefined") {
      return undefined;
    }
    let cancelled = false;
    const allocated: string[] = [];
    const inkColor = readMaskInkColor();
    const logoUrl = schoolLogoUrl ?? "/aptitek-logo.svg";

    const run = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      const [front, back] = await Promise.all([
        buildFrontHoloMask(frameRef.current, frontSeed, logoUrl, inkColor),
        buildBackHoloMask(frameRef.current, "AptiSpace Academy", inkColor),
      ]);
      if (front) allocated.push(front);
      if (back) allocated.push(back);
      if (cancelled) {
        for (const url of allocated) URL.revokeObjectURL(url);
        return;
      }
      setMasks({
        ...(front ? { front } : {}),
        ...(back ? { back } : {}),
      });
    };

    void run();
    return () => {
      cancelled = true;
      for (const url of allocated) URL.revokeObjectURL(url);
    };
  }, [frameRef, frontSeed, schoolLogoUrl]);

  return masks;
}
