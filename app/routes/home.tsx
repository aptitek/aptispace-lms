import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import type { Route } from "./+types/home";
import { getAuthSession, getAppContext } from "~/lib/auth.server";
import { MainLayout } from "~/components/templates/MainLayout";
import { GenericIdCard } from "~/components/molecules/GenericIdCard";
import { Avatar } from "~/components/molecules/Avatar";
import { Badge } from "~/components/atoms/Badge";
import { Guilloche } from "~/components/atoms/Guilloche";
import { Welcome } from "~/welcome/welcome";

export function meta() {
  return [
    { title: "Aptispace LMS" },
    {
      name: "description",
      content: "Plateforme d'apprentissage moderne sur Cloudflare Edge",
    },
  ];
}

export async function loader({ request, context }: Route.LoaderArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";
  const session = await getAuthSession(request, sessionSecret);
  const url = new URL(request.url);
  const error = url.searchParams.get("error");

  const isDev =
    env?.ENVIRONMENT !== "production" && process.env.NODE_ENV !== "production";

  // Safety first: Dev personas payload is strictly generated and sent only in dev mode
  const devPersonas = isDev
    ? [
        {
          key: "admin",
          name: "Aptitek (Administrator)",
          description: "Full platform access & edge configuration",
          role: "ADMIN",
          iconType: "admin" as const,
        },
        {
          key: "student",
          name: "Elena Rostova",
          description: "Edge Architect Track • AptiSpace Academy",
          role: "STUDENT",
          iconType: "student" as const,
        },
      ]
    : [];

  return {
    session,
    error,
    isDev,
    devPersonas,
  };
}

const middleWrapperStyle = css({
  flex: "1",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "full",
  minHeight: "calc(100vh - 4rem)",
  p: "4",
  sm: { p: "6" },
  md: { p: "8" },
});

export default function Home({ loaderData }: Route.ComponentProps) {
  const { t } = useTranslation();

  // Landing page is the Login/Welcome page whenever logged out
  if (!loaderData.session) {
    return (
      <Welcome
        session={loaderData.session}
        error={loaderData.error}
        isDev={loaderData.isDev}
        devPersonas={loaderData.devPersonas}
      />
    );
  }

  const { displayName, email, role, githubId } = loaderData.session;
  const isStudent = role === "student";
  const avatarSrc = githubId
    ? `https://avatars.githubusercontent.com/u/${githubId}`
    : undefined;

  // When logged in, render the onboarding ID-1 card centered in the middle
  return (
    <MainLayout session={loaderData.session}>
      <div className={middleWrapperStyle}>
        <section
          data-testid="onboarding-card-section"
          className={cx(
            "m3-shared-axis-z",
            css({
              width: "full",
              maxWidth: "430px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4",
            }),
          )}
        >
          <GenericIdCard
            variant="solid"
            showChipSlot
            chipType="security-chip"
            chipFinish="gold"
            showHoloLogo
            data-testid="onboarding-id1-card"
            className={css({ width: "full", boxShadow: "2xl" })}
          >
            <Guilloche
              variant="blue-gold"
              opacityClassName={css({ opacity: 0.3 })}
            />
            <div
              className={css({
                p: "3.5",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "full",
                position: "relative",
                zIndex: 10,
              })}
            >
              <div
                className={css({
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                })}
              >
                <Badge
                  material="glass"
                  color="secondary"
                  size="xs"
                  className={css({
                    fontFamily: "var(--font-mono)",
                    fontWeight: "bold",
                    letterSpacing: "wider",
                  })}
                >
                  {t("card.institutionName", "APTISPACE INSTITUTE")}
                </Badge>
                <Badge
                  shape="pill"
                  size="xs"
                  color={isStudent ? "secondary" : "warning"}
                  showDot
                  pulseDot
                >
                  {isStudent
                    ? t("roles.student", "STUDENT")
                    : t("roles.admin", "ADMIN")}
                </Badge>
              </div>

              <div
                className={css({
                  display: "flex",
                  alignItems: "center",
                  gap: "3",
                  my: "auto",
                  ml: "24%",
                })}
              >
                <Avatar
                  src={avatarSrc}
                  alt={displayName}
                  size="md"
                  shape="rounded"
                  hasFramingGuides
                />
                <div
                  className={css({
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5",
                  })}
                >
                  <div
                    className={css({
                      fontSize: "xs",
                      fontWeight: "bold",
                      color: "fg.emphasized",
                    })}
                  >
                    {displayName}
                  </div>
                  <div
                    className={css({
                      fontSize: "2xs",
                      color: "fg.muted",
                      fontFamily: "var(--font-mono)",
                    })}
                  >
                    {email}
                  </div>
                  <div
                    className={css({
                      fontSize: "2xs",
                      color: "accent.default",
                      fontWeight: "semibold",
                    })}
                  >
                    {isStudent
                      ? t("onboarding.trackStudent", "Cloud & Edge Architect")
                      : t("onboarding.trackAdmin", "System Administrator")}
                  </div>
                </div>
              </div>

              <div
                className={css({
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  fontSize: "3xs",
                  fontFamily: "var(--font-mono)",
                  color: "fg.muted",
                })}
              >
                <span>{t("card.id1Format", "ISO 7810 ID-1")}</span>
                <span>{t("card.sec2026", "SEC-2026")}</span>
              </div>
            </div>
          </GenericIdCard>
        </section>
      </div>
    </MainLayout>
  );
}
