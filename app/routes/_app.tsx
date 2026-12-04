import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Form,
  Outlet,
  redirect,
  useLoaderData,
  useLocation,
  useNavigate,
  type ClientLoaderFunctionArgs,
  type LoaderFunctionArgs,
  type ShouldRevalidateFunctionArgs,
} from "react-router";
import {
  Avatar,
  PillNavRail,
  StrategicSectionBoundary,
  type PillNavRailItem,
} from "reapti";
import { css } from "styled-system/css";
import {
  BOOTSTRAP_CACHE_KEY,
  readCachedRoute,
  writeCachedRoute,
} from "../../src/client/cache/route-cache";
import { getBrowserClientRuntime } from "../../src/client/runtime";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { ActionButton } from "../../src/components/atoms/ActionButton";
import { SystemStatusBadge } from "../../src/components/molecules/SystemStatusBadge";
import type { AppBootstrapPayload } from "../../src/core/contracts/settings";
import { loadAppBootstrap } from "../../src/server/auth/service";
import { openAuthenticatedScope } from "../../src/server/http-helpers";

const appShellStyle = css({
  minHeight: "full",
  display: "flex",
  bg: "background",
  color: "onBackground",
});

const contentColumnStyle = css({
  flex: "1",
  display: "flex",
  flexDirection: "column",
  gap: "6",
  padding: "6",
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
  alignItems: "center",
  gap: "3",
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

  return (
    <header className={topBarStyle}>
      <div className={userClusterStyle}>
        <Avatar
          name={user.displayName}
          {...(user.avatarUrl ? { src: user.avatarUrl } : {})}
          locale={i18n.language}
          testId="header-user-avatar"
        />
        <div>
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

export default function AuthenticatedAppLayout() {
  const { t, i18n } = useTranslation();
  const bootstrap = useLoaderData<AppBootstrapPayload>();
  const location = useLocation();
  const navigate = useNavigate();
  const sys = useSystemStatus();

  useEffect(() => {
    sys.syncVisualPreferences(bootstrap.preferences);
  }, [bootstrap.preferences, sys]);

  const navItems: readonly PillNavRailItem[] = [
    { id: "dashboard", label: t("nav.dashboard"), icon: "dashboard" },
    { id: "settings", label: t("nav.settings"), icon: "settings" },
    { id: "security", label: t("nav.security"), icon: "shield", section: "bottom" },
  ];

  const handleNavSelect = (_idx: number, item: PillNavRailItem) => {
    const targets: Readonly<Record<string, string>> = {
      dashboard: "/",
      settings: "/settings/preferences",
      security: "/settings/security",
    };
    void navigate(targets[item.id] ?? "/");
  };

  return (
    <div
      className={appShellStyle}
      data-motion={bootstrap.preferences.motionPreference}
      data-contrast={bootstrap.preferences.contrastPreference}
    >
      <PillNavRail
        items={navItems}
        selectedIndex={resolveActiveRailIndex(location.pathname)}
        ariaLabel={t("app.nav_aria")}
        locale={i18n.language}
        onSelect={handleNavSelect}
      />
      <div className={contentColumnStyle}>
        <AppTopHeader bootstrap={bootstrap} />
        <main>
          <StrategicSectionBoundary
            boundary="section:app-workspace"
            locale={i18n.language}
          >
            <Outlet context={bootstrap} />
          </StrategicSectionBoundary>
        </main>
      </div>
    </div>
  );
}
