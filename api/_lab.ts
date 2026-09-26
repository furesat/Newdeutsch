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

/** Çerezdeki token, ortamdaki koddan türetilenle eşleşiyor mu. Kod ayarlı değilse false. */
export function isAuthorized(req: any, env: NodeJS.ProcessEnv = process.env): boolean {
  const code = env.LAB_ACCESS_CODE;
  if (!code) return false;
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

export function dailyLimit(env: NodeJS.ProcessEnv = process.env): number {
  const n = Number(env.LAB_DAILY_AI_CALLS);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 60;
}
