import { defineSlotRecipe } from "@pandacss/dev";

export const dividerSlotRecipe = defineSlotRecipe({
  className: "content-divider",
  description:
    "Recipe for content dividers and section separators with text support",
  slots: ["root", "line", "label"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
      width: "full",
      color: "fg.muted",
    },
    line: {
      flex: "1 1 0%",
      borderColor: "border.default",
      borderWidth: "0",
    },
    label: {
      px: "3",
      fontSize: "2xs",
      fontFamily: "var(--font-mono)",
      fontWeight: "bold",
      letterSpacing: "widest",
      textTransform: "uppercase",
      color: "fg.muted",
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      flexShrink: 0,
      userSelect: "none",
    },
  },
  variants: {
    orientation: {
      horizontal: {
        root: {
          flexDirection: "row",
          my: "4",
        },
        line: {
          borderTopWidth: "1px",
        },
      },
      vertical: {
        root: {
          flexDirection: "column",
          height: "full",
          mx: "4",
        },
        line: {
          borderLeftWidth: "1px",
          height: "full",
        },
      },
    },
    variant: {
      solid: {
        line: {
          borderStyle: "solid",
          opacity: 1,
        },
      },
      dashed: {
        line: {
          borderStyle: "dashed",
          opacity: 1,
        },
      },
      subtle: {
        line: {
          borderStyle: "solid",
          opacity: 0.5,
        },
      },
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    variant: "solid",
  },
});
