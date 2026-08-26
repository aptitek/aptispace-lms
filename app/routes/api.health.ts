import type { Route } from "./+types/api.health";
import { getAppContext } from "~/lib/auth.server";
import { getDb, users } from "~/db";

export async function loader({ context }: Route.LoaderArgs) {
  const startTime = Date.now();
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const isCloudflare = Boolean(env);

  const db = appContext.db ?? (env?.DB ? getDb(env.DB) : undefined);

  let d1Status: "healthy" | "unavailable" | "error" = "unavailable";
  let d1Error: string | null = null;

  if (db) {
    try {
      await db.select().from(users).limit(1);
      d1Status = "healthy";
    } catch (err) {
      d1Status = "error";
      d1Error = err instanceof Error ? err.message : String(err);
    }
  }

  const responseTimeMs = Date.now() - startTime;

  return Response.json({
    status: d1Status === "error" ? "degraded" : "healthy",
    isCloudflare,
    database: d1Status,
    databaseError: d1Error,
    responseTimeMs,
    timestamp: new Date().toISOString(),
  });
}
