import { defineSlotRecipe } from "@pandacss/dev";

export const cardSlotRecipe = defineSlotRecipe({
  className: "card",
  description:
    "A card slot recipe with elevation, acrylic glass, and semantic highlights in dark mode",
  slots: ["root", "header", "body", "footer", "title", "description"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      color: "fg.default",
      transition:
        "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
    },
    header: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      p: "6",
    },
    body: {
      display: "flex",
      flex: "1 1 0%",
      flexDirection: "column",
      p: "6",
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "3",
      p: "6",
      pt: "0",
    },
    title: {
      fontSize: "lg",
      fontWeight: "semibold",
      color: "fg.emphasized",
    },
    description: {
      fontSize: "sm",
      color: "fg.muted",
    },
  },
  variants: {
    variant: {
      elevated: {
        root: {
          bg: "bg.surface",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "lg",
        },
      },
      filled: {
        root: {
          bg: "bg.surface",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.subtle",
        },
      },
      solid: {
        root: {
          bg: "bg.surface",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
        },
      },
      outlined: {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
        },
      },
      outline: {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
        },
      },
      acrylic: {
        root: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(24px)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
          boxShadow: "caelestiaShadow",
        },
      },
      glass: {
        root: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(16px)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
          boxShadow: "caelestiaGlow",
        },
      },
      blank: {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.subtle",
          boxShadow: "sm",
        },
      },
      matte: {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "sm",
        },
      },
      glossy: {
        root: {
          bg: "bg.surface",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "md",
        },
      },
      transparent: {
        root: {
          bg: "transparent",
          backdropFilter: "blur(20px)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
        },
      },
      blueprint: {
        root: {
          bg: "bg.surface",
          color: "status.secondary.fg",
          fontFamily: "var(--font-mono)",
          borderWidth: "2px",
          borderStyle: "dashed",
          borderColor: "status.secondary.fg",
          boxShadow: "glow",
        },
      },
      embossed: {
        root: {
          bg: "bg.surface",
          borderWidth: "2px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "md",
        },
      },
      "chip-slot": {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "sm",
        },
      },
    },
    rounded: {
      none: { root: { borderRadius: "none" } },
      sm: { root: { borderRadius: "sm" } },
      md: { root: { borderRadius: "md" } },
      lg: { root: { borderRadius: "lg" } },
      xl: { root: { borderRadius: "xl" } },
      "2xl": { root: { borderRadius: "2xl" } },
      "3xl": { root: { borderRadius: "3xl" } },
      full: { root: { borderRadius: "full" } },
    },
    interactive: {
      true: {
        root: {
          cursor: "pointer",
          _hover: {
            transform: "translateY(-2px)",
            boxShadow: "xl",
          },
          _active: {
            transform: "translateY(0)",
          },
        },
      },
      false: {},
    },
  },
  defaultVariants: {
    variant: "acrylic",
    rounded: "xl",
    interactive: false,
  },
});
