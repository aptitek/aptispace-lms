import type { Preview, StoryFn, StoryContext } from "@storybook/react-vite";
import React, { useEffect } from "react";
import i18n from "../app/i18n/i18n.config";
import { I18nextProvider } from "react-i18next";
import "../app/app.css";

const withI18next = (Story: StoryFn, context: StoryContext) => {
  const { locale } = context.globals;

  useEffect(() => {
    if (locale && i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
  }, [locale]);

  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-4 antialiased">
        <Story />
      </div>
    </I18nextProvider>
  );
};

const preview: Preview = {
  decorators: [withI18next],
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
