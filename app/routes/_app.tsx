import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Form, Outlet, redirect, useLoaderData, useLocation, useNavigate,
  type ClientLoaderFunctionArgs, type LoaderFunctionArgs, type ShouldRevalidateFunctionArgs,
} from "react-router";
import {
  Avatar, PillNavRail, StrategicSectionBoundary, type PillNavRailItem,
} from "reapti";
import { css } from "styled-system/css";
import "../../styles/app-shell.css";
import {
  BOOTSTRAP_CACHE_KEY, readCachedRoute, writeCachedRoute,
} from "../../src/client/cache/route-cache";
import { getBrowserClientRuntime } from "../../src/client/runtime";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { ActionButton } from "../../src/components/atoms/ActionButton";
import { AppBottomNav } from "../../src/components/molecules/AppBottomNav";
import { SystemStatusBadge } from "../../src/components/molecules/SystemStatusBadge";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";
import { resolveRoleVisualToken } from "../../src/core/onboarding/role-tokens";
import { loadAppBootstrap } from "../../src/server/auth/service";
import { openAuthenticatedScope } from "../../src/server/http-helpers";

const appShellStyle = css({
  minHeight: "fullViewport",
  display: "flex",
  overflowX: "clip",
  bg: "background",
  color: "onBackground",
});

const contentColumnStyle = css({
  flex: "1",
  minWidth: "none",
  display: "flex",
  flexDirection: "column",
  gap: "6",
  padding: { base: "4", sm: "6" },
});

const topBarStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  padding: "4",
  borderRadius: "large",
  bg: "surfaceContainer",
  color: "onSurface",
});

const userClusterStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3",
  minWidth: "none",
});

function buildLoginRedirectUrl(requestUrl: string): string {
  const parsed = new URL(requestUrl);
  if (parsed.pathname === "/" || parsed.pathname === "/dashboard") {
    return "/login";
  }
  return `/login?redirect=${encodeURIComponent(parsed.pathname + parsed.search)}`;
}

export async function loader({ request, context }: LoaderFunctionArgs) {
  const scope = await openAuthenticatedScope(request, context, "read-replica");
  if (!scope.ok) {
    throw redirect(buildLoginRedirectUrl(request.url));
  }

  const bootstrapRes = await loadAppBootstrap(
    scope.data.db,
    scope.data.session.userId,
  );
  if (!bootstrapRes.ok) {
    throw redirect("/login");
  }

  return Response.json(bootstrapRes.data, {
    headers: scope.data.collectCookies(),
  });
}

export async function clientLoader({
  serverLoader,
}: ClientLoaderFunctionArgs): Promise<AppBootstrapPayload> {
  const runtime = getBrowserClientRuntime();
  const cached = await readCachedRoute<AppBootstrapPayload>(
    runtime.kvDriver,
    BOOTSTRAP_CACHE_KEY,
  );
  if (cached && !cached.stale) {
    return cached.envelope.data;
  }

  const fresh = await serverLoader<AppBootstrapPayload>();
  await writeCachedRoute(runtime.kvDriver, {
    key: BOOTSTRAP_CACHE_KEY,
    data: fresh,
    etag: fresh.etag,
    updatedAt: Date.now(),
  });
  return fresh;
}
clientLoader.hydrate = true as const;

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  if (!args.formMethod || args.formMethod.toUpperCase() === "GET") {
    return false;
  }
  const actionPath = args.formAction ?? "";
  return (
    actionPath.startsWith("/settings/profile") ||
    actionPath.startsWith("/logout")
  );
}

function resolveActiveRailIndex(pathname: string): number {
  if (pathname.startsWith("/settings/security")) return 2;
  if (pathname.startsWith("/settings")) return 1;
  return 0;
}

function AppTopHeader(props: { readonly bootstrap: AppBootstrapPayload }) {
  const { t, i18n } = useTranslation();
  const sys = useSystemStatus();
  const { user } = props.bootstrap;
  const roleToken = resolveRoleVisualToken(user.globalRole);

  return (
    <header className={topBarStyle}>
      <div className={userClusterStyle}>
        <Avatar
          name={user.displayName}
          shape={roleToken.shape}
          tone={roleToken.avatarTone}
          {...(user.avatarUrl ? { src: user.avatarUrl } : {})}
          locale={i18n.language}
          testId="header-user-avatar"
        />
        <div className="app-user-identity">
          <strong>{user.displayName}</strong>
          <p>{user.email}</p>
        </div>
      </div>
      <div className={userClusterStyle}>
        <SystemStatusBadge
          status={sys.state.indicator}
          pendingCount={sys.state.pendingMutations}
          incidentCount={sys.state.incidentCount}
          isCenterOpen={sys.state.isDrawerOpen}
          onOpenCenter={sys.openDrawer}
        />
        <Form method="post" action="/logout">
          <ActionButton
            buttonType="submit"
            tone="secondary"
            label={t("app.logout")}
            dataTestId="logout-btn"
          />
        </Form>
      </div>
    </header>
  );
}

function useExpandedRailMedia(): boolean {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(min-width: 840px)");
    const sync = () => setExpanded(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return expanded;
}

const NAV_TARGETS: Readonly<Record<string, string>> = {
  dashboard: "/",
  settings: "/settings/preferences",
  security: "/settings/security",
};

function buildNavConfig(t: (key: string) => string) {
  const railItems: readonly PillNavRailItem[] = [
    { id: "dashboard", label: t("nav.dashboard"), icon: "dashboard" },
    { id: "settings", label: t("nav.settings"), icon: "settings" },
    { id: "security", label: t("nav.security"), icon: "shield", section: "bottom" },
  ];
  const bottomItems = [
    { to: "/", label: t("nav.dashboard"), icon: "dashboard" },
    { to: "/settings/preferences", label: t("nav.settings"), icon: "settings" },
    { to: "/settings/security", label: t("nav.security"), icon: "shield" },
  ] as const;
  return { railItems, bottomItems };
}

export default function AuthenticatedAppLayout() {
  const { t, i18n } = useTranslation();
  const bootstrap = useLoaderData<AppBootstrapPayload>();
  const location = useLocation();
  const navigate = useNavigate();
  const sys = useSystemStatus();
  const isExpandedRail = useExpandedRailMedia();
  const { railItems, bottomItems } = buildNavConfig(t);

  useEffect(() => {
    sys.syncVisualPreferences(bootstrap.preferences);
  }, [bootstrap.preferences, sys]);

  const handleNavSelect = (_idx: number, item: PillNavRailItem) => {
    void navigate(NAV_TARGETS[item.id] ?? "/");
  };

  return (
    <div
      className={appShellStyle}
      data-motion={bootstrap.preferences.motionPreference}
      data-contrast={bootstrap.preferences.contrastPreference}
    >
      <div className="app-rail-desktop">
        <PillNavRail
          mode={isExpandedRail ? "expanded" : "compact"}
          items={railItems}
          selectedIndex={resolveActiveRailIndex(location.pathname)}
          ariaLabel={t("app.nav_aria")}
          locale={i18n.language}
          onSelect={handleNavSelect}
        />
      </div>
      <div className={`${contentColumnStyle} app-content-column`}>
        <AppTopHeader bootstrap={bootstrap} />
        <main>
          <StrategicSectionBoundary boundary="section:app-workspace" locale={i18n.language}>
            <Outlet context={bootstrap} />
          </StrategicSectionBoundary>
        </main>
      </div>
      <AppBottomNav ariaLabel={t("app.nav_aria")} items={bottomItems} />
    </div>
  );
}
