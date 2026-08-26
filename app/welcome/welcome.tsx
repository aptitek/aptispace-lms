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
import { ThemeSelector } from "~/components/atoms/ThemeSelector/ThemeSelector";
import { Footer } from "~/components/molecules/Footer/Footer";
import type { AuthSession } from "~/lib/auth.server";

export interface DevPersona {
  key: string;
  name: string;
  role: string;
  email?: string;
  description?: string;
  iconType: "admin" | "student";
}

export type DevPersonaInfo = DevPersona;

export interface WelcomeProps {
  session?: AuthSession | null;
  authError?: string | null;
  error?: string | null;
  isDev?: boolean;
  devPersonas?: DevPersona[];
}

const PARTICLE_COUNT = 45;
const PARTICLE_SPEED = 0.35;
const ICON_SIZE_SPARKLES = 12;
const ICON_SIZE_PERSONA = 18;

export function Welcome({
  session,
  authError,
  error,
  isDev = false,
  devPersonas = [],
}: WelcomeProps) {
  const resolvedError = authError ?? error;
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
        <LanguageToggle size="sm" data-testid="auth-language-toggle" />
        <ThemeSelector compact data-testid="auth-theme-selector" />
        <ZenithThemeToggle size="sm" data-testid="auth-theme-toggle" />
      </div>

      {/* Authentication Error Toast */}
      {resolvedError && (
        <div
          role="alert"
          aria-live="polite"
          data-testid="auth-error-banner"
          className="auth-page__error-toast"
        >
          <AlertCircle size={16} />
          <span>{resolvedError}</span>
        </div>
      )}

      {/* Main Glassmorphic Security Credentials Card */}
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
              alt={t("common:appName", "Aptispace LMS")}
              className="auth-page__logo-img"
            />
          </div>

          {/* Card Headline */}
          <h1 className="auth-page__title">
            {t("auth:portalTitle", "Academic Access Portal")}
          </h1>

          {/* Conditional Session State: Authenticated vs Unauthenticated */}
          {session ? (
            /* Authenticated state */
            <div className="auth-page__session">
              {session.isImpersonating && (
                <div
                  data-testid="impersonation-notice"
                  className={css({
                    p: "3",
                    backgroundColor: "status.warning.bg",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "status.warning.border",
                    borderRadius: "xl",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "3",
                    color: "status.warning.fg",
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
                          backgroundColor: "status.warning.bg",
                          color: "status.warning.fg",
                          fontWeight: "semibold",
                          borderRadius: "lg",
                          cursor: "pointer",
                          transition: "all 150ms ease",
                          _hover: {
                            backgroundColor: "status.warning.border",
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
                  backgroundColor: "bg.surface",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "border.default",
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
                    backgroundColor: "accent.default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "accent.fg",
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
                      color: "fg.emphasized",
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
                      color: "fg.default",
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
                      fontSize: "xs",
                      fontWeight: "semibold",
                      textTransform: "uppercase",
                      backgroundColor: "status.secondary.bg",
                      color: "status.secondary.fg",
                    })}
                  >
                    {session.role}
                  </div>
                </div>
              </div>

              {/* Enter Campus / Dashboard Link */}
              <div
                className={css({
                  display: "flex",
                  flexDirection: "column",
                  gap: "2",
                })}
              >
                <a
                  href="/home"
                  className={cx(
                    "group motion-tactile",
                    css({
                      width: "full",
                      py: "3",
                      px: "4",
                      borderRadius: "xl",
                      backgroundColor: "accent.default",
                      color: "accent.fg",
                      fontWeight: "bold",
                      fontSize: "sm",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "2",
                      boxShadow: "md",
                      cursor: "pointer",
                      textDecoration: "none",
                      transition: "all 150ms ease",
                      _hover: {
                        transform: "translateY(-1px)",
                        boxShadow: "lg",
                      },
                    }),
                  )}
                >
                  <span>{t("auth:enterCampus", "Enter Campus")}</span>
                </a>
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
                      backgroundColor: "status.error.bg",
                      color: "status.error.fg",
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: "status.error.border",
                      fontWeight: "medium",
                      fontSize: "sm",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "2",
                      cursor: "pointer",
                      transition: "all 150ms ease",
                      _hover: {
                        borderColor: "status.error.fg",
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
              <form
                method="post"
                action="/auth/github"
                onSubmit={() => setIsGithubAuthenticating(true)}
              >
                <button
                  type="submit"
                  disabled={isGithubAuthenticating}
                  aria-label={t("auth:signInWithGithub", "Sign in with GitHub")}
                  className="group motion-tactile auth-page__github-btn"
                >
                  <span className="auth-page__github-icon">
                    <IconBrandGithub size={20} />
                  </span>
                  <span>
                    {isGithubAuthenticating
                      ? t("common:actions.loading", "Loading...")
                      : t("auth:signInWithGithub", "Sign in with GitHub")}
                  </span>
                </button>
              </form>

              {/* Developer Instant Persona Switcher Section */}
              {hasDevPersonas && (
                <div className="auth-page__dev-section">
                  <div className="auth-page__divider">
                    <div className="auth-page__divider-line" />
                    <span className="auth-page__divider-text">
                      <Sparkles
                        size={ICON_SIZE_SPARKLES}
                        className={css({ color: "status.warning.fg" })}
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
                          ? "auth-page__persona-role--admin"
                          : "auth-page__persona-role--student";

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
                                <div className="auth-page__persona-name">
                                  {persona.name}
                                </div>
                                <div className="auth-page__persona-email">
                                  {persona.email}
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
                </div>
              )}
            </>
          )}
        </Card>
      </div>

      {/* Footer Branding */}
      <Footer className="mt-8" />
    </div>
  );
}
