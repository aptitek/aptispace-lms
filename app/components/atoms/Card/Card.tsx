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
import { cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import { card, type CardVariantProps } from "styled-system/recipes";

export type CardMaterial = NonNullable<CardVariantProps["material"]>;
export type CardRatio = NonNullable<CardVariantProps["ratio"]>;
export type CardOrientation = NonNullable<CardVariantProps["orientation"]>;
export type CardFlipDirection = NonNullable<CardVariantProps["flipDirection"]>;
export type CardFlipTrigger = NonNullable<CardVariantProps["flipTrigger"]>;

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "color">, CardVariantProps {
  refraction?: boolean;
  spotlight?: boolean;
  flip?: boolean;
  onFlip?: (flipped: boolean) => void;
  front?: ReactNode;
  back?: ReactNode;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const POINTER_OFFSET = 0.5;
const POINTER_FACTOR = 2;
const POINTER_PRECISION = 3;
const BOUND_MIN = -1;
const BOUND_MAX = 1;

const StyledCardContainer = styled("div", {
  base: {
    position: "relative",
    overflow: "hidden",
  },
});

const StyledFlipContainer = styled("div", {
  base: {
    position: "relative",
    userSelect: "none",
  },
});

const StyledFlipFace = styled("div", {
  base: {
    width: "full",
    height: "full",
    borderRadius: "inherit",
  },
});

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
      material = "solid",
      color = "default",
      ratio = "none",
      orientation = "landscape",
      rounded = "xl",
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
    const [isFlipped, setIsFlipped] = useState(false);

    const handleToggleFlip = useCallback(() => {
      if (flipTrigger === "none") return;
      setIsFlipped((prev) => {
        const next = !prev;
        onFlip?.(next);
        return next;
      });
    }, [flipTrigger, onFlip]);

    const handleKeyDown = useCallback(
      (e: KeyboardEvent<HTMLDivElement>) => {
        if (flipTrigger === "none") return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggleFlip();
        }
      },
      [flipTrigger, handleToggleFlip],
    );

    /* eslint-disable @pandacss/no-dynamic-styling */
    const cardSlots = card({
      material,
      color,
      ratio,
      orientation,
      rounded,
      flipDirection,
      flipTrigger,
    });
    /* eslint-enable @pandacss/no-dynamic-styling */

    let frontContent = front;
    let backContent = back;
    if (!frontContent && !backContent && children) {
      const arr = React.Children.toArray(children);
      frontContent = arr[0];
      backContent = arr[1];
    }

    const flipperClass = resolveFlipperClass(flipDirection, isFlipped);
    const backFaceClass = resolveBackFaceClass(flipDirection);

    return (
      <StyledFlipContainer
        ref={ref}
        data-testid={dataTestId}
        data-material={material}
        data-color={color}
        data-ratio={ratio}
        data-flipped={isFlipped}
        data-direction={flipDirection}
        role={flipTrigger === "click" ? "button" : "region"}
        aria-label={isFlipped ? t("card.verso") : t("card.recto")}
        tabIndex={flipTrigger === "click" ? 0 : undefined}
        onClick={flipTrigger === "click" ? handleToggleFlip : undefined}
        onKeyDown={flipTrigger === "click" ? handleKeyDown : undefined}
        onPointerMove={onPointerMove}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={cx(
          cardSlots.root,
          "flip-card border-none! bg-transparent! shadow-none! overflow-visible!",
          flipTrigger === "click" &&
            "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solarized-cyan)]",
          className,
        )}
        {...props}
      >
        <div
          data-testid={`${dataTestId}-flipper`}
          className={cx(flipperClass, "w-full h-full rounded-[inherit]")}
        >
          <StyledFlipFace
            data-testid={`${dataTestId}-front`}
            data-face="recto"
            className={cx(
              cardSlots.root,
              "flip-card__face--front overflow-hidden",
              isFlipped && "pointer-events-none",
            )}
          >
            {frontContent}
          </StyledFlipFace>

          <StyledFlipFace
            data-testid={`${dataTestId}-back`}
            data-face="verso"
            className={cx(
              cardSlots.root,
              backFaceClass,
              "overflow-hidden",
              !isFlipped && "pointer-events-none",
            )}
          >
            {backContent}
          </StyledFlipFace>
        </div>
      </StyledFlipContainer>
    );
  },
);
FlipCardView.displayName = "FlipCardView";

const StandardCardView = forwardRef<HTMLDivElement, Omit<CardProps, "flip">>(
  (
    {
      material = "solid",
      color = "default",
      ratio = "none",
      orientation = "landscape",
      rounded = "xl",
      flipDirection,
      flipTrigger,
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

    /* eslint-disable @pandacss/no-dynamic-styling */
    const cardSlots = card({
      material,
      color,
      ratio,
      orientation,
      rounded,
      flipDirection,
      flipTrigger,
      interactive,
    });
    /* eslint-enable @pandacss/no-dynamic-styling */

    return (
      <StyledCardContainer
        ref={internalRef}
        data-testid={dataTestId}
        data-material={material}
        data-color={color}
        data-ratio={ratio}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cx(cardSlots.root, "motion-container-transform", className)}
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
      </StyledCardContainer>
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
