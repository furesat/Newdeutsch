// Hesap bulut kaydı: girişli kullanıcının her profili Supabase'de `user_profile_state` tablosunda
// (user_id + profile_id, RLS: yalnız auth.uid() = user_id) saklanır. Yeni bir cihazda aynı e-postayla
// girince profil buradan geri gelir. Misafirler buluta hiç yazmaz. Tablo yoksa (SQL henüz çalıştırılmadı)
// 'missing' döner; veri cihazda kalır (açık eski cihaz tablolarına düşülmez, audit P0-02).
import { getSupabase, supabaseEnabled } from './supabase';
import {
  exportProfileSnapshot,
  getLocalUpdatedAt,
  importProfileSnapshot,
  loadSettings,
  type ProfileSnapshot,
} from './db';
import type { Profile } from '@/types/progress';

export const ACCOUNT_TABLE = 'user_profile_state';

export interface AccountCloudData {
  app: 'deutschweg-a1';
  kind: 'account-profile';
  version: 1;
  snapshot: ProfileSnapshot;
}

export interface AccountProfile {
  snapshot: ProfileSnapshot;
  updatedAt: number;
}

export type PullResult = AccountProfile[] | 'missing' | 'error';

function isMissingTable(error: unknown): boolean {
  const e = error as { message?: unknown; code?: unknown };
  const message = String(e?.message ?? '').toLowerCase();
  const code = String(e?.code ?? '');
  return code === '42P01' || code === 'PGRST205' || message.includes(ACCOUNT_TABLE);
}

/** Buluttan gelen veriyi doğrula: bozuk ya da başka uygulamanın satırı içeri alınmaz. */
export function snapshotFromRow(data: unknown, profileId: string): ProfileSnapshot | null {
  const d = data as Partial<AccountCloudData> | null;
  const snap = d?.snapshot;
  if (!d || d.app !== 'deutschweg-a1' || d.kind !== 'account-profile' || !snap) return null;
  if (!snap.profile || typeof snap.profile.id !== 'string' || snap.profile.id !== profileId) return null;
  if (typeof snap.profile.name !== 'string' || !snap.progress || typeof snap.progress !== 'object') return null;
  return { ...snap, cards: Array.isArray(snap.cards) ? snap.cards : [] };
}

export async function pullAccountProfiles(userId: string): Promise<PullResult> {
  if (!supabaseEnabled) return 'missing';
  try {
    const sb = await getSupabase();
    if (!sb) return 'missing';
    const { data, error } = await sb.from(ACCOUNT_TABLE).select('profile_id, data, updated_at').eq('user_id', userId);
    if (error) return isMissingTable(error) ? 'missing' : 'error';
    const out: AccountProfile[] = [];
    for (const row of (data ?? []) as { profile_id: string; data: unknown; updated_at: string }[]) {
      const snapshot = snapshotFromRow(row.data, row.profile_id);
      if (snapshot) out.push({ snapshot, updatedAt: new Date(row.updated_at).getTime() || 0 });
    }
    return out.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return 'error';
  }
}

export async function pushAccountProfile(userId: string, profile: Profile, updatedAt: string): Promise<'ok' | 'missing' | 'error'> {
  try {
    const sb = await getSupabase();
    if (!sb) return 'missing';
    const snapshot = await exportProfileSnapshot({ ...profile, ownerId: userId });
    const data: AccountCloudData = { app: 'deutschweg-a1', kind: 'account-profile', version: 1, snapshot };
    const { error } = await sb.from(ACCOUNT_TABLE).upsert(
      { user_id: userId, profile_id: profile.id, profile_name_snapshot: profile.name, data, updated_at: updatedAt },
      { onConflict: 'user_id,profile_id' },
    );
    if (error) return isMissingTable(error) ? 'missing' : 'error';
    return 'ok';
  } catch {
    return 'error';
  }
}

/** Etkin profil bu hesabınsa buluta yaz. Etkin profil hesabın değilse (geliştirici görünümü) yazılmaz. */
export async function pushActiveAccountProfile(userId: string, updatedAt: string): Promise<'ok' | 'skip' | 'missing' | 'error'> {
  const settings = await loadSettings();
  const active = settings.profiles.find((p) => p.id === settings.activeProfileId);
  if (!active || active.ownerId !== userId) return 'skip';
  return pushAccountProfile(userId, active, updatedAt);
}

/**
 * Buluttaki profilleri cihaza yazar: cihazda olmayanlar ve buluttaki daha yeni olanlar.
 * Yazılan profilleri (ownerId = userId) döndürür; listeye ekleme/etkin profil seçimi çağırana kalır.
 */
export async function importAccountProfiles(userId: string, remote: AccountProfile[], localIds: Set<string>): Promise<Profile[]> {
  const localUpdated = await getLocalUpdatedAt();
  const adopted: Profile[] = [];
  for (const { snapshot, updatedAt } of remote) {
    if (localIds.has(snapshot.profile.id) && updatedAt <= localUpdated) continue;
    await importProfileSnapshot(snapshot);
    adopted.push({ ...snapshot.profile, ownerId: userId });
  }
  return adopted;
}

/** Ağ yavaşsa girişi bekletmemek için süre sınırı. */
export function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve(fallback), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      () => {
        clearTimeout(t);
        resolve(fallback);
      },
    );
  });
}

/** Öğrencinin kendi bulut yedeğini siler (RLS: yalnız kendi satırları). Auth hesabı silinmez. */
export async function deleteAccountCloud(userId: string): Promise<boolean> {
  if (!supabaseEnabled) return false;
  const sb = await getSupabase();
  if (!sb) return false;
  try {
    const { error } = await sb.from(ACCOUNT_TABLE).delete().eq('user_id', userId);
    return !error;
  } catch {
    return false;
  }
}
