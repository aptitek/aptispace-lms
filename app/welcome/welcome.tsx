import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Sparkles, LogOut, UserCheck } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { css, cx } from "styled-system/css";
import { Card } from "~/components/atoms/Card";
import { Ribbon } from "~/components/atoms/Ribbon";
import { Divider } from "~/components/atoms/Divider";
import { toast } from "~/components/atoms/Toast";
import { AntigravityBackground } from "~/components/atoms/AntigravityBackground";
import {
  ZenithThemeToggle,
  LanguageToggle,
  DevThemeToggle,
} from "~/components/atoms/Toggle";
import { UserCard } from "~/components/molecules/UserCard/UserCard";
import { PersonaButton } from "~/components/molecules/PersonaButton/PersonaButton";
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

  useEffect(() => {
    if (resolvedError) {
      toast.error(resolvedError);
    }
  }, [resolvedError]);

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
        <DevThemeToggle size="sm" data-testid="auth-theme-selector" />
        <ZenithThemeToggle size="sm" data-testid="auth-theme-toggle" />
      </div>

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
                    bg: "status.warning.bg",
                    color: "status.warning.fg",
                    borderRadius: "xl",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "status.warning.border",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "3",
                    fontSize: "xs",
                  })}
                >
                  <div className="flex items-center gap-2">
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
                          bg: "status.warning.bg",
                          color: "status.warning.fg",
                          fontWeight: "semibold",
                          fontSize: "xs",
                          borderRadius: "lg",
                          cursor: "pointer",
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderColor: "status.warning.border",
                          transition: "all 150ms ease",
                          _hover: {
                            bg: "status.warning.border",
                          },
                        }),
                      )}
                    >
                      {t("auth:stopImpersonating", "Stop")}
                    </button>
                  </form>
                </div>
              )}

              <UserCard
                displayName={session.displayName}
                email={session.email}
                role={session.role}
                badgeTone={session.role === "student" ? "secondary" : "warning"}
              />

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
                  <Divider data-testid="persona-divider">
                    <Sparkles
                      size={ICON_SIZE_SPARKLES}
                      className={css({ color: "status.warning.fg" })}
                    />
                    <span>{t("auth:orDivider", "OR INSTANT PERSONAS")}</span>
                  </Divider>

                  <div className="auth-page__personas">
                    {devPersonas.map((persona) => (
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
                        <PersonaButton
                          type="submit"
                          name={persona.name}
                          role={persona.role}
                          email={persona.email}
                          iconType={persona.iconType}
                          aria-label={t(
                            `auth:loginAs${persona.key === "admin" ? "Admin" : "Student"}`,
                            `Log in as ${persona.name}`,
                          )}
                        />
                      </form>
                    ))}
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
