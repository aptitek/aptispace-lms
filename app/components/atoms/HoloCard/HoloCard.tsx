import React, {
  type ReactNode,
  type PointerEvent,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";
import { HoloPattern, type HoloPatternProps } from "~/components/atoms/HoloOverlay";

export interface HoloCardProps {
  /**
   * Card child elements (e.g. GenericIdCard, badges, or custom card layout).
   */
  children?: ReactNode;
  /**
   * Strength multiplier for holographic iridescent refraction (e.g. 0.5, 1, 1.5, 2).
   * @default 1
   */
  holoStrength?: number;
  /**
   * Intensity multiplier for the specular spotlight reflection.
   * @default 1
   */
  spotlightIntensity?: number;
  /**
   * Optional custom pattern configuration (texture URL, mask URL, mix blend mode, opacity).
   */
  pattern?: Omit<HoloPatternProps, "children">;
  /**
   * Whether to enable interactive 3D perspective tilt on pointer movement.
   * @default true
   */
  tilt?: boolean;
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
   * Border radius styling class for the clipping boundaries.
   * @default "rounded-2xl"
   */
  roundedClassName?: string;
  /**
   * Additional custom CSS classes for the outer container.
   */
  className?: string;
  /**
   * Custom CSS classes for the inner content container.
   */
  contentClassName?: string;
  /**
   * Accessible ARIA label.
   */
  "aria-label"?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

const POINTER_DIVISOR = 2;
const BOUND_MIN = -1;
const BOUND_MAX = 1;
const CENTER_OFFSET = 0.5;
const COORDINATE_PRECISION = 3;
const DEFAULT_HOLO_STRENGTH = 1;
const DEFAULT_SPOTLIGHT_INTENSITY = 1;

export const HoloCard: React.FC<HoloCardProps> = ({
  children,
  holoStrength = DEFAULT_HOLO_STRENGTH,
  spotlightIntensity = DEFAULT_SPOTLIGHT_INTENSITY,
  pattern,
  tilt = true,
  showRefraction = true,
  showSpotlight = true,
  showGlare = true,
  roundedClassName = "rounded-2xl",
  className = "",
  contentClassName = "",
  "aria-label": ariaLabel,
  "data-testid": dataTestId = "holo-card",
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (card) {
      card.style.setProperty("--holo-strength", String(holoStrength));
      card.style.setProperty("--spotlight-intensity", String(spotlightIntensity));
    }
  }, [holoStrength, spotlightIntensity]);

  const handlePointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const posX = e.clientX - bounds.left;
    const posY = e.clientY - bounds.top;

    const ratioX = posX / bounds.width - CENTER_OFFSET;
    const ratioY = posY / bounds.height - CENTER_OFFSET;

    const pointerX = Math.max(BOUND_MIN, Math.min(BOUND_MAX, ratioX * POINTER_DIVISOR));
    const pointerY = Math.max(BOUND_MIN, Math.min(BOUND_MAX, ratioY * POINTER_DIVISOR));

    card.style.setProperty("--sticker-pointer-x", pointerX.toFixed(COORDINATE_PRECISION));
    card.style.setProperty("--sticker-pointer-y", pointerY.toFixed(COORDINATE_PRECISION));
  }, []);

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    const card = cardRef.current;
    if (card) {
      card.style.setProperty("--sticker-pointer-x", "0");
      card.style.setProperty("--sticker-pointer-y", "0");
    }
  }, []);

  const tiltClass = tilt && isHovered ? "is-tilting" : "is-resetting";

  const refractionElement = showRefraction ? (
    <div
      data-testid={`${dataTestId}-refraction`}
      aria-hidden="true"
      className={`holo-refraction-rainbow absolute inset-0 pointer-events-none ${roundedClassName} mix-blend-color-dodge transition-opacity duration-300 ${
        isHovered ? "opacity-90" : "opacity-25"
      }`}
    />
  ) : null;

  return (
    <div
      ref={cardRef}
      data-testid={dataTestId}
      data-hovered={isHovered}
      role="region"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`holo-tilt-container relative select-none ${roundedClassName} ${className}`.trim()}
    >
      {/* 3D Tilt Wrapper */}
      <div
        data-testid={`${dataTestId}-tilt`}
        className={`holo-tilt-card relative w-full h-full ${roundedClassName} ${tiltClass}`.trim()}
      >
        {/* Strictly Clipped Container to ensure no sheen overflows rounded corners */}
        <div
          data-testid={`${dataTestId}-content-wrapper`}
          className={`relative z-0 w-full h-full ${roundedClassName} overflow-hidden ${contentClassName}`.trim()}
        >
          {/* Card Body Content */}
          <div className={`relative z-0 w-full h-full ${roundedClassName}`}>
            {children}
          </div>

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
              aria-hidden="true"
              className={`holo-specular-spotlight absolute inset-0 pointer-events-none ${roundedClassName} mix-blend-overlay transition-opacity duration-200 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Entry Glare Light Sweep */}
          {showGlare && (
            <div
              data-testid={`${dataTestId}-glare`}
              aria-hidden="true"
              className={`absolute inset-0 pointer-events-none overflow-hidden ${roundedClassName}`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent [transform:translateX(130%)_skewX(-25deg)] animate-[glareSwipe_0.85s_ease-in-out_0.2s_forwards]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
