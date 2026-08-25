import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";
import { useTranslation } from "react-i18next";
import { I18nProvider } from "~/i18n/I18nProvider";
import { ThemeProvider, type Theme } from "~/context/ThemeContext";

import type { Route } from "./+types/root";
import "./app.css";

const HTTP_NOT_FOUND = 404;
const HTTP_FORBIDDEN = 403;

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(/(?:^|;\s*)aptispace-theme=(light|dark|system)(?:;|$)/);
  const theme = (match ? match[1] : "system") as Theme;
  return { theme };
}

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
  const loaderData = useRouteLoaderData<typeof loader>("root");
  const theme = loaderData?.theme ?? "system";

  let htmlDataTheme: string | undefined;
  if (theme === "dark") {
    htmlDataTheme = "dark";
  } else if (theme === "light") {
    htmlDataTheme = "light";
  }

  const htmlClassName = theme === "dark" ? "dark" : undefined;

  return (
    <html
      lang={i18n.language || "fr"}
      className={htmlClassName}
      data-theme={htmlDataTheme}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <Meta />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var match = document.cookie.match(/(?:^|;\\s*)aptispace-theme=(light|dark|system)(?:;|$)/);
                  var stored = match ? match[1] : localStorage.getItem('aptispace-theme');
                  var isDark = stored === 'dark' || ((!stored || stored === 'system') && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  var root = document.documentElement;
                  if (isDark) {
                    root.classList.add('dark');
                    root.setAttribute('data-theme', 'dark');
                    root.style.colorScheme = 'dark';
                  } else {
                    root.classList.remove('dark');
                    root.setAttribute('data-theme', 'light');
                    root.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <Links />
      </head>
      <body className="antialiased font-sans bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] min-h-screen">
        <ThemeProvider defaultTheme={theme}>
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