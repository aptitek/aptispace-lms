import React from "react";
import { css, cx } from "styled-system/css";
import { card } from "styled-system/recipes";

export type CardVariant = "elevated" | "filled" | "outlined" | "acrylic";

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  variant?: CardVariant;
  interactive?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  acrylic: cx(
    "auth-card--acrylic",
    css({
      bg: "caelestia.glassBg",
      backdropFilter: "blur(20px)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "caelestia.glassBorder",
      boxShadow: "caelestiaShadow",
    }),
  ),
  filled: cx(
    "auth-card--filled",
    css({
      bg: "solarized.bgHighlight",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
    }),
  ),
  outlined: cx(
    "auth-card--outlined",
    css({
      bg: "solarized.bg",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
    }),
  ),
  elevated: cx(
    "auth-card--elevated",
    css({
      bg: "solarized.bgHighlight",
      boxShadow: "caelestiaShadow",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "solarized.border",
    }),
  ),
};

const interactiveStyle = css({
  cursor: "pointer",
  transition:
    "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  _hover: {
    transform: "translateY(-2px)",
  },
  _active: {
    transform: "translateY(1px) scale(0.97)",
  },
});

export const Card: React.FC<CardProps> = ({
  variant = "acrylic",
  interactive = false,
  children,
  className,
  ...props
}) => {
  const cardSlots = card();

  return (
    <div
      {...props}
      className={cx(
        cardSlots.root,
        "motion-container-transform",
        css({
          borderRadius: "xl",
          p: "6",
          position: "relative",
        }),
        variantStyles[variant],
        interactive && cx("motion-tactile", interactiveStyle),
        className,
      )}
    >
      {children}
    </div>
  );
};
