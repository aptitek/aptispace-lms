export const shadows = {
  // ----------------------------------------------------
  // SEMANTIC ELEVATION SHADOWS (Highlights/rims in Dark Mode)
  // ----------------------------------------------------
  xs: {
    value: {
      _light: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.1), 0 1px 2px 0 rgba(0, 20, 26, 0.5)",
      _devTheme: "0 0 0 1px {colors.dev.neonGreen}",
    },
  },
  sm: {
    value: {
      _light:
        "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.15), 0 2px 8px -1px rgba(0, 20, 26, 0.6)",
      _devTheme: "0 0 8px {colors.dev.neonGreen}",
    },
  },
  md: {
    value: {
      _light:
        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.2), 0 0 16px -2px rgba(42, 161, 152, 0.2), 0 6px 16px -2px rgba(0, 20, 26, 0.7)",
      _devTheme: "0 0 14px {colors.dev.neonCyan}",
    },
  },
  lg: {
    value: {
      _light:
        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.25), 0 0 24px -4px rgba(38, 139, 210, 0.25), 0 12px 24px -4px rgba(0, 20, 26, 0.8)",
      _devTheme: "0 0 20px {colors.dev.neonPink}",
    },
  },
  xl: {
    value: {
      _light:
        "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.3), 0 0 32px -4px rgba(42, 161, 152, 0.35), 0 20px 36px -6px rgba(0, 20, 26, 0.9)",
      _devTheme: "0 0 28px {colors.dev.neonYellow}",
    },
  },

  // ----------------------------------------------------
  // CAELESTIA GLOW & AMBIENCE (Luminous specular rim in Dark Mode)
  // ----------------------------------------------------
  glow: {
    value: {
      _light: "0 0 24px rgba(38, 139, 210, 0.25)",
      _dark:
        "0 0 0 1px rgba(42, 161, 152, 0.3), 0 0 24px rgba(42, 161, 152, 0.35)",
      _devTheme: "0 0 24px {colors.dev.neonCyan}",
    },
  },
  caelestiaGlow: {
    value: {
      _light: "0 0 24px rgba(38, 139, 210, 0.25)",
      _dark:
        "0 0 0 1px rgba(42, 161, 152, 0.25), 0 0 28px rgba(42, 161, 152, 0.35)",
      _devTheme: "0 0 28px {colors.dev.neonPink}",
    },
  },
  caelestiaShadow: {
    value: {
      _light: "0 16px 36px -8px rgba(88, 110, 117, 0.25)",
      _dark:
        "0 0 0 1px rgba(147, 161, 161, 0.2), 0 16px 36px -8px rgba(0, 20, 26, 0.8)",
      _devTheme: "0 0 32px {colors.dev.neonGreen}",
    },
  },
};
