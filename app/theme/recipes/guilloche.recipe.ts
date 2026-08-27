import { defineSlotRecipe } from "@pandacss/dev";

export const guillocheSlotRecipe = defineSlotRecipe({
  className: "guilloche",
  description:
    "Recipe for bank-grade geometric Guilloche patterns & security rosettes",
  slots: [
    "root",
    "svg",
    "pattern",
    "primaryStroke",
    "secondaryStroke",
    "accentStroke",
  ],
  base: {
    root: {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      overflow: "hidden",
      borderRadius: "inherit",
      backgroundImage:
        "linear-gradient(135deg, {colors.bg.canvas} 0%, {colors.bg.surface} 50%, {colors.bg.canvas} 100%)",
    },
    svg: {
      width: "full",
      height: "full",
      objectFit: "cover",
    },
    pattern: {
      strokeWidth: "0.85",
      fill: "none",
      opacity: 0.65,
    },
    primaryStroke: {},
    secondaryStroke: {},
    accentStroke: {},
  },
  variants: {
    variant: {
      "blue-gold": {
        primaryStroke: {
          stroke: "status.primary.fg",
        },
        secondaryStroke: {
          stroke: "status.warning.fg",
        },
        accentStroke: {
          stroke: "status.secondary.fg",
        },
      },
      emerald: {
        primaryStroke: {
          stroke: "status.success.fg",
        },
        secondaryStroke: {
          stroke: "status.secondary.fg",
        },
        accentStroke: {
          stroke: "status.warning.fg",
        },
      },
      violet: {
        primaryStroke: {
          stroke: "status.primary.fg",
        },
        secondaryStroke: {
          stroke: "status.error.fg",
        },
        accentStroke: {
          stroke: "accent.default",
        },
      },
      slate: {
        primaryStroke: {
          stroke: "fg.muted",
        },
        secondaryStroke: {
          stroke: "fg.subtle",
        },
        accentStroke: {
          stroke: "border.default",
        },
      },
    },
  },
  defaultVariants: {
    variant: "blue-gold",
  },
});
