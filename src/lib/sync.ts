// Cloud sync (Supabase). Signed-in accounts use only user_profile_state (RLS auth.uid());
// the legacy device tables below are for the old device-only mode and are never used for accounts.
// Legacy device mode: a random device id scopes rows.
// Dexie stays the offline source of truth; Supabase is a best-effort cloud
// backup/mirror. Profile learning state is stored in one row per stable profile
// id so switching profiles cannot overwrite another profile's progress/cards.
import { getSupabase, supabaseEnabled } from './supabase';
import { getAuthState, isGuest } from './auth';
import { pushActiveAccountProfile } from './accountSync';
import {
  exportData,
  importData,
  getLocalUpdatedAt,
  setLocalUpdatedAt,
  type BackupBundle,
} from './db';
import type { Profile, ProfileLearningSettings, Progress, Settings, SrsCard } from '@/types/progress';
import { defaultProgress, defaultProfileLearningSettings } from '@/types/progress';

export { supabaseEnabled };

const LEGACY_TABLE = 'device_state';
const PROFILE_TABLE = 'device_profile_state';
const DEVICE_KEY = 'deutschweg-device-id';

// Cached so we don't hit synchronous localStorage on every call (e.g. each
// Settings render) and so a blocked/throwing localStorage still yields a
// stable id for the whole session.
let cachedDeviceId = '';

export function getDeviceId(): string {
  if (cachedDeviceId) return cachedDeviceId;
  try {
    cachedDeviceId = localStorage.getItem(DEVICE_KEY) ?? '';
  } catch {
    // localStorage may be blocked (private mode) — fall through to generation.
  }
  if (!cachedDeviceId) {
    // Always prefer a strong random id, even when localStorage is unavailable.
    cachedDeviceId =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `dev-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    try {
      localStorage.setItem(DEVICE_KEY, cachedDeviceId);
    } catch {
      // Can't persist (blocked/full) — the cached value stays stable for the session.
    }
  }
  return cachedDeviceId;
}

export interface RemoteState {
  data: BackupBundle;
  updatedAt: number;
}

export interface ProfileCloudData {
  app: 'deutschweg-a1';
  version: 1;
  profileId: string;
  progress: Progress;
  learning: ProfileLearningSettings;
  cards: SrsCard[];
  globalSettings: Settings;
}

interface ProfileCloudRow {
  device_id: string;
  profile_id: string;
  profile_name_snapshot: string;
  data: ProfileCloudData;
  updated_at: string;
}

function stripProfilePrefix(id: string): string {
  const sep = id.indexOf('::');
  return sep === -1 ? id : id.slice(sep + 2);
}

function cardBelongsToProfile(card: SrsCard, profileId: string): boolean {
  if (card.profileId) return card.profileId === profileId;
  return card.id.startsWith(`${profileId}::`);
}

export function profileCloudRowsFromBundle(
  bundle: BackupBundle,
  deviceId: string,
  updatedAt: string,
): ProfileCloudRow[] {
  const settings = bundle.settings;
  return settings.profiles.map((profile: Profile) => {
    const profileId = profile.id;
    const learning = bundle.profileSettingsByProfile?.[profileId]
      ?? (settings.activeProfileId === profileId
        ? { favorites: settings.favorites, savedWords: settings.savedWords, level: settings.level }
        : defaultProfileLearningSettings);
    const data: ProfileCloudData = {
      app: 'deutschweg-a1',
      version: 1,
      profileId,
      progress: bundle.progressByProfile?.[profileId]
        ?? (settings.activeProfileId === profileId ? bundle.progress : undefined)
        ?? defaultProgress,
      learning,
      cards: bundle.cards
        .filter((card) => cardBelongsToProfile(card, profileId))
        .map((card) => ({
          ...card,
          profileId,
          id: `${profileId}::${stripProfilePrefix(card.id)}`,
        })),
      globalSettings: settings,
    };
    return {
      device_id: deviceId,
      profile_id: profileId,
      profile_name_snapshot: profile.name,
      data,
      updated_at: updatedAt,
    };
  });
}

export function bundleFromProfileCloudRows(rows: Pick<ProfileCloudRow, 'data' | 'updated_at'>[]): RemoteState | null {
  if (!rows.length) return null;
  const sorted = [...rows].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
  const newest = sorted[0];
  const settings = newest.data.globalSettings;
  const progressByProfile: Record<string, Progress> = {};
  const profileSettingsByProfile: Record<string, ProfileLearningSettings> = {};
  const cards: SrsCard[] = [];
  for (const row of rows) {
    const { profileId, progress, learning } = row.data;
    progressByProfile[profileId] = { ...defaultProgress, ...progress };
    profileSettingsByProfile[profileId] = { ...defaultProfileLearningSettings, ...learning };
    cards.push(
      ...row.data.cards.map((card) => ({
        ...card,
        profileId,
        id: `${profileId}::${stripProfilePrefix(card.id)}`,
      })),
    );
  }
  return {
    data: {
      app: 'deutschweg-a1',
      version: 3,
      exportedAt: new Date(newest.updated_at).toISOString(),
      progressByProfile,
      profileSettingsByProfile,
      settings,
      cards,
    },
    updatedAt: new Date(newest.updated_at).getTime(),
  };
}

function isMissingProfileTable(error: unknown): boolean {
  const message = String((error as { message?: unknown; code?: unknown })?.message ?? '').toLowerCase();
  const code = String((error as { code?: unknown })?.code ?? '');
  return code === '42P01' || message.includes(PROFILE_TABLE);
}

async function pullProfileRemote(): Promise<RemoteState | null> {
  const sb = await getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from(PROFILE_TABLE)
    .select('data, updated_at')
    .eq('device_id', getDeviceId());
  if (error) {
    if (isMissingProfileTable(error)) return null;
    throw error;
  }
  return bundleFromProfileCloudRows((data ?? []) as Pick<ProfileCloudRow, 'data' | 'updated_at'>[]);
}

async function pullLegacyRemote(): Promise<RemoteState | null> {
  const sb = await getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from(LEGACY_TABLE)
    .select('data, updated_at')
    .eq('device_id', getDeviceId())
    .maybeSingle();
  // Throw on a real error (network/service down) so startup reconcile does NOT
  // mistake it for "no remote data" and overwrite newer cloud data.
  if (error) throw error;
  if (!data?.data) return null;
  return { data: data.data as BackupBundle, updatedAt: new Date(data.updated_at).getTime() };
}

/** Girişli kullanıcı: eski cihaz tabloları (açık RLS, audit P0-02) ne okunur ne yazılır. */
const signedIn = () => {
  const auth = getAuthState();
  return auth.status === 'signedIn' && !!auth.userId;
};

export async function pullRemote(): Promise<RemoteState | null> {
  // Hesap verisi AccountProfileGate + user_profile_state üzerinden gelir.
  if (signedIn()) return null;
  const profileRemote = await pullProfileRemote();
  if (profileRemote) return profileRemote;
  return pullLegacyRemote();
}

export async function pushRemote(): Promise<boolean> {
  const sb = await getSupabase();
  if (!sb) return false;
  const nowStr = new Date().toISOString();
  // Girişli kullanıcı: yalnızca kendi hesap tablosu (user_profile_state, RLS auth.uid()).
  // Tablo yoksa veri cihazda kalır; herkese açık eski cihaz tablolarına ASLA düşülmez (audit P0-02).
  const auth = getAuthState();
  if (auth.status === 'signedIn' && auth.userId) {
    const res = await pushActiveAccountProfile(auth.userId, nowStr);
    if (res === 'ok' || res === 'skip') {
      await setLocalUpdatedAt(new Date(nowStr).getTime());
      return true;
    }
    if (res === 'missing') accountCloudMissing = true;
    return false;
  }
  const bundle = await exportData();
  const rows = profileCloudRowsFromBundle(bundle, getDeviceId(), nowStr)
    .filter((row) => row.profile_id === bundle.settings.activeProfileId);
  const { error } = await sb
    .from(PROFILE_TABLE)
    .upsert(rows, { onConflict: 'device_id,profile_id' });
  if (error) {
    if (!isMissingProfileTable(error)) return false;
    // Migration not applied yet: keep old whole-device backup path as a safe
    // temporary fallback. The next migrated deploy writes only the active
    // profile row to avoid stale inactive-profile overwrites.
    const legacy = await sb
      .from(LEGACY_TABLE)
      .upsert({ device_id: getDeviceId(), data: bundle, updated_at: nowStr });
    if (legacy.error) return false;
  }
  // Mirror the pushed timestamp into local so reconcileOnStartup doesn't keep
  // seeing remote as "newer" and re-importing identical data on every launch.
  await setLocalUpdatedAt(new Date(nowStr).getTime());
  return true;
}

// ── Status broadcasting (for the Settings UI indicator) ───────────────
/** unavailable = girişli ama hesap yedeği (user_profile_state) kurulmamış; veri cihazda. */
export type SyncStatus = 'disabled' | 'idle' | 'syncing' | 'error' | 'unavailable';
let accountCloudMissing = false;
let status: SyncStatus = supabaseEnabled ? 'idle' : 'disabled';
const listeners = new Set<(s: SyncStatus) => void>();
let lastSyncedAt = 0;
const timeListeners = new Set<(ms: number) => void>();

export function getSyncStatus(): SyncStatus {
  return status;
}
export function getLastSyncedAt(): number {
  return lastSyncedAt;
}
export function onSyncStatus(cb: (s: SyncStatus) => void): () => void {
  listeners.add(cb);
  cb(status);
  return () => listeners.delete(cb);
}
export function onLastSyncedAt(cb: (ms: number) => void): () => void {
  timeListeners.add(cb);
  cb(lastSyncedAt);
  return () => timeListeners.delete(cb);
}
function setStatus(s: SyncStatus) {
  status = s;
  listeners.forEach((cb) => cb(s));
}
function setLastSyncedAt(ms: number) {
  lastSyncedAt = ms;
  timeListeners.forEach((cb) => cb(ms));
}

// ── Debounced push ────────────────────────────────────────────────────
let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight = false;
let hasPending = false;

export async function syncNow(): Promise<boolean> {
  // Misafir verisi yalnızca cihazda kalır.
  if (!supabaseEnabled || isGuest()) return false;
  // Cancel any pending debounced push so we don't fire a duplicate request
  // right after a manual/explicit sync.
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (inFlight) {
    // A sync is already running. Flag that the latest changes still need a push
    // so they get flushed once it finishes (instead of being silently dropped).
    hasPending = true;
    return false;
  }
  inFlight = true;
  setStatus('syncing');
  accountCloudMissing = false;
  let ok = false;
  try {
    ok = await pushRemote();
  } catch {
    ok = false;
  }
  inFlight = false;
  if (ok) setLastSyncedAt(Date.now());
  setStatus(ok ? 'idle' : accountCloudMissing ? 'unavailable' : 'error');
  // If changes arrived while we were pushing, flush them now (no timer churn).
  if (hasPending) {
    hasPending = false;
    return syncNow();
  }
  return ok;
}

/** Mark local data dirty (bump timestamp) and schedule a debounced push. */
export function triggerSync(delay = 3000): void {
  void setLocalUpdatedAt(Date.now());
  if (!supabaseEnabled || isGuest()) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    void syncNow();
  }, delay);
}

/**
 * On startup: pull remote and adopt it if it is newer than local; otherwise
 * push local up. Returns the freshly-imported bundle if remote won (so the
 * store can reload state), else null.
 */
export async function reconcileOnStartup(): Promise<BackupBundle | null> {
  if (!supabaseEnabled || isGuest()) return null;
  try {
    const remote = await pullRemote();
    const localUpdated = await getLocalUpdatedAt();
    if (remote && remote.updatedAt > localUpdated) {
      await importData(remote.data);
      await setLocalUpdatedAt(remote.updatedAt);
      setLastSyncedAt(remote.updatedAt);
      setStatus('idle');
      return remote.data;
    }
    // Local is newer (or no remote yet) → back it up.
    void syncNow();
    return null;
  } catch {
    setStatus('error');
    return null;
  }
}
