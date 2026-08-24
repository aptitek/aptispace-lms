import React, { useCallback } from "react";
import { HoloPattern, type HoloPatternProps } from "./HoloPattern";

export interface HoloOverlayProps {
  /**
   * Strength multiplier for holographic iridescent refraction (e.g. 0.5, 1, 1.5, 2).
   * @default 1
   */
  holoStrength?: number;
  /**
   * Intensity multiplier for the specular spotlight sheen.
   * @default 1
   */
  spotlightIntensity?: number;
  /**
   * Optional custom holographic pattern configuration (texture URL, mask URL, mix blend mode, opacity).
   */
  pattern?: Omit<HoloPatternProps, "children">;
  /**
   * Whether to display the holographic rainbow refraction sheen.
   * @default true
   */
  showRefraction?: boolean;
  /**
   * Whether to display the interactive specular spotlight reflection.
   * @default true
   */
  showSpotlight?: boolean;
  /**
   * Whether to trigger the entry glare swipe animation.
   * @default true
   */
  showGlare?: boolean;
  /**
   * Additional custom CSS classes.
   */
  className?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const DEFAULT_HOLO_STRENGTH = 1;
const DEFAULT_SPOTLIGHT_INTENSITY = 1;

export const HoloOverlay: React.FC<HoloOverlayProps> = ({
  holoStrength = DEFAULT_HOLO_STRENGTH,
  spotlightIntensity = DEFAULT_SPOTLIGHT_INTENSITY,
  pattern,
  showRefraction = true,
  showSpotlight = true,
  showGlare = true,
  className = "",
  "data-testid": dataTestId = "holo-overlay",
}) => {
  const setContainerRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      element.style.setProperty("--holo-strength", String(holoStrength));
      element.style.setProperty("--spotlight-intensity", String(spotlightIntensity));
    },
    [holoStrength, spotlightIntensity]
  );

  const refractionElement = showRefraction ? (
    <div
      data-testid={`${dataTestId}-refraction`}
      className="holo-refraction-rainbow absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-80"
    />
  ) : null;

  return (
    <div
      ref={setContainerRef}
      data-testid={dataTestId}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit] z-10 ${className}`.trim()}
    >
      {/* Pattern Layer with Refraction, or Direct Refraction */}
      {pattern ? (
        <HoloPattern {...pattern} data-testid={`${dataTestId}-pattern`}>
          {refractionElement}
        </HoloPattern>
      ) : (
        refractionElement
      )}

      {/* Holographic Specular Spotlight Sheen */}
      {showSpotlight && (
        <div
          data-testid={`${dataTestId}-spotlight`}
          className="holo-specular-spotlight absolute inset-0 pointer-events-none mix-blend-overlay opacity-100"
        />
      )}

      {/* Entry Glare Light Sweep */}
      {showGlare && (
        <div
          data-testid={`${dataTestId}-glare`}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent [transform:translateX(130%)_skewX(-25deg)] animate-[glareSwipe_0.85s_ease-in-out_0.2s_forwards]" />
        </div>
      )}
    </div>
  );
};
