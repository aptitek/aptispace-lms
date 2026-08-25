import type { Route } from "./+types/home";
import { getAuthSession, getAppContext } from "~/lib/auth.server";
import { Welcome } from "../welcome/welcome";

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

  return {
    session,
    error,
    isDev: env?.ENVIRONMENT !== "production" && process.env.NODE_ENV !== "production",
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <Welcome
      session={loaderData.session}
      error={loaderData.error}
      isDev={loaderData.isDev}
    />
  );
}
