import { redirect } from "react-router";
import type { Route } from "./+types/auth.impersonate";
import { eq } from "drizzle-orm";
import { getDb, users, affiliations, auditLogs } from "~/db";
import {
  requireAdmin,
  createSessionCookie,
  getAppContext,
} from "~/lib/auth.server";

export async function action({ request, context }: Route.ActionArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const db = appContext.db ?? (env?.DB ? getDb(env.DB) : undefined);
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  // 1. Strict Security Guard: Only admins can trigger impersonation
  const currentAdminSession = await requireAdmin(request, sessionSecret);

  const formData = await request.formData();
  const targetUserId = String(formData.get("targetUserId") || "").trim();

  if (!targetUserId) {
    return new Response("Bad Request: Target user ID is required", {
      status: 400,
    });
  }

  if (!db) {
    return new Response("Service Unavailable: Database connection required", {
      status: 503,
    });
  }

  // 2. Fetch target user
  const targetUsers = await db
    .select()
    .from(users)
    .where(eq(users.id, targetUserId))
    .limit(1);

  const targetUser = targetUsers[0];
  if (!targetUser) {
    return new Response("Not Found: Target user does not exist", {
      status: 404,
    });
  }

  // 3. Fetch target user's active affiliation
  const targetAffiliations = await db
    .select()
    .from(affiliations)
    .where(eq(affiliations.userId, targetUser.id))
    .limit(1);

  const targetAffiliation = targetAffiliations[0];
  const targetRole = targetAffiliation?.role || "student";
  const targetEmail =
    targetAffiliation?.email ||
    `${targetUser.githubId || targetUser.id}@aptispace.edu`;

  // 4. Audit Log Entry for Traceability
  try {
    await db.insert(auditLogs).values({
      tableName: "users",
      recordId: targetUser.id,
      action: "INSERT",
      userId: currentAdminSession.userId,
      newValues: JSON.stringify({
        event: "admin_impersonation_start",
        adminId: currentAdminSession.userId,
        adminDisplayName: currentAdminSession.displayName,
        targetUserId: targetUser.id,
        targetRole,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch {
    // Non-blocking audit failure logging
  }

  // 5. Issue Impersonation Session
  const sessionCookie = await createSessionCookie(
    {
      userId: targetUser.id,
      displayName:
        targetUser.displayName ||
        `${targetUser.firstName} ${targetUser.lastName}`,
      email: targetEmail,
      role: targetRole,
      githubId: targetUser.githubId,
      activeAffiliationId: targetAffiliation?.id || null,
      isImpersonating: true,
      realAdminUserId: currentAdminSession.userId,
    },
    sessionSecret,
  );

  return redirect("/", {
    headers: {
      "Set-Cookie": sessionCookie,
    },
  });
}
