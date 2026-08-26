// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";
import reactPlugin from "eslint-plugin-react";
import sonarjs from "eslint-plugin-sonarjs";
import boundaries from "eslint-plugin-boundaries";
import i18next from "eslint-plugin-i18next";
import pandacss from "@pandacss/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier";

import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export default tseslint.config(
  {
    ignores: [
      ".agents/**",
      "build/**",
      ".react-router/**",
      "node_modules/**",
      ".wireit/**",
      "styled-system/**",
      "storybook-static/**",
      ".storybook/**",
      ".wrangler/**",
      "migrations/**",
      ".eslintrc.cjs",
      "*.config.js",
      "*.config.mjs",
      "*.config.ts",
      "*.config.cjs",
    ],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    plugins: {
      react: reactPlugin,
      boundaries,
      i18next,
      "@pandacss": pandacss,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
      "boundaries/elements": [
        { type: "atoms", pattern: "app/components/atoms/**" },
        { type: "molecules", pattern: "app/components/molecules/**" },
        { type: "organisms", pattern: "app/components/organisms/**" },
        { type: "templates", pattern: "app/components/templates/**" },
        { type: "routes", pattern: "app/routes/**" },
      ],
    },
    rules: {
      // ----------------------------------------------------
      // 1. FORCER L'INTERNATIONALISATION (i18n)
      // ----------------------------------------------------
      "i18next/no-literal-string": [
        "error",
        {
          markupOnly: true,
          ignoreAttribute: [
            "className",
            "data-testid",
            "variant",
            "size",
            "id",
            "name",
            "type",
            "method",
            "value",
            "rel",
            "href",
            "charSet",
            "content",
            "lang",
          ],
        },
      ],
      // ----------------------------------------------------
      // 2. FORCER LES TOKENS DESIGN (PANDA CSS)
      // ----------------------------------------------------
      "@pandacss/no-escape-hatch": "error",
      "@pandacss/no-hardcoded-color": "error",
      // ----------------------------------------------------
      // 3. FORCER LES BONNES PRATIQUES REACT & TYPESCRIPT
      // ----------------------------------------------------
      "react/forbid-dom-props": [
        "error",
        {
          forbid: ["style"],
        },
      ],
      "@typescript-eslint/no-magic-numbers": [
        "error",
        {
          ignore: [-1, 0, 1, 2],
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
          ignoreReadonlyClassProperties: true,
        },
      ],
      // ----------------------------------------------------
      // 4. FORCER L'ARCHITECTURE ATOMIQUE
      // ----------------------------------------------------
      "boundaries/dependencies": [
        2,
        {
          default: "allow",
          policies: [
            {
              from: { element: { type: "atoms" } },
              disallow: [
                {
                  to: {
                    element: {
                      type: ["molecules", "organisms", "templates", "routes"],
                    },
                  },
                },
              ],
            },
            {
              from: { element: { type: "molecules" } },
              disallow: [
                {
                  to: {
                    element: { type: ["organisms", "templates", "routes"] },
                  },
                },
              ],
            },
            {
              from: { element: { type: "organisms" } },
              disallow: [
                { to: { element: { type: ["templates", "routes"] } } },
              ],
            },
            {
              from: { element: { type: "templates" } },
              disallow: [{ to: { element: { type: ["routes"] } } }],
            },
          ],
        },
      ],
      // Prevent raw token imports — use the theme system instead
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "styled-system/tokens",
              message:
                "Do not use raw design tokens directly in components. Use the theme system.",
            },
          ],
        },
      ],
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  sonarjs.configs.recommended,
  {
    // Disable strict literal string and any rules in tests, diagnostic route, and worker adapter
    files: [
      "**/*.test.{ts,tsx}",
      "**/*.spec.{ts,tsx}",
      "**/*.stories.{ts,tsx}",
      "workers/**",
      "app/routes/edge-status.tsx",
      "app/welcome/**",
    ],
    rules: {
      "i18next/no-literal-string": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-magic-numbers": "off",
    },
  },
  storybook.configs["flat/recommended"],
  eslintConfigPrettier,
);
