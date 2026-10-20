// P0-03: AI quota must be per user and shared across serverless instances (Supabase RPC with the
// user's own token); when that is not available it falls back to the old per-instance cap.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { takeSharedQuota, userDailyLimit } from '../../api/_quota';
import { resetQuota } from '../../api/_lab';

const env = { SUPABASE_URL: 'https://x.supabase.co', SUPABASE_ANON_KEY: 'anon-key' } as unknown as NodeJS.ProcessEnv;
const req = (token?: string) => ({ headers: token ? { authorization: `Bearer ${token}` } : {} });
const TOKEN = 'test-token-' + 'x'.repeat(24);

afterEach(() => resetQuota());

describe('shared AI quota', () => {
  it('signed-in: asks the database with the user token (never a service key)', async () => {
    const fetchImpl = vi.fn(async () => new Response('true', { status: 200 }));
    await expect(takeSharedQuota(req(TOKEN), 'feedback', 60, env, fetchImpl as unknown as typeof fetch)).resolves.toBe(true);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://x.supabase.co/rest/v1/rpc/take_ai_quota');
    expect((init.headers as Record<string, string>).Authorization).toBe(`Bearer ${TOKEN}`);
    expect(JSON.parse(String(init.body))).toEqual({ p_action: 'feedback', p_limit: userDailyLimit(env), p_global_limit: 60 });
  });

  it('database says no → 429 path (false)', async () => {
    const fetchImpl = vi.fn(async () => new Response('false', { status: 200 }));
    await expect(takeSharedQuota(req(TOKEN), 'feedback', 60, env, fetchImpl as unknown as typeof fetch)).resolves.toBe(false);
  });

  it('function not deployed / network error → falls back to the per-instance cap', async () => {
    const missing = vi.fn(async () => new Response('{"code":"PGRST202"}', { status: 404 }));
    await expect(takeSharedQuota(req(TOKEN), 'feedback', 1, env, missing as unknown as typeof fetch)).resolves.toBe(true);
    await expect(takeSharedQuota(req(TOKEN), 'feedback', 1, env, missing as unknown as typeof fetch)).resolves.toBe(false);
    resetQuota();
    const down = vi.fn(async () => {
      throw new Error('net');
    });
    await expect(takeSharedQuota(req(TOKEN), 'replay', 1, env, down as unknown as typeof fetch)).resolves.toBe(true);
  });

  it('no token → per-instance cap, no request', async () => {
    const fetchImpl = vi.fn();
    await expect(takeSharedQuota(req(), 'feedback', 1, env, fetchImpl as unknown as typeof fetch)).resolves.toBe(true);
    await expect(takeSharedQuota(req(), 'feedback', 1, env, fetchImpl as unknown as typeof fetch)).resolves.toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('per-user limit comes from LAB_USER_DAILY_AI_CALLS (default 20)', () => {
    expect(userDailyLimit({} as NodeJS.ProcessEnv)).toBe(20);
    expect(userDailyLimit({ LAB_USER_DAILY_AI_CALLS: '5' } as unknown as NodeJS.ProcessEnv)).toBe(5);
  });
});
