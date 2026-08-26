import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertCircle,
  Shield,
  GraduationCap,
  Sparkles,
  LogOut,
  UserCheck,
} from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { css, cx } from "styled-system/css";
import { Card } from "~/components/atoms/Card/Card";
import { Ribbon } from "~/components/atoms/Ribbon/Ribbon";
import { AntigravityBackground } from "~/components/atoms/AntigravityBackground/AntigravityBackground";
import {
  ZenithThemeToggle,
  LanguageToggle,
} from "~/components/atoms/Toggle/Toggle";
import { Footer } from "~/components/molecules/Footer/Footer";
import type { AuthSession } from "~/lib/auth.server";

const ICON_SIZE_GITHUB = 20;
const ICON_SIZE_ALERT = 16;
const ICON_SIZE_SPARKLES = 12;
const ICON_SIZE_PERSONA = 18;
const PARTICLE_COUNT = 70;
const PARTICLE_SPEED = 1.1;

export interface DevPersonaInfo {
  key: string;
  name: string;
  description: string;
  role: string;
  iconType?: "admin" | "student";
}

export interface WelcomeProps {
  session?: AuthSession | null;
  error?: string | null;
  isDev?: boolean;
  devPersonas?: DevPersonaInfo[];
}

export function Welcome({
  session,
  error,
  isDev = false,
  devPersonas = [],
}: WelcomeProps) {
  const { t } = useTranslation(["auth", "common"]);
  const [isGithubAuthenticating, setIsGithubAuthenticating] =
    useState<boolean>(false);

  const hasDevPersonas = isDev && devPersonas.length > 0;

  return (
    <div className="auth-page">
      {/* 4-Point Star Antigravity Physics Background */}
      <AntigravityBackground
        particleCount={PARTICLE_COUNT}
        speed={PARTICLE_SPEED}
      />

      {/* Top Floating Controls */}
      <div className="auth-page__controls">
        <LanguageToggle size="sm" />
        <ZenithThemeToggle size="sm" />
      </div>

      {/* Simplified Clean Login Card with Pink Alpha Ribbon */}
      <div className="auth-page__card-wrapper">
        <Card variant="acrylic" className="auth-page__card-surface">
          {/* Pink Alpha Ribbon in Corner */}
          <Ribbon
            text={t("common:alpha", "ALPHA")}
            variant="pink"
            position="top-right"
          />

          {/* AptiSpace Brand Logo */}
          <div className="auth-page__brand-logo">
            <img
              src="/aptispace-logo.svg"
              alt={t("auth:signInTitle", "AptiSpace")}
              className="auth-page__brand-img"
            />
          </div>

          {/* Error feedback if any */}
          {error && (
            <div className="auth-page__error-banner motion-fade-through">
              <AlertCircle size={ICON_SIZE_ALERT} />
              <span>{decodeURIComponent(error)}</span>
            </div>
          )}

          {session ? (
            /* Logged in state */
            <div className="space-y-6 pt-2">
              {session.isImpersonating && (
                <div
                  className={css({
                    p: "3",
                    backgroundColor: "activity.adminBg",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "activity.adminBorder",
                    borderRadius: "xl",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "3",
                    color: "solarized.yellow",
                    fontSize: "xs",
                  })}
                >
                  <div
                    className={css({
                      display: "flex",
                      alignItems: "center",
                      gap: "2",
                    })}
                  >
                    <UserCheck size={16} />
                    <span>
                      {t("auth:impersonatingBanner", {
                        name: session.displayName,
                        defaultValue: `You are currently impersonating ${session.displayName}`,
                      })}
                    </span>
                  </div>
                  <form method="post" action="/auth/stop-impersonating">
                    <button
                      type="submit"
                      className={cx(
                        "motion-tactile",
                        css({
                          px: "2.5",
                          py: "1",
                          backgroundColor: "activity.adminBg",
                          fontWeight: "semibold",
                          borderRadius: "lg",
                          cursor: "pointer",
                          transition: "all 150ms ease",
                          _hover: {
                            backgroundColor: "activity.adminBorder",
                          },
                        }),
                      )}
                    >
                      {t("auth:stopImpersonating", "Stop")}
                    </button>
                  </form>
                </div>
              )}

              <div
                className={css({
                  p: "4",
                  backgroundColor: "solarized.bgHighlight",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "solarized.border",
                  borderRadius: "2xl",
                  display: "flex",
                  alignItems: "center",
                  gap: "4",
                })}
              >
                <div
                  className={css({
                    width: "12",
                    height: "12",
                    borderRadius: "xl",
                    backgroundColor: "solarized.cyan",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "solarized.base3",
                    fontWeight: "bold",
                    fontSize: "lg",
                    boxShadow: "sm",
                  })}
                >
                  {session.displayName.charAt(0).toUpperCase()}
                </div>
                <div
                  className={css({
                    flex: "1",
                    minWidth: "0",
                    textAlign: "left",
                  })}
                >
                  <div
                    className={css({
                      fontWeight: "bold",
                      color: "solarized.textEmphasized",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    })}
                  >
                    {session.displayName}
                  </div>
                  <div
                    className={css({
                      fontSize: "xs",
                      color: "solarized.text",
                      opacity: "0.8",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    })}
                  >
                    {session.email}
                  </div>
                  <div
                    className={css({
                      mt: "1",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "1.5",
                      px: "2",
                      py: "0.5",
                      borderRadius: "full",
                      fontSize: "10px",
                      fontWeight: "semibold",
                      textTransform: "uppercase",
                      backgroundColor: "activity.studentBg",
                      color: "solarized.cyan",
                    })}
                  >
                    {session.role}
                  </div>
                </div>
              </div>

              {/* Sign Out Button */}
              <form method="post" action="/auth/logout">
                <button
                  type="submit"
                  className={cx(
                    "group motion-tactile",
                    css({
                      width: "full",
                      py: "2.5",
                      px: "4",
                      borderRadius: "xl",
                      backgroundColor: "activity.dangerBg",
                      color: "solarized.red",
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: "activity.dangerBorder",
                      fontWeight: "medium",
                      fontSize: "sm",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "2",
                      cursor: "pointer",
                      transition: "all 150ms ease",
                      _hover: {
                        borderColor: "solarized.red",
                      },
                    }),
                  )}
                >
                  <span
                    className={css({ display: "inline-flex", flexShrink: 0 })}
                  >
                    <LogOut size={16} />
                  </span>
                  <span>{t("auth:signOut", "Sign Out")}</span>
                </button>
              </form>
            </div>
          ) : (
            /* Unauthenticated state */
            <>
              <p className="auth-page__subtitle">
                {t(
                  "auth:signInSubtitle",
                  "Sign in with your GitHub account to continue.",
                )}
              </p>

              {/* Primary GitHub SSO Button */}
              <a
                href="/auth/github"
                onClick={() => setIsGithubAuthenticating(true)}
                className="group motion-tactile auth-page__sso-button"
              >
                <span className="inline-flex shrink-0 motion-tactile__icon-nudge">
                  <IconBrandGithub size={ICON_SIZE_GITHUB} />
                </span>
                <span>
                  {isGithubAuthenticating
                    ? t("auth:authenticating", "Signing in...")
                    : t("auth:signInWithGithub", "Sign in with GitHub")}
                </span>
              </a>

              {/* Instant Dev Personas Panel (Only rendered when sent in dev mode) */}
              {hasDevPersonas && (
                <>
                  <div className="auth-page__divider">
                    <div className="auth-page__divider-line" />
                    <span className="auth-page__divider-text">
                      <Sparkles
                        size={ICON_SIZE_SPARKLES}
                        className="text-[var(--solarized-yellow)]"
                      />
                      {t("auth:orDivider", "OR INSTANT PERSONAS")}
                    </span>
                    <div className="auth-page__divider-line" />
                  </div>

                  <div className="auth-page__personas">
                    {devPersonas.map((persona) => {
                      const Icon =
                        persona.iconType === "admin" ? Shield : GraduationCap;
                      const avatarClass =
                        persona.iconType === "admin"
                          ? "auth-page__persona-avatar--admin"
                          : "auth-page__persona-avatar--student";
                      const badgeClass =
                        persona.iconType === "admin"
                          ? "auth-page__persona-badge--admin"
                          : "auth-page__persona-badge--student";

                      return (
                        <form
                          key={persona.key}
                          method="post"
                          action={`/auth/dev-login?personaKey=${persona.key}`}
                        >
                          <input
                            type="hidden"
                            name="personaKey"
                            value={persona.key}
                          />
                          <button
                            type="submit"
                            className="group motion-tactile auth-page__persona-btn w-full cursor-pointer"
                            aria-label={t(
                              `auth:loginAs${persona.key === "admin" ? "Admin" : "Student"}`,
                              `Log in as ${persona.name}`,
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`${avatarClass} motion-tactile__icon-nudge`}
                              >
                                <Icon size={ICON_SIZE_PERSONA} />
                              </div>
                              <div className="text-left">
                                <div className="text-sm font-bold font-[var(--font-casual)] motion-tactile__text-glow">
                                  {persona.name}
                                </div>
                                <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                                  {persona.description}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`${badgeClass} motion-tactile__badge-nudge`}
                            >
                              {persona.role}
                            </span>
                          </button>
                        </form>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}
        </Card>
      </div>

      <Footer />
    </div>
  );
}
