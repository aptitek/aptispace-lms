import React from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { LogOut, UserCheck } from "lucide-react";
import { LanguageToggle } from "~/components/molecules/LanguageToggle/LanguageToggle";
import { ZenithThemeToggle } from "~/components/atoms/ZenithThemeToggle/ZenithThemeToggle";
import type { AuthSession } from "~/lib/auth.server";

export interface TopBarProps {
  session?: AuthSession | null;
  className?: string;
  "data-testid"?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  session,
  className = "",
  "data-testid": dataTestId = "top-bar",
}) => {
  const { t } = useTranslation(["common", "auth"]);

  return (
    <header
      data-testid={dataTestId}
      className={`sticky top-0 z-50 w-full h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--caelestia-glass-bg)] backdrop-blur-md transition-colors duration-200 ${className}`.trim()}
    >
      {/* Left: Brand Logo */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="group spring-tactile inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary)] rounded-lg p-1"
          aria-label={t("common:appName", "Aptispace LMS")}
        >
          <img
            src="/aptispace-logo.svg"
            alt={t("common:appName", "Aptispace LMS")}
            className="h-8 w-auto object-contain icon-nudge"
          />
        </Link>
      </div>

      {/* Right: Language + Solarized Theme Toggles + Optional User Session Chip */}
      <div className="flex items-center gap-3">
        <LanguageToggle size="sm" data-testid="topbar-language-toggle" />
        <ZenithThemeToggle size="sm" data-testid="topbar-theme-toggle" />

        {session && (
          <div
            data-testid="topbar-user-section"
            className="flex items-center gap-2 pl-2 border-l border-[var(--md-sys-color-outline-variant)]"
          >
            <div className="flex items-center gap-2">
              <div
                data-testid="topbar-user-avatar"
                className="w-7 h-7 rounded-full bg-[var(--solarized-cyan)]/20 text-[var(--solarized-cyan)] font-bold text-xs flex items-center justify-center border border-[var(--solarized-cyan)]/40"
              >
                {session.displayName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface)] truncate max-w-[120px]">
                  {session.displayName}
                </span>
                {session.isImpersonating && (
                  <span className="text-[9px] text-amber-500 font-mono flex items-center gap-0.5">
                    <UserCheck size={9} />
                    {t("auth:adminRoleBadge", "IMPERSONATING")}
                  </span>
                )}
              </div>
            </div>

            <form method="post" action="/auth/logout">
              <button
                type="submit"
                className="group spring-tactile p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 hover:shadow-[0_0_8px_rgba(244,63,94,0.3)] transition-colors cursor-pointer"
                title={t("auth:signOut", "Sign Out")}
                aria-label={t("auth:signOut", "Sign Out")}
                data-testid="topbar-logout-btn"
              >
                <span className="inline-flex shrink-0 icon-nudge">
                  <LogOut size={16} />
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
};
