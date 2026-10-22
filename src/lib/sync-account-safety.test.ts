// P0-02: a signed-in learner's data must never go to (or come from) the legacy device tables,
// whose RLS policies are open (using(true)). If the account table is missing, data stays local.
import { beforeEach, describe, expect, it, vi } from 'vitest';

const calls = vi.hoisted(() => ({ tables: [] as string[], account: 'missing' as 'ok' | 'missing' | 'error' | 'skip', signedIn: true as boolean | 'loading' }));
vi.mock('./supabase', () => ({
  supabaseEnabled: true,
  getSupabase: async () => ({
    from: (t: string) => {
      calls.tables.push(t);
      const q = { select: () => q, eq: () => q, maybeSingle: async () => ({ data: null, error: null }), upsert: async () => ({ error: null }), then: undefined };
      return q;
    },
  }),
}));
vi.mock('./auth', () => ({ getAuthState: () => (calls.signedIn === 'loading' ? { status: 'loading' } : calls.signedIn ? { status: 'signedIn', userId: 'u1' } : { status: 'signedOut' }), isGuest: () => false }));
vi.mock('./accountSync', () => ({ pushActiveAccountProfile: vi.fn(async () => calls.account) }));
vi.mock('./db', () => ({
  exportData: vi.fn(async () => ({ app: 'deutschweg-a1', version: 3, settings: { activeProfileId: 'p1', profiles: [] }, cards: [], progressByProfile: {}, profileSettingsByProfile: {} })),
  importData: vi.fn(async () => undefined),
  getLocalUpdatedAt: vi.fn(async () => 0),
  setLocalUpdatedAt: vi.fn(async () => undefined),
}));

import { getSyncStatus, pullRemote, pushRemote, reconcileOnStartup, syncNow } from './sync';

beforeEach(() => {
  calls.tables = [];
  calls.account = 'missing';
  calls.signedIn = true;
});

describe('signed-in sync never touches the open device tables', () => {
  it('account table missing → nothing is written to device_state / device_profile_state', async () => {
    await expect(pushRemote()).resolves.toBe(false);
    expect(calls.tables).toEqual([]);
  });

  it('a sync attempt reports "account cloud unavailable", not a silent fallback', async () => {
    await syncNow();
    expect(getSyncStatus()).toBe('unavailable');
  });

  it('account table ok → success without device tables', async () => {
    calls.account = 'ok';
    await expect(pushRemote()).resolves.toBe(true);
    expect(calls.tables).toEqual([]);
  });

  it('signed-in startup does not pull from device tables', async () => {
    await expect(pullRemote()).resolves.toBeNull();
    expect(calls.tables).toEqual([]);
  });

  // The device tables are locked since 2026-10-22 (0004): without an account nothing goes to the cloud.
  it.each([false, 'loading'] as const)('not signed in (%s) → no device tables, no error status', async (state) => {
    calls.signedIn = state;
    await expect(pushRemote()).resolves.toBe(false);
    await expect(pullRemote()).resolves.toBeNull();
    await expect(reconcileOnStartup()).resolves.toBeNull();
    await expect(syncNow()).resolves.toBe(false);
    expect(calls.tables).toEqual([]);
    expect(getSyncStatus()).not.toBe('error');
  });
});
