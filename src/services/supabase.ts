import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export async function fetchCollectionFromSupabase<T extends { id: string }>(
  tableName: string
): Promise<T[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from(tableName).select('data');
  if (error || !data) return null;
  return data.map(row => row.data as T);
}

export async function syncCollectionToSupabase<T extends { id: string }>(
  tableName: string,
  items: T[]
): Promise<void> {
  if (!supabase || items.length === 0) return;
  const rows = items.map(item => ({
    id: item.id,
    data: item,
    updated_at: new Date().toISOString()
  }));
  await supabase.from(tableName).upsert(rows, { onConflict: 'id' });
}
