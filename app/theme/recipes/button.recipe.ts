import { defineRecipe } from "@pandacss/dev";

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
    borderRadius: "md",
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
    variant: {
      solid: {
        bg: "accent.default",
        color: "accent.fg",
        borderWidth: "1px",
        borderColor: "transparent",
        _hover: {
          boxShadow: "md",
        },
      },
      outline: {
        bg: "transparent",
        color: "fg.default",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.default",
        _hover: {
          bg: "bg.subtle",
          borderColor: "border.focus",
        },
      },
      ghost: {
        bg: "transparent",
        color: "fg.default",
        _hover: {
          bg: "bg.subtle",
        },
      },
      subtle: {
        bg: "bg.subtle",
        color: "fg.emphasized",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.subtle",
        _hover: {
          bg: "bg.muted",
        },
      },
      link: {
        bg: "transparent",
        color: "accent.default",
        textDecoration: "underline",
        _hover: {
          color: "fg.emphasized",
        },
      },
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
  defaultVariants: {
    variant: "solid",
    size: "md",
  },
});
