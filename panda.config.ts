import { defineConfig } from "@pandacss/dev";
import {
  md3Breakpoints,
  md3Recipes,
  md3SemanticTokens,
  md3Tokens,
} from "reapti";

export default defineConfig({
  presets: ["@pandacss/preset-base"],
  preflight: true,
  strictTokens: true,
  strictPropertyValues: true,
  include: ["./src/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  exclude: [],
  conditions: {
    extend: {
      light: "[data-color-mode=light] &, [data-mode=light] &, .light &",
      dark: "[data-color-mode=dark] &, [data-mode=dark] &, .dark &",
    },
  },
  theme: {
    breakpoints: md3Breakpoints,
    tokens: {
      ...md3Tokens,
      sizes: {
        ...md3Tokens.sizes,
        none: { value: "0px" },
        touch: { value: "48px" },
        brand: { value: "40px" },
        fullViewport: { value: "100dvh" },
      },
    },
    semanticTokens: md3SemanticTokens,
    recipes: md3Recipes,
  },
  outdir: "styled-system",
  jsxFramework: "react",
  jsxFactory: "panda",
});
