import type {
  D1Database,
  D1DatabaseSession,
  D1PreparedStatement,
  D1SessionBookmark,
  D1SessionConstraint,
} from "@cloudflare/workers-types";
import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import {
  affiliations,
  appItems,
  authSessions,
  cohorts,
  errorGroups,
  institutions,
  loginRateLimits,
  userSettings,
  users,
} from "./schema";

const d1Schema = {
  appItems,
  users,
  institutions,
  cohorts,
  affiliations,
  authSessions,
  loginRateLimits,
  userSettings,
  errorGroups,
} as const;

export type AppDatabase = DrizzleD1Database<typeof d1Schema>;
export type D1ConsistencyMode = "read-replica" | "primary";

const BOOKMARK_HEADER = "x-d1-bookmark";
const BOOKMARK_COOKIE = "aptispace_d1_bm";

function parseCookieBookmark(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  for (const rawPart of cookieHeader.split(";")) {
    const trimmed = rawPart.trim();
    if (trimmed.startsWith(`${BOOKMARK_COOKIE}=`)) {
      const value = trimmed.slice(BOOKMARK_COOKIE.length + 1).trim();
      return value.length > 0 && value.length <= 256 ? value : null;
    }
  }
  return null;
}

export function extractD1Bookmark(
  headers: Pick<Headers, "get">,
): D1SessionBookmark | null {
  const headerVal = headers.get(BOOKMARK_HEADER)?.trim();
  if (headerVal && headerVal.length > 0 && headerVal.length <= 256) {
    return headerVal;
  }
  return parseCookieBookmark(headers.get("Cookie"));
}

export function formatD1BookmarkCookie(
  bookmark: D1SessionBookmark | null,
  requestUrl: string,
): string | null {
  if (!bookmark) return null;
  const isHttps = requestUrl.startsWith("https:");
  const securePart = isHttps ? "; Secure" : "";
  return `${BOOKMARK_COOKIE}=${bookmark}; Path=/; HttpOnly; SameSite=Lax; Max-Age=300${securePart}`;
}

function wrapD1SessionAsDatabase(
  rawDb: D1Database,
  session: D1DatabaseSession,
): D1Database {
  return {
    prepare: (query: string) => session.prepare(query),
    batch: <T = unknown>(statements: D1PreparedStatement[]) =>
      session.batch<T>(statements),
    exec: (query: string) => rawDb.exec(query),
    withSession: (constraint?: D1SessionBookmark | D1SessionConstraint) =>
      rawDb.withSession(constraint),
    dump: () => rawDb.dump(),
  };
}

export function createD1SessionClient(
  rawDb: D1Database,
  options?: {
    readonly bookmark?: D1SessionBookmark | null;
    readonly mode?: D1ConsistencyMode;
  },
) {
  const constraint: D1SessionBookmark | D1SessionConstraint =
    options?.bookmark ??
    (options?.mode === "primary" ? "first-primary" : "first-unconstrained");

  const session = rawDb.withSession(constraint);
  const adapted = wrapD1SessionAsDatabase(rawDb, session);
  return {
    db: drizzle(adapted, { schema: d1Schema }),
    readBookmark: (): D1SessionBookmark | null => session.getBookmark(),
  };
}
