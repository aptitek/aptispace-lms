import { defineRecipe } from "@pandacss/dev";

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
    variant: {
      solid: {},
      outline: {
        bg: "transparent",
      },
      subtle: {},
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
    },
    tone: {
      primary: {},
      secondary: {},
      success: {},
      info: {},
      warning: {},
      error: {},
      debug: {},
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
    // Subtle variants for each tone
    {
      variant: "subtle",
      tone: "primary",
      css: {
        bg: "status.primary.bg",
        color: "status.primary.fg",
        borderColor: "status.primary.border",
      },
    },
    {
      variant: "subtle",
      tone: "secondary",
      css: {
        bg: "status.secondary.bg",
        color: "status.secondary.fg",
        borderColor: "status.secondary.border",
      },
    },
    {
      variant: "subtle",
      tone: "success",
      css: {
        bg: "status.success.bg",
        color: "status.success.fg",
        borderColor: "status.success.border",
      },
    },
    {
      variant: "subtle",
      tone: "info",
      css: {
        bg: "status.info.bg",
        color: "status.info.fg",
        borderColor: "status.info.border",
      },
    },
    {
      variant: "subtle",
      tone: "warning",
      css: {
        bg: "status.warning.bg",
        color: "status.warning.fg",
        borderColor: "status.warning.border",
      },
    },
    {
      variant: "subtle",
      tone: "error",
      css: {
        bg: "status.error.bg",
        color: "status.error.fg",
        borderColor: "status.error.border",
      },
    },
    {
      variant: "subtle",
      tone: "debug",
      css: {
        bg: "status.debug.bg",
        color: "status.debug.fg",
        borderColor: "status.debug.border",
      },
    },

    // Outline variants for each tone
    {
      variant: "outline",
      tone: "primary",
      css: {
        bg: "transparent",
        color: "status.primary.fg",
        borderColor: "status.primary.border",
      },
    },
    {
      variant: "outline",
      tone: "secondary",
      css: {
        bg: "transparent",
        color: "status.secondary.fg",
        borderColor: "status.secondary.border",
      },
    },
    {
      variant: "outline",
      tone: "success",
      css: {
        bg: "transparent",
        color: "status.success.fg",
        borderColor: "status.success.border",
      },
    },
    {
      variant: "outline",
      tone: "info",
      css: {
        bg: "transparent",
        color: "status.info.fg",
        borderColor: "status.info.border",
      },
    },
    {
      variant: "outline",
      tone: "warning",
      css: {
        bg: "transparent",
        color: "status.warning.fg",
        borderColor: "status.warning.border",
      },
    },
    {
      variant: "outline",
      tone: "error",
      css: {
        bg: "transparent",
        color: "status.error.fg",
        borderColor: "status.error.border",
      },
    },
    {
      variant: "outline",
      tone: "debug",
      css: {
        bg: "transparent",
        color: "status.debug.fg",
        borderColor: "status.debug.border",
      },
    },

    // Solid variants for each tone
    {
      variant: "solid",
      tone: "primary",
      css: {
        bg: "status.primary.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "secondary",
      css: {
        bg: "status.secondary.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "success",
      css: {
        bg: "status.success.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "info",
      css: {
        bg: "status.info.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "warning",
      css: {
        bg: "status.warning.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "error",
      css: {
        bg: "status.error.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },
    {
      variant: "solid",
      tone: "debug",
      css: {
        bg: "status.debug.fg",
        color: "fg.inverted",
        borderColor: "transparent",
      },
    },

    // Holo variants with tone
    {
      variant: "holo",
      tone: "primary",
      css: {
        color: "status.primary.fg",
        borderColor: "status.primary.border",
      },
    },
    {
      variant: "holo",
      tone: "secondary",
      css: {
        color: "status.secondary.fg",
        borderColor: "status.secondary.border",
      },
    },
    {
      variant: "holo",
      tone: "success",
      css: {
        color: "status.success.fg",
        borderColor: "status.success.border",
      },
    },
    {
      variant: "holo",
      tone: "info",
      css: {
        color: "status.info.fg",
        borderColor: "status.info.border",
      },
    },
    {
      variant: "holo",
      tone: "warning",
      css: {
        color: "status.warning.fg",
        borderColor: "status.warning.border",
      },
    },
    {
      variant: "holo",
      tone: "error",
      css: {
        color: "status.error.fg",
        borderColor: "status.error.border",
      },
    },
    {
      variant: "holo",
      tone: "debug",
      css: {
        color: "status.debug.fg",
        borderColor: "status.debug.border",
      },
    },
  ],
  defaultVariants: {
    variant: "subtle",
    tone: "primary",
    size: "sm",
    shape: "rounded",
    interactive: false,
  },
});
