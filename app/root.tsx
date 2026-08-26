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
import { StatusCenterProvider } from "~/context/StatusCenterContext";
import { Toaster } from "~/components/atoms/Toast";

import type { Route } from "./+types/root";
import { css } from "styled-system/css";
import "./app.css";

const HTTP_NOT_FOUND = 404;
const HTTP_FORBIDDEN = 403;

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(
    /(?:^|;\s*)aptispace-theme=(light|dark|system)(?:;|$)/,
  );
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
      <body
        className={css({
          fontFamily: "var(--font-sans)",
          backgroundColor: "bg.canvas",
          color: "fg.default",
          minHeight: "100vh",
          margin: "0",
          fontSmoothing: "antialiased",
        })}
      >
        <ThemeProvider defaultTheme={theme}>
          <I18nProvider initialLanguage={i18n.language}>
            <StatusCenterProvider>
              {children}
              <Toaster />
            </StatusCenterProvider>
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
      message =
        error.data ||
        error.statusText ||
        t("errors.forbidden", "Access forbidden. Authentication is required.");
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
    <main
      className={css({
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: "6",
        textAlign: "center",
        backgroundColor: "bg.canvas",
        color: "fg.default",
        fontFamily: "var(--font-sans)",
      })}
    >
      <div
        className={css({
          maxWidth: "md",
          width: "full",
          p: "8",
          borderRadius: "2xl",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          backgroundColor: "bg.surface",
          boxShadow: "sm",
          display: "flex",
          flexDirection: "column",
          gap: "4",
        })}
      >
        <h1
          className={css({
            fontSize: "2xl",
            fontWeight: "bold",
            letterSpacing: "tight",
            color: "fg.emphasized",
          })}
        >
          {title}
        </h1>
        <p className={css({ fontSize: "sm", color: "fg.default" })}>
          {message}
        </p>
        {stack && (
          <pre
            className={css({
              textAlign: "left",
              fontSize: "xs",
              fontFamily: "var(--font-mono)",
              p: "4",
              borderRadius: "lg",
              backgroundColor: "bg.canvas",
              overflowX: "auto",
              color: "fg.default",
            })}
          >
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
