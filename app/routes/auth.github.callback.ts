import { redirect } from "react-router";
import type { Route } from "./+types/auth.github.callback";
import { getDb } from "~/db";
import {
  createSessionCookie,
  verifyOauthStateCookie,
  destroyOauthStateCookie,
  getAppContext,
} from "~/lib/auth.server";
import {
  exchangeGithubCode,
  fetchGithubUserProfile,
  upsertGithubUserAndAffiliation,
} from "~/lib/oauth-github.server";

export async function loader({ request, context }: Route.LoaderArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const db = appContext.db ?? (env?.DB ? getDb(env.DB) : undefined);
  const clientId = env?.GITHUB_CLIENT_ID || process.env.GITHUB_CLIENT_ID;
  const clientSecret =
    env?.GITHUB_CLIENT_SECRET || process.env.GITHUB_CLIENT_SECRET;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state") || "";
  const error = url.searchParams.get("error");
  const errorDescription = url.searchParams.get("error_description");

  if (error) {
    return redirect(
      `/?error=${encodeURIComponent(errorDescription || error)}`,
      {
        headers: {
          "Set-Cookie": destroyOauthStateCookie(),
        },
      },
    );
  }

  if (!code) {
    return redirect("/?error=missing_code", {
      headers: {
        "Set-Cookie": destroyOauthStateCookie(),
      },
    });
  }

  // 1. Validate CSRF OAuth state against signed cookie
  const isStateValid = await verifyOauthStateCookie(
    request,
    state,
    sessionSecret,
  );
  if (!isStateValid) {
    return new Response("Forbidden: Invalid OAuth CSRF state parameter", {
      status: 403,
      headers: {
        "Set-Cookie": destroyOauthStateCookie(),
      },
    });
  }

  if (!clientId || !clientSecret || !db) {
    return redirect("/?error=oauth_configuration_error", {
      headers: {
        "Set-Cookie": destroyOauthStateCookie(),
      },
    });
  }

  try {
    const redirectUri = `${url.origin}/auth/github/callback`;
    const accessToken = await exchangeGithubCode(
      code,
      clientId,
      clientSecret,
      redirectUri,
    );
    const profile = await fetchGithubUserProfile(accessToken);
    const { user, affiliation } = await upsertGithubUserAndAffiliation(
      db,
      profile,
    );

    const sessionCookie = await createSessionCookie(
      {
        userId: user.id,
        displayName: user.displayName || `${user.firstName} ${user.lastName}`,
        email: affiliation.email,
        role: affiliation.role,
        githubId: user.githubId,
        activeAffiliationId: affiliation.id,
        isImpersonating: false,
      },
      sessionSecret,
    );

    const responseHeaders = new Headers();
    responseHeaders.append("Set-Cookie", sessionCookie);
    responseHeaders.append("Set-Cookie", destroyOauthStateCookie());

    return redirect("/", {
      headers: responseHeaders,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "GitHub OAuth failed";
    return redirect(`/?error=${encodeURIComponent(message)}`, {
      headers: {
        "Set-Cookie": destroyOauthStateCookie(),
      },
    });
  }
}
