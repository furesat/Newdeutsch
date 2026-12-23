// Personel bölümü (/eder): özel bağlantı. Bağlantıdaki anahtar repoda yoktur, yalnızca SHA-256 özeti durur.
// Yeni bağlantı = yeni özet; eski özetle açılmış cihazlar o anda kapanır (docs/EDER_TEAM.md).
// Bu bir "kapı"dır, sır saklama değildir: içerik uygulama paketindedir ve yalnızca herkese açık otel bilgisi taşır.
import { useSyncExternalStore } from 'react';
import { isTeamModuleId } from '@/content/team';
import { useStore } from '@/store/useStore';
import type { TeamMembership } from '@/types/progress';

export const TEAM_KEY_HASH = '9819c61af0be492191710d2f77a50560a6f5fb78e4fde6bcbe88ec7085e1ec6a';
const STORE = 'deutschweg:team';
const PENDING = 'deutschweg:team-join';
const TAG = `eder:${TEAM_KEY_HASH.slice(0, 12)}`;
export const TEAM_HOME = '/eder';

export type Department = TeamMembership['dept'];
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

const isMember = (team: TeamMembership | undefined) => team?.tag === TAG;

/** Bağlantı bu cihazda açıldıysa ya da hesabın profili zaten ekipteyse (yeni telefonda yalnız giriş yeter). */
export const hasTeamAccess = (): boolean => read(STORE) === TAG || isMember(useStore.getState().settings.team);

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

export function useTeamAccess(): boolean {
  const device = useSyncExternalStore(subscribe, () => read(STORE) === TAG, () => false);
  const account = useStore((st) => isMember(st.settings.team));
  return device || account;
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

/** Etkin profilin ekip kaydı (bölüm, başlangıç düzeyi); kurulum yapılmadıysa ya da bağlantı değiştiyse yok. */
export function useMembership(): TeamMembership | undefined {
  return useStore((st) => (isMember(st.settings.team) ? st.settings.team : undefined));
}
export function saveMembership(dept: Department, basics: boolean): void {
  useStore.getState().setSettings({ team: { tag: TAG, dept, basics } });
}

/** Giriş başka sayfaya (Google, e-posta) götürür ve /app'e döner: bu işaretle personel yine /eder'e gelir. */
export const pendingJoin = {
  set(): void {
    try {
      sessionStorage.setItem(PENDING, '1');
    } catch {
      /* özel mod */
    }
  },
  has(): boolean {
    try {
      return sessionStorage.getItem(PENDING) === '1';
    } catch {
      return false;
    }
  },
  clear(): void {
    try {
      sessionStorage.removeItem(PENDING);
    } catch {
      /* özel mod */
    }
  },
};

/** Yalnızca personel bağlantısıyla açılan adresler. */
export function isTeamPath(pathname: string): boolean {
  if (/^\/eder(\/|$)/.test(pathname)) return true;
  const m = /^\/(?:module|lesson)\/([^/]+)/.exec(pathname);
  return !!m && isTeamModuleId(decodeURIComponent(m[1]));
}
