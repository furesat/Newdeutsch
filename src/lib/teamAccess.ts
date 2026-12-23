// Personel bölümü (/eder): özel bağlantı. Bağlantıdaki anahtar repoda yoktur, yalnızca SHA-256 özeti durur.
// Yeni bağlantı = yeni özet; eski özetle açılmış cihazlar o anda kapanır (docs/EDER_TEAM.md).
// Bu bir "kapı"dır, sır saklama değildir: içerik uygulama paketindedir ve yalnızca herkese açık otel bilgisi taşır.
import { useSyncExternalStore } from 'react';
import { isTeamModuleId } from '@/content/team';

export const TEAM_KEY_HASH = '9819c61af0be492191710d2f77a50560a6f5fb78e4fde6bcbe88ec7085e1ec6a';
const STORE = 'deutschweg:team';
const DEPT = 'deutschweg:team-dept';
const TAG = `eder:${TEAM_KEY_HASH.slice(0, 12)}`;
export const TEAM_HOME = '/eder';

export type Department = 'reception' | 'housekeeping' | 'service' | 'kitchen' | 'family' | 'tech';
export const DEPARTMENTS: Department[] = ['reception', 'housekeeping', 'service', 'kitchen', 'family', 'tech'];

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let memory: string | null = null; // özel modda localStorage yoksa bu oturum için

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return key === STORE ? memory : null;
  }
}

function write(key: string, value: string): void {
  if (key === STORE) memory = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    /* özel mod: yalnızca bu oturum */
  }
  emit();
}

export const hasTeamAccess = (): boolean => read(STORE) === TAG;

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

export function useTeamAccess(): boolean {
  return useSyncExternalStore(subscribe, hasTeamAccess, () => false);
}

/** Bağlantının tamamı, "k=…" ya da yalnız anahtar yapıştırılabilir. */
export function keyFrom(input: string): string {
  const m = /[#?&]k=([a-z0-9]+)/i.exec(input);
  return (m ? m[1] : input).trim().toLowerCase();
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Anahtar doğruysa bu cihazda personel bölümünü açar. */
export async function joinTeam(input: string, hash = TEAM_KEY_HASH): Promise<boolean> {
  const key = keyFrom(input);
  if (!key) return false;
  try {
    if ((await sha256(key)) !== hash) return false;
  } catch {
    return false;
  }
  write(STORE, TAG);
  return true;
}

export function getDepartment(): Department | undefined {
  const v = read(DEPT) as Department | null;
  return v && DEPARTMENTS.includes(v) ? v : undefined;
}
export const setDepartment = (d: Department): void => write(DEPT, d);
export function useDepartment(): Department | undefined {
  return useSyncExternalStore(subscribe, getDepartment, () => undefined);
}

/** Yalnızca personel bağlantısıyla açılan adresler. */
export function isTeamPath(pathname: string): boolean {
  if (/^\/eder(\/|$)/.test(pathname)) return true;
  const m = /^\/(?:module|lesson)\/([^/]+)/.exec(pathname);
  return !!m && isTeamModuleId(decodeURIComponent(m[1]));
}

/** Hesapsız personel, misafirden farklı olarak bütün A1–B1 kursunu ve tekrar araçlarını kullanır.
 *  Yapay zekâ kotası harcayan sayfalar (Sprechen, C1 geri bildirimi, sınavlar) hesap ister. */
export function teamGuestCanOpen(pathname: string): boolean {
  return /^\/(eder|module|lesson|review|mistakes|artikel|unterwegs|dictionary|vocabulary|grammar|spiele)(\/|$)/.test(pathname);
}
