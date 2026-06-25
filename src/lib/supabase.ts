import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Injected by Vite `define` at build time (see vite.config.ts). Falls back to
// empty strings so the app runs fine with no Supabase configured.
declare const __SUPABASE_URL__: string;
declare const __SUPABASE_ANON_KEY__: string;

const url = typeof __SUPABASE_URL__ !== 'undefined' ? __SUPABASE_URL__ : '';
const anonKey = typeof __SUPABASE_ANON_KEY__ !== 'undefined' ? __SUPABASE_ANON_KEY__ : '';

export const supabaseEnabled = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!supabaseEnabled) return null;
  if (!client) {
    // No auth yet: anonymous access keyed by a random device id (see sync.ts).
    client = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
