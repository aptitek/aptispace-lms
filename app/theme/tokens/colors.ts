export const colors = {
  transparent: { value: "transparent" },
  current: { value: "currentColor" },
  inherit: { value: "inherit" },
  // ----------------------------------------------------
  // SOLARIZED PRIMITIVE PALETTE (Ethan Schoonover Spec)
  // ----------------------------------------------------
  solarized: {
    base03: { value: "#002b36", description: "Darkest background" },
    base02: { value: "#073642", description: "Dark background highlight" },
    base01: { value: "#586e75", description: "Emphasized content (dark)" },
    base00: {
      value: "#657b83",
      description: "Primary content (dark) / Secondary (light)",
    },
    base0: {
      value: "#839496",
      description: "Primary content (light) / Secondary (dark)",
    },
    base1: { value: "#93a1a1", description: "Emphasized content (light)" },
    base2: { value: "#eee8d5", description: "Light background highlight" },
    base3: { value: "#fdf6e3", description: "Lightest background" },
    // Accents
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
  // DEV THEME FLUORESCENT NEON PALETTE (Visual Linter)
  // ----------------------------------------------------
  dev: {
    neonPink: { value: "#ff007f", description: "Dev linter screaming pink" },
    neonGreen: {
      value: "#00ff66",
      description: "Dev linter radioactive green",
    },
    neonYellow: { value: "#ffee00", description: "Dev linter hyper yellow" },
    neonCyan: { value: "#00ffff", description: "Dev linter electric cyan" },
    neonOrange: { value: "#ff5500", description: "Dev linter laser orange" },
    neonPurple: { value: "#9900ff", description: "Dev linter ultraviolet" },
    darkBg: { value: "#0d0221", description: "Dev dark base" },
    lightBg: { value: "#faff00", description: "Dev light base" },
    surfaceDark: { value: "#1e0847", description: "Dev surface dark" },
    surfaceLight: { value: "#ff00a0", description: "Dev surface light" },
  },

  // ----------------------------------------------------
  // MATERIAL DESIGN 3 / STANDARD PRIMITIVES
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
    neutral: {
      0: { value: "#000000" },
      10: { value: "#181c20" },
      20: { value: "#262a2e" },
      30: { value: "#40474f" },
      50: { value: "#75777e" },
      70: { value: "#a9abb2" },
      80: { value: "#c5c6cd" },
      90: { value: "#e0e2e8" },
      95: { value: "#eceef4" },
      99: { value: "#f8f9ff" },
      100: { value: "#ffffff" },
    },
    error: {
      0: { value: "#000000" },
      40: { value: "#ba1a1a" },
      80: { value: "#ffb4ab" },
      90: { value: "#ffdad6" },
      100: { value: "#ffffff" },
    },
  },
};
