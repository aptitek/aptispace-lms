import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./test/setup.ts"],
    include: [
      "app/**/*.{test,spec}.{ts,tsx}",
      "test/**/*.{test,spec}.{ts,tsx}",
    ],
    exclude: ["node_modules", "build", ".react-router", ".wireit"],
  },
  resolve: {
    alias: {
      "~": resolve(__dirname, "./app"),
      "styled-system": resolve(__dirname, "./styled-system"),
      "holographic-sticker": "holographic-sticker/dist/index.esm.js",
    },
  },
});
