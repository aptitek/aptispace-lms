import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const styledSystemPath = fileURLToPath(
  new URL("./styled-system", import.meta.url),
);
const axeCorePath = fileURLToPath(
  new URL(
    "./node_modules/.pnpm/axe-core@4.14.1/node_modules/axe-core/axe.js",
    import.meta.url,
  ),
);

export default defineConfig({
  resolve: {
    alias: {
      "styled-system": styledSystemPath,
      "axe-core": axeCorePath,
    },
  },
  test: {
    environment: "happy-dom",
    setupFiles: ["./src/client/dom-polyfills.ts"],
    include: [
      "src/**/*.test.{ts,tsx}",
      "app/**/*.test.{ts,tsx}",
      "workers/**/*.test.{ts,tsx}",
      "db/**/*.test.{ts,tsx}",
      "tests/**/*.test.{ts,tsx}",
    ],
    exclude: [
      "node_modules/**",
      "packages/**",
      "styled-system/**",
      "build/**",
      "dist/**",
      ".react-router/**",
      "tests/e2e/**",
    ],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "coverage",
      include: [
        "src/**/*.{ts,tsx}",
        "app/**/*.{ts,tsx}",
        "workers/**/*.{ts,tsx}",
        "db/**/*.{ts,tsx}",
      ],
      exclude: [
        "**/*.test.{ts,tsx}",
        "**/*.stories.{ts,tsx}",
        "**/*.d.ts",
      ],
    },
  },
});
