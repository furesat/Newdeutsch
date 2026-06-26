// Cloud sync (Supabase) WITHOUT auth for now: a random device id keys a single
// row holding the full backup bundle. Dexie stays the offline source of truth;
// Supabase is a best-effort cloud backup/mirror. Last-write-wins by timestamp.
import { getSupabase, supabaseEnabled } from './supabase';
import { exportData, importData, getLocalUpdatedAt, setLocalUpdatedAt, type BackupBundle } from './db';

export { supabaseEnabled };

const TABLE = 'device_state';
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

export async function pullRemote(): Promise<RemoteState | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from(TABLE)
    .select('data, updated_at')
    .eq('device_id', getDeviceId())
    .maybeSingle();
  // Throw on a real error (network/service down) so the startup reconcile does
  // NOT mistake it for "no remote data" and overwrite newer cloud data.
  if (error) throw error;
  if (!data?.data) return null;
  return { data: data.data as BackupBundle, updatedAt: new Date(data.updated_at).getTime() };
}

export async function pushRemote(): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;
  const bundle = await exportData();
  const nowStr = new Date().toISOString();
  const { error } = await sb
    .from(TABLE)
    .upsert({ device_id: getDeviceId(), data: bundle, updated_at: nowStr });
  // Mirror the pushed timestamp into local so reconcileOnStartup doesn't keep
  // seeing remote as "newer" and re-importing identical data on every launch.
  if (!error) await setLocalUpdatedAt(new Date(nowStr).getTime());
  return !error;
}

// ── Status broadcasting (for the Settings UI indicator) ───────────────
export type SyncStatus = 'disabled' | 'idle' | 'syncing' | 'error';
let status: SyncStatus = supabaseEnabled ? 'idle' : 'disabled';
const listeners = new Set<(s: SyncStatus) => void>();

export function getSyncStatus(): SyncStatus {
  return status;
}
export function onSyncStatus(cb: (s: SyncStatus) => void): () => void {
  listeners.add(cb);
  cb(status);
  return () => listeners.delete(cb);
}
function setStatus(s: SyncStatus) {
  status = s;
  listeners.forEach((cb) => cb(s));
}

// ── Debounced push ────────────────────────────────────────────────────
let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight = false;
let hasPending = false;

export async function syncNow(): Promise<boolean> {
  if (!supabaseEnabled) return false;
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
  let ok = false;
  try {
    ok = await pushRemote();
  } catch {
    ok = false;
  }
  inFlight = false;
  setStatus(ok ? 'idle' : 'error');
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
  if (!supabaseEnabled) return;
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
  if (!supabaseEnabled) return null;
  try {
    const remote = await pullRemote();
    const localUpdated = await getLocalUpdatedAt();
    if (remote && remote.updatedAt > localUpdated) {
      await importData(remote.data);
      await setLocalUpdatedAt(remote.updatedAt);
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
