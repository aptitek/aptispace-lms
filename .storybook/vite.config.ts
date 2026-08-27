import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [],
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
    tsconfigPaths: true,
    alias: {
      "~": fileURLToPath(new URL("../app", import.meta.url)),
      "styled-system": fileURLToPath(
        new URL("../styled-system", import.meta.url),
      ),
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },
});
