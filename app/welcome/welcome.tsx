import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { styled } from "styled-system/jsx";
import { css } from "styled-system/css";
import { Button } from "~/components/atoms/Button";
import { Icon } from "~/components/atoms/Icon";
import { Card } from "~/components/atoms/Card";
import { Ribbon } from "~/components/atoms/Ribbon";
import { Divider } from "~/components/atoms/Divider";
import { toast } from "~/components/atoms/Toast";
import { AntigravityBackground } from "~/components/atoms/AntigravityBackground";
import { TopBarActions } from "~/components/organisms/TopBar";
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

const StyledAuthContainer = styled("div", {
  base: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    bg: "bg.canvas",
    p: "8 4",
    position: "relative",
  },
});

const StyledControls = styled("div", {
  base: {
    position: "absolute",
    top: "6",
    right: "6",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    gap: "3",
  },
});

const StyledCardWrapper = styled("div", {
  base: {
    maxWidth: "480px",
    width: "full",
    position: "relative",
  },
});

const StyledCard = styled(Card, {
  base: {
    p: "8 6",
    textAlign: "center",
    borderColor: "border.default",
    boxShadow: "caelestiaShadow",
    position: "relative",
    overflow: "hidden",
  },
});

const StyledBrandLogo = styled("div", {
  base: {
    display: "flex",
    justifyContent: "center",
    mb: "5",
  },
});

const StyledLogoImg = styled("img", {
  base: {
    height: "16",
    maxWidth: "full",
    objectFit: "contain",
  },
});

const StyledTitle = styled("h1", {
  base: {
    fontSize: "xl",
    fontWeight: "bold",
    letterSpacing: "tight",
    color: "fg.emphasized",
    mb: "2",
  },
});

const StyledSubtitle = styled("p", {
  base: {
    color: "fg.muted",
    fontSize: "sm",
    lineHeight: "normal",
    mb: "6",
  },
});

const StyledSession = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "4",
  },
});

const StyledImpersonationNotice = styled("div", {
  base: {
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
  },
});

const StyledEnterCampusLink = styled("a", {
  base: {
    width: "full",
    py: "3",
    px: "4",
    borderRadius: "xl",
    bg: "accent.default",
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
    position: "relative",
    overflow: "hidden",
    transition:
      "transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms cubic-bezier(0.2, 0, 0, 1), background-color 200ms ease",
    _hover: {
      boxShadow: "lg",
      opacity: 0.95,
    },
    _active: {
      transform: "scale(0.96)",
      transition: "transform 100ms cubic-bezier(0.2, 0, 0, 1)",
    },
  },
});

const StyledDevSection = styled("div", {
  base: {
    mt: "6",
    display: "flex",
    flexDirection: "column",
    gap: "4",
  },
});

const StyledPersonas = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "3",
  },
});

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
      const translatedMsg = t(`common:errors.${resolvedError}`, {
        defaultValue: t(`auth:${resolvedError}`, {
          defaultValue: resolvedError,
        }),
      });
      toast.error(translatedMsg);
    }
  }, [resolvedError, t]);

  const hasDevPersonas = isDev && devPersonas.length > 0;

  return (
    <StyledAuthContainer>
      {/* 4-Point Star Antigravity Physics Background */}
      <AntigravityBackground
        particleCount={PARTICLE_COUNT}
        speed={PARTICLE_SPEED}
      />

      {/* Top Floating Controls */}
      <StyledControls>
        <TopBarActions />
      </StyledControls>

      {/* Main Glassmorphic Security Credentials Card */}
      <StyledCardWrapper className="m3-container-transform">
        <StyledCard material="glass">
          {/* Pink Alpha Ribbon in Corner */}
          <Ribbon
            text={t("common:alpha", "ALPHA")}
            color="pink"
            position="top-right"
          />

          {/* AptiSpace Brand Logo */}
          <StyledBrandLogo>
            <StyledLogoImg
              src="/aptispace-logo.svg"
              alt={t("common:appName", "Aptispace LMS")}
            />
          </StyledBrandLogo>

          {/* Card Headline */}
          <StyledTitle>
            {t("auth:portalTitle", "Academic Access Portal")}
          </StyledTitle>

          {/* Conditional Session State: Authenticated vs Unauthenticated */}
          {session ? (
            /* Authenticated state */
            <StyledSession className="m3-fade-through">
              {session.isImpersonating && (
                <StyledImpersonationNotice data-testid="impersonation-notice">
                  <div className="flex items-center gap-2">
                    <Icon name="UserCheck" size="sm" />
                    <span>
                      {t("auth:impersonatingBanner", {
                        name: session.displayName,
                        defaultValue: `You are currently impersonating ${session.displayName}`,
                      })}
                    </span>
                  </div>
                  <form method="post" action="/auth/stop-impersonating">
                    <Button
                      type="submit"
                      material="solid"
                      color="warning"
                      size="xs"
                      shape="rounded"
                    >
                      {t("auth:stopImpersonating", "Stop")}
                    </Button>
                  </form>
                </StyledImpersonationNotice>
              )}

              <UserCard
                displayName={session.displayName}
                email={session.email}
                role={session.role}
                badgeColor={
                  session.role === "student" ? "secondary" : "warning"
                }
              />

              {/* Enter Campus / Dashboard Link */}
              <div
                className={css({
                  display: "flex",
                  flexDirection: "column",
                  gap: "2",
                })}
              >
                <StyledEnterCampusLink href="/home" className="m3-state-layer">
                  <span>{t("auth:enterCampus", "Enter Campus")}</span>
                </StyledEnterCampusLink>
              </div>

              {/* Sign Out Button */}
              <form method="post" action="/auth/logout">
                <Button
                  type="submit"
                  material="paper"
                  color="error"
                  size="md"
                  shape="rounded"
                  leftIcon="LogOut"
                  className={css({ width: "full", py: "2.5" })}
                >
                  {t("auth:signOut", "Sign Out")}
                </Button>
              </form>
            </StyledSession>
          ) : (
            /* Unauthenticated state */
            <div className="m3-fade-through">
              <StyledSubtitle>
                {t(
                  "auth:signInSubtitle",
                  "Sign in with your GitHub account to continue.",
                )}
              </StyledSubtitle>

              {/* Primary GitHub SSO Button */}
              <form
                method="post"
                action="/auth/github"
                onSubmit={() => setIsGithubAuthenticating(true)}
              >
                <Button
                  type="submit"
                  material="solid"
                  color="primary"
                  size="lg"
                  shape="pill"
                  disabled={isGithubAuthenticating}
                  isLoading={isGithubAuthenticating}
                  leftIcon="IconBrandGithub"
                  aria-label={t("auth:signInWithGithub", "Sign in with GitHub")}
                  className={css({ width: "full", py: "3" })}
                >
                  {isGithubAuthenticating
                    ? t("common:actions.loading", "Loading...")
                    : t("auth:signInWithGithub", "Sign in with GitHub")}
                </Button>
              </form>

              {/* Developer Instant Persona Switcher Section */}
              {hasDevPersonas && (
                <StyledDevSection className="m3-shared-axis-y">
                  <Divider data-testid="persona-divider">
                    <Icon
                      name="Sparkles"
                      size="xs"
                      className={css({ color: "status.warning.fg" })}
                    />
                    <span>{t("auth:orDivider", "OR INSTANT PERSONAS")}</span>
                  </Divider>

                  <StyledPersonas>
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
                  </StyledPersonas>
                </StyledDevSection>
              )}
            </div>
          )}
        </StyledCard>
      </StyledCardWrapper>

      {/* Footer Branding */}
      <Footer className={css({ mt: "8" })} />
    </StyledAuthContainer>
  );
}
