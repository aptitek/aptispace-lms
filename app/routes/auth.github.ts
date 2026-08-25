import { redirect } from "react-router";
import type { Route } from "./+types/auth.github";
import { createOauthStateCookie, getAppContext } from "~/lib/auth.server";
import { getGithubAuthUrl } from "~/lib/oauth-github.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const clientId = env?.GITHUB_CLIENT_ID || process.env.GITHUB_CLIENT_ID;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  const url = new URL(request.url);
  const redirectUri = `${url.origin}/auth/github/callback`;

  if (!clientId) {
    // If GitHub OAuth is not configured in local development, inform user or redirect
    return redirect("/?error=github_oauth_not_configured");
  }

  const state = crypto.randomUUID();
  const authUrl = getGithubAuthUrl(clientId, redirectUri, state);
  const stateCookie = await createOauthStateCookie(state, sessionSecret);

  return redirect(authUrl, {
    headers: {
      "Set-Cookie": stateCookie,
    },
  });
}
