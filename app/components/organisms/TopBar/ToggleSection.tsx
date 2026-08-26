import React from "react";
import {
  LanguageToggle,
  ZenithThemeToggle,
} from "~/components/atoms/Toggle/Toggle";
import { ThemeSelector } from "~/components/atoms/ThemeSelector/ThemeSelector";

export const ToggleSection: React.FC = () => {
  return (
    <>
      <LanguageToggle size="sm" data-testid="topbar-language-toggle" />
      <ThemeSelector compact data-testid="topbar-theme-selector" />
      <ZenithThemeToggle size="sm" data-testid="topbar-theme-toggle" />
    </>
  );
};
