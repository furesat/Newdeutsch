// Kalıcı, kullanıcı başına AI kotası (audit P0-03). Girişli kullanıcıda Supabase RPC
// take_ai_quota (migration 0005) KULLANICININ KENDİ token'ıyla çağrılır: kullanıcı başına günlük
// sınır + tüm kullanıcılar için günlük toplam sınır, serverless örnekleri arasında ortak.
// RPC yoksa / ulaşılamazsa eski örnek-içi sınıra (takeQuota) düşülür. Servis anahtarı yok.
import { takeQuota } from './_lab.js';
import { bearer, supabaseServerEnv } from './_academy.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

export function userDailyLimit(env: NodeJS.ProcessEnv = process.env): number {
  const n = Number(env.LAB_USER_DAILY_AI_CALLS);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 20;
}

export async function takeSharedQuota(
  req: any,
  action: string,
  globalLimit: number,
  env: NodeJS.ProcessEnv = process.env,
  fetchImpl: typeof fetch = fetch,
  userLimit: number = userDailyLimit(env),
): Promise<boolean> {
  const token = bearer(req);
  const sb = supabaseServerEnv(env);
  if (token && sb) {
    try {
      const r = await fetchImpl(`${sb.url}/rest/v1/rpc/take_ai_quota`, {
        method: 'POST',
        headers: { apikey: sb.anon, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ p_action: action, p_limit: Math.min(userLimit, globalLimit), p_global_limit: globalLimit }),
      });
      if (r.ok) return (await r.json()) === true;
      // 404 = function not deployed yet; anything else → old cap below (never fail open without a cap).
    } catch {
      // network: old cap below
    }
  }
  return takeQuota(action, globalLimit);
}
