import React, { type ReactNode, useCallback } from "react";

export interface HoloPatternProps {
  /**
   * Children layers to be masked and rendered inside the pattern (e.g. refraction sheen).
   */
  children?: ReactNode;
  /**
   * URL of an alpha mask image (e.g. logo, text, or badge outline).
   */
  maskUrl?: string;
  /**
   * Mask size CSS value (e.g. "contain", "cover", "100% 100%").
   * @default "contain"
   */
  maskSize?: string;
  /**
   * URL of repetitive micro-texture pattern (e.g. security mesh, diffraction grating).
   * @default "https://assets.codepen.io/605876/figma-texture.png"
   */
  textureUrl?: string;
  /**
   * Size of repetitive texture tiles.
   * @default "4cqi"
   */
  textureSize?: string;
  /**
   * CSS mix-blend-mode for the pattern layer.
   * @default "hard-light"
   */
  mixBlendMode?: "multiply" | "hard-light" | "overlay" | "color-dodge" | "screen" | "soft-light" | string;
  /**
   * Opacity of the pattern layer.
   * @default 0.5
   */
  opacity?: number;
  /**
   * Additional custom CSS classes.
   */
  className?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const DEFAULT_PATTERN_TEXTURE = "https://assets.codepen.io/605876/figma-texture.png";
const DEFAULT_PATTERN_TEXTURE_SIZE = "4cqi";
const DEFAULT_PATTERN_MASK_SIZE = "contain";
const DEFAULT_PATTERN_BLEND_MODE = "hard-light";
const DEFAULT_PATTERN_OPACITY = 0.5;

export const HoloPattern: React.FC<HoloPatternProps> = ({
  children,
  maskUrl,
  maskSize = DEFAULT_PATTERN_MASK_SIZE,
  textureUrl = DEFAULT_PATTERN_TEXTURE,
  textureSize = DEFAULT_PATTERN_TEXTURE_SIZE,
  mixBlendMode = DEFAULT_PATTERN_BLEND_MODE,
  opacity = DEFAULT_PATTERN_OPACITY,
  className = "",
  "data-testid": dataTestId = "holo-pattern",
}) => {
  const setPatternRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      element.style.setProperty("--pattern-opacity", String(opacity));
      element.style.setProperty("--pattern-mix-blend-mode", mixBlendMode);
      element.style.setProperty("--pattern-texture-size", textureSize);
      element.style.setProperty("--pattern-url", `url(${textureUrl})`);
      if (maskUrl) {
        element.style.setProperty("--pattern-mask-url", `url(${maskUrl})`);
        element.style.setProperty("--pattern-mask-size", maskSize);
      } else {
        element.style.removeProperty("--pattern-mask-url");
        element.style.removeProperty("--pattern-mask-size");
      }
    },
    [opacity, mixBlendMode, textureSize, textureUrl, maskUrl, maskSize]
  );

  return (
    <div
      ref={setPatternRef}
      data-testid={dataTestId}
      aria-hidden="true"
      className={`holo-pattern ${maskUrl ? "holo-pattern--mask" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
