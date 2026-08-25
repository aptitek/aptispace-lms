import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    port: 6006,
    host: true,
    hmr: {
      overlay: true,
    },
    watch: {
      usePolling: false,
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/build/**",
        "**/storybook-static/**",
      ],
    },
  },

  resolve: {
    alias: {
      "~": fileURLToPath(new URL("../app", import.meta.url)),
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },
});

