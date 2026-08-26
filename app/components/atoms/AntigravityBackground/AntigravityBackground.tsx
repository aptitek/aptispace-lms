import React, { useEffect, useRef } from "react";
import { css, cx } from "styled-system/css";

export interface AntigravityBackgroundProps {
  particleCount?: number;
  speed?: number;
  enableMouseInteraction?: boolean;
  className?: string;
}

const DEFAULT_PARTICLE_COUNT = 75;
const DEFAULT_SPEED = 1.2;
const MAX_Z = 1200;
const FOV = 400;
const SPREAD_FACTOR = 1.2;
const MOUSE_SHIFT_X = 70;
const MOUSE_SHIFT_Y = 50;
const LERP_FACTOR = 0.06;
const WARP_MULTIPLIER = 2.4;
const ACCEL_FACTOR = 0.003;
const SCREEN_BOUND_PAD = 60;
const MAX_RADIUS = 18;
const MIN_RADIUS = 1.8;
const RADIUS_SCALE = 0.75;
const TWINKLE_AMPLITUDE = 0.15;
const MIN_ALPHA = 0.1;
const ALPHA_EXP = 0.65;
const GLOW_SCALE = 1.5;
const CORE_MIN_R = 4.5;
const CORE_R_FACTOR = 0.24;
const BASE_R_MIN = 3;
const BASE_R_VAR = 6;
const ROT_SPEED_OFFSET = 0.5;
const ROT_SPEED_SCALE = 0.03;
const BASE_OPACITY_LIGHT = 0.4;
const BASE_OPACITY_DARK = 0.2;
const OPACITY_VAR_LIGHT = 0.5;
const OPACITY_VAR_DARK = 0.7;
const TWINKLE_SPD_BASE = 0.02;
const TWINKLE_SPD_VAR = 0.04;
const PALETTE_COUNT = 6;
const TWO_PI = Math.PI * 2;

const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
const LCG_MODULUS = 4294967296;
const INITIAL_SEED = 123456789;

// Simple fast deterministic seed-based RNG helper
let seedState = INITIAL_SEED;
function deterministicRandom(): number {
  seedState = (seedState * LCG_MULTIPLIER + LCG_INCREMENT) % LCG_MODULUS;
  return seedState / LCG_MODULUS;
}

function resolveStellarPalette(): { colors: string[]; coreColor: string } {
  if (typeof window === "undefined") {
    return {
      colors: ["#2aa198", "#268bd2", "#859900", "#b58900"],
      coreColor: "#073642",
    };
  }

  const style = getComputedStyle(document.documentElement);
  const accent = style.getPropertyValue("--colors-accent-default").trim();
  const fgDefault = style.getPropertyValue("--colors-fg-default").trim();
  const fgEmphasized = style.getPropertyValue("--colors-fg-emphasized").trim();
  const statusPrimary = style
    .getPropertyValue("--colors-status-primary-fg")
    .trim();
  const statusSecondary = style
    .getPropertyValue("--colors-status-secondary-fg")
    .trim();
  const statusWarning = style
    .getPropertyValue("--colors-status-warning-fg")
    .trim();
  const bgSurface = style.getPropertyValue("--colors-bg-surface").trim();

  const palette = [
    accent,
    statusSecondary,
    fgEmphasized,
    statusPrimary,
    statusWarning,
    fgDefault,
  ].filter(Boolean);

  return {
    colors: palette.length > 0 ? palette : ["#2aa198", "#268bd2", "#859900"],
    coreColor: bgSurface || fgDefault || "#073642",
  };
}

interface WarpStar {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  paletteIndex: number;
  baseRadius: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export const AntigravityBackground: React.FC<AntigravityBackgroundProps> = ({
  particleCount = DEFAULT_PARTICLE_COUNT,
  speed = DEFAULT_SPEED,
  enableMouseInteraction = true,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const focalOffsetRef = useRef<{
    x: number;
    y: number;
    targetX: number;
    targetY: number;
  }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let dpr = window.devicePixelRatio || 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      if (!canvas) return;
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = width / 2;
      const centerY = height / 2;
      focalOffsetRef.current.targetX =
        ((e.clientX - centerX) / (centerX || 1)) * MOUSE_SHIFT_X;
      focalOffsetRef.current.targetY =
        ((e.clientY - centerY) / (centerY || 1)) * MOUSE_SHIFT_Y;
    };

    const handleMouseLeave = () => {
      focalOffsetRef.current.targetX = 0;
      focalOffsetRef.current.targetY = 0;
    };

    if (enableMouseInteraction) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseleave", handleMouseLeave);
    }

    const spawnStar = (star?: WarpStar): WarpStar => {
      const spread = Math.max(width, height) * SPREAD_FACTOR;
      const isLight =
        document.documentElement.getAttribute("data-color-mode") === "light" ||
        document.documentElement.classList.contains("light");
      return {
        x: (deterministicRandom() - ROT_SPEED_OFFSET) * spread,
        y: (deterministicRandom() - ROT_SPEED_OFFSET) * spread,
        z: star ? MAX_Z : deterministicRandom() * MAX_Z,
        prevZ: star ? MAX_Z : deterministicRandom() * MAX_Z,
        paletteIndex: Math.floor(deterministicRandom() * PALETTE_COUNT),
        baseRadius: BASE_R_MIN + deterministicRandom() * BASE_R_VAR,
        rotation: deterministicRandom() * TWO_PI,
        rotationSpeed:
          (deterministicRandom() - ROT_SPEED_OFFSET) * ROT_SPEED_SCALE,
        opacity: isLight
          ? BASE_OPACITY_LIGHT + deterministicRandom() * OPACITY_VAR_LIGHT
          : BASE_OPACITY_DARK + deterministicRandom() * OPACITY_VAR_DARK,
        twinkleSpeed:
          TWINKLE_SPD_BASE + deterministicRandom() * TWINKLE_SPD_VAR,
        twinkleOffset: deterministicRandom() * TWO_PI,
      };
    };

    const stars: WarpStar[] = Array.from({ length: particleCount }, () =>
      spawnStar(),
    );

    const drawConcaveStar = (
      context: CanvasRenderingContext2D,
      cxCoord: number,
      cyCoord: number,
      r: number,
      angle: number,
      color: string,
      coreColor: string,
      alpha: number,
    ) => {
      context.save();
      context.translate(cxCoord, cyCoord);
      context.rotate(angle);
      context.globalAlpha = Math.min(1, Math.max(0, alpha));

      context.shadowColor = color;
      context.shadowBlur = r * GLOW_SCALE;

      context.beginPath();
      context.moveTo(0, -r);
      context.quadraticCurveTo(0, 0, r, 0);
      context.quadraticCurveTo(0, 0, 0, r);
      context.quadraticCurveTo(0, 0, -r, 0);
      context.quadraticCurveTo(0, 0, 0, -r);
      context.closePath();

      context.fillStyle = color;
      context.fill();

      if (r > CORE_MIN_R) {
        context.shadowBlur = 0;
        context.beginPath();
        context.arc(0, 0, r * CORE_R_FACTOR, 0, TWO_PI);
        context.fillStyle = coreColor;
        context.fill();
      }

      context.restore();
    };

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      const { colors: livePalette, coreColor: liveCoreColor } =
        resolveStellarPalette();

      const focal = focalOffsetRef.current;
      focal.x += (focal.targetX - focal.x) * LERP_FACTOR;
      focal.y += (focal.targetY - focal.y) * LERP_FACTOR;

      const centerX = width / 2 + focal.x;
      const centerY = height / 2 + focal.y;
      const warpSpeed = WARP_MULTIPLIER * speed;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        star.prevZ = star.z;
        star.z -= warpSpeed + (MAX_Z - star.z) * ACCEL_FACTOR;
        star.rotation += star.rotationSpeed;

        if (star.z <= 1) {
          Object.assign(star, spawnStar(star));
          continue;
        }

        const k = FOV / star.z;
        const px = centerX + star.x * k;
        const py = centerY + star.y * k;

        if (
          px < -SCREEN_BOUND_PAD ||
          px > width + SCREEN_BOUND_PAD ||
          py < -SCREEN_BOUND_PAD ||
          py > height + SCREEN_BOUND_PAD
        ) {
          Object.assign(star, spawnStar(star));
          continue;
        }

        const progress = 1 - star.z / MAX_Z;
        const apparentRadius = Math.min(
          MAX_RADIUS,
          Math.max(MIN_RADIUS, star.baseRadius * k * RADIUS_SCALE),
        );
        const twinkle =
          Math.sin(time * star.twinkleSpeed + star.twinkleOffset) *
          TWINKLE_AMPLITUDE;
        const apparentAlpha = Math.min(
          1,
          Math.max(
            MIN_ALPHA,
            (star.opacity + twinkle) * Math.pow(progress, ALPHA_EXP),
          ),
        );

        const starColor =
          livePalette[star.paletteIndex % livePalette.length] || "#2aa198";

        drawConcaveStar(
          ctx,
          px,
          py,
          apparentRadius,
          star.rotation,
          starColor,
          liveCoreColor,
          apparentAlpha,
        );
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      if (enableMouseInteraction) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [particleCount, speed, enableMouseInteraction]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cx(
        css({
          position: "fixed",
          inset: "0",
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: "0",
        }),
        className,
      )}
    />
  );
};
