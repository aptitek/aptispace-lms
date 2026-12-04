import i18next, { type i18n as I18nInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import enMessages from "../../../locales/en.json";
import frMessages from "../../../locales/fr.json";
import type { SupportedLocale } from "../../core/contracts/settings";

export function createAppI18n(initialLocale: SupportedLocale = "fr"): I18nInstance {
  const instance = i18next.createInstance();
  void instance.use(initReactI18next).init({
    lng: initialLocale,
    fallbackLng: "fr",
    supportedLngs: ["fr", "en"],
    interpolation: {
      escapeValue: false,
    },
    resources: {
      fr: { translation: frMessages },
      en: { translation: enMessages },
    },
  });
  return instance;
}
