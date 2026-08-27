import { defineRecipe } from "@pandacss/dev";

export const fieldInputRecipe = defineRecipe({
  className: "field-input",
  description: "Recipe for form inputs and text fields",
  base: {
    width: "full",
    display: "flex",
    alignItems: "center",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
    fontFamily: "var(--font-casual)",
    color: "fg.default",
  },
  variants: {
    material: {
      solid: {
        bg: "bg.surface",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.default",
        _focusWithin: {
          borderColor: "border.focus",
          boxShadow: "sm",
        },
      },
      glass: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(16px)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "caelestia.glassBorder",
        boxShadow: "sm",
        _focusWithin: {
          borderColor: "border.focus",
          boxShadow: "caelestiaGlow",
        },
      },
      holo: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(12px)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "caelestia.glassBorder",
        boxShadow: "caelestiaGlow",
        _focusWithin: {
          borderColor: "accent.default",
          boxShadow: "glow",
        },
      },
      paper: {
        bg: "bg.canvas",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.default",
        _focusWithin: {
          borderColor: "border.focus",
          boxShadow: "sm",
        },
      },
    },
    rounding: {
      full: {
        borderRadius: "full",
      },
      xl: {
        borderRadius: "xl",
      },
      lg: {
        borderRadius: "lg",
      },
      md: {
        borderRadius: "md",
      },
    },
    size: {
      sm: {
        height: "9",
        px: "3",
        fontSize: "sm",
        gap: "2",
      },
      md: {
        height: "11",
        px: "4",
        fontSize: "md",
        gap: "2.5",
      },
      lg: {
        height: "13",
        px: "5",
        fontSize: "lg",
        gap: "3",
      },
    },
    status: {
      idle: {},
      error: {
        borderColor: "status.error.border",
        _focusWithin: {
          borderColor: "status.error.fg",
          boxShadow: "0 0 0 1px var(--colors-status-error-fg)",
        },
      },
      success: {
        borderColor: "status.success.border",
        _focusWithin: {
          borderColor: "status.success.fg",
          boxShadow: "0 0 0 1px var(--colors-status-success-fg)",
        },
      },
      info: {
        borderColor: "status.info.border",
        _focusWithin: {
          borderColor: "status.info.fg",
          boxShadow: "0 0 0 1px var(--colors-status-info-fg)",
        },
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        cursor: "not-allowed",
      },
      false: {},
    },
  },
  defaultVariants: {
    material: "glass",
    rounding: "full",
    size: "md",
    status: "idle",
    disabled: false,
  },
});
