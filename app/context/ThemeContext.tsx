import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeFamily = "solarized" | "dev" | "standard";
export type ColorMode = "light" | "dark" | "system";
export type ResolvedColorMode = "light" | "dark";
export type AnimationSpeed = "tactile" | "smooth" | "instant";

export type Theme = ColorMode | ThemeFamily;
export type { ResolvedColorMode as ResolvedTheme };

export interface ThemeContextType {
  // Orthogonal state
  themeFamily: ThemeFamily;
  colorMode: ColorMode;
  resolvedColorMode: ResolvedColorMode;
  animationSpeed: AnimationSpeed;

  // Actions
  setThemeFamily: (theme: ThemeFamily) => void;
  setColorMode: (mode: ColorMode) => void;
  setAnimationSpeed: (speed: AnimationSpeed) => void;
  toggleColorMode: () => void;

  // Backwards compatibility aliases
  theme: ColorMode;
  resolvedTheme: ResolvedColorMode;
  setTheme: (theme: Theme | ColorMode) => void;
  toggleTheme: () => void;
}

const STORAGE_THEME_KEY = "aptispace-theme-family";
const STORAGE_MODE_KEY = "aptispace-color-mode";
const STORAGE_ANIM_KEY = "aptispace-animation-speed";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function safeGetStorage(key: string): string | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Ignore storage errors in test or SSR environments
  }
  return null;
}

function safeSetStorage(key: string, value: string): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage errors
  }
}

function safeSetCookie(key: string, value: string): void {
  try {
    if (typeof document !== "undefined") {
      document.cookie = `${key}=${value}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch {
    // Ignore cookie errors
  }
}

function safeGetCookie(key: string): string | null {
  try {
    if (typeof document !== "undefined") {
      const match = document.cookie.match(
        new RegExp(`(?:^|;\\s*)${key}=([^;]+)(?:;|$)`),
      );
      if (match) {
        return match[1];
      }
    }
  } catch {
    // Ignore cookie errors
  }
  return null;
}

function getSystemMode(): ResolvedColorMode {
  try {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function"
    ) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
  } catch {
    // Fallback if matchMedia is unavailable
  }
  return "light";
}

export function ThemeProvider({
  children,
  defaultThemeFamily = "solarized",
  defaultColorMode = "system",
  defaultAnimationSpeed = "tactile",
}: {
  children: ReactNode;
  defaultThemeFamily?: ThemeFamily;
  defaultColorMode?: ColorMode;
  defaultAnimationSpeed?: AnimationSpeed;
  defaultTheme?: Theme;
}) {
  const [themeFamily, setThemeFamilyState] = useState<ThemeFamily>(() => {
    const cookieVal = safeGetCookie(STORAGE_THEME_KEY) as ThemeFamily | null;
    if (cookieVal && ["solarized", "dev", "standard"].includes(cookieVal)) {
      return cookieVal;
    }
    const stored = safeGetStorage(STORAGE_THEME_KEY) as ThemeFamily | null;
    if (stored && ["solarized", "dev", "standard"].includes(stored)) {
      return stored;
    }
    return defaultThemeFamily;
  });

  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    const cookieVal = safeGetCookie(STORAGE_MODE_KEY) as ColorMode | null;
    if (cookieVal && ["light", "dark", "system"].includes(cookieVal)) {
      return cookieVal;
    }
    const stored = safeGetStorage(STORAGE_MODE_KEY) as ColorMode | null;
    if (stored && ["light", "dark", "system"].includes(stored)) {
      return stored;
    }
    return defaultColorMode;
  });

  const [animationSpeed, setAnimationSpeedState] = useState<AnimationSpeed>(
    () => {
      const stored = safeGetStorage(STORAGE_ANIM_KEY) as AnimationSpeed | null;
      if (stored && ["tactile", "smooth", "instant"].includes(stored)) {
        return stored;
      }
      return defaultAnimationSpeed;
    },
  );

  const [resolvedColorMode, setResolvedColorMode] = useState<ResolvedColorMode>(
    () => {
      if (colorMode === "system") {
        return getSystemMode();
      }
      return colorMode;
    },
  );

  // Apply theme & mode to DOM and sync with storage
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const root = document.documentElement;
    const computedResolved =
      colorMode === "system" ? getSystemMode() : colorMode;
    setResolvedColorMode(computedResolved);

    // Apply attributes for Panda conditions
    root.setAttribute("data-theme", themeFamily);
    root.setAttribute("data-color-mode", computedResolved);
    root.setAttribute("data-animation", animationSpeed);

    if (computedResolved === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
    }

    safeSetStorage(STORAGE_THEME_KEY, themeFamily);
    safeSetCookie(STORAGE_THEME_KEY, themeFamily);
    safeSetStorage(STORAGE_MODE_KEY, colorMode);
    safeSetCookie(STORAGE_MODE_KEY, colorMode);
    safeSetStorage(STORAGE_ANIM_KEY, animationSpeed);
  }, [themeFamily, colorMode, animationSpeed]);

  // Listen to OS system color-scheme changes if colorMode === 'system'
  useEffect(() => {
    if (
      colorMode !== "system" ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    try {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => {
        const newResolved = mediaQuery.matches ? "dark" : "light";
        setResolvedColorMode(newResolved);
        if (typeof document !== "undefined") {
          const root = document.documentElement;
          root.setAttribute("data-color-mode", newResolved);
          if (newResolved === "dark") {
            root.classList.add("dark");
            root.classList.remove("light");
            root.style.colorScheme = "dark";
          } else {
            root.classList.remove("dark");
            root.classList.add("light");
            root.style.colorScheme = "light";
          }
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } catch {
      // Ignore media query listener issues
    }
  }, [colorMode]);

  const setThemeFamily = useCallback((newTheme: ThemeFamily) => {
    setThemeFamilyState(newTheme);
  }, []);

  const setColorMode = useCallback((newMode: ColorMode) => {
    setColorModeState(newMode);
  }, []);

  const setAnimationSpeed = useCallback((newSpeed: AnimationSpeed) => {
    setAnimationSpeedState(newSpeed);
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorModeState((prev) => {
      const currentResolved = prev === "system" ? getSystemMode() : prev;
      return currentResolved === "dark" ? "light" : "dark";
    });
  }, []);

  // Backwards compatibility helper
  const setTheme = useCallback((val: Theme | ColorMode) => {
    if (val === "dev" || val === "solarized" || val === "standard") {
      setThemeFamilyState(val);
    } else if (val === "light" || val === "dark" || val === "system") {
      setColorModeState(val);
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        themeFamily,
        colorMode,
        resolvedColorMode,
        animationSpeed,
        setThemeFamily,
        setColorMode,
        setAnimationSpeed,
        toggleColorMode,

        // Aliases
        theme: colorMode,
        resolvedTheme: resolvedColorMode,
        setTheme,
        toggleTheme: toggleColorMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    // Fallback safe default if used outside ThemeProvider (e.g. in standalone unit tests)
    return {
      themeFamily: "solarized",
      colorMode: "light",
      resolvedColorMode: "light",
      animationSpeed: "tactile",
      setThemeFamily: () => {},
      setColorMode: () => {},
      setAnimationSpeed: () => {},
      toggleColorMode: () => {},
      theme: "light",
      resolvedTheme: "light",
      setTheme: () => {},
      toggleTheme: () => {},
    };
  }
  return context;
}
