import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import commonFR from "./locales/fr/common.json";
import authFR from "./locales/fr/auth.json";
import commonEN from "./locales/en/common.json";
import authEN from "./locales/en/auth.json";

export const defaultNS = "common";
export const fallbackLng = "fr";
export const supportedLngs = ["fr", "en"] as const;
export type SupportedLanguage = (typeof supportedLngs)[number];

export const resources = {
  fr: {
    common: commonFR,
    auth: authFR,
  },
  en: {
    common: commonEN,
    auth: authEN,
  },
} as const;

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng,
      supportedLngs,
      defaultNS,
      resources,
      interpolation: {
        escapeValue: false, // React already escapes values safely
      },
      detection: {
        order: ["localStorage", "navigator", "htmlTag"],
        caches: ["localStorage"],
      },
    });
}

export default i18n;
