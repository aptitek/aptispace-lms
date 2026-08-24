import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("../app", import.meta.url)),
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },
});
