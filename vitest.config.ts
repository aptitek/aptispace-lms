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
const litReactPath = fileURLToPath(
  new URL(
    "./node_modules/.pnpm/@lit+react@1.0.8_@types+react@19.3.3/node_modules/@lit/react/index.js",
    import.meta.url,
  ),
);

export default defineConfig({
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "styled-system": styledSystemPath,
      "axe-core": axeCorePath,
      "@lit/react": litReactPath,
    },
  },
  test: {
    environment: "happy-dom",
    setupFiles: ["./src/client/dom-polyfills.ts"],
    server: {
      deps: {
        inline: ["@m3e/react", "@lit/react"],
      },
    },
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
