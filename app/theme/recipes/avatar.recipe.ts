import { defineSlotRecipe } from "@pandacss/dev";

export const avatarSlotRecipe = defineSlotRecipe({
  className: "avatar",
  description:
    "Standard Park UI / Design System slot recipe for biometric and profile avatars",
  slots: ["root", "image", "fallback"],
  base: {
    root: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      overflow: "hidden",
      userSelect: "none",
      bg: "bg.subtle",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      boxShadow: "inner",
      transition: "all 200ms cubic-bezier(0.2, 0, 0, 1)",
    },
    image: {
      width: "full",
      height: "full",
      maxWidth: "full",
      maxHeight: "full",
      objectFit: "cover",
      objectPosition: "center",
      display: "block",
    },
    fallback: {
      width: "full",
      height: "full",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "fg.muted",
      fontSize: "inherit",
      fontWeight: "semibold",
      letterSpacing: "wider",
      textTransform: "uppercase",
    },
  },
  variants: {
    shape: {
      circle: {
        root: { borderRadius: "full" },
      },
      square: {
        root: { borderRadius: "none" },
      },
      rounded: {
        root: { borderRadius: "xl" },
      },
      squircle: {
        root: { borderRadius: "2xl" },
      },
      pill: {
        root: { borderRadius: "full", aspectRatio: "3/4" },
      },
      "id-photo": {
        root: { borderRadius: "md", aspectRatio: "3/4" },
      },
      hexagon: {
        root: {
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        },
      },
      clover: {
        root: {
          borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
        },
      },
      burst: {
        root: {
          clipPath:
            "polygon(50% 0%, 65% 15%, 85% 15%, 85% 35%, 100% 50%, 85% 65%, 85% 85%, 65% 85%, 50% 100%, 35% 85%, 15% 85%, 15% 65%, 0% 50%, 15% 35%, 15% 15%, 35% 15%)",
        },
      },
      diamond: {
        root: {
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        },
      },
      pentagon: {
        root: {
          clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
        },
      },
    },
    size: {
      xs: {
        root: { width: "6", height: "6", fontSize: "2xs" },
      },
      sm: {
        root: { width: "8", height: "8", fontSize: "xs" },
      },
      md: {
        root: { width: "12", height: "12", fontSize: "sm" },
      },
      lg: {
        root: { width: "16", height: "16", fontSize: "md" },
      },
      xl: {
        root: { width: "24", height: "24", fontSize: "lg" },
      },
      cnie: {
        root: {
          width: "20",
          height: "26",
          sm: { width: "24", height: "32" },
        },
      },
    },
  },
  defaultVariants: {
    shape: "rounded",
    size: "md",
  },
});
