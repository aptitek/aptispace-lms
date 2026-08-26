import React from "react";
import {
  LanguageToggle,
  ZenithThemeToggle,
  DevThemeToggle,
} from "~/components/atoms/Toggle/Toggle";

export const TopBarActions: React.FC = () => {
  return (
    <>
      <LanguageToggle size="sm" data-testid="topbar-language-toggle" />
      <DevThemeToggle size="sm" data-testid="topbar-dev-theme-toggle" />
      <ZenithThemeToggle size="sm" data-testid="topbar-theme-toggle" />
    </>
  );
};
