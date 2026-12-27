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
    return Array.isArray(json.data) ? json.data : null;
  } catch {
    return null;
  }
}

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error';

let pendingSyncCount = 0;
let lastSyncStatus: SyncStatus = 'idle';
const statusListeners = new Set<(status: SyncStatus, pending: number) => void>();
let savedResetTimer: number | undefined;

function emitSyncStatus(status: SyncStatus) {
  lastSyncStatus = status;
  statusListeners.forEach(fn => fn(status, pendingSyncCount));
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

  try {
    if (supabase) {
      if (items.length === 0) return true;
      const rows = items.map(item => ({
        id: item.id,
        data: item,
        updated_at: new Date().toISOString()
      }));
      const { error } = await supabase.from(tableName).upsert(rows, { onConflict: 'id' });
      if (error) throw error;
      return true;
    }

    const body = JSON.stringify({ data: items, mode: 'merge' });
    let ok = false;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body
        });
        if (res.ok) {
          ok = true;
          break;
        }
      } catch {
        // retry once below
      }
      if (attempt === 0) await new Promise(r => window.setTimeout(r, 400));
    }
    if (!ok) {
      emitSyncStatus('error');
      return false;
    }
    return true;
  } catch {
    emitSyncStatus('error');
    return false;
  } finally {
    pendingSyncCount = Math.max(0, pendingSyncCount - 1);
    if (pendingSyncCount === 0 && lastSyncStatus !== 'error') {
      emitSyncStatus('saved');
      savedResetTimer = window.setTimeout(() => {
        if (pendingSyncCount === 0 && lastSyncStatus === 'saved') emitSyncStatus('idle');
      }, 2500);
    }
  }
}

export async function deleteIdsFromSupabase(tableName: string, ids: string[]): Promise<boolean> {
  if (ids.length === 0) return true;
  pendingSyncCount += 1;
  if (savedResetTimer) window.clearTimeout(savedResetTimer);
  emitSyncStatus('saving');

  try {
    if (supabase) {
      const { error } = await supabase.from(tableName).delete().in('id', ids);
      if (error) throw error;
      return true;
    }

    const res = await fetch(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', ids })
    });
    if (!res.ok) {
      emitSyncStatus('error');
      return false;
    }
    return true;
  } catch {
    emitSyncStatus('error');
    return false;
  } finally {
    pendingSyncCount = Math.max(0, pendingSyncCount - 1);
    if (pendingSyncCount === 0 && lastSyncStatus !== 'error') {
      emitSyncStatus('saved');
      savedResetTimer = window.setTimeout(() => {
        if (pendingSyncCount === 0 && lastSyncStatus === 'saved') emitSyncStatus('idle');
      }, 2500);
    }
  }
}
