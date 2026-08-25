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
import { MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA } from "~/types/personas";
import type { AuthSession } from "~/lib/auth.server";

const ICON_SIZE_OCTOCAT = 20;
const ICON_SIZE_ALERT = 16;
const ICON_SIZE_SPARKLES = 12;
const ICON_SIZE_PERSONA = 18;
const PARTICLE_COUNT = 70;
const PARTICLE_SPEED = 1.1;

export interface WelcomeProps {
  session?: AuthSession | null;
  error?: string | null;
  isDev?: boolean;
}

export function Welcome({ session, error, isDev = true }: WelcomeProps) {
  const { t } = useTranslation(["auth", "common"]);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [activePersona, setActivePersona] = useState<string | null>(null);

  const handleGithubClick = () => {
    setIsAuthenticating(true);
    setActivePersona("github");
  };

  const handlePersonaClick = (key: string) => {
    setIsAuthenticating(true);
    setActivePersona(key);
  };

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
                      className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 font-semibold rounded-lg transition-colors cursor-pointer"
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

              {/* Admin Quick Impersonation Panel */}
              {session.role === "admin" && !session.isImpersonating && (
                <div className="p-3 bg-[var(--md-sys-color-surface-container)] rounded-xl border border-[var(--md-sys-color-outline-variant)] space-y-2 text-left">
                  <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] flex items-center gap-1.5">
                    <UserCheck size={14} />
                    {t("auth:impersonateUser", "Admin Impersonation")}
                  </span>
                  <form method="post" action="/auth/impersonate" className="flex gap-2">
                    <input
                      type="text"
                      name="targetUserId"
                      placeholder="User ID (e.g. usr-student-elena)"
                      defaultValue={MOCK_STUDENT_PERSONA.id}
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)]"
                      required
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-medium bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      {t("auth:impersonateUser", "Switch")}
                    </button>
                  </form>
                </div>
              )}

              {/* Sign Out Button */}
              <form method="post" action="/auth/logout">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut size={16} />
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
                onClick={handleGithubClick}
                className="spring-tactile login-sso-button"
              >
                <OctocatIcon size={ICON_SIZE_OCTOCAT} />
                <span>
                  {isAuthenticating && activePersona === "github"
                    ? t("auth:authenticating", "Signing in...")
                    : t("auth:signInWithGithub", "Sign in with GitHub")}
                </span>
              </a>

              {/* Instant Dev Personas Panel */}
              {isDev && (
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
                    {/* Admin Persona Form */}
                    <form method="post" action="/auth/dev-login">
                      <input type="hidden" name="personaKey" value="admin" />
                      <button
                        type="submit"
                        disabled={isAuthenticating}
                        onClick={() => handlePersonaClick("admin")}
                        className="spring-tactile login-persona-btn w-full"
                        aria-label={t("auth:loginAsAdmin", "Log in as Admin (Aptitek)")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="login-persona-avatar-admin">
                            <Shield size={ICON_SIZE_PERSONA} />
                          </div>
                          <div>
                            <div className="text-sm font-bold font-[var(--font-casual)]">
                              {MOCK_ADMIN_PERSONA.name}
                            </div>
                            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                              {MOCK_ADMIN_PERSONA.description}
                            </div>
                          </div>
                        </div>
                        <span className="login-persona-badge-admin">
                          {t("auth:adminRoleBadge", "ADMIN")}
                        </span>
                      </button>
                    </form>

                    {/* Student Persona Form */}
                    <form method="post" action="/auth/dev-login">
                      <input type="hidden" name="personaKey" value="student" />
                      <button
                        type="submit"
                        disabled={isAuthenticating}
                        onClick={() => handlePersonaClick("student")}
                        className="spring-tactile login-persona-btn w-full"
                        aria-label={t("auth:loginAsStudent", "Log in as Student (Elena Rostova)")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="login-persona-avatar-student">
                            <GraduationCap size={ICON_SIZE_PERSONA} />
                          </div>
                          <div>
                            <div className="text-sm font-bold font-[var(--font-casual)]">
                              {MOCK_STUDENT_PERSONA.name}
                            </div>
                            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                              {MOCK_STUDENT_PERSONA.description}
                            </div>
                          </div>
                        </div>
                        <span className="login-persona-badge-student">
                          {t("auth:studentRoleBadge", "STUDENT")}
                        </span>
                      </button>
                    </form>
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
