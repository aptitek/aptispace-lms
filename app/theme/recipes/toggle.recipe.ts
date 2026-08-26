import { defineRecipe } from "@pandacss/dev";

export const toggleTrackRecipe = defineRecipe({
  className: "toggle-track",
  description: "Track recipe for toggles and switches",
  base: {
    display: "inline-flex",
    alignItems: "center",
    position: "relative",
    cursor: "pointer",
    userSelect: "none",
    borderRadius: "full",
    borderWidth: "1px",
    borderStyle: "solid",
    transition: "all 200ms cubic-bezier(0.2, 0, 0, 1)",
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
    _disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
    },
  },
  variants: {
    variant: {
      zenith: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(12px)",
        borderColor: "caelestia.glassBorder",
        boxShadow: "inner",
      },
      meridian: {
        bg: "caelestia.glassBg",
        backdropFilter: "blur(12px)",
        borderColor: "caelestia.glassBorder",
        boxShadow: "inner",
      },
      switch: {
        bg: "bg.subtle",
        borderColor: "border.default",
      },
      cyber: {
        bg: "bg.canvas",
        borderColor: "border.default",
        _hover: {
          borderColor: "accent.default",
        },
      },
    },
    size: {
      sm: {
        height: "6",
        px: "1",
      },
      md: {
        height: "8",
        px: "1.5",
      },
      lg: {
        height: "10",
        px: "2",
      },
    },
    checked: {
      true: {
        borderColor: "accent.default",
      },
      false: {},
    },
  },
  defaultVariants: {
    variant: "switch",
    size: "md",
    checked: false,
  },
});
