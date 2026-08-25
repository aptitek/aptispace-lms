import React from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { LogOut, UserCheck } from "lucide-react";
import { css, cx } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";
import { LanguageToggle } from "~/components/molecules/LanguageToggle/LanguageToggle";
import { ZenithThemeToggle } from "~/components/atoms/ZenithThemeToggle/ZenithThemeToggle";
import type { AuthSession } from "~/lib/auth.server";

export interface TopBarProps {
  session?: AuthSession | null;
  className?: string;
  "data-testid"?: string;
}

const headerStyle = css({
  position: "sticky",
  top: "0",
  zIndex: "50",
  width: "full",
  height: "16",
  px: "4",
  sm: { px: "6" },
  lg: { px: "8" },
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "caelestia.glassBorder",
  backgroundColor: "caelestia.glassBg",
  backdropFilter: "blur(20px)",
  transition: "colors 200ms ease",
});

const linkBrandStyle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  borderRadius: "lg",
  p: "1",
  transition: "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  _focusVisible: {
    outline: "none",
    ringWidth: "2px",
    ringColor: "solarized.blue",
  },
  _hover: {
    transform: "translateY(-1px)",
  },
});

const avatarCircleStyle = css({
  width: "7",
  height: "7",
  borderRadius: "full",
  backgroundColor: "activity.studentBg",
  color: "solarized.cyan",
  fontWeight: "bold",
  fontSize: "xs",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "activity.studentBorder",
});

const logoutBtnStyle = css({
  p: "1.5",
  borderRadius: "lg",
  color: "solarized.red",
  cursor: "pointer",
  transition: "all 150ms ease",
  _hover: {
    backgroundColor: "activity.dangerBg",
    transform: "translateY(-1px)",
  },
});

export const TopBar: React.FC<TopBarProps> = ({
  session,
  className,
  "data-testid": dataTestId = "top-bar",
}) => {
  const { t } = useTranslation(["common", "auth"]);

  return (
    <header data-testid={dataTestId} className={cx(headerStyle, className)}>
      {/* Left: Brand Logo */}
      <div className={hstack({ gap: "4" })}>
        <Link
          to="/"
          className={cx("group spring-tactile", linkBrandStyle)}
          aria-label={t("common:appName", "Aptispace LMS")}
        >
          <img
            src="/aptispace-logo.svg"
            alt={t("common:appName", "Aptispace LMS")}
            className={css({
              height: "8",
              width: "auto",
              objectFit: "contain",
              transition: "transform 150ms ease",
              _groupHover: { transform: "scale(1.05)" },
            })}
          />
        </Link>
      </div>

      {/* Right: Language + Solarized Theme Toggles + Optional User Session Chip */}
      <div className={hstack({ gap: "3" })}>
        <LanguageToggle size="sm" data-testid="topbar-language-toggle" />
        <ZenithThemeToggle size="sm" data-testid="topbar-theme-toggle" />

        {session && (
          <div
            data-testid="topbar-user-section"
            className={cx(
              hstack({ gap: "2" }),
              css({
                pl: "2",
                borderLeftWidth: "1px",
                borderLeftStyle: "solid",
                borderLeftColor: "solarized.border",
              }),
            )}
          >
            <div className={hstack({ gap: "2" })}>
              <div data-testid="topbar-user-avatar" className={avatarCircleStyle}>
                {session.displayName.charAt(0).toUpperCase()}
              </div>
              <div className={cx(vstack({ gap: "0", alignItems: "flex-start" }), css({ display: { base: "none", sm: "flex" } }))}>
                <span
                  className={css({
                    fontSize: "xs",
                    fontWeight: "semibold",
                    color: "solarized.textEmphasized",
                    maxWidth: "120px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  })}
                >
                  {session.displayName}
                </span>
                {session.isImpersonating && (
                  <span
                    className={css({
                      fontSize: "9px",
                      color: "solarized.yellow",
                      fontFamily: "var(--font-mono)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5",
                    })}
                  >
                    <UserCheck size={9} />
                    {t("auth:adminRoleBadge", "IMPERSONATING")}
                  </span>
                )}
              </div>
            </div>

            <form method="post" action="/auth/logout">
              <button
                type="submit"
                className={cx("group spring-tactile", logoutBtnStyle)}
                title={t("auth:signOut", "Sign Out")}
                aria-label={t("auth:signOut", "Sign Out")}
                data-testid="topbar-logout-btn"
              >
                <span className={css({ display: "inline-flex", flexShrink: 0 })}>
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
