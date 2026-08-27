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
        "transform 250ms cubic-bezier(0.2, 0, 0, 1), box-shadow 250ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms cubic-bezier(0.2, 0, 0, 1), background-color 200ms cubic-bezier(0.2, 0, 0, 1)",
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
    material: {
      solid: {
        root: {
          bg: "bg.surface",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "sm",
        },
      },
      glass: {
        root: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(16px)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
          boxShadow: "caelestiaShadow",
        },
      },
      holo: {
        root: {
          bg: "caelestia.glassBg",
          backdropFilter: "blur(20px)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "caelestia.glassBorder",
          boxShadow: "caelestiaGlow",
        },
      },
      paper: {
        root: {
          bg: "bg.canvas",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.subtle",
          boxShadow: "none",
        },
      },
    },
    color: {
      default: {},
      primary: {
        root: {
          borderColor: "status.primary.border",
        },
      },
      secondary: {
        root: {
          borderColor: "status.secondary.border",
        },
      },
      success: {
        root: {
          borderColor: "status.success.border",
        },
      },
      info: {
        root: {
          borderColor: "status.info.border",
        },
      },
      warning: {
        root: {
          borderColor: "status.warning.border",
        },
      },
      error: {
        root: {
          borderColor: "status.error.border",
        },
      },
      debug: {
        root: {
          borderColor: "status.debug.border",
        },
      },
      gray: {
        root: {
          borderColor: "status.gray.border",
        },
      },
      yellow: {
        root: {
          borderColor: "status.yellow.border",
        },
      },
      orange: {
        root: {
          borderColor: "status.orange.border",
        },
      },
      red: {
        root: {
          borderColor: "status.red.border",
        },
      },
      magenta: {
        root: {
          borderColor: "status.magenta.border",
        },
      },
      pink: {
        root: {
          borderColor: "status.pink.border",
        },
      },
      violet: {
        root: {
          borderColor: "status.violet.border",
        },
      },
      blue: {
        root: {
          borderColor: "status.blue.border",
        },
      },
      cyan: {
        root: {
          borderColor: "status.cyan.border",
        },
      },
      green: {
        root: {
          borderColor: "status.green.border",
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
    ratio: {
      "id-1": {},
      tcg: {},
      video: {},
      square: {},
      none: {},
    },
    orientation: {
      landscape: {},
      portrait: {},
    },
    flipDirection: {
      horizontal: {},
      vertical: {},
    },
    flipTrigger: {
      click: {},
      hover: {},
      controlled: {},
      none: {},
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
  compoundVariants: [
    // ID-1 ISO 7810
    {
      ratio: "id-1",
      orientation: "landscape",
      css: {
        root: {
          aspectRatio: "85.6 / 53.98",
          width: "full",
          maxWidth: "856px",
        },
      },
    },
    {
      ratio: "id-1",
      orientation: "portrait",
      css: {
        root: {
          aspectRatio: "53.98 / 85.6",
          width: "full",
          maxWidth: "540px",
        },
      },
    },
    // TCG Standard
    {
      ratio: "tcg",
      orientation: "landscape",
      css: {
        root: {
          aspectRatio: "3.5 / 2.5",
          width: "full",
          maxWidth: "880px",
        },
      },
    },
    {
      ratio: "tcg",
      orientation: "portrait",
      css: {
        root: {
          aspectRatio: "2.5 / 3.5",
          width: "full",
          maxWidth: "630px",
        },
      },
    },
    // Video 16:9 / 9:16
    {
      ratio: "video",
      orientation: "landscape",
      css: {
        root: {
          aspectRatio: "16 / 9",
          width: "full",
        },
      },
    },
    {
      ratio: "video",
      orientation: "portrait",
      css: {
        root: {
          aspectRatio: "9 / 16",
          width: "full",
        },
      },
    },
    // Square 1:1
    {
      ratio: "square",
      orientation: "landscape",
      css: {
        root: {
          aspectRatio: "1 / 1",
          width: "full",
        },
      },
    },
    {
      ratio: "square",
      orientation: "portrait",
      css: {
        root: {
          aspectRatio: "1 / 1",
          width: "full",
        },
      },
    },
  ],
  defaultVariants: {
    material: "solid",
    color: "default",
    rounded: "xl",
    ratio: "none",
    orientation: "landscape",
    flipDirection: "horizontal",
    flipTrigger: "hover",
    interactive: false,
  },
});
