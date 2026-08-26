import { redirect } from "react-router";
import type { Route } from "./+types/auth.stop-impersonating";
import { eq } from "drizzle-orm";
import { getDb, users, affiliations, auditLogs } from "~/db";
import {
  requireUser,
  createSessionCookie,
  getAppContext,
} from "~/lib/auth.server";

export async function action({ request, context }: Route.ActionArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const db = appContext.db ?? (env?.DB ? getDb(env.DB) : undefined);
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  const currentSession = await requireUser(request, sessionSecret);

  if (!currentSession.isImpersonating || !currentSession.realAdminUserId) {
    return redirect("/");
  }

  const realAdminId = currentSession.realAdminUserId;

  let adminDisplayName = "Administrator";
  let adminEmail = "admin@aptispace.edu";
  let adminGithubId: string | null = null;
  let adminAffiliationId: string | null = null;

  if (db) {
    const adminUsers = await db
      .select()
      .from(users)
      .where(eq(users.id, realAdminId))
      .limit(1);

    const adminUser = adminUsers[0];
    if (adminUser) {
      adminDisplayName =
        adminUser.displayName || `${adminUser.firstName} ${adminUser.lastName}`;
      adminGithubId = adminUser.githubId;
    }

    const adminAffs = await db
      .select()
      .from(affiliations)
      .where(eq(affiliations.userId, realAdminId))
      .limit(1);

    const adminAff = adminAffs[0];
    if (adminAff) {
      adminEmail = adminAff.email;
      adminAffiliationId = adminAff.id;
    }

    // Traceability audit log
    try {
      await db.insert(auditLogs).values({
        tableName: "users",
        recordId: realAdminId,
        action: "INSERT",
        userId: realAdminId,
        newValues: JSON.stringify({
          event: "admin_impersonation_end",
          adminId: realAdminId,
          impersonatedUserId: currentSession.userId,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch {
      // Non-blocking
    }
  }

  // Restore Admin Session
  const restoredSessionCookie = await createSessionCookie(
    {
      userId: realAdminId,
      displayName: adminDisplayName,
      email: adminEmail,
      role: "admin",
      githubId: adminGithubId,
      activeAffiliationId: adminAffiliationId,
      isImpersonating: false,
      realAdminUserId: null,
    },
    sessionSecret,
  );

  return redirect("/", {
    headers: {
      "Set-Cookie": restoredSessionCookie,
    },
  });
}
