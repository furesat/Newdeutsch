// IT-Techniker Akademie — tiny access layer (kept separate so menus can check membership
// without loading the academy code). Every call carries the Supabase access token.
import { getSupabase } from '@/lib/supabase';

export type AcademyError = 'unauthorized' | 'forbidden' | 'not-configured' | 'quota' | 'too-large' | 'offline' | 'failed';

async function token(): Promise<string | null> {
  const sb = await getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  return data.session?.access_token ?? null;
}

export async function call<T>(action: string, body: Record<string, unknown> = {}): Promise<T | AcademyError> {
  const t = await token();
  if (!t) return 'unauthorized';
  let r: Response;
  try {
    r = await fetch('/api/academy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify({ action, ...body }),
    });
  } catch {
    return 'offline';
  }
  if (r.status === 401) return 'unauthorized';
  if (r.status === 403) return 'forbidden';
  if (r.status === 503) return 'not-configured';
  if (r.status === 429) return 'quota';
  if (r.status === 413) return 'too-large';
  if (!r.ok) return 'failed';
  try {
    return (await r.json()) as T;
  } catch {
    return 'failed';
  }
}

export interface AcademyAccess {
  member: boolean;
  aiConfigured: boolean;
}

const accessCache = new Map<string, Promise<AcademyAccess>>();

/** Asks the server once per user and session. Any error → no access (nothing is shown). */
export function checkAccess(userId: string): Promise<AcademyAccess> {
  let p = accessCache.get(userId);
  if (!p) {
    p = call<AcademyAccess>('access').then((r) => (typeof r === 'string' ? { member: false, aiConfigured: false } : { member: r.member === true, aiConfigured: r.aiConfigured === true }));
    // Network errors should not be cached forever.
    p.then((a) => {
      if (!a.member) setTimeout(() => accessCache.delete(userId), 60_000);
    });
    accessCache.set(userId, p);
  }
  return p;
}

export function resetAccessCache(): void {
  accessCache.clear();
}

