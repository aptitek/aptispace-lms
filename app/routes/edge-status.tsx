import type { Route } from "./+types/edge-status";
import type { R2Bucket, R2Object } from "@cloudflare/workers-types";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { Form } from "react-router";
import { Icon } from "~/components/atoms/Icon";
import { getDb, users, type Database } from "~/db";
import { uploadToR2, listFromR2 } from "~/storage/r2.server";
import { requireUser, getAppContext } from "~/lib/auth.server";

async function handleSeedD1(db: Database) {
  try {
    const id = `user-${Date.now()}`;
    await db.insert(users).values({
      id,
      firstName: "Test",
      lastName: `User ${Date.now()}`,
      displayName: `Test User ${new Date().toLocaleTimeString()}`,
      githubId: `gh-${Date.now()}`,
    });
    return { success: true, message: id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

async function handleTestR2(storage: R2Bucket) {
  try {
    const key = `notes/test-${Date.now()}.txt`;
    const content = `Hello Cloudflare R2! Written at ${new Date().toISOString()}`;
    await uploadToR2(storage, key, content, { contentType: "text/plain" });
    return { success: true, message: key };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function loader({ request, context }: Route.LoaderArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env || (context as any).cloudflare?.env;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  // Enforce authentication: returns 403 when logged out
  await requireUser(request, sessionSecret);

  const db =
    appContext.db ??
    ((context as any).db as Database | undefined) ??
    (env?.DB ? getDb(env.DB) : undefined);
  const isCloudflare = Boolean(env);

  let d1Status = "unavailable";
  let d1UserCount = 0;
  let d1Error: string | null = null;

  if (db) {
    try {
      const allUsers = await db.select().from(users);
      d1Status = "connected";
      d1UserCount = allUsers.length;
    } catch (err) {
      d1Status = "error";
      d1Error = err instanceof Error ? err.message : String(err);
    }
  }

  let r2Status = "unavailable";
  let r2FilesCount = 0;
  let r2FileKeys: string[] = [];
  let r2Error: string | null = null;

  if (env?.STORAGE) {
    try {
      const listing = await listFromR2(env.STORAGE, { limit: 10 });
      r2Status = "connected";
      r2FilesCount = listing.objects.length;
      r2FileKeys = listing.objects.map((obj: R2Object) => obj.key);
    } catch (err) {
      r2Status = "error";
      r2Error = err instanceof Error ? err.message : String(err);
    }
  }

  return {
    isCloudflare,
    d1: { status: d1Status, userCount: d1UserCount, error: d1Error },
    r2: {
      status: r2Status,
      filesCount: r2FilesCount,
      files: r2FileKeys,
      error: r2Error,
    },
    timestamp: new Date().toISOString(),
  };
}

export async function action({ request, context }: Route.ActionArgs) {
  const appContext = getAppContext(context);
  const env = appContext.cloudflare?.env || (context as any).cloudflare?.env;
  const sessionSecret = env?.SESSION_SECRET || process.env.SESSION_SECRET || "";

  // Enforce authentication: returns 403 when logged out
  await requireUser(request, sessionSecret);

  const db =
    appContext.db ??
    ((context as any).db as Database | undefined) ??
    (env?.DB ? getDb(env.DB) : undefined);

  if (!env && !db) {
    return { success: false, error: "Cloudflare environment not available" };
  }

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "seed-d1" && db) {
    return handleSeedD1(db);
  }

  if (intent === "test-r2" && env?.STORAGE) {
    return handleTestR2(env.STORAGE);
  }

  return { success: false, error: "Unknown intent" };
}

function getServiceStatusLabel(status: string, t: TFunction): string {
  if (status === "connected") {
    return t("edgeStatus.connected");
  }
  if (status === "error") {
    return t("edgeStatus.errorStatus");
  }
  return t("edgeStatus.unavailable");
}

function getActionFeedbackMessage(
  actionData:
    { success: boolean; message?: string; error?: string } | undefined,
  t: TFunction,
): string | null {
  if (!actionData) {
    return null;
  }
  if (actionData.success) {
    if (actionData.message?.startsWith("user-")) {
      return t("edgeStatus.d1Created", { id: actionData.message });
    }
    return t("edgeStatus.r2Uploaded", { key: actionData.message || "" });
  }
  return `${t("edgeStatus.errorPrefix")} ${actionData.error}`;
}

export default function EdgeStatus({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  const { t } = useTranslation();
  const { isCloudflare, d1, r2, timestamp } = loaderData;

  const d1StatusText = getServiceStatusLabel(d1.status, t);
  const r2StatusText = getServiceStatusLabel(r2.status, t);
  const actionFeedback = getActionFeedbackMessage(actionData, t);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 p-6 sm:p-12 text-neutral-900 dark:text-neutral-100 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b border-neutral-200 dark:border-neutral-800 pb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {t("edgeStatus.title")}
              </h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                {t("edgeStatus.description")}
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${
                isCloudflare
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-300 dark:border-amber-800"
              }`}
            >
              {isCloudflare ? (
                <Icon name="Activity" size="sm" />
              ) : (
                <Icon name="Server" size="sm" />
              )}
              {isCloudflare
                ? t("edgeStatus.edgeActive")
                : t("edgeStatus.standardMode")}
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-2">
            {t("edgeStatus.lastCheck")} {timestamp}
          </p>
        </header>

        {actionFeedback && (
          <div
            className={`p-4 rounded-xl text-sm font-medium border flex items-center gap-2 ${
              actionData?.success
                ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                : "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300"
            }`}
          >
            {actionData?.success ? (
              <Icon name="CheckCircle2" size="md" />
            ) : (
              <Icon name="AlertTriangle" size="md" />
            )}
            <span>{actionFeedback}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m3-shared-axis-y">
          {/* D1 Section */}
          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4 transition-all duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Icon name="Database" size="lg" />
                {t("edgeStatus.d1Title")}
              </h2>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  d1.status === "connected"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                    : "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700"
                }`}
              >
                {d1StatusText}
              </span>
            </div>

            <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <p>
                {t("edgeStatus.d1Users")}{" "}
                <span className="font-bold text-neutral-900 dark:text-neutral-50">
                  {d1.userCount}
                </span>
              </p>
              {d1.error && (
                <p className="text-xs text-rose-500 font-mono break-all">
                  {d1.error}
                </p>
              )}
            </div>

            <Form method="post">
              <input type="hidden" name="intent" value="seed-d1" />
              <button
                type="submit"
                disabled={d1.status !== "connected"}
                className="w-full py-2 px-4 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm m3-state-layer transition-all disabled:opacity-50 cursor-pointer"
              >
                {t("edgeStatus.d1SeedBtn")}
              </button>
            </Form>
          </div>

          {/* R2 Section */}
          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4 transition-all duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                <Icon name="HardDrive" size="lg" />
                {t("edgeStatus.r2Title")}
              </h2>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  r2.status === "connected"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                    : "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700"
                }`}
              >
                {r2StatusText}
              </span>
            </div>

            <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <p>
                {t("edgeStatus.r2Files")}{" "}
                <span className="font-bold text-neutral-900 dark:text-neutral-50">
                  {r2.filesCount}
                </span>
              </p>
              {r2.files.length > 0 && (
                <ul className="text-xs font-mono space-y-1 bg-neutral-50 dark:bg-neutral-950 p-2 rounded border border-neutral-200 dark:border-neutral-800">
                  {r2.files.map((file: string) => (
                    <li
                      key={file}
                      className="truncate flex items-center gap-1.5"
                    >
                      <Icon
                        name="FileText"
                        size="xs"
                        className="shrink-0 text-cyan-500"
                      />
                      <span>{file}</span>
                    </li>
                  ))}
                </ul>
              )}
              {r2.error && (
                <p className="text-xs text-rose-500 font-mono break-all">
                  {r2.error}
                </p>
              )}
            </div>

            <Form method="post">
              <input type="hidden" name="intent" value="test-r2" />
              <button
                type="submit"
                disabled={r2.status !== "connected"}
                className="w-full py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-medium text-sm m3-state-layer transition-all disabled:opacity-50 cursor-pointer"
              >
                {t("edgeStatus.r2UploadBtn")}
              </button>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
