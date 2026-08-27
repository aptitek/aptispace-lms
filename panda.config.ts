import { defineConfig } from "@pandacss/dev";
import { createPreset } from "@park-ui/panda-preset";
import cyan from "@park-ui/panda-preset/colors/cyan";
import slate from "@park-ui/panda-preset/colors/slate";
import { conditions, theme } from "./app/theme";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Base presets: Panda Base + Park UI Recipes & Tokens
  presets: [
    "@pandacss/preset-base",
    createPreset({
      accentColor: cyan,
      grayColor: slate,
      radius: "md",
    }),
  ],

  // Conditions for theme and color-mode selectors
  conditions: {
    extend: conditions,
  },

  // JSX integration for React
  jsxFramework: "react",

  // Where to look for your css declarations
  include: ["./app/**/*.{js,jsx,ts,tsx}"],

  // Files to exclude
  exclude: [
    "./app/**/*.stories.{js,jsx,ts,tsx}",
    "./app/**/*.test.{js,jsx,ts,tsx}",
  ],

  // Theme customization from modular app/theme
  theme,

  // Custom utilities for Recursive Variable Font Axes (CASL, CRSV, MONO, slnt)
  utilities: {
    extend: {
      fontCasl: {
        className: "casl",
        values: {
          0: "0",
          "0.5": "0.5",
          1: "1",
        },
        transform(value) {
          return { fontVariationSettings: `"CASL" ${value}` };
        },
      },
      fontCrsv: {
        className: "crsv",
        values: {
          0: "0",
          "0.5": "0.5",
          1: "1",
        },
        transform(value) {
          return { fontVariationSettings: `"CRSV" ${value}` };
        },
      },
      fontMonoAxis: {
        className: "mono-axis",
        values: {
          0: "0",
          1: "1",
        },
        transform(value) {
          return { fontVariationSettings: `"MONO" ${value}` };
        },
      },
      fontSlnt: {
        className: "slnt",
        values: {
          0: "0",
          "-5": "-5",
          "-10": "-10",
          "-15": "-15",
        },
        transform(value) {
          return { fontVariationSettings: `"slnt" ${value}` };
        },
      },
    },
  },

  // Static CSS generation for design system recipes & slot recipes (Storybook & runtime variants)
  staticCss: {
    recipes: {
      avatar: ["*"],
      badge: ["*"],
      button: ["*"],
      card: ["*"],
      divider: ["*"],
      fieldInput: ["*"],
      guilloche: ["*"],
      icon: ["*"],
      label: ["*"],
      ribbon: ["*"],
      toggle: ["*"],
    },
  },

  // The output directory for your css system
  outdir: "styled-system",
});
