type LocalStoreName =
  | "route_cache"
  | "pending_mutations"
  | "telemetry_outbox";

const DB_NAME = "aptispace_local_v1";
const DB_VERSION = 1;
const ALL_STORES: readonly LocalStoreName[] = [
  "route_cache",
  "pending_mutations",
  "telemetry_outbox",
];

export interface LocalKvDriver {
  readonly memoryTables: Readonly<Record<LocalStoreName, Map<string, unknown>>>;
}

export function createMemoryKvDriver(): LocalKvDriver {
  return {
    memoryTables: {
      route_cache: new Map<string, unknown>(),
      pending_mutations: new Map<string, unknown>(),
      telemetry_outbox: new Map<string, unknown>(),
    },
  };
}

function hasNativeIndexedDb(): boolean {
  return typeof globalThis.indexedDB !== "undefined";
}

function openNativeDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = globalThis.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const store of ALL_STORES) {
        if (!db.objectStoreNames.contains(store)) {
          db.createObjectStore(store);
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("idb_open_failed"));
  });
}

async function executeNativeWriteTx(
  stores: readonly LocalStoreName[],
  mutate: (tx: IDBTransaction) => void,
): Promise<void> {
  if (!hasNativeIndexedDb()) return;
  try {
    const db = await openNativeDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([...stores], "readwrite");
      mutate(tx);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Keep L1 memory entry when browser restricts IndexedDB
  }
}

export async function kvGet<T>(
  driver: LocalKvDriver,
  store: LocalStoreName,
  key: string,
): Promise<T | null> {
  const memHit = driver.memoryTables[store].get(key);
  if (memHit !== undefined) {
    return memHit as T;
  }
  if (!hasNativeIndexedDb()) return null;

  try {
    const db = await openNativeDb();
    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(store, "readonly");
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => {
        const val = (req.result as T | undefined) ?? null;
        if (val !== null) {
          driver.memoryTables[store].set(key, val);
        }
        db.close();
        resolve(val);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

export async function kvPut<T>(
  driver: LocalKvDriver,
  store: LocalStoreName,
  key: string,
  value: T,
): Promise<void> {
  driver.memoryTables[store].set(key, value);
  await executeNativeWriteTx([store], (tx) => {
    tx.objectStore(store).put(value, key);
  });
}

export async function kvDelete(
  driver: LocalKvDriver,
  store: LocalStoreName,
  key: string,
): Promise<void> {
  driver.memoryTables[store].delete(key);
  await executeNativeWriteTx([store], (tx) => {
    tx.objectStore(store).delete(key);
  });
}

export async function kvListValues<T>(
  driver: LocalKvDriver,
  store: LocalStoreName,
): Promise<T[]> {
  if (hasNativeIndexedDb()) {
    try {
      const db = await openNativeDb();
      const loaded = await new Promise<T[]>((resolve) => {
        const tx = db.transaction(store, "readonly");
        const req = tx.objectStore(store).getAll();
        req.onsuccess = () => {
          db.close();
          resolve((req.result as T[]) ?? []);
        };
        req.onerror = () => {
          db.close();
          resolve([]);
        };
      });
      if (loaded.length > 0) return loaded;
    } catch {
      // Fallback to L1
    }
  }
  return [...driver.memoryTables[store].values()] as T[];
}

export async function kvClearAllStores(driver: LocalKvDriver): Promise<void> {
  for (const store of ALL_STORES) {
    driver.memoryTables[store].clear();
  }
  await executeNativeWriteTx(ALL_STORES, (tx) => {
    for (const store of ALL_STORES) {
      tx.objectStore(store).clear();
    }
  });
}
