import React, {
  type ReactNode,
  useRef,
  useState,
  useCallback,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import HologramSticker from "holographic-sticker";

export interface HoloStickerProps {
  children?: ReactNode;
  patternUrl?: string;
  maskUrl?: string;
  refractionStrength?: number;
  spotlightIntensity?: number;
  tilt?: boolean;
  showRefraction?: boolean;
  showSpotlight?: boolean;
  showGlare?: boolean;
  roundedClassName?: string;
  className?: string;
  "aria-label"?: string;
  "data-testid"?: string;
}

const DEFAULT_STRENGTH = 1;
const DEFAULT_INTENSITY = 1;
const POINTER_FACTOR = 2;
const POINTER_PRECISION = 3;
const POINTER_OFFSET = 0.5;
const BOUND_MIN = -1;
const BOUND_MAX = 1;

export const HoloSticker = forwardRef<HTMLDivElement, HoloStickerProps>(
  (
    {
      children,
      patternUrl,
      maskUrl,
      refractionStrength = DEFAULT_STRENGTH,
      spotlightIntensity = DEFAULT_INTENSITY,
      tilt = true,
      showRefraction = true,
      showSpotlight = true,
      showGlare = true,
      roundedClassName = "rounded-2xl",
      className = "",
      "aria-label": ariaLabel,
      "data-testid": dataTestId = "holo-sticker",
    },
    ref,
  ) => {
    const internalRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => internalRef.current as HTMLDivElement);

    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
      const el = internalRef.current;
      if (el) {
        el.style.setProperty("--holo-strength", String(refractionStrength));
        el.style.setProperty(
          "--spotlight-intensity",
          String(spotlightIntensity),
        );
        if (patternUrl) {
          el.style.setProperty("--holo-pattern-url", `url(${patternUrl})`);
        }
        if (maskUrl) {
          el.style.setProperty("--holo-mask-url", `url(${maskUrl})`);
        }
      }
    }, [refractionStrength, spotlightIntensity, patternUrl, maskUrl]);

    const handlePointerMove = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        const el = internalRef.current;
        if (!el) return;
        const bounds = el.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        const posX = e.clientX - bounds.left;
        const posY = e.clientY - bounds.top;
        const ratioX = posX / bounds.width - POINTER_OFFSET;
        const ratioY = posY / bounds.height - POINTER_OFFSET;

        const pointerX = Math.max(
          BOUND_MIN,
          Math.min(BOUND_MAX, ratioX * POINTER_FACTOR),
        );
        const pointerY = Math.max(
          BOUND_MIN,
          Math.min(BOUND_MAX, ratioY * POINTER_FACTOR),
        );

        el.style.setProperty(
          "--sticker-pointer-x",
          pointerX.toFixed(POINTER_PRECISION),
        );
        el.style.setProperty(
          "--sticker-pointer-y",
          pointerY.toFixed(POINTER_PRECISION),
        );
      },
      [],
    );

    const handlePointerEnter = useCallback(() => setIsHovered(true), []);
    const handlePointerLeave = useCallback(() => {
      setIsHovered(false);
      const el = internalRef.current;
      if (el) {
        el.style.setProperty("--sticker-pointer-x", "0");
        el.style.setProperty("--sticker-pointer-y", "0");
      }
    }, []);

    const tiltClass =
      tilt && isHovered
        ? "holo-tilt__card--tilting"
        : "holo-tilt__card--resetting";

    return (
      <div
        ref={internalRef}
        data-testid={dataTestId}
        data-hovered={isHovered}
        role="region"
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={`holo-tilt relative select-none ${roundedClassName} ${className}`.trim()}
      >
        <div
          className={`holo-tilt__card relative w-full h-full ${roundedClassName} ${tiltClass}`.trim()}
        >
          <div
            className={`relative z-0 w-full h-full ${roundedClassName} overflow-hidden`}
          >
            {children}

            {patternUrl && (
              <div
                data-testid={`${dataTestId}-pattern`}
                className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-50 bg-repeat bg-center [background-image:var(--holo-pattern-url)] [mask-image:var(--holo-mask-url)] [-webkit-mask-image:var(--holo-mask-url)]"
              />
            )}

            {showRefraction && (
              <div
                data-testid={`${dataTestId}-refraction`}
                aria-hidden="true"
                className={`holo-rainbow absolute inset-0 pointer-events-none mix-blend-color-dodge transition-opacity duration-300 ${
                  isHovered ? "opacity-90" : "opacity-30"
                }`}
              />
            )}

            {showSpotlight && (
              <div
                data-testid={`${dataTestId}-spotlight`}
                aria-hidden="true"
                className={`holo-specular absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-200 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {showGlare && (
              <div
                data-testid={`${dataTestId}-glare`}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent [transform:translateX(130%)_skewX(-25deg)] animate-[glareSwipe_0.85s_ease-in-out_0.2s_forwards]" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  },
);

HoloSticker.displayName = "HoloSticker";

export { HologramSticker };
