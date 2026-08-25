import React, {
  forwardRef,
  useRef,
  useState,
  useCallback,
  useImperativeHandle,
  type HTMLAttributes,
  type ReactNode,
  type PointerEvent,
} from "react";

export type CardMaterialVariant =
  | "blank"
  | "chip-slot"
  | "blueprint"
  | "embossed"
  | "matte"
  | "glossy"
  | "glass"
  | "transparent";

export interface CardMaterialTheme {
  container: string;
  border: string;
  shadow: string;
}

export const cardMaterialStyles: Record<CardMaterialVariant, CardMaterialTheme> = {
  blank: {
    container:
      "bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/70",
    shadow:
      "shadow-[0_4px_20px_-2px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_-2px_rgba(0,0,0,0.5)]",
  },
  "chip-slot": {
    container:
      "bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/70",
    shadow:
      "shadow-[0_4px_20px_-2px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_-2px_rgba(0,0,0,0.5)]",
  },
  blueprint: {
    container:
      "bg-[var(--solarized-base03)] text-[var(--solarized-cyan)] font-mono",
    border: "border-2 border-dashed border-[var(--solarized-cyan)]/80",
    shadow:
      "shadow-[0_0_24px_-4px_rgba(42,161,152,0.25)] ring-1 ring-[var(--solarized-cyan)]/30",
  },
  embossed: {
    container:
      "bg-gradient-to-b from-[var(--solarized-base3)] to-[var(--solarized-base2)] dark:from-[var(--solarized-base03)] dark:to-[var(--solarized-base02)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border:
      "border-2 border-[var(--solarized-base1)]/70 dark:border-[var(--solarized-base01)]/80 ring-1 ring-inset ring-white/60 dark:ring-white/10",
    shadow:
      "shadow-[0_6px_24px_-4px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.8)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.6)]",
  },
  matte: {
    container:
      "bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/70 dark:border-[var(--solarized-base01)]/80",
    shadow: "shadow-sm",
  },
  glossy: {
    container:
      "bg-gradient-to-br from-[var(--solarized-base3)] via-[var(--solarized-base2)] to-[var(--solarized-base2)] dark:from-[var(--solarized-base02)] dark:via-[var(--solarized-base03)] dark:to-[var(--solarized-base03)] text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/80 dark:border-[var(--solarized-base01)]/80",
    shadow:
      "shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]",
  },
  glass: {
    container:
      "bg-[var(--solarized-base3)]/75 dark:bg-[var(--solarized-base03)]/75 backdrop-blur-md text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/60 dark:border-[var(--solarized-base01)]/60",
    shadow:
      "shadow-[0_8px_32px_0_rgba(38,139,210,0.15)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]",
  },
  transparent: {
    container:
      "bg-[var(--solarized-base3)]/30 dark:bg-[var(--solarized-base03)]/40 backdrop-blur-xl text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]",
    border: "border border-[var(--solarized-base1)]/50 dark:border-[var(--solarized-base01)]/50",
    shadow:
      "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.6)]",
  },
};

const POINTER_DIVISOR = 2;
const BOUND_MIN = -1;
const BOUND_MAX = 1;
const CENTER_OFFSET = 0.5;
const COORDINATE_PRECISION = 3;

export interface CardMaterialProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Material substrate visual finish.
   * @default "blank"
   */
  variant?: CardMaterialVariant;
  /**
   * Whether to track pointer movement and inject normalized `--sticker-pointer-x`
   * and `--sticker-pointer-y` CSS custom properties on the surface container.
   * @default true
   */
  interactivePointer?: boolean;
  /**
   * Border radius styling or flag. When true, uses nominal ID card rounding.
   * @default false
   */
  rounded?: boolean | string;
  /**
   * Optional custom rounded class override (e.g. "rounded-2xl").
   */
  roundedClassName?: string;
  /**
   * Children content to render inside the card material substrate.
   */
  children?: ReactNode;
  /**
   * Optional custom class names.
   */
  className?: string;
  /**
   * Card face orientation or metadata identifier ("recto" | "verso").
   */
  "data-face"?: string;
  /**
   * Chip placement indicator ("left" | "right").
   */
  "data-chip-side"?: string;
  /**
   * Rotation angle indicator (0 | 180).
   */
  "data-rotation"?: number | string;
  /**
   * Test identifier.
   * @default "card-material"
   */
  "data-testid"?: string;
}

function getRoundedClass(
  rounded: boolean | string | undefined,
  roundedClassName: string | undefined
): string {
  if (roundedClassName) {
    return roundedClassName;
  }
  if (typeof rounded === "string") {
    return rounded;
  }
  if (rounded) {
    return "rounded-2xl";
  }
  return "";
}

export const CardMaterial = forwardRef<HTMLDivElement, CardMaterialProps>(
  (
    {
      variant = "blank",
      interactivePointer = true,
      rounded = false,
      roundedClassName,
      children,
      className = "",
      role = "region",
      "aria-label": ariaLabel,
      "data-testid": dataTestId = "card-material",
      "data-face": dataFace,
      "data-chip-side": dataChipSide,
      "data-rotation": dataRotation,
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
      ...restProps
    },
    ref
  ) => {
    const internalRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => internalRef.current as HTMLDivElement);

    const [isHovered, setIsHovered] = useState(false);
    const theme = cardMaterialStyles[variant] || cardMaterialStyles.blank;

    const handlePointerMove = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactivePointer) {
          const card = internalRef.current;
          if (card) {
            const bounds = card.getBoundingClientRect();
            if (bounds.width && bounds.height) {
              const posX = e.clientX - bounds.left;
              const posY = e.clientY - bounds.top;

              const ratioX = posX / bounds.width - CENTER_OFFSET;
              const ratioY = posY / bounds.height - CENTER_OFFSET;

              const pointerX = Math.max(
                BOUND_MIN,
                Math.min(BOUND_MAX, ratioX * POINTER_DIVISOR)
              );
              const pointerY = Math.max(
                BOUND_MIN,
                Math.min(BOUND_MAX, ratioY * POINTER_DIVISOR)
              );

              card.style.setProperty(
                "--sticker-pointer-x",
                pointerX.toFixed(COORDINATE_PRECISION)
              );
              card.style.setProperty(
                "--sticker-pointer-y",
                pointerY.toFixed(COORDINATE_PRECISION)
              );
            }
          }
        }
        onPointerMove?.(e);
      },
      [interactivePointer, onPointerMove]
    );

    const handlePointerEnter = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactivePointer) {
          setIsHovered(true);
        }
        onPointerEnter?.(e);
      },
      [interactivePointer, onPointerEnter]
    );

    const handlePointerLeave = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactivePointer) {
          setIsHovered(false);
          const card = internalRef.current;
          if (card) {
            card.style.setProperty("--sticker-pointer-x", "0");
            card.style.setProperty("--sticker-pointer-y", "0");
          }
        }
        onPointerLeave?.(e);
      },
      [interactivePointer, onPointerLeave]
    );

    const resolvedRounding = getRoundedClass(rounded, roundedClassName);

    return (
      <div
        ref={internalRef}
        role={role}
        aria-label={ariaLabel}
        data-testid={dataTestId}
        data-variant={variant}
        data-face={dataFace}
        data-chip-side={dataChipSide}
        data-rotation={dataRotation}
        data-hovered={interactivePointer ? isHovered : undefined}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={`${resolvedRounding} ${theme.container} ${theme.border} ${theme.shadow} ${className}`.trim()}
        {...restProps}
      >
        {children}
      </div>
    );
  }
);

CardMaterial.displayName = "CardMaterial";
