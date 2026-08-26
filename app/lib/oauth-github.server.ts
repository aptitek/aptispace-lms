import { eq } from "drizzle-orm";
import {
  type Database,
  users,
  institutions,
  affiliations,
  type User,
  type Affiliation,
} from "~/db";

export interface GithubUserProfile {
  id: string; // GitHub numeric ID string
  login: string; // GitHub username
  name: string | null;
  email: string | null;
  avatarUrl: string;
}

export interface GithubEmailItem {
  email: string;
  primary: boolean;
  verified: boolean;
  visibility: string | null;
}

const GITHUB_AUTH_ENDPOINT = "https://github.com/login/oauth/authorize";
const GITHUB_TOKEN_ENDPOINT = "https://github.com/login/oauth/access_token";
const GITHUB_USER_ENDPOINT = "https://api.github.com/user";
const GITHUB_EMAILS_ENDPOINT = "https://api.github.com/user/emails";

const DEFAULT_INSTITUTION_SLUG = "aptispace-academy";
const DEFAULT_INSTITUTION_NAME = "AptiSpace Academy";

/**
 * Builds GitHub OAuth 2.0 authorization URL with CSRF state and necessary scopes.
 */
export function getGithubAuthUrl(
  clientId: string,
  redirectUri: string,
  state: string,
): string {
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "read:user user:email",
    state,
    allow_signup: "true",
  });
  return `${GITHUB_AUTH_ENDPOINT}?${params.toString()}`;
}

/**
 * Exchanges GitHub authorization code for an OAuth access token.
 */
export async function exchangeGithubCode(
  code: string,
  clientId: string,
  clientSecret: string,
  redirectUri: string,
): Promise<string> {
  const response = await fetch(GITHUB_TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "AptiSpace-LMS-Auth/1.0",
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub token exchange failed: HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };

  if (data.error || !data.access_token) {
    throw new Error(
      data.error_description ||
        data.error ||
        "No access token received from GitHub",
    );
  }

  return data.access_token;
}

/**
 * Fetches authenticated user profile and primary verified email from GitHub API.
 */
export async function fetchGithubUserProfile(
  accessToken: string,
): Promise<GithubUserProfile> {
  const userResponse = await fetch(GITHUB_USER_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "AptiSpace-LMS-Auth/1.0",
    },
  });

  if (!userResponse.ok) {
    throw new Error(
      `Failed to fetch GitHub user profile: HTTP ${userResponse.status}`,
    );
  }

  const rawUser = (await userResponse.json()) as {
    id: number;
    login: string;
    name: string | null;
    email: string | null;
    avatar_url: string;
  };

  let primaryEmail = rawUser.email;

  if (!primaryEmail) {
    try {
      const emailResponse = await fetch(GITHUB_EMAILS_ENDPOINT, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "AptiSpace-LMS-Auth/1.0",
        },
      });

      if (emailResponse.ok) {
        const emails = (await emailResponse.json()) as GithubEmailItem[];
        const primary =
          emails.find((e) => e.primary && e.verified) ?? emails[0];
        if (primary) {
          primaryEmail = primary.email;
        }
      }
    } catch {
      // Fallback if email endpoint fails
    }
  }

  return {
    id: String(rawUser.id),
    login: rawUser.login,
    name: rawUser.name,
    email: primaryEmail || `${rawUser.login}@users.noreply.github.com`,
    avatarUrl: rawUser.avatar_url,
  };
}

/**
 * Upserts a GitHub user into D1 and ensures an active institutional affiliation exists.
 */
export async function upsertGithubUserAndAffiliation(
  db: Database,
  profile: GithubUserProfile,
): Promise<{ user: User; affiliation: Affiliation }> {
  // 1. Check if user already exists with this githubId
  const existingUsers = await db
    .select()
    .from(users)
    .where(eq(users.githubId, profile.id))
    .limit(1);

  let user = existingUsers[0];

  const fullName = profile.name || profile.login;
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] || profile.login;
  const lastName = parts.slice(1).join(" ") || "Cadet";

  if (!user) {
    const newUserId = `usr-${crypto.randomUUID()}`;
    const [inserted] = await db
      .insert(users)
      .values({
        id: newUserId,
        displayName: profile.name || profile.login,
        firstName,
        lastName,
        githubId: profile.id,
      })
      .returning();
    user = inserted;
  }

  // 2. Ensure default institution exists
  const existingInstitutions = await db
    .select()
    .from(institutions)
    .where(eq(institutions.slug, DEFAULT_INSTITUTION_SLUG))
    .limit(1);

  let institution = existingInstitutions[0];
  if (!institution) {
    const newInstId = `inst-${crypto.randomUUID()}`;
    const [createdInst] = await db
      .insert(institutions)
      .values({
        id: newInstId,
        name: DEFAULT_INSTITUTION_NAME,
        slug: DEFAULT_INSTITUTION_SLUG,
        type: "academic",
      })
      .returning();
    institution = createdInst;
  }

  // 3. Find or create affiliation
  const existingAffiliations = await db
    .select()
    .from(affiliations)
    .where(eq(affiliations.userId, user.id))
    .limit(1);

  let affiliation = existingAffiliations[0];
  if (!affiliation) {
    const newAffiliationId = `aff-${crypto.randomUUID()}`;
    const [createdAff] = await db
      .insert(affiliations)
      .values({
        id: newAffiliationId,
        userId: user.id,
        institutionId: institution.id,
        email: profile.email || `${profile.login}@aptispace.edu`,
        role: "student",
        isActive: true,
      })
      .returning();
    affiliation = createdAff;
  }

  return { user, affiliation };
}
