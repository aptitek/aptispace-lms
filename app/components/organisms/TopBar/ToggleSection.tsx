import React from "react";
import {
  LanguageToggle,
  ZenithThemeToggle,
} from "~/components/atoms/Toggle/Toggle";

export const ToggleSection: React.FC = () => {
  return (
    <>
      <LanguageToggle size="sm" data-testid="topbar-language-toggle" />
      <ZenithThemeToggle size="sm" data-testid="topbar-theme-toggle" />
    </>
  );
};
