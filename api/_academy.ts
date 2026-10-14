// IT-Techniker Akademie: server-side access check (underscore file → no Vercel route).
// 1) Supabase access token (Authorization: Bearer …) is verified by Supabase Auth (/auth/v1/user).
// 2) Membership is read from public.academy_members WITH THE USER'S TOKEN, so Postgres RLS decides:
//    a user only ever sees their own membership row; rows are added by the owner in the SQL editor.
// No service-role key is used anywhere.
import { createHash } from 'node:crypto';

/* eslint-disable @typescript-eslint/no-explicit-any */

export function supabaseServerEnv(env: NodeJS.ProcessEnv = process.env): { url: string; anon: string } | null {
  const url = env.SUPABASE_URL || env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || '';
  const anon =
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    '';
  return url && anon ? { url: url.replace(/\/+$/, ''), anon } : null;
}

export function bearer(req: any): string {
  const h = String(req.headers?.authorization ?? req.headers?.Authorization ?? '');
  const m = h.match(/^Bearer\s+([A-Za-z0-9._-]{20,4096})$/);
  return m ? m[1] : '';
}

export type MemberCheck = { ok: true; userId: string } | { ok: false; status: 401 | 403 | 503 };

const cache = new Map<string, { at: number; userId: string }>();
const CACHE_MS = 5 * 60_000;

export function resetMemberCache(): void {
  cache.clear();
}

export async function verifyMember(req: any, env: NodeJS.ProcessEnv = process.env, now = Date.now()): Promise<MemberCheck> {
  const sb = supabaseServerEnv(env);
  if (!sb) return { ok: false, status: 503 };
  const token = bearer(req);
  if (!token) return { ok: false, status: 401 };
  const key = createHash('sha256').update(token).digest('hex');
  const hit = cache.get(key);
  if (hit && now - hit.at < CACHE_MS) return { ok: true, userId: hit.userId };

  const headers = { apikey: sb.anon, Authorization: `Bearer ${token}` };
  let userId = '';
  try {
    const u = await fetch(`${sb.url}/auth/v1/user`, { headers });
    if (!u.ok) return { ok: false, status: 401 };
    const user: any = await u.json();
    userId = typeof user?.id === 'string' ? user.id : '';
  } catch {
    return { ok: false, status: 503 };
  }
  if (!/^[0-9a-f-]{36}$/i.test(userId)) return { ok: false, status: 401 };

  try {
    const r = await fetch(`${sb.url}/rest/v1/academy_members?select=user_id&user_id=eq.${userId}`, {
      headers: { ...headers, Accept: 'application/json' },
    });
    // Missing table (migration not run) or any error → no access.
    if (!r.ok) return { ok: false, status: 403 };
    const rows: any = await r.json();
    if (!Array.isArray(rows) || !rows.some((x) => x?.user_id === userId)) return { ok: false, status: 403 };
  } catch {
    return { ok: false, status: 503 };
  }
  if (cache.size > 200) cache.clear();
  cache.set(key, { at: now, userId });
  return { ok: true, userId };
}
