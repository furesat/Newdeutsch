// Cloud sync (Supabase) WITHOUT auth for now: a random device id keys a single
// row holding the full backup bundle. Dexie stays the offline source of truth;
// Supabase is a best-effort cloud backup/mirror. Last-write-wins by timestamp.
import { getSupabase, supabaseEnabled } from './supabase';
import { exportData, importData, getLocalUpdatedAt, setLocalUpdatedAt, type BackupBundle } from './db';

export { supabaseEnabled };

const TABLE = 'device_state';
const DEVICE_KEY = 'deutschweg-device-id';

export function getDeviceId(): string {
  let id = '';
  try {
    id = localStorage.getItem(DEVICE_KEY) ?? '';
    if (!id) {
      id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `dev-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(DEVICE_KEY, id);
    }
  } catch {
    id = `dev-${Date.now()}`;
  }
  return id;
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
  if (error || !data?.data) return null;
  return { data: data.data as BackupBundle, updatedAt: new Date(data.updated_at).getTime() };
}

export async function pushRemote(): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;
  const bundle = await exportData();
  const { error } = await sb
    .from(TABLE)
    .upsert({ device_id: getDeviceId(), data: bundle, updated_at: new Date().toISOString() });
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

export async function syncNow(): Promise<boolean> {
  if (!supabaseEnabled) return false;
  if (inFlight) return false;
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
