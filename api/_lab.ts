// Speaking Lab sunucu yardımcıları (alt çizgili dosya Vercel'de uç nokta olmaz).
// Erişim: LAB_ACCESS_CODE → /api/lab-auth ile doğrulanır, HttpOnly çerezde yalnızca
// HMAC türevi tutulur (kodun kendisi değil). Audio etiketi başlık gönderemediği için
// çerez /api/tts isteklerini de otomatik korur.
import { createHmac, timingSafeEqual } from 'node:crypto';

/* eslint-disable @typescript-eslint/no-explicit-any */

export const ACCESS_COOKIE = 'lab_access';
const COOKIE_MAX_AGE_S = 180 * 86_400;

export function accessToken(code: string): string {
  return createHmac('sha256', code).update('deutschweg-lab-v1').digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of (header ?? '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function accessConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return !!env.LAB_ACCESS_CODE;
}

/**
 * Çerezdeki token, ortamdaki koddan türetilenle eşleşiyor mu.
 * LAB_ACCESS_CODE ayarlı değilse açık mod: herkes yetkili (kişisel kullanım; günlük AI/canlı kotaları yine geçerli).
 * Uygulama herkese açılınca LAB_ACCESS_CODE tekrar ayarlanmalı.
 */
export function isAuthorized(req: any, env: NodeJS.ProcessEnv = process.env): boolean {
  const code = env.LAB_ACCESS_CODE;
  if (!code) return true;
  const token = parseCookies(req.headers?.cookie)[ACCESS_COOKIE];
  return !!token && safeEqual(token, accessToken(code));
}

export function accessCookie(code: string): string {
  return `${ACCESS_COOKIE}=${accessToken(code)}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${COOKIE_MAX_AGE_S}`;
}

export function clearedCookie(): string {
  return `${ACCESS_COOKIE}=; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

// ── Günlük kota (en iyi çaba) ────────────────────────────────────────
// Sunucusuz örnekler arasında paylaşılmaz; asıl koruma erişim kodudur.
// Kesin bütçe sınırı Google AI Studio / Azure tarafında ayarlanmalı.
const usage = new Map<string, { day: string; count: number }>();

export function takeQuota(key: string, limit: number, now = new Date()): boolean {
  const day = now.toISOString().slice(0, 10);
  const u = usage.get(key);
  if (!u || u.day !== day) {
    usage.set(key, { day, count: 1 });
    return true;
  }
  if (u.count >= limit) return false;
  u.count += 1;
  return true;
}

export function resetQuota(): void {
  usage.clear();
}

/** Upstream failure → Vercel runtime log (status + short provider message; never keys or user text). */
export async function logUpstream(label: string, r: Response, detail = ''): Promise<void> {
  let msg = '';
  try {
    msg = (await r.text()).replace(/\s+/g, ' ').slice(0, 300);
  } catch {
    // body not readable
  }
  console.error(`[upstream] ${label} ${r.status}${detail ? ` (${detail})` : ''}: ${msg}`);
}

export function dailyLimit(env: NodeJS.ProcessEnv = process.env): number {
  const n = Number(env.LAB_DAILY_AI_CALLS);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 60;
}

// ── Gemini (ortak) ───────────────────────────────────────────────────
export type GeminiPart = { text: string } | { inline_data: { mime_type: string; data: string } };

/** generateContent çağrısı; JSON metnini döner. Anahtar yalnızca başlıkta. */
export async function callGeminiJson(
  key: string,
  model: string,
  parts: GeminiPart[],
): Promise<{ ok: true; json: unknown } | { ok: false; status: number }> {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
    }),
  });
  if (!r.ok) {
    await logUpstream('gemini generateContent', r, model);
    return { ok: false, status: r.status };
  }
  const data: any = await r.json();
  const text: string = data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text ?? '').join('') ?? '';
  try {
    return { ok: true, json: JSON.parse(text) };
  } catch {
    return { ok: true, json: null };
  }
}

export function safeJson(s: string): any {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

export const MAX_AUDIO_B64 = 4_000_000; // Vercel gövde sınırının altında (~3 MB ses)
export const AUDIO_TYPES = /^audio\/(webm|mp4|ogg|mpeg|wav|x-wav|aac)(;.*)?$/;
