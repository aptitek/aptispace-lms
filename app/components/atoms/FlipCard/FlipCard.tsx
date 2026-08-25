import React, {
  type ReactNode,
  type KeyboardEvent,
  useState,
  useCallback,
} from "react";
import { useTranslation } from "react-i18next";

export type FlipDirection = "horizontal" | "vertical";
export type FlipTrigger = "click" | "controlled";

export interface FlipCardProps {
  /**
   * Controlled flipped state. True displays the back face, false displays the front face.
   * If not provided, FlipCard manages its own state when trigger is "click".
   */
  isFlipped?: boolean;
  /**
   * Default flipped state when uncontrolled.
   * @default false
   */
  defaultFlipped?: boolean;
  /**
   * Content for the front (recto) side of the card.
   */
  front?: ReactNode;
  /**
   * Content for the back (verso) side of the card.
   */
  back?: ReactNode;
  /**
   * Alternative way to provide front and back faces as children ([Front, Back]).
   */
  children?: ReactNode;
  /**
   * Direction of the 3D flip animation.
   * @default "horizontal"
   */
  direction?: FlipDirection;
  /**
   * Interaction trigger mode to toggle flip.
   * - "click": clicking or pressing Enter/Space toggles flip.
   * - "controlled": purely driven by `isFlipped` prop without card click handling.
   * @default "click"
   */
  trigger?: FlipTrigger;
  /**
   * Callback fired when card flip state changes.
   */
  onFlip?: (isFlipped: boolean) => void;
  /**
   * Additional custom CSS classes for the outer container.
   */
  className?: string;
  /**
   * Custom CSS classes for the flipper wrapper.
   */
  flipperClassName?: string;
  /**
   * Custom CSS classes for the front face container.
   */
  frontClassName?: string;
  /**
   * Custom CSS classes for the back face container.
   */
  backClassName?: string;
  /**
   * Accessible ARIA label for screen readers.
   */
  "aria-label"?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

function resolveFaces(
  front: ReactNode | undefined,
  back: ReactNode | undefined,
  children: ReactNode | undefined
): { frontFace: ReactNode; backFace: ReactNode } {
  let frontFace = front;
  let backFace = back;

  if (children) {
    const childArray = React.Children.toArray(children);
    if (!frontFace && childArray.length > 0) {
      frontFace = childArray[0];
    }
    if (!backFace && childArray.length > 1) {
      backFace = childArray[1];
    }
  }

  return { frontFace, backFace };
}

function getFlipperClass(direction: FlipDirection, isFlipped: boolean): string {
  if (direction === "vertical") {
    return isFlipped ? "flip-card__flipper flip-card__flipper--flipped-v" : "flip-card__flipper flip-card__flipper--unflipped-v";
  }
  return isFlipped ? "flip-card__flipper flip-card__flipper--flipped-h" : "flip-card__flipper flip-card__flipper--unflipped-h";
}

function getBackFaceClass(direction: FlipDirection): string {
  if (direction === "vertical") {
    return "flip-card__face--back-v";
  }
  return "flip-card__face--back-h";
}

export const FlipCard: React.FC<FlipCardProps> = ({
  isFlipped: controlledFlipped,
  defaultFlipped = false,
  front,
  back,
  children,
  direction = "horizontal",
  trigger = "click",
  onFlip,
  className = "",
  flipperClassName = "",
  frontClassName = "",
  backClassName = "",
  "aria-label": ariaLabel,
  "data-testid": dataTestId = "flip-card",
}) => {
  const { t } = useTranslation();
  const isControlled = controlledFlipped !== undefined;
  const [internalFlipped, setInternalFlipped] = useState(defaultFlipped);

  const isFlipped = isControlled ? controlledFlipped : internalFlipped;
  const { frontFace, backFace } = resolveFaces(front, back, children);

  const handleToggle = useCallback(() => {
    if (trigger === "controlled") {
      return;
    }

    const nextState = !isFlipped;
    if (!isControlled) {
      setInternalFlipped(nextState);
    }
    onFlip?.(nextState);
  }, [trigger, isFlipped, isControlled, onFlip]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (trigger === "controlled") {
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleToggle();
      }
    },
    [trigger, handleToggle]
  );

  const resolvedAriaLabel =
    ariaLabel || (isFlipped ? t("card.verso") : t("card.recto"));

  const flipperClass = getFlipperClass(direction, isFlipped);
  const backFaceClass = getBackFaceClass(direction);
  const isInteractive = trigger === "click";

  const interactiveClasses = isInteractive
    ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-2xl"
    : "";

  const frontPointerEventsClass = isFlipped ? "pointer-events-none" : "";
  const backPointerEventsClass = isFlipped ? "" : "pointer-events-none";

  return (
    <div
      data-testid={dataTestId}
      data-flipped={isFlipped}
      data-direction={direction}
      role={isInteractive ? "button" : "region"}
      aria-label={resolvedAriaLabel}
      aria-expanded={isInteractive ? isFlipped : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={isInteractive ? handleToggle : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      className={`flip-card relative select-none ${interactiveClasses} ${className}`.trim()}
    >
      <div
        data-testid={`${dataTestId}-flipper`}
        className={`${flipperClass} ${flipperClassName}`.trim()}
      >
        {/* Front Face (Recto) */}
        <div
          data-testid={`${dataTestId}-front`}
          data-face="recto"
          className={`flip-card__face--front ${frontPointerEventsClass} ${frontClassName}`.trim()}
        >
          {frontFace}
        </div>

        {/* Back Face (Verso) */}
        <div
          data-testid={`${dataTestId}-back`}
          data-face="verso"
          className={`${backFaceClass} ${backPointerEventsClass} ${backClassName}`.trim()}
        >
          {backFace}
        </div>
      </div>
    </div>
  );
};
