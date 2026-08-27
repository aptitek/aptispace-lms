import { defineRecipe } from "@pandacss/dev";

const BUTTON_COLORS = [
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
  "pink",
  "violet",
  "blue",
  "cyan",
  "green",
] as const;

export const buttonRecipe = defineRecipe({
  className: "button",
  description:
    "A button recipe integrating tactile springs and semantic tokens",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "semibold",
    cursor: "pointer",
    userSelect: "none",
    fontFamily: "var(--font-casual)",
    transition:
      "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), background-color 150ms ease, border-color 150ms ease",
    _hover: {
      transform: "translateY(-2px)",
    },
    _active: {
      transform: "translateY(1px) scale(0.97)",
    },
    _disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
      pointerEvents: "none",
      transform: "none",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
  variants: {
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
    material: {
      solid: {
        bg: "accent.default",
        color: "accent.fg",
        borderWidth: "1px",
        borderColor: "transparent",
        _hover: {
          boxShadow: "md",
        },
      },
      glass: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(16px)",
        color: "fg.emphasized",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "caelestia.glassBorder",
        boxShadow: "sm",
        _hover: {
          borderColor: "border.focus",
          boxShadow: "caelestiaGlow",
        },
      },
      holo: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(12px)",
        color: "fg.emphasized",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "caelestia.glassBorder",
        boxShadow: "caelestiaGlow",
        _hover: {
          boxShadow: "glow",
        },
      },
      paper: {
        bg: "bg.canvas",
        color: "fg.default",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.subtle",
        _hover: {
          borderColor: "border.default",
        },
      },
    },
    color: {
      default: {},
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
      pink: {},
      violet: {},
      blue: {},
      cyan: {},
      green: {},
    },
    size: {
      xs: {
        px: "2",
        py: "1",
        fontSize: "xs",
        gap: "1",
        height: "6",
      },
      sm: {
        px: "3",
        py: "1.5",
        fontSize: "sm",
        gap: "1.5",
        height: "8",
      },
      md: {
        px: "4",
        py: "2",
        fontSize: "md",
        gap: "2",
        height: "10",
      },
      lg: {
        px: "5",
        py: "2.5",
        fontSize: "lg",
        gap: "2.5",
        height: "12",
      },
      xl: {
        px: "6",
        py: "3",
        fontSize: "xl",
        gap: "3",
        height: "14",
      },
      "2xl": {
        px: "7",
        py: "3.5",
        fontSize: "2xl",
        gap: "3.5",
        height: "16",
      },
    },
  },
  compoundVariants: [
    // Solid buttons with specific color
    ...BUTTON_COLORS.map((c) => ({
      material: "solid" as const,
      color: c,
      css: {
        bg: `status.${c}.fg`,
        color: "fg.inverted",
        borderColor: "transparent",
        _hover: {
          boxShadow: "md",
          opacity: 0.9,
        },
      },
    })),

    // Glass buttons with specific color
    ...BUTTON_COLORS.map((c) => ({
      material: "glass" as const,
      color: c,
      css: {
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
        _hover: {
          borderColor: `status.${c}.fg`,
        },
      },
    })),

    // Holo buttons with specific color
    ...BUTTON_COLORS.map((c) => ({
      material: "holo" as const,
      color: c,
      css: {
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
      },
    })),

    // Paper buttons with specific color
    ...BUTTON_COLORS.map((c) => ({
      material: "paper" as const,
      color: c,
      css: {
        color: `status.${c}.fg`,
        borderColor: `status.${c}.border`,
        _hover: {
          borderColor: `status.${c}.fg`,
        },
      },
    })),
  ],
  defaultVariants: {
    shape: "rounded",
    material: "solid",
    color: "default",
    size: "md",
  },
});
