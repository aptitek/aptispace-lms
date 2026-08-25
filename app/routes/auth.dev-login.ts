import { redirect } from "react-router";
import type { Route } from "./+types/auth.dev-login";
import { eq } from "drizzle-orm";
import {
  getDb,
  users,
  institutions,
  cohorts,
  affiliations,
} from "~/db";
import { createSessionCookie, getAppContext } from "~/lib/auth.server";
import { MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA } from "~/types/personas";

const DEFAULT_INSTITUTION_SLUG = "aptispace-academy";
const DEFAULT_INSTITUTION_NAME = "AptiSpace Academy";

export async function action({ request, context }: Route.ActionArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env;
  const db = appContext.db ?? (env?.DB ? getDb(env.DB) : undefined);
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  // 1. Strict Security Gate: Forbidden in production
  const isProduction =
    env?.ENVIRONMENT === "production" || process.env.NODE_ENV === "production";
  if (isProduction) {
    return new Response("Forbidden: Dev persona login is disabled in production", {
      status: 403,
    });
  }

  const formData = await request.formData();
  const personaKey = String(formData.get("personaKey") || "student");

  const persona = personaKey === "admin" ? MOCK_ADMIN_PERSONA : MOCK_STUDENT_PERSONA;

  let finalUserId = persona.id;
  let activeAffiliationId: string | null = null;

  if (db) {
    // 2. Ensure institution exists
    const existingInstitutions = await db
      .select()
      .from(institutions)
      .where(eq(institutions.slug, DEFAULT_INSTITUTION_SLUG))
      .limit(1);

    let inst = existingInstitutions[0];
    if (!inst) {
      const [newInst] = await db
        .insert(institutions)
        .values({
          id: "inst-aptispace-academy",
          name: DEFAULT_INSTITUTION_NAME,
          slug: DEFAULT_INSTITUTION_SLUG,
          type: "academic",
        })
        .returning();
      inst = newInst;
    }

    // 3. Ensure cohort exists if student persona
    let cohortId: string | null = null;
    if (persona.cohortId) {
      const existingCohorts = await db
        .select()
        .from(cohorts)
        .where(eq(cohorts.id, persona.cohortId))
        .limit(1);

      let cohort = existingCohorts[0];
      if (!cohort) {
        const [newCohort] = await db
          .insert(cohorts)
          .values({
            id: persona.cohortId,
            institutionId: inst.id,
            name: "Edge Architect Track (Promo 2026)",
            description: "Advanced Edge Computing & Distributed Systems",
          })
          .returning();
        cohort = newCohort;
      }
      cohortId = cohort.id;
    }

    // 4. Ensure user exists
    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.id, persona.id))
      .limit(1);

    let user = existingUsers[0];
    if (!user) {
      const nameParts = persona.name.split(" ");
      const firstName = persona.studentProfile?.firstName || nameParts[0] || "User";
      const lastName =
        persona.studentProfile?.lastName || nameParts.slice(1).join(" ") || "Demo";

      const [newUser] = await db
        .insert(users)
        .values({
          id: persona.id,
          displayName: persona.name,
          firstName,
          lastName,
          githubId: persona.githubUsername,
        })
        .returning();
      user = newUser;
    }
    finalUserId = user.id;

    // 5. Ensure affiliation exists
    const existingAff = await db
      .select()
      .from(affiliations)
      .where(eq(affiliations.userId, user.id))
      .limit(1);

    let aff = existingAff[0];
    if (!aff) {
      const [newAff] = await db
        .insert(affiliations)
        .values({
          id: `aff-${persona.id}`,
          userId: user.id,
          institutionId: inst.id,
          cohortId,
          email: persona.email,
          role: persona.role,
          isActive: true,
        })
        .returning();
      aff = newAff;
    }
    activeAffiliationId = aff.id;
  }

  // 6. Create signed session cookie
  const sessionCookie = await createSessionCookie(
    {
      userId: finalUserId,
      displayName: persona.name,
      email: persona.email,
      role: persona.role,
      githubId: persona.githubUsername,
      activeAffiliationId,
      isImpersonating: false,
    },
    sessionSecret
  );

  return redirect("/", {
    headers: {
      "Set-Cookie": sessionCookie,
    },
  });
}
