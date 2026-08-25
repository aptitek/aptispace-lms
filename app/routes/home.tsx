import type { Route } from "./+types/home";
import { getAuthSession, getAppContext } from "~/lib/auth.server";
import { MainLayout } from "~/components/templates/MainLayout";
import { Welcome } from "~/welcome/welcome";

export function meta() {
  return [
    { title: "Aptispace LMS" },
    { name: "description", content: "Plateforme d'apprentissage moderne sur Cloudflare Edge" },
  ];
}

export async function loader({ request, context }: Route.LoaderArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";
  const session = await getAuthSession(request, sessionSecret);
  const url = new URL(request.url);
  const error = url.searchParams.get("error");

  const isDev = env?.ENVIRONMENT !== "production" && process.env.NODE_ENV !== "production";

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

export default function Home({ loaderData }: Route.ComponentProps) {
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

  // When logged in, render the main page with upper bar and empty middle for now
  return (
    <MainLayout session={loaderData.session}>
      {/* Middle is intentionally empty */}
    </MainLayout>
  );
}



