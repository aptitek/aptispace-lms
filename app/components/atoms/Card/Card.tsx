import React, {
  forwardRef,
  useState,
  useRef,
  useCallback,
  useImperativeHandle,
  type HTMLAttributes,
  type ReactNode,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { card } from "styled-system/recipes";

export type CardVariant =
  | "elevated"
  | "filled"
  | "outlined"
  | "solid"
  | "outline"
  | "acrylic"
  | "blank"
  | "matte"
  | "glossy"
  | "glass"
  | "transparent"
  | "blueprint"
  | "embossed"
  | "chip-slot";

export type CardRatio = "id-1" | "tcg" | "video" | "square" | "none";
export type CardOrientation = "landscape" | "portrait";
export type CardFlipDirection = "horizontal" | "vertical";
export type CardFlipTrigger = "click" | "hover" | "controlled" | "none";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  ratio?: CardRatio;
  orientation?: CardOrientation;
  rounded?:
    "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full" | boolean;
  interactive?: boolean;
  refraction?: boolean;
  spotlight?: boolean;
  flip?: boolean;
  isFlipped?: boolean;
  defaultFlipped?: boolean;
  flipDirection?: CardFlipDirection;
  flipTrigger?: CardFlipTrigger;
  onFlip?: (flipped: boolean) => void;
  front?: ReactNode;
  back?: ReactNode;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const roundedMap: Record<string, string> = {
  none: css({ borderRadius: "none" }),
  sm: css({ borderRadius: "sm" }),
  md: css({ borderRadius: "md" }),
  lg: css({ borderRadius: "lg" }),
  xl: css({ borderRadius: "xl" }),
  "2xl": css({ borderRadius: "2xl" }),
  "3xl": css({ borderRadius: "3xl" }),
  full: css({ borderRadius: "full" }),
};

const variantClassMap: Record<CardVariant, string> = {
  elevated: cx(
    "auth-card--elevated",
    css({
      bg: "solarized.bgHighlight",
      boxShadow: "caelestiaShadow",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
      color: "solarized.text",
    }),
  ),
  filled: css({
    bg: "solarized.bgHighlight",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
  }),
  solid: css({
    bg: "solarized.bgHighlight",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
  }),
  outlined: css({
    bg: "solarized.bg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
  }),
  outline: css({
    bg: "solarized.bg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
  }),
  acrylic: cx(
    "auth-card--acrylic",
    css({
      bg: "solarized.bgHighlight",
      backdropFilter: "blur(24px)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
      color: "solarized.text",
    }),
  ),
  blank: css({
    bg: "solarized.bg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
    boxShadow: "0 4px 20px -2px rgba(0,0,0,0.08)",
  }),
  matte: css({
    bg: "solarized.bg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
    boxShadow: "sm",
  }),
  glossy: cx(
    "bg-gradient-to-br from-[var(--solarized-base3)] to-[var(--solarized-base2)] dark:from-[var(--solarized-base02)] dark:to-[var(--solarized-base03)]",
    css({
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
      color: "solarized.text",
      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
    }),
  ),
  glass: css({
    bg: "caelestia.glassBg",
    backdropFilter: "blur(16px)",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "caelestia.glassBorder",
    color: "solarized.text",
    boxShadow: "0 8px 32px 0 rgba(38, 139, 210, 0.15)",
  }),
  transparent: cx(
    "bg-[var(--solarized-base3)]/25 dark:bg-[var(--solarized-base03)]/35",
    css({
      backdropFilter: "blur(20px)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "caelestia.glassBorder",
      color: "solarized.text",
    }),
  ),
  blueprint: css({
    bg: "solarized.bgHighlight",
    color: "solarized.cyan",
    fontFamily: "var(--font-mono)",
    borderWidth: "2px",
    borderStyle: "dashed",
    borderColor: "solarized.cyan",
    boxShadow: "0 0 24px -4px rgba(42,161,152,0.25)",
  }),
  embossed: cx(
    "bg-gradient-to-b from-[var(--solarized-base3)] to-[var(--solarized-base2)] dark:from-[var(--solarized-base03)] dark:to-[var(--solarized-base02)]",
    css({
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "solarized.border",
      color: "solarized.text",
      boxShadow:
        "0 6px 24px -4px rgba(0,0,0,0.12), inset 0 1px 1px rgba(255,255,255,0.8)",
    }),
  ),
  "chip-slot": css({
    bg: "solarized.bg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "solarized.border",
    color: "solarized.text",
    boxShadow: "0 4px 20px -2px rgba(0,0,0,0.08)",
  }),
};

const ratioClassMap: Record<CardRatio, Record<CardOrientation, string>> = {
  "id-1": {
    landscape: css({
      aspectRatio: "85.6 / 53.98",
      width: "full",
      maxWidth: "856px",
    }),
    portrait: css({
      aspectRatio: "53.98 / 85.6",
      width: "full",
      maxWidth: "540px",
    }),
  },
  tcg: {
    portrait: css({
      aspectRatio: "2.5 / 3.5",
      width: "full",
      maxWidth: "630px",
    }),
    landscape: css({
      aspectRatio: "3.5 / 2.5",
      width: "full",
      maxWidth: "880px",
    }),
  },
  video: {
    landscape: css({ aspectRatio: "16 / 9", width: "full" }),
    portrait: css({ aspectRatio: "9 / 16", width: "full" }),
  },
  square: {
    landscape: css({ aspectRatio: "1 / 1", width: "full" }),
    portrait: css({ aspectRatio: "1 / 1", width: "full" }),
  },
  none: {
    landscape: "",
    portrait: "",
  },
};

const POINTER_OFFSET = 0.5;
const POINTER_FACTOR = 2;
const POINTER_PRECISION = 3;
const BOUND_MIN = -1;
const BOUND_MAX = 1;

function resolveRoundingClass(rounded: CardProps["rounded"]): string {
  if (typeof rounded === "string") return roundedMap[rounded] || "";
  if (rounded) return roundedMap.xl;
  return "";
}

function resolveFlipperClass(
  flipDirection: CardFlipDirection,
  isFlipped: boolean,
): string {
  if (flipDirection === "vertical") {
    return isFlipped
      ? "flip-card__flipper flip-card__flipper--flipped-v"
      : "flip-card__flipper flip-card__flipper--unflipped-v";
  }
  return isFlipped
    ? "flip-card__flipper flip-card__flipper--flipped-h"
    : "flip-card__flipper flip-card__flipper--unflipped-h";
}

function resolveBackFaceClass(flipDirection: CardFlipDirection): string {
  if (flipDirection === "vertical") return "flip-card__face--back-v";
  return "flip-card__face--back-h";
}

const FlipCardView = forwardRef<HTMLDivElement, Omit<CardProps, "flip">>(
  (
    {
      variant = "acrylic",
      ratio = "none",
      orientation = "landscape",
      rounded = "xl",
      isFlipped: controlledFlipped,
      defaultFlipped = false,
      flipDirection = "horizontal",
      flipTrigger = "click",
      onFlip,
      front,
      back,
      children,
      className = "",
      "data-testid": dataTestId = "card",
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const isControlled = controlledFlipped !== undefined;
    const [internalFlipped, setInternalFlipped] = useState(defaultFlipped);
    const isCardFlipped = isControlled ? controlledFlipped : internalFlipped;

    const handleToggleFlip = useCallback(() => {
      if (flipTrigger === "controlled" || flipTrigger === "none") return;
      const nextState = !isCardFlipped;
      if (!isControlled) setInternalFlipped(nextState);
      onFlip?.(nextState);
    }, [flipTrigger, isCardFlipped, isControlled, onFlip]);

    const handleKeyDown = useCallback(
      (e: KeyboardEvent<HTMLDivElement>) => {
        if (flipTrigger === "controlled" || flipTrigger === "none") return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggleFlip();
        }
      },
      [flipTrigger, handleToggleFlip],
    );

    const roundingClass = resolveRoundingClass(rounded);
    const ratioCss = ratioClassMap[ratio]?.[orientation] || "";

    let frontContent = front;
    let backContent = back;
    if (!frontContent && !backContent && children) {
      const arr = React.Children.toArray(children);
      frontContent = arr[0];
      backContent = arr[1];
    }

    const flipperClass = resolveFlipperClass(flipDirection, isCardFlipped);
    const backFaceClass = resolveBackFaceClass(flipDirection);

    return (
      <div
        ref={ref}
        data-testid={dataTestId}
        data-flipped={isCardFlipped}
        data-direction={flipDirection}
        role={flipTrigger === "click" ? "button" : "region"}
        aria-label={isCardFlipped ? t("card.verso") : t("card.recto")}
        tabIndex={flipTrigger === "click" ? 0 : undefined}
        onClick={flipTrigger === "click" ? handleToggleFlip : undefined}
        onKeyDown={flipTrigger === "click" ? handleKeyDown : undefined}
        onPointerMove={onPointerMove}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={cx(
          "flip-card relative select-none",
          ratioCss,
          roundingClass,
          flipTrigger === "click" &&
            "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solarized-cyan)]",
          className,
        )}
        {...props}
      >
        <div
          data-testid={`${dataTestId}-flipper`}
          className={cx(flipperClass, roundingClass, "w-full h-full")}
        >
          <div
            data-testid={`${dataTestId}-front`}
            data-face="recto"
            className={cx(
              "flip-card__face--front w-full h-full",
              roundingClass,
              variantClassMap[variant],
              isCardFlipped && "pointer-events-none",
            )}
          >
            {frontContent}
          </div>

          <div
            data-testid={`${dataTestId}-back`}
            data-face="verso"
            className={cx(
              backFaceClass,
              "w-full h-full",
              roundingClass,
              variantClassMap[variant],
              !isCardFlipped && "pointer-events-none",
            )}
          >
            {backContent}
          </div>
        </div>
      </div>
    );
  },
);
FlipCardView.displayName = "FlipCardView";

const StandardCardView = forwardRef<HTMLDivElement, Omit<CardProps, "flip">>(
  (
    {
      variant = "acrylic",
      ratio = "none",
      orientation = "landscape",
      rounded = "xl",
      interactive = false,
      refraction = false,
      spotlight = false,
      children,
      className = "",
      "data-testid": dataTestId = "card",
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
      ...props
    },
    ref,
  ) => {
    const internalRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => internalRef.current as HTMLDivElement);
    const [isHovered, setIsHovered] = useState(false);

    const handlePointerMove = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactive) {
          const el = internalRef.current;
          if (el) {
            const bounds = el.getBoundingClientRect();
            if (bounds.width && bounds.height) {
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
            }
          }
        }
        onPointerMove?.(e);
      },
      [interactive, onPointerMove],
    );

    const handlePointerEnter = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactive) setIsHovered(true);
        onPointerEnter?.(e);
      },
      [interactive, onPointerEnter],
    );

    const handlePointerLeave = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (interactive) {
          setIsHovered(false);
          const el = internalRef.current;
          if (el) {
            el.style.setProperty("--sticker-pointer-x", "0");
            el.style.setProperty("--sticker-pointer-y", "0");
          }
        }
        onPointerLeave?.(e);
      },
      [interactive, onPointerLeave],
    );

    const roundingClass = resolveRoundingClass(rounded);
    const cardSlots = card();
    const ratioCss = ratioClassMap[ratio]?.[orientation] || "";

    return (
      <div
        ref={internalRef}
        data-testid={dataTestId}
        data-variant={variant}
        data-ratio={ratio}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cx(
          cardSlots.root,
          "motion-container-transform relative overflow-hidden",
          roundingClass,
          ratioCss,
          variantClassMap[variant],
          interactive &&
            css({
              cursor: "pointer",
              transition: "transform 200ms ease, box-shadow 200ms ease",
              _hover: { transform: "translateY(-2px)", boxShadow: "lg" },
              _active: { transform: "translateY(0)" },
            }),
          className,
        )}
        {...props}
      >
        {children}

        {refraction && (
          <div
            data-testid={`${dataTestId}-refraction`}
            aria-hidden="true"
            className={`holo-rainbow absolute inset-0 pointer-events-none mix-blend-color-dodge transition-opacity duration-300 ${
              isHovered ? "opacity-90" : "opacity-30"
            }`}
          />
        )}

        {spotlight && (
          <div
            data-testid={`${dataTestId}-spotlight`}
            aria-hidden="true"
            className={`holo-specular absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-200 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    );
  },
);
StandardCardView.displayName = "StandardCardView";

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ flip = false, ...restProps }, ref) => {
    if (flip) {
      return <FlipCardView ref={ref} {...restProps} />;
    }
    return <StandardCardView ref={ref} {...restProps} />;
  },
);

Card.displayName = "Card";

export const FlipCard = forwardRef<HTMLDivElement, CardProps>((props, ref) => (
  <Card ref={ref} flip={true} {...props} />
));
FlipCard.displayName = "FlipCard";

export const HoloCard = forwardRef<HTMLDivElement, CardProps>((props, ref) => (
  <Card
    ref={ref}
    refraction={true}
    spotlight={true}
    interactive={true}
    {...props}
  />
));
HoloCard.displayName = "HoloCard";

export const CardMaterial = forwardRef<HTMLDivElement, CardProps>(
  (props, ref) => <Card ref={ref} {...props} />,
);
CardMaterial.displayName = "CardMaterial";
