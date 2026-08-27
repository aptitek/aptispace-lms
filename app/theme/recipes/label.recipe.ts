import { defineRecipe } from "@pandacss/dev";

export const labelRecipe = defineRecipe({
  className: "ui-label",
  description:
    "Recipe for form labels, captions, and interactive editable field titles",
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "1",
    fontWeight: "semibold",
    userSelect: "none",
    transition: "color 150ms cubic-bezier(0.2, 0, 0, 1)",
  },
  variants: {
    variant: {
      default: {
        fontFamily: "var(--font-casual)",
        color: "fg.default",
      },
      mono: {
        fontFamily: "var(--font-mono)",
        letterSpacing: "wider",
        color: "fg.emphasized",
      },
      scifi: {
        fontFamily: "var(--font-mono)",
        textTransform: "uppercase",
        letterSpacing: "widest",
        color: "accent.default",
      },
      glass: {
        fontFamily: "var(--font-casual)",
        color: "fg.emphasized",
      },
    },
    size: {
      xs: {
        fontSize: "xs",
        lineHeight: "tight",
      },
      sm: {
        fontSize: "sm",
        lineHeight: "normal",
      },
      md: {
        fontSize: "md",
        lineHeight: "normal",
      },
      lg: {
        fontSize: "lg",
        lineHeight: "normal",
      },
    },
    isEditable: {
      true: {
        cursor: "pointer",
        _hover: {
          color: "accent.default",
        },
      },
      false: {},
    },
  },
  defaultVariants: {
    variant: "default",
    size: "sm",
    isEditable: false,
  },
});
