import { type ReactNode, useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n.config";

interface I18nProviderProps {
  children: ReactNode;
  initialLanguage?: string;
}

export function I18nProvider({ children, initialLanguage }: I18nProviderProps) {
  const [isReady, setIsReady] = useState(i18n.isInitialized);

  useEffect(() => {
    if (initialLanguage && i18n.language !== initialLanguage) {
      void i18n.changeLanguage(initialLanguage);
    }
    if (!isReady && i18n.isInitialized) {
      setIsReady(true);
    }
  }, [initialLanguage, isReady]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
