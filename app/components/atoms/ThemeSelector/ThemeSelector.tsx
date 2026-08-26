import React, { forwardRef, type HTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { Sun, Moon, Laptop, Sparkles, Terminal, Palette } from "lucide-react";
import { css, cx } from "styled-system/css";
import { styled } from "styled-system/jsx";
import {
  useTheme,
  type ThemeFamily,
  type ColorMode,
} from "~/context/ThemeContext";

export interface ThemeSelectorProps extends HTMLAttributes<HTMLDivElement> {
  compact?: boolean;
  className?: string;
  "data-testid"?: string;
}

const StyledWrapper = styled("div", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "1.5",
    p: "1",
    borderRadius: "full",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "caelestia.glassBorder",
    bg: "caelestia.glassBg",
    backdropFilter: "blur(16px)",
    boxShadow: "sm",
    userSelect: "none",
  },
});

const StyledThemeButton = styled("button", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1",
    px: "2",
    py: "1",
    fontSize: "xs",
    fontWeight: "medium",
    borderRadius: "full",
    cursor: "pointer",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "transparent",
    color: "fg.muted",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
    _hover: {
      color: "fg.emphasized",
      bg: "bg.subtle",
      transform: "translateY(-1px)",
    },
    _active: {
      transform: "translateY(0)",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
});

const activeThemeStyle = css({
  bg: "bg.surface",
  color: "accent.default",
  borderColor: "accent.border",
  boxShadow: "sm",
  fontWeight: "bold",
});

const StyledDivider = styled("div", {
  base: {
    width: "1px",
    height: "4",
    bg: "border.subtle",
  },
});

const StyledModeButton = styled("button", {
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    p: "1.5",
    borderRadius: "full",
    cursor: "pointer",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "transparent",
    color: "fg.muted",
    transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
    _hover: {
      color: "fg.emphasized",
      bg: "bg.subtle",
      transform: "translateY(-1px)",
    },
    _active: {
      transform: "translateY(0)",
    },
    _focusVisible: {
      outline: "none",
      ringWidth: "2px",
      ringColor: "border.focus",
    },
  },
});

export const ThemeSelector = forwardRef<HTMLDivElement, ThemeSelectorProps>(
  (
    {
      compact = false,
      className,
      "data-testid": dataTestId = "theme-selector",
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation();
    const { themeFamily, setThemeFamily, colorMode, setColorMode } = useTheme();

    const themes: Array<{
      id: ThemeFamily;
      labelKey: string;
      icon: React.ReactNode;
    }> = [
      {
        id: "solarized",
        labelKey: "theme.solarized",
        icon: <Palette size={13} />,
      },
      {
        id: "dev",
        labelKey: "theme.dev",
        icon: <Terminal size={13} />,
      },
      {
        id: "standard",
        labelKey: "theme.standard",
        icon: <Sparkles size={13} />,
      },
    ];

    const modes: Array<{
      id: ColorMode;
      labelKey: string;
      icon: React.ReactNode;
    }> = [
      { id: "light", labelKey: "theme.lightMode", icon: <Sun size={13} /> },
      { id: "dark", labelKey: "theme.darkMode", icon: <Moon size={13} /> },
      { id: "system", labelKey: "theme.system", icon: <Laptop size={13} /> },
    ];

    return (
      <StyledWrapper
        ref={ref}
        data-testid={dataTestId}
        className={className}
        {...props}
      >
        {/* Theme Family Switchers */}
        <div
          role="radiogroup"
          aria-label={t("theme.themeFamily", "Theme")}
          className={css({ display: "inline-flex", gap: "1" })}
        >
          {themes.map((item) => {
            const isActive = themeFamily === item.id;
            return (
              <StyledThemeButton
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                data-testid={`theme-btn-${item.id}`}
                onClick={() => setThemeFamily(item.id)}
                className={cx(isActive && activeThemeStyle)}
                title={t(item.labelKey, item.id)}
              >
                {item.icon}
                {!compact && <span>{t(item.labelKey, item.id)}</span>}
              </StyledThemeButton>
            );
          })}
        </div>

        <StyledDivider aria-hidden="true" />

        {/* Color Mode Switchers */}
        <div
          role="radiogroup"
          aria-label={t("theme.colorMode", "Mode")}
          className={css({ display: "inline-flex", gap: "0.5" })}
        >
          {modes.map((item) => {
            const isActive = colorMode === item.id;
            return (
              <StyledModeButton
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                data-testid={`mode-btn-${item.id}`}
                onClick={() => setColorMode(item.id)}
                className={cx(isActive && activeThemeStyle)}
                title={t(item.labelKey, item.id)}
                aria-label={t(item.labelKey, item.id)}
              >
                {item.icon}
              </StyledModeButton>
            );
          })}
        </div>
      </StyledWrapper>
    );
  },
);

ThemeSelector.displayName = "ThemeSelector";
