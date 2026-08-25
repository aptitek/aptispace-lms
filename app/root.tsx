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
const HTTP_FORBIDDEN = 403;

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
    <html lang={i18n.language || "fr"} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('aptispace-theme');
                  var isDark = stored === 'dark' || ((!stored || stored === 'system') && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased font-sans bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] min-h-screen transition-colors duration-200">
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
    if (error.status === HTTP_NOT_FOUND) {
      title = t("errors.pageNotFound");
      message = t("errors.notFound");
    } else if (error.status === HTTP_FORBIDDEN) {
      title = t("errors.forbiddenTitle", "403 - Forbidden");
      message = error.data || error.statusText || t("errors.forbidden", "Access forbidden. Authentication is required.");
    } else {
      title = `${t("errors.generic")} ${error.status}`;
      message = error.statusText || message;
    }
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    title = t("errors.generic");
    message = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] font-sans">
      <div className="max-w-md w-full p-8 rounded-2xl border border-[var(--solarized-base1)]/30 dark:border-[var(--solarized-base01)]/40 bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] shadow-sm space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)]">{title}</h1>
        <p className="text-sm text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)]">{message}</p>
        {stack && (
          <pre className="text-left text-xs font-mono p-4 rounded-lg bg-[var(--solarized-base2)] dark:bg-[var(--solarized-base02)] overflow-x-auto text-[var(--solarized-base00)] dark:text-[var(--solarized-base1)]">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}