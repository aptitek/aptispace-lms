import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertCircle, Shield, GraduationCap, Sparkles, LogOut, UserCheck } from "lucide-react";
import { Card } from "~/components/atoms/Card/Card";
import { Ribbon } from "~/components/atoms/Ribbon/Ribbon";
import { AntigravityBackground } from "~/components/atoms/AntigravityBackground/AntigravityBackground";
import { OctocatIcon } from "~/components/atoms/OctocatIcon/OctocatIcon";
import { ZenithThemeToggle } from "~/components/atoms/ZenithThemeToggle/ZenithThemeToggle";
import { LanguageToggle } from "~/components/molecules/LanguageToggle/LanguageToggle";
import { Footer } from "~/components/molecules/Footer/Footer";
import type { AuthSession } from "~/lib/auth.server";

const ICON_SIZE_OCTOCAT = 20;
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
  const [isGithubAuthenticating, setIsGithubAuthenticating] = useState<boolean>(false);

  const hasDevPersonas = isDev && devPersonas.length > 0;

  return (
    <div className="login-page-container">
      {/* 4-Point Star Antigravity Physics Background */}
      <AntigravityBackground particleCount={PARTICLE_COUNT} speed={PARTICLE_SPEED} />

      {/* Top Floating Controls */}
      <div className="login-floating-controls">
        <LanguageToggle />
        <ZenithThemeToggle size="sm" />
      </div>

      {/* Simplified Clean Login Card with Pink Alpha Ribbon */}
      <div className="login-card-wrapper">
        <Card variant="acrylic" className="login-card-surface">
          {/* Pink Alpha Ribbon in Corner */}
          <Ribbon text={t("common:alpha", "ALPHA")} variant="pink" position="top-right" />

          {/* AptiSpace Brand Logo */}
          <div className="login-brand-logo-container">
            <img
              src="/aptispace-logo.svg"
              alt={t("auth:signInTitle", "AptiSpace")}
              className="login-brand-logo-img"
            />
          </div>

          {/* Error feedback if any */}
          {error && (
            <div className="login-error-banner m3-fade-through">
              <AlertCircle size={ICON_SIZE_ALERT} />
              <span>{decodeURIComponent(error)}</span>
            </div>
          )}

          {session ? (
            /* Logged in state */
            <div className="space-y-6 pt-2">
              {session.isImpersonating && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between gap-3 text-amber-600 dark:text-amber-400 text-xs">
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
                      className="spring-tactile px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 hover:shadow-[0_0_8px_rgba(245,158,11,0.3)] font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      {t("auth:stopImpersonating", "Stop")}
                    </button>
                  </form>
                </div>
              )}

              <div className="p-4 bg-[var(--md-sys-color-surface-container-high)]/60 border border-[var(--md-sys-color-outline-variant)] rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--solarized-cyan)] to-[var(--solarized-blue)] flex items-center justify-center text-white font-bold text-lg shadow-sm">
                  {session.displayName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="font-bold text-[var(--md-sys-color-on-surface)] truncate">
                    {session.displayName}
                  </div>
                  <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                    {session.email}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
                    {session.role}
                  </div>
                </div>
              </div>

              {/* Sign Out Button */}
              <form method="post" action="/auth/logout">
                <button
                  type="submit"
                  className="group spring-tactile w-full py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:border-rose-500/50 hover:shadow-[0_0_12px_rgba(244,63,94,0.25)] font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="inline-flex shrink-0 icon-nudge">
                    <LogOut size={16} />
                  </span>
                  <span>{t("auth:signOut", "Sign Out")}</span>
                </button>
              </form>
            </div>
          ) : (
            /* Unauthenticated state */
            <>
              <p className="login-subtitle">
                {t("auth:signInSubtitle", "Sign in with your GitHub account to continue.")}
              </p>

              {/* Primary GitHub SSO Button */}
              <a
                href="/auth/github"
                onClick={() => setIsGithubAuthenticating(true)}
                className="group spring-tactile login-sso-button"
              >
                <span className="inline-flex shrink-0 icon-nudge">
                  <OctocatIcon size={ICON_SIZE_OCTOCAT} />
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
                  <div className="login-divider">
                    <div className="login-divider-line" />
                    <span className="login-divider-text">
                      <Sparkles size={ICON_SIZE_SPARKLES} className="text-[var(--solarized-yellow)]" />
                      {t("auth:orDivider", "OR INSTANT PERSONAS")}
                    </span>
                    <div className="login-divider-line" />
                  </div>

                  <div className="login-personas-container">
                    {devPersonas.map((persona) => {
                      const Icon = persona.iconType === "admin" ? Shield : GraduationCap;
                      const avatarClass =
                        persona.iconType === "admin"
                          ? "login-persona-avatar-admin"
                          : "login-persona-avatar-student";
                      const badgeClass =
                        persona.iconType === "admin"
                          ? "login-persona-badge-admin"
                          : "login-persona-badge-student";

                      return (
                        <form
                          key={persona.key}
                          method="post"
                          action={`/auth/dev-login?personaKey=${persona.key}`}
                        >
                          <input type="hidden" name="personaKey" value={persona.key} />
                          <button
                            type="submit"
                            className="group spring-tactile login-persona-btn w-full cursor-pointer"
                            aria-label={t(`auth:loginAs${persona.key === "admin" ? "Admin" : "Student"}`, `Log in as ${persona.name}`)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`${avatarClass} icon-nudge`}>
                                <Icon size={ICON_SIZE_PERSONA} />
                              </div>
                              <div className="text-left">
                                <div className="text-sm font-bold font-[var(--font-casual)] text-glow">
                                  {persona.name}
                                </div>
                                <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                                  {persona.description}
                                </div>
                              </div>
                            </div>
                            <span className={`${badgeClass} badge-nudge`}>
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
