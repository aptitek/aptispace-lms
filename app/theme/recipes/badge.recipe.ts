import { defineRecipe } from "@pandacss/dev";

const BADGE_COLORS = [
  "primary",
  "secondary",
  "success",
  "info",
  "warning",
  "error",
  "debug",
  "gray",
  "yellow",
  "orange",
  "red",
  "magenta",
  "violet",
  "blue",
  "cyan",
  "green",
  "pink",
] as const;

export const badgeRecipe = defineRecipe({
  className: "badge",
  description:
    "A badge component recipe enforcing theme tokens and Park UI variants",
  base: {
    display: "inline-flex",
    alignItems: "center",
    fontWeight: "bold",
    letterSpacing: "wider",
    userSelect: "none",
    textDecoration: "none",
    borderWidth: "1px",
    borderStyle: "solid",
    lineHeight: "none",
    fontFamily: "var(--font-casual)",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
  },
  variants: {
    material: {
      solid: {},
      glass: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(16px)",
        color: "fg.emphasized",
        borderColor: "caelestia.glassBorder",
        boxShadow: "caelestiaGlow",
      },
      holo: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(12px)",
        boxShadow: "caelestiaGlow",
      },
      paper: {
        bg: "bg.canvas",
        color: "fg.default",
        borderColor: "border.subtle",
      },
    },
    color: {
      primary: {},
      secondary: {},
      success: {},
      info: {},
      warning: {},
      error: {},
      debug: {},
      gray: {},
      yellow: {},
      orange: {},
      red: {},
      magenta: {},
      violet: {},
      blue: {},
      cyan: {},
      green: {},
      pink: {},
    },
    size: {
      xs: {
        px: "1.5",
        py: "0.5",
        fontSize: "2xs",
        gap: "1",
      },
      sm: {
        px: "2",
        py: "0.5",
        fontSize: "xs",
        gap: "1.5",
      },
      md: {
        px: "2.5",
        py: "1",
        fontSize: "sm",
        gap: "1.5",
      },
      lg: {
        px: "3",
        py: "1.5",
        fontSize: "md",
        gap: "2",
      },
    },
    shape: {
      rounded: {
        borderRadius: "md",
      },
      pill: {
        borderRadius: "full",
      },
      square: {
        borderRadius: "none",
      },
      squircle: {
        borderRadius: "xl",
      },
    },
    interactive: {
      true: {
        cursor: "pointer",
        _hover: {
          transform: "translateY(-1px)",
          boxShadow: "sm",
        },
        _active: {
          transform: "translateY(0)",
        },
      },
      false: {},
    },
  },
  compoundVariants: [
    // Solid materials for each color
    ...BADGE_COLORS.map((c) => ({
      material: "solid" as const,
      color: c,
      css: {
        bg: `status.${c}.fg`,
        color: "fg.inverted",
        borderColor: "transparent",
      },
    })),

    // Glass materials for each color
    ...BADGE_COLORS.map((c) => ({
      material: "glass" as const,
      color: c,
      css: {
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
      },
    })),

    // Holo materials with color
    ...BADGE_COLORS.map((c) => ({
      material: "holo" as const,
      color: c,
      css: {
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
      },
    })),

    // Paper materials with color
    ...BADGE_COLORS.map((c) => ({
      material: "paper" as const,
      color: c,
      css: {
        bg: "bg.canvas",
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
      },
    })),
  ],
  defaultVariants: {
    material: "solid",
    color: "primary",
    size: "sm",
    shape: "rounded",
    interactive: false,
  },
});
