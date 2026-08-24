import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // JSX integration for React
  jsxFramework: "react",

  // Where to look for your css declarations
  include: ["./app/**/*.{js,jsx,ts,tsx}"],

  // Files to exclude
  exclude: ["./app/**/*.stories.{js,jsx,ts,tsx}", "./app/**/*.test.{js,jsx,ts,tsx}"],

  // Theme customization
  theme: {
    extend: {
      tokens: {
        fonts: {
          recursive: {
            value: "'Recursive', ui-sans-serif, system-ui, -apple-system, sans-serif",
            description: "Recursive Variable Font with CASL, CRSV, MONO, wght, and slnt axes",
          },
          mono: {
            value: "'Recursive', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          },
          sans: {
            value: "'Recursive', 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
          },
        },
        colors: {
          // ----------------------------------------------------
          // SOLARIZED COLOR PALETTE (Ethan Schoonover)
          // ----------------------------------------------------
          solarized: {
            // Background & Content base tones
            base03: { value: "#002b36", description: "Darkest background (dark theme bg)" },
            base02: { value: "#073642", description: "Dark background highlight" },
            base01: { value: "#586e75", description: "Optional emphasized content (dark theme)" },
            base00: { value: "#657b83", description: "Primary content (dark theme) / Secondary (light)" },
            base0: { value: "#839496", description: "Primary content (light theme) / Secondary (dark)" },
            base1: { value: "#93a1a1", description: "Optional emphasized content (light theme)" },
            base2: { value: "#eee8d5", description: "Light background highlight" },
            base3: { value: "#fdf6e3", description: "Lightest background (light theme bg)" },
            // Accent colors
            yellow: { value: "#b58900" },
            orange: { value: "#cb4b16" },
            red: { value: "#dc322f" },
            magenta: { value: "#d33682" },
            violet: { value: "#6c71c4" },
            blue: { value: "#268bd2" },
            cyan: { value: "#2aa198" },
            green: { value: "#859900" },
          },

          // ----------------------------------------------------
          // MATERIAL DESIGN 3 (MD3) RAW PALETTES
          // ----------------------------------------------------
          md3: {
            primary: {
              0: { value: "#000000" },
              10: { value: "#001d32" },
              20: { value: "#003353" },
              30: { value: "#004b75" },
              40: { value: "#006399" },
              50: { value: "#007dc0" },
              60: { value: "#2898e0" },
              70: { value: "#59b2fb" },
              80: { value: "#92ccff" },
              90: { value: "#cde5ff" },
              95: { value: "#e8f2ff" },
              99: { value: "#fcfcff" },
              100: { value: "#ffffff" },
            },
            secondary: {
              0: { value: "#000000" },
              10: { value: "#0d1d2a" },
              20: { value: "#233240" },
              30: { value: "#3a4857" },
              40: { value: "#51606f" },
              50: { value: "#6a7989" },
              60: { value: "#8493a3" },
              70: { value: "#9eaebd" },
              80: { value: "#b9c8da" },
              90: { value: "#d4e4f6" },
              95: { value: "#e8f2ff" },
              99: { value: "#fcfcff" },
              100: { value: "#ffffff" },
            },
            tertiary: {
              0: { value: "#000000" },
              10: { value: "#221533" },
              20: { value: "#382a49" },
              30: { value: "#4f4061" },
              40: { value: "#68587a" },
              50: { value: "#817094" },
              60: { value: "#9c8aaf" },
              70: { value: "#b7a4cb" },
              80: { value: "#d3bfe6" },
              90: { value: "#efdbff" },
              95: { value: "#f9edff" },
              99: { value: "#fffbfe" },
              100: { value: "#ffffff" },
            },
            error: {
              0: { value: "#000000" },
              10: { value: "#410002" },
              20: { value: "#690005" },
              30: { value: "#93000a" },
              40: { value: "#ba1a1a" },
              50: { value: "#de3730" },
              60: { value: "#ff5449" },
              70: { value: "#ff897d" },
              80: { value: "#ffb4ab" },
              90: { value: "#ffdad6" },
              95: { value: "#ffedea" },
              99: { value: "#fffbff" },
              100: { value: "#ffffff" },
            },
            neutral: {
              0: { value: "#000000" },
              4: { value: "#0b0f12" },
              6: { value: "#101418" },
              10: { value: "#181c20" },
              12: { value: "#1c2024" },
              17: { value: "#262a2e" },
              22: { value: "#313539" },
              40: { value: "#5c5f65" },
              50: { value: "#75777e" },
              60: { value: "#8f9197" },
              70: { value: "#a9abb2" },
              80: { value: "#c5c6cd" },
              87: { value: "#d7d9e0" },
              90: { value: "#e0e2e8" },
              92: { value: "#e6e8ee" },
              94: { value: "#eceef4" },
              96: { value: "#f2f3fa" },
              98: { value: "#f8f9ff" },
              100: { value: "#ffffff" },
            },
            neutralVariant: {
              0: { value: "#000000" },
              10: { value: "#151c24" },
              20: { value: "#2a3139" },
              30: { value: "#40474f" },
              40: { value: "#585f67" },
              50: { value: "#707880" },
              60: { value: "#8a929a" },
              70: { value: "#a5acb5" },
              80: { value: "#c0c7d0" },
              90: { value: "#dce3ec" },
              95: { value: "#ebf2fb" },
              99: { value: "#fcfcff" },
              100: { value: "#ffffff" },
            },
          },
        },
      },

      semanticTokens: {
        colors: {
          // ----------------------------------------------------
          // SOLARIZED DYNAMIC THEME (Light / Dark)
          // ----------------------------------------------------
          solarized: {
            bg: {
              value: {
                _light: "{colors.solarized.base3}",
                _dark: "{colors.solarized.base03}",
              },
            },
            bgHighlight: {
              value: {
                _light: "{colors.solarized.base2}",
                _dark: "{colors.solarized.base02}",
              },
            },
            text: {
              value: {
                _light: "{colors.solarized.base00}",
                _dark: "{colors.solarized.base0}",
              },
            },
            textEmphasized: {
              value: {
                _light: "{colors.solarized.base01}",
                _dark: "{colors.solarized.base1}",
              },
            },
            border: {
              value: {
                _light: "{colors.solarized.base2}",
                _dark: "{colors.solarized.base02}",
              },
            },
          },

          // ----------------------------------------------------
          // MATERIAL DESIGN 3 (MD3) SEMANTIC TOKENS
          // ----------------------------------------------------
          md3: {
            primary: {
              value: {
                _light: "{colors.md3.primary.40}",
                _dark: "{colors.md3.primary.80}",
              },
            },
            onPrimary: {
              value: {
                _light: "{colors.md3.primary.100}",
                _dark: "{colors.md3.primary.20}",
              },
            },
            primaryContainer: {
              value: {
                _light: "{colors.md3.primary.90}",
                _dark: "{colors.md3.primary.30}",
              },
            },
            onPrimaryContainer: {
              value: {
                _light: "{colors.md3.primary.10}",
                _dark: "{colors.md3.primary.90}",
              },
            },
            secondary: {
              value: {
                _light: "{colors.md3.secondary.40}",
                _dark: "{colors.md3.secondary.80}",
              },
            },
            onSecondary: {
              value: {
                _light: "{colors.md3.secondary.100}",
                _dark: "{colors.md3.secondary.20}",
              },
            },
            secondaryContainer: {
              value: {
                _light: "{colors.md3.secondary.90}",
                _dark: "{colors.md3.secondary.30}",
              },
            },
            onSecondaryContainer: {
              value: {
                _light: "{colors.md3.secondary.10}",
                _dark: "{colors.md3.secondary.90}",
              },
            },
            tertiary: {
              value: {
                _light: "{colors.md3.tertiary.40}",
                _dark: "{colors.md3.tertiary.80}",
              },
            },
            onTertiary: {
              value: {
                _light: "{colors.md3.tertiary.100}",
                _dark: "{colors.md3.tertiary.20}",
              },
            },
            tertiaryContainer: {
              value: {
                _light: "{colors.md3.tertiary.90}",
                _dark: "{colors.md3.tertiary.30}",
              },
            },
            onTertiaryContainer: {
              value: {
                _light: "{colors.md3.tertiary.10}",
                _dark: "{colors.md3.tertiary.90}",
              },
            },
            error: {
              value: {
                _light: "{colors.md3.error.40}",
                _dark: "{colors.md3.error.80}",
              },
            },
            onError: {
              value: {
                _light: "{colors.md3.error.100}",
                _dark: "{colors.md3.error.20}",
              },
            },
            errorContainer: {
              value: {
                _light: "{colors.md3.error.90}",
                _dark: "{colors.md3.error.30}",
              },
            },
            onErrorContainer: {
              value: {
                _light: "{colors.md3.error.10}",
                _dark: "{colors.md3.error.90}",
              },
            },
            background: {
              value: {
                _light: "{colors.md3.neutral.98}",
                _dark: "{colors.md3.neutral.6}",
              },
            },
            onBackground: {
              value: {
                _light: "{colors.md3.neutral.10}",
                _dark: "{colors.md3.neutral.90}",
              },
            },
            surface: {
              value: {
                _light: "{colors.md3.neutral.98}",
                _dark: "{colors.md3.neutral.6}",
              },
            },
            onSurface: {
              value: {
                _light: "{colors.md3.neutral.10}",
                _dark: "{colors.md3.neutral.90}",
              },
            },
            surfaceVariant: {
              value: {
                _light: "{colors.md3.neutralVariant.90}",
                _dark: "{colors.md3.neutralVariant.30}",
              },
            },
            onSurfaceVariant: {
              value: {
                _light: "{colors.md3.neutralVariant.30}",
                _dark: "{colors.md3.neutralVariant.80}",
              },
            },
            outline: {
              value: {
                _light: "{colors.md3.neutralVariant.50}",
                _dark: "{colors.md3.neutralVariant.60}",
              },
            },
            outlineVariant: {
              value: {
                _light: "{colors.md3.neutralVariant.80}",
                _dark: "{colors.md3.neutralVariant.30}",
              },
            },
            surfaceContainerLowest: {
              value: {
                _light: "{colors.md3.neutral.100}",
                _dark: "{colors.md3.neutral.4}",
              },
            },
            surfaceContainerLow: {
              value: {
                _light: "{colors.md3.neutral.96}",
                _dark: "{colors.md3.neutral.10}",
              },
            },
            surfaceContainer: {
              value: {
                _light: "{colors.md3.neutral.94}",
                _dark: "{colors.md3.neutral.12}",
              },
            },
            surfaceContainerHigh: {
              value: {
                _light: "{colors.md3.neutral.92}",
                _dark: "{colors.md3.neutral.17}",
              },
            },
            surfaceContainerHighest: {
              value: {
                _light: "{colors.md3.neutral.90}",
                _dark: "{colors.md3.neutral.22}",
              },
            },
          },
        },
      },
    },
  },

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

  // The output directory for your css system
  outdir: "styled-system",
});
