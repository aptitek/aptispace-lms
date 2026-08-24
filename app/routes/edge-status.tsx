import type { Route } from "./+types/edge-status";
import type { R2Bucket, R2Object } from "@cloudflare/workers-types";
import { Form } from "react-router";
import { getDb, users, type Database } from "~/db";
import { uploadToR2, listFromR2 } from "~/storage/r2.server";

async function handleSeedD1(db: Database) {
  try {
    const id = `user-${Date.now()}`;
    await db.insert(users).values({
      id,
      email: `test-${Date.now()}@aptispace.com`,
      name: `Test User ${new Date().toLocaleTimeString()}`,
      role: "student",
    });
    return { success: true, message: `D1: Created user ${id}` };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
}

async function handleTestR2(storage: R2Bucket) {
  try {
    const key = `notes/test-${Date.now()}.txt`;
    const content = `Hello Cloudflare R2! Written at ${new Date().toISOString()}`;
    await uploadToR2(storage, key, content, { contentType: "text/plain" });
    return { success: true, message: `R2: Uploaded ${key}` };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function loader({ context }: Route.LoaderArgs) {
  const env = (context as any).cloudflare?.env as Env | undefined;
  const db = ((context as any).db as Database | undefined) ?? (env?.DB ? getDb(env.DB) : undefined);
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
    r2: { status: r2Status, filesCount: r2FilesCount, files: r2FileKeys, error: r2Error },
    timestamp: new Date().toISOString(),
  };
}

export async function action({ request, context }: Route.ActionArgs) {
  const env = (context as any).cloudflare?.env as Env | undefined;
  const db = ((context as any).db as Database | undefined) ?? (env?.DB ? getDb(env.DB) : undefined);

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

export default function EdgeStatus({ loaderData, actionData }: Route.ComponentProps) {
  const { isCloudflare, d1, r2, timestamp } = loaderData;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 sm:p-12 text-gray-900 dark:text-gray-100 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b border-gray-200 dark:border-gray-800 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Cloudflare Edge & Bindings Diagnostic</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Vérification en direct du runtime Edge, de Cloudflare D1 et du stockage R2
              </p>
            </div>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                isCloudflare
                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
              }`}
            >
              {isCloudflare ? "Cloudflare Edge Active" : "Node / Standard Mode"}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-2">Dernière vérification : {timestamp}</p>
        </header>

        {actionData && (
          <div
            className={`p-4 rounded-xl text-sm font-medium border ${
              actionData.success
                ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-950/40 dark:border-green-800 dark:text-green-300"
                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-950/40 dark:border-red-800 dark:text-red-300"
            }`}
          >
            {actionData.success ? actionData.message : `Erreur : ${actionData.error}`}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* D1 Section */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-orange-500" />
                Cloudflare D1 (SQLite)
              </h2>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  d1.status === "connected"
                    ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                    : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                {d1.status}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>
                Utilisateurs en base : <span className="font-bold text-gray-900 dark:text-white">{d1.userCount}</span>
              </p>
              {d1.error && <p className="text-xs text-red-500 font-mono break-all">{d1.error}</p>}
            </div>

            <Form method="post">
              <input type="hidden" name="intent" value="seed-d1" />
              <button
                type="submit"
                disabled={d1.status !== "connected"}
                className="w-full py-2 px-4 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium text-sm transition-colors disabled:opacity-50 cursor-pointer"
              >
                Ajouter un utilisateur test D1
              </button>
            </Form>
          </div>

          {/* R2 Section */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-blue-500" />
                Cloudflare R2 (Object Storage)
              </h2>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  r2.status === "connected"
                    ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                    : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                {r2.status}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>
                Fichiers dans le bucket : <span className="font-bold text-gray-900 dark:text-white">{r2.filesCount}</span>
              </p>
              {r2.files.length > 0 && (
                <ul className="text-xs font-mono space-y-1 bg-gray-50 dark:bg-gray-950 p-2 rounded">
                  {r2.files.map((file) => (
                    <li key={file} className="truncate">
                      📄 {file}
                    </li>
                  ))}
                </ul>
              )}
              {r2.error && <p className="text-xs text-red-500 font-mono break-all">{r2.error}</p>}
            </div>

            <Form method="post">
              <input type="hidden" name="intent" value="test-r2" />
              <button
                type="submit"
                disabled={r2.status !== "connected"}
                className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors disabled:opacity-50 cursor-pointer"
              >
                Téléverser un fichier test R2
              </button>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
