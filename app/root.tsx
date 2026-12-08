import { useEffect, useMemo, useState, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
} from "react-router";
import { ErrorBoundaryView } from "reapti";
import "reapti/style.css";
import { css } from "styled-system/css";
import { loadBrandFonts } from "../src/client/fonts/font-loader";
import { createAppI18n } from "../src/client/i18n/instance";
import { getBrowserClientRuntime } from "../src/client/runtime";
import { ClientPreferencesProvider } from "../src/client/state/client-preferences-context";
import { SystemStatusProvider } from "../src/client/state/system-status-context";
import { ToastProvider } from "../src/client/state/toast-context";
import { createTraceId } from "../src/core/id/uuidv7";
import "../styles/tokens.responsive.css";
import "../styles/tokens.schools.css";
import "../styles/app.css";

export function links() {
  return [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous" as const,
    },
  ];
}

const rootBoundaryMainStyle = css({
  minHeight: "fullViewport",
  display: "flex",
  flexDirection: "column",
  gap: "4",
  padding: { base: "4", sm: "8" },
  bg: "background",
  color: "onBackground",
  overflowWrap: "anywhere",
});

const backLinkStyle = css({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "touch",
  paddingInline: "5",
  borderRadius: "full",
  bg: "primary",
  color: "onPrimary",
  textDecoration: "none",
  fontWeight: "600",
});

function RouteBreadcrumbTracker() {
  const location = useLocation();
  useEffect(() => {
    loadBrandFonts();
  }, []);
  useEffect(() => {
    const runtime = getBrowserClientRuntime();
    runtime.breadcrumbs.push("navigation", location.pathname);
  }, [location.pathname]);
  return null;
}

export function meta() {
  return [{ title: createAppI18n("en").t("app.title") }];
}

export function Layout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en" data-theme="solarized" data-color-mode="dark">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body className="app-body">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const i18n = useMemo(() => createAppI18n("en"), []);
  return (
    <I18nextProvider i18n={i18n}>
      <ClientPreferencesProvider>
        <SystemStatusProvider>
          <ToastProvider>
            <RouteBreadcrumbTracker />
            <Outlet />
          </ToastProvider>
        </SystemStatusProvider>
      </ClientPreferencesProvider>
    </I18nextProvider>
  );
}

export function ErrorBoundary() {
  const routeError = useRouteError();
  const i18n = useMemo(() => createAppI18n("fr"), []);
  const [traceId] = useState(() => createTraceId());

  useEffect(() => {
    if (typeof window === "undefined") return;
    const runtime = getBrowserClientRuntime();
    const detail = isRouteErrorResponse(routeError)
      ? `HTTP ${routeError.status}`
      : undefined;
    void runtime.telemetry.captureUnknownException(
      detail ? new Error(detail) : routeError,
      window.location.pathname,
    );
  }, [routeError]);

  return (
    <I18nextProvider i18n={i18n}>
      <main className={rootBoundaryMainStyle}>
        <h1>{i18n.t("errors.boundary_heading")}</h1>
        <p data-testid="root-error-trace">
          {i18n.t("errors.trace_reference", { traceId })}
        </p>
        <ErrorBoundaryView
          error={routeError}
          boundary="root"
          locale={i18n.language}
        />
        <div>
          <Link to="/" className={backLinkStyle}>
            {i18n.t("app.back_home")}
          </Link>
        </div>
      </main>
    </I18nextProvider>
  );
}
