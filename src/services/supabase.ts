import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

const CLOUDFLARE_API_BASE = 'https://a-cura.onur-nice.workers.dev/api/data';

const hasSupabaseEnv = Boolean(supabaseUrl && supabaseAnonKey);
export const isSupabaseConfigured = true; // Immer online via Cloudflare KV (oder Supabase falls Env gesetzt)

export const supabase: SupabaseClient | null = hasSupabaseEnv
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export async function fetchCollectionFromSupabase<T extends { id: string }>(
  tableName: string
): Promise<T[] | null> {
  if (supabase) {
    const { data, error } = await supabase.from(tableName).select('data');
    if (error || !data) return null;
    return data.map(row => row.data as T);
  }

  try {
    const res = await fetch(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, {
      cache: 'no-store'
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T[] | null };
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return null;
  }
}

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error';

let pendingSyncCount = 0;
let lastSyncStatus: SyncStatus = 'idle';
const statusListeners = new Set<(status: SyncStatus, pending: number) => void>();
let savedResetTimer: number | undefined;
const writeQueues = new Map<string, Promise<unknown>>();
const recentlyDeleted = new Map<string, Map<string, number>>();
const DELETE_TOMBSTONE_TTL_MS = 60_000;

function pruneDeleted(tableName: string): Map<string, number> {
  const now = Date.now();
  let map = recentlyDeleted.get(tableName);
  if (!map) {
    map = new Map<string, number>();
    recentlyDeleted.set(tableName, map);
  }
  for (const [id, ts] of map) {
    if (now - ts > DELETE_TOMBSTONE_TTL_MS) map.delete(id);
  }
  return map;
}

function enqueueWrite<R>(tableName: string, task: () => Promise<R>): Promise<R> {
  const prev = writeQueues.get(tableName) ?? Promise.resolve();
  const next = prev.catch(() => undefined).then(task);
  writeQueues.set(
    tableName,
    next.finally(() => {
      if (writeQueues.get(tableName) === next) writeQueues.delete(tableName);
    })
  );
  return next;
}

function emitSyncStatus(status: SyncStatus) {
  lastSyncStatus = status;
  statusListeners.forEach(fn => fn(status, pendingSyncCount));
}

function markSyncFinished(succeeded: boolean) {
  pendingSyncCount = Math.max(0, pendingSyncCount - 1);
  if (!succeeded) {
    emitSyncStatus('error');
    return;
  }
  if (pendingSyncCount === 0) {
    emitSyncStatus('saved');
    savedResetTimer = window.setTimeout(() => {
      if (pendingSyncCount === 0 && lastSyncStatus === 'saved') emitSyncStatus('idle');
    }, 2500);
  }
}

async function postWithRetry(url: string, body: string, keepalive = false): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        ...(keepalive ? { keepalive: true } : {})
      });
      if (res.ok) return true;
    } catch {
      // retry once below
    }
    if (attempt === 0) await new Promise(r => window.setTimeout(r, 400));
  }
  return false;
}

export function getPendingSyncCount(): number {
  return pendingSyncCount;
}

export function subscribeSyncStatus(fn: (status: SyncStatus, pending: number) => void): () => void {
  statusListeners.add(fn);
  fn(lastSyncStatus, pendingSyncCount);
  return () => {
    statusListeners.delete(fn);
  };
}

export async function syncCollectionToSupabase<T extends { id: string }>(
  tableName: string,
  items: T[]
): Promise<boolean> {
  pendingSyncCount += 1;
  if (savedResetTimer) window.clearTimeout(savedResetTimer);
  emitSyncStatus('saving');

  let ok = false;
  try {
    ok = await enqueueWrite(tableName, async () => {
      const deletedMap = pruneDeleted(tableName);
      const filteredItems = deletedMap.size > 0 ? items.filter(item => !deletedMap.has(String(item.id))) : items;

      if (supabase) {
        if (filteredItems.length === 0) return true;
        const rows = filteredItems.map(item => ({
          id: item.id,
          data: item,
          updated_at: new Date().toISOString()
        }));
        const { error } = await supabase.from(tableName).upsert(rows, { onConflict: 'id' });
        if (error) throw error;
        return true;
      }

      if (filteredItems.length === 0 && items.length > 0) return true;
      const body = JSON.stringify({ data: filteredItems, mode: 'merge' });
      return postWithRetry(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, body);
    });
    return ok;
  } catch {
    ok = false;
    return false;
  } finally {
    markSyncFinished(ok);
  }
}

export async function deleteIdsFromSupabase(tableName: string, ids: string[]): Promise<boolean> {
  if (ids.length === 0) return true;
  const deletedMap = pruneDeleted(tableName);
  const now = Date.now();
  for (const id of ids) deletedMap.set(String(id), now);

  pendingSyncCount += 1;
  if (savedResetTimer) window.clearTimeout(savedResetTimer);
  emitSyncStatus('saving');

  let ok = false;
  try {
    if (supabase) {
      const { error } = await supabase.from(tableName).delete().in('id', ids);
      if (error) throw error;
      ok = true;
      return true;
    }

    const body = JSON.stringify({ action: 'delete', ids });
    ok = await postWithRetry(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, body, true);
    return ok;
  } catch {
    ok = false;
    return false;
  } finally {
    markSyncFinished(ok);
  }
}
