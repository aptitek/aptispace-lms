import React, { useCallback } from "react";

export interface HoloImageLayerProps {
  /**
   * Source URL of the portrait / artwork image.
   */
  src: string;
  /**
   * Accessible alternative text.
   */
  alt?: string;
  /**
   * Whether to enable pointer-tracked 2.5D parallax displacement.
   * @default false
   */
  parallax?: boolean;
  /**
   * Parallax displacement percentage (e.g. "6%", "10%").
   * @default "6%"
   */
  parallaxAmount?: string;
  /**
   * Object fit behavior for the image.
   * @default "cover"
   */
  objectFit?: "cover" | "contain" | "fill" | "none";
  /**
   * Additional custom CSS classes.
   */
  className?: string;
  /**
   * Image element custom CSS classes.
   */
  imageClassName?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const DEFAULT_PARALLAX_AMOUNT = "6%";

const OBJECT_FIT_MAP: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
};

export const HoloImageLayer: React.FC<HoloImageLayerProps> = ({
  src,
  alt = "",
  parallax = false,
  parallaxAmount = DEFAULT_PARALLAX_AMOUNT,
  objectFit = "cover",
  className = "",
  imageClassName = "",
  "data-testid": dataTestId = "holo-image-layer",
}) => {
  const setParallaxRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      if (parallax) {
        element.style.setProperty("--sticker-parallax-x", parallaxAmount);
        element.style.setProperty("--sticker-parallax-y", parallaxAmount);
      }
    },
    [parallax, parallaxAmount]
  );

  const objectFitClass = OBJECT_FIT_MAP[objectFit] || "object-cover";

  return (
    <div
      ref={setParallaxRef}
      data-testid={dataTestId}
      className={`absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none ${
        parallax ? "holo-image-parallax" : ""
      } ${className}`.trim()}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-full ${objectFitClass} select-none ${imageClassName}`.trim()}
      />
    </div>
  );
};
