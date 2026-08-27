import { defineSlotRecipe } from "@pandacss/dev";

export const toggleSlotRecipe = defineSlotRecipe({
  className: "toggle-switch",
  description:
    "Standard Park UI compliant slot recipe for toggle switches and inputs",
  slots: ["root", "control", "thumb", "label"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      position: "relative",
      userSelect: "none",
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      boxSizing: "border-box",
      borderRadius: "full",
      borderWidth: "1px",
      borderStyle: "solid",
      cursor: "pointer",
      transition: "all 300ms cubic-bezier(0.2, 0, 0, 1)",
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
    thumb: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "full",
      bg: "bg.canvas",
      boxShadow: "sm",
      transition:
        "transform 300ms cubic-bezier(0.05, 0.7, 0.1, 1), background-color 200ms cubic-bezier(0.2, 0, 0, 1), width 200ms cubic-bezier(0.2, 0, 0, 1)",
    },
    label: {
      fontSize: "sm",
      fontWeight: "medium",
      color: "fg.default",
      userSelect: "none",
    },
  },
  variants: {
    variant: {
      switch: {
        control: {
          bg: "bg.subtle",
          borderColor: "border.default",
        },
      },
      zenith: {
        control: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(12px)",
          borderColor: "caelestia.glassBorder",
          boxShadow: "inner",
        },
      },
      meridian: {
        control: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(12px)",
          borderColor: "caelestia.glassBorder",
          boxShadow: "inner",
        },
      },
      cyber: {
        control: {
          bg: "bg.canvas",
          borderColor: "border.default",
          _hover: {
            borderColor: "accent.default",
          },
        },
      },
      dev: {
        control: {
          bg: "bg.surface",
          borderColor: "border.default",
        },
      },
    },
    size: {
      sm: {
        control: {
          width: "10",
          height: "5",
          px: "0.5",
        },
        thumb: {
          width: "3.5",
          height: "3.5",
        },
        label: {
          fontSize: "xs",
        },
      },
      md: {
        control: {
          width: "12",
          height: "6",
          px: "0.5",
        },
        thumb: {
          width: "4.5",
          height: "4.5",
        },
        label: {
          fontSize: "sm",
        },
      },
      lg: {
        control: {
          width: "14",
          height: "7",
          px: "0.5",
        },
        thumb: {
          width: "5.5",
          height: "5.5",
        },
        label: {
          fontSize: "md",
        },
      },
    },
    checked: {
      true: {
        control: {
          bg: "accent.default",
          borderColor: "accent.default",
        },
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
