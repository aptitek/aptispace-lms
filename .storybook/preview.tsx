import type { Preview, StoryFn, StoryContext } from "@storybook/react-vite";
import React, { useEffect } from "react";
import { MemoryRouter } from "react-router";
import { I18nextProvider } from "react-i18next";
import { css } from "styled-system/css";
import i18n from "../app/i18n/i18n.config";
import {
  ThemeProvider,
  useTheme,
  type ThemeFamily,
  type ColorMode,
} from "../app/context/ThemeContext";
import { StatusCenterProvider } from "../app/context/StatusCenterContext";
import "../app/app.css";

const previewContainerStyle = css({
  p: "6",
  minHeight: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "fg.default",
  bg: "bg.canvas",
  fontFamily: "var(--font-sans)",
});

const ThemeSync: React.FC<{
  themeFamily?: ThemeFamily;
  colorMode?: ColorMode;
  children: React.ReactNode;
}> = ({ themeFamily, colorMode, children }) => {
  const { setThemeFamily, setColorMode } = useTheme();

  useEffect(() => {
    if (themeFamily) {
      setThemeFamily(themeFamily);
    }
  }, [themeFamily, setThemeFamily]);

  useEffect(() => {
    if (colorMode) {
      setColorMode(colorMode);
    }
  }, [colorMode, setColorMode]);

  return <>{children}</>;
};

const withGlobalProviders = (Story: StoryFn, context: StoryContext) => {
  const { locale, themeFamily, colorMode } = context.globals;

  useEffect(() => {
    if (locale && i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
  }, [locale]);

  return (
    <MemoryRouter>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider>
          <StatusCenterProvider>
            <ThemeSync themeFamily={themeFamily} colorMode={colorMode}>
              <div className={previewContainerStyle}>
                <Story />
              </div>
            </ThemeSync>
          </StatusCenterProvider>
        </ThemeProvider>
      </I18nextProvider>
    </MemoryRouter>
  );
};

const preview: Preview = {
  decorators: [withGlobalProviders],
  globalTypes: {
    locale: {
      name: "Locale",
      description: "Internationalization locale",
      defaultValue: "fr",
      toolbar: {
        icon: "globe",
        items: [
          { value: "fr", title: "Français", right: "🇫🇷" },
          { value: "en", title: "English", right: "🇬🇧" },
        ],
        showName: true,
      },
    },
    themeFamily: {
      name: "Theme Family",
      description: "Theme palette variant",
      defaultValue: "solarized",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "solarized", title: "Solarized" },
          { value: "standard", title: "Standard" },
          { value: "dev", title: "Dev (Visual Linter)" },
        ],
        showName: true,
      },
    },
    colorMode: {
      name: "Color Mode",
      description: "Light / Dark appearance mode",
      defaultValue: "dark",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
        showName: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
