import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertCircle, Shield, GraduationCap, Sparkles } from "lucide-react";
import { Card } from "~/components/atoms/Card/Card";
import { Ribbon } from "~/components/atoms/Ribbon/Ribbon";
import { AntigravityBackground } from "~/components/atoms/AntigravityBackground/AntigravityBackground";
import { OctocatIcon } from "~/components/atoms/OctocatIcon/OctocatIcon";
import { ZenithThemeToggle } from "~/components/atoms/ZenithThemeToggle/ZenithThemeToggle";
import { LanguageToggle } from "~/components/molecules/LanguageToggle/LanguageToggle";
import { Footer } from "~/components/molecules/Footer/Footer";
import { MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA } from "~/types/personas";

const AUTH_SIMULATED_DELAY_MS = 1500;
const ICON_SIZE_OCTOCAT = 20;
const ICON_SIZE_ALERT = 16;
const ICON_SIZE_SPARKLES = 12;
const ICON_SIZE_PERSONA = 18;
const PARTICLE_COUNT = 70;
const PARTICLE_SPEED = 1.1;

export function Welcome() {
  const { t } = useTranslation(["auth", "common"]);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [activePersona, setActivePersona] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (isAuthenticating) return;

    setErrorMsg(null);
    setIsAuthenticating(true);
    setActivePersona("github");

    setTimeout(() => {
      setIsAuthenticating(false);
      setActivePersona(null);
    }, AUTH_SIMULATED_DELAY_MS);
  };

  const handlePersonaLogin = (personaKey: "admin" | "student") => {
    if (isAuthenticating) return;

    setErrorMsg(null);
    setIsAuthenticating(true);
    setActivePersona(personaKey);

    setTimeout(() => {
      setIsAuthenticating(false);
      setActivePersona(null);
    }, AUTH_SIMULATED_DELAY_MS);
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
        <Card
          variant="acrylic"
          className="login-card-surface"
        >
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

          <p className="login-subtitle">
            {t("auth:signInSubtitle", "Sign in with your GitHub account to continue.")}
          </p>

          {/* Error feedback if any */}
          {errorMsg && (
            <div className="login-error-banner m3-fade-through">
              <AlertCircle size={ICON_SIZE_ALERT} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Primary SSO Button */}
          <button
            type="button"
            disabled={isAuthenticating}
            onClick={handleLogin}
            className="spring-tactile login-sso-button"
          >
            <OctocatIcon size={ICON_SIZE_OCTOCAT} />
            <span>
              {isAuthenticating && activePersona === "github"
                ? t("auth:authenticating", "Signing in...")
                : t("auth:signInWithGithub", "Sign in with GitHub")}
            </span>
          </button>

          {/* Elegant Divider */}
          <div className="login-divider">
            <div className="login-divider-line" />
            <span className="login-divider-text">
              <Sparkles size={ICON_SIZE_SPARKLES} className="text-[var(--solarized-yellow)]" />
              {t("auth:orDivider", "OR INSTANT PERSONAS")}
            </span>
            <div className="login-divider-line" />
          </div>

          {/* Instant Dev Personas Panel */}
          <div className="login-personas-container">
            {/* Admin Persona Button */}
            <button
              type="button"
              disabled={isAuthenticating}
              onClick={() => handlePersonaLogin("admin")}
              className="spring-tactile login-persona-btn"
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

            {/* Student Persona Button */}
            <button
              type="button"
              disabled={isAuthenticating}
              onClick={() => handlePersonaLogin("student")}
              className="spring-tactile login-persona-btn"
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
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
