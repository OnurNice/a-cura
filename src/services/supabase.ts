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

export async function syncCollectionToSupabase<T extends { id: string }>(
  tableName: string,
  items: T[]
): Promise<void> {
  if (supabase) {
    if (items.length === 0) return;
    const rows = items.map(item => ({
      id: item.id,
      data: item,
      updated_at: new Date().toISOString()
    }));
    await supabase.from(tableName).upsert(rows, { onConflict: 'id' });
    return;
  }

  try {
    await fetch(`${CLOUDFLARE_API_BASE}/${encodeURIComponent(tableName)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: items })
    });
  } catch {
    // Fallback remains safely stored in localStorage
  }
}
