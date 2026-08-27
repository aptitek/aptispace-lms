import { defineRecipe } from "@pandacss/dev";

export const iconRecipe = defineRecipe({
  className: "ui-icon",
  description: "Recipe for universal icons with size variants",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    lineHeight: "1",
    verticalAlign: "middle",
  },
  variants: {
    size: {
      xs: {
        width: "3",
        height: "3",
      },
      sm: {
        width: "3.5",
        height: "3.5",
      },
      md: {
        width: "4",
        height: "4",
      },
      lg: {
        width: "5",
        height: "5",
      },
      xl: {
        width: "6",
        height: "6",
      },
      "2xl": {
        width: "8",
        height: "8",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
