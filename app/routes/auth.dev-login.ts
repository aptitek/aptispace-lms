import { redirect } from "react-router";
import type { Route } from "./+types/auth.dev-login";
import { eq } from "drizzle-orm";
import {
  getDb,
  users,
  institutions,
  cohorts,
  affiliations,
  type Database,
} from "~/db";
import { createSessionCookie, getAppContext } from "~/lib/auth.server";
import { MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA, type MockPersona } from "~/types/personas";

const DEFAULT_INSTITUTION_SLUG = "aptispace-academy";
const DEFAULT_INSTITUTION_NAME = "AptiSpace Academy";

async function ensureInstitution(db: Database) {
  const existing = await db
    .select()
    .from(institutions)
    .where(eq(institutions.slug, DEFAULT_INSTITUTION_SLUG))
    .limit(1);

  if (existing[0]) {
    return existing[0];
  }

  const [newInst] = await db
    .insert(institutions)
    .values({
      id: "inst-aptispace-academy",
      name: DEFAULT_INSTITUTION_NAME,
      slug: DEFAULT_INSTITUTION_SLUG,
      type: "academic",
    })
    .returning();

  return newInst;
}

async function ensureCohort(db: Database, instId: string, cohortId?: string) {
  if (!cohortId) return null;

  const existing = await db
    .select()
    .from(cohorts)
    .where(eq(cohorts.id, cohortId))
    .limit(1);

  if (existing[0]) return existing[0].id;

  const [newCohort] = await db
    .insert(cohorts)
    .values({
      id: cohortId,
      institutionId: instId,
      name: "Edge Architect Track (Promo 2026)",
      description: "Advanced Edge Computing & Distributed Systems",
    })
    .returning();

  return newCohort.id;
}

async function ensureUser(db: Database, persona: MockPersona) {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.id, persona.id))
    .limit(1);

  if (existing[0]) return existing[0].id;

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

  return newUser.id;
}

async function ensureAffiliation(
  db: Database,
  userId: string,
  instId: string,
  cohortId: string | null,
  persona: MockPersona
) {
  const existing = await db
    .select()
    .from(affiliations)
    .where(eq(affiliations.userId, userId))
    .limit(1);

  if (existing[0]) return existing[0].id;

  const [newAff] = await db
    .insert(affiliations)
    .values({
      id: `aff-${persona.id}`,
      userId,
      institutionId: instId,
      cohortId,
      email: persona.email,
      role: persona.role,
      isActive: true,
    })
    .returning();

  return newAff.id;
}

async function syncPersonaToDatabase(db: Database, persona: MockPersona) {
  try {
    const inst = await ensureInstitution(db);
    const cohortId = await ensureCohort(db, inst.id, persona.cohortId);
    const userId = await ensureUser(db, persona);
    const activeAffiliationId = await ensureAffiliation(
      db,
      userId,
      inst.id,
      cohortId,
      persona
    );
    return { userId, activeAffiliationId };
  } catch (dbErr) {
    console.warn("Dev persona DB sync skipped:", dbErr);
    return { userId: persona.id, activeAffiliationId: null };
  }
}

async function extractPersonaKey(request: Request): Promise<string> {
  const url = new URL(request.url);
  const queryKey = url.searchParams.get("personaKey");
  if (queryKey) {
    return queryKey;
  }

  if (request.method === "POST") {
    try {
      const cloned = request.clone();
      const formData = await cloned.formData();
      const formKey = formData.get("personaKey");
      if (formKey) return String(formKey);
    } catch {
      try {
        const formData = await request.formData();
        const formKey = formData.get("personaKey");
        if (formKey) return String(formKey);
      } catch (err) {
        console.warn("Could not parse dev login formData:", err);
      }
    }
  }

  return "student";
}

async function handleDevLogin(request: Request, context: unknown) {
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

  const personaKey = await extractPersonaKey(request);
  const persona = personaKey === "admin" ? MOCK_ADMIN_PERSONA : MOCK_STUDENT_PERSONA;

  let finalUserId = persona.id;
  let activeAffiliationId: string | null = null;

  if (db) {
    const syncResult = await syncPersonaToDatabase(db, persona);
    finalUserId = syncResult.userId;
    activeAffiliationId = syncResult.activeAffiliationId;
  }

  // 2. Create signed session cookie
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

export async function action({ request, context }: Route.ActionArgs) {
  return handleDevLogin(request, context);
}

export async function loader({ request, context }: Route.LoaderArgs) {
  return handleDevLogin(request, context);
}
