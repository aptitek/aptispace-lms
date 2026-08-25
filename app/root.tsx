import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useTranslation } from "react-i18next";
import { I18nProvider } from "~/i18n/I18nProvider";
import { ThemeProvider } from "~/context/ThemeContext";

import type { Route } from "./+types/root";
import "./app.css";

const HTTP_NOT_FOUND = 404;

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Recursive:slnt,wght,CASL,CRSV,MONO@-15..0,300..1000,0..1,0..1,0..1&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();

  return (
    <html lang={i18n.language || "fr"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="antialiased font-sans">
        <ThemeProvider>
          <I18nProvider initialLanguage={i18n.language}>
            {children}
          </I18nProvider>
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useTranslation();
  let title = t("errors.generic");
  let message = t("errors.unexpected");
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    title =
      error.status === HTTP_NOT_FOUND
        ? t("errors.pageNotFound")
        : `${t("errors.generic")} ${error.status}`;
    message =
      error.status === HTTP_NOT_FOUND
        ? t("errors.notFound")
        : error.statusText || message;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    title = t("errors.generic");
    message = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <div className="max-w-md w-full p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{message}</p>
        {stack && (
          <pre className="text-left text-xs font-mono p-4 rounded-lg bg-neutral-100 dark:bg-neutral-950 overflow-x-auto text-neutral-700 dark:text-neutral-300">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}