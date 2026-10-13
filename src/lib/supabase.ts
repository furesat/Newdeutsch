import type { SupabaseClient } from '@supabase/supabase-js';

// Injected by Vite `define` at build time (see vite.config.ts). Falls back to
// empty strings so the app runs fine with no Supabase configured.
declare const __SUPABASE_URL__: string;
declare const __SUPABASE_ANON_KEY__: string;

const url = typeof __SUPABASE_URL__ !== 'undefined' ? __SUPABASE_URL__ : '';
const anonKey = typeof __SUPABASE_ANON_KEY__ !== 'undefined' ? __SUPABASE_ANON_KEY__ : '';

export const supabaseEnabled = Boolean(url && anonKey);

let client: Promise<SupabaseClient> | null = null;

// İstemci paketi yalnızca senkron gerçekten çalışınca yüklenir (giriş paketini küçük tutar).
export function getSupabase(): Promise<SupabaseClient | null> {
  if (!supabaseEnabled) return Promise.resolve(null);
  // Oturum tarayıcıda saklanır ve yenilenir (src/lib/auth.ts); OAuth/e-posta onay dönüşü URL'den okunur.
  client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(url, anonKey, {
      // experimental.passkey: enables signInWithPasskey / registerPasskey (shown only when VITE_AUTH_PROVIDERS lists passkey).
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', experimental: { passkey: true } },
    }),
  );
  return client;
}
