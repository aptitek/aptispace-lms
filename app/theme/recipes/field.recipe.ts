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
    variant: {
      "liquid-glass": {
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
      filled: {
        bg: "bg.surface",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.default",
        _focusWithin: {
          borderColor: "border.focus",
          boxShadow: "sm",
        },
      },
      outlined: {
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
      full: { borderRadius: "full" },
      xl: { borderRadius: "xl" },
      lg: { borderRadius: "lg" },
      md: { borderRadius: "md" },
    },
    size: {
      sm: {
        px: "3",
        py: "1.5",
        fontSize: "xs",
        height: "8",
      },
      md: {
        px: "4",
        py: "2",
        fontSize: "sm",
        height: "10",
      },
      lg: {
        px: "5",
        py: "2.5",
        fontSize: "md",
        height: "12",
      },
    },
    status: {
      idle: {},
      error: {
        borderColor: "status.error.fg",
        _focusWithin: {
          borderColor: "status.error.fg",
        },
      },
      success: {
        borderColor: "status.success.fg",
        _focusWithin: {
          borderColor: "status.success.fg",
        },
      },
      info: {
        borderColor: "status.info.fg",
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
    variant: "liquid-glass",
    rounding: "full",
    size: "md",
    status: "idle",
    disabled: false,
  },
});
