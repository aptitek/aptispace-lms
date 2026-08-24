import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    reactRouter(),
    // Provides Miniflare local bindings emulation (D1, R2) during development
    command === "serve" ? cloudflare() : null,
  ].filter(Boolean),
  resolve: {
    tsconfigPaths: true,
    alias: {
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },
}));
