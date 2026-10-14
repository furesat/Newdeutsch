import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handler from '../../api/academy';
import { resetMemberCache, verifyMember } from '../../api/_academy';
import { resetQuota } from '../../api/_lab';

const UID = '11111111-2222-3333-4444-555555555555';
const ENV = { SUPABASE_URL: 'https://proj.supabase.co', SUPABASE_ANON_KEY: 'anon-key' } as unknown as NodeJS.ProcessEnv;
const TOKEN = 'eyJhbGciOiJIUzI1NiJ9.payload.signature';

function res() {
  const r = { statusCode: 0, body: undefined as unknown, headers: {} as Record<string, string> };
  return Object.assign(r, {
    status(c: number) {
      r.statusCode = c;
      return this;
    },
    json(b: unknown) {
      r.body = b;
      return this;
    },
    setHeader(k: string, v: string) {
      r.headers[k] = v;
    },
  });
}

function mockSupabase({ userOk = true, member = true }: { userOk?: boolean; member?: boolean }) {
  return vi.fn(async (url: string, init?: RequestInit) => {
    const auth = (init?.headers as Record<string, string>)?.Authorization;
    expect(auth).toBe(`Bearer ${TOKEN}`);
    if (url.endsWith('/auth/v1/user')) return new Response(JSON.stringify(userOk ? { id: UID } : { msg: 'bad jwt' }), { status: userOk ? 200 : 401 });
    if (url.includes('/rest/v1/academy_members')) {
      expect(url).toContain(`user_id=eq.${UID}`);
      return new Response(JSON.stringify(member ? [{ user_id: UID }] : []), { status: 200 });
    }
    throw new Error(`unexpected ${url}`);
  });
}

beforeEach(() => {
  resetMemberCache();
  resetQuota();
  for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v as string);
  vi.stubEnv('GEMINI_API_KEY', '');
  vi.stubEnv('GEMINI_MODEL', '');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('verifyMember', () => {
  it('needs Supabase config and a bearer token', async () => {
    expect(await verifyMember({ headers: {} }, {} as NodeJS.ProcessEnv)).toEqual({ ok: false, status: 503 });
    expect(await verifyMember({ headers: {} }, ENV)).toEqual({ ok: false, status: 401 });
  });

  it('rejects invalid sessions and non-members; accepts members (RLS-scoped lookup with the user token)', async () => {
    vi.stubGlobal('fetch', mockSupabase({ userOk: false }));
    expect(await verifyMember({ headers: { authorization: `Bearer ${TOKEN}` } }, ENV)).toEqual({ ok: false, status: 401 });
    vi.stubGlobal('fetch', mockSupabase({ member: false }));
    expect(await verifyMember({ headers: { authorization: `Bearer ${TOKEN}` } }, ENV)).toEqual({ ok: false, status: 403 });
    const f = mockSupabase({});
    vi.stubGlobal('fetch', f);
    expect(await verifyMember({ headers: { authorization: `Bearer ${TOKEN}` } }, ENV)).toEqual({ ok: true, userId: UID });
    // cached for a few minutes
    await verifyMember({ headers: { authorization: `Bearer ${TOKEN}` } }, ENV);
    expect(f).toHaveBeenCalledTimes(2);
  });

  it('treats a missing membership table as no access', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => (url.endsWith('/auth/v1/user') ? new Response(JSON.stringify({ id: UID })) : new Response('{"code":"42P01"}', { status: 404 }))));
    expect(await verifyMember({ headers: { authorization: `Bearer ${TOKEN}` } }, ENV)).toEqual({ ok: false, status: 403 });
  });
});

describe('/api/academy', () => {
  it('returns no content to non-members', async () => {
    vi.stubGlobal('fetch', mockSupabase({ member: false }));
    const r = res();
    await handler({ method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: { action: 'catalog' } }, r);
    expect(r.statusCode).toBe(403);
    expect(JSON.stringify(r.body)).not.toMatch(/Geräte-Manager/);
    const anon = res();
    await handler({ method: 'POST', headers: {}, body: { action: 'catalog' } }, anon);
    expect(anon.statusCode).toBe(401);
  });

  it('serves access + catalog to members, AI actions need configuration', async () => {
    vi.stubGlobal('fetch', mockSupabase({}));
    const a = res();
    await handler({ method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: { action: 'access' } }, a);
    expect(a.body).toEqual({ member: true, aiConfigured: false });
    const c = res();
    await handler({ method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify({ action: 'catalog' }) }, c);
    expect(c.statusCode).toBe(200);
    expect((c.body as { lessons: unknown[] }).lessons.length).toBeGreaterThanOrEqual(9);
    expect(c.headers['Cache-Control']).toMatch(/no-store/);
    const ai = res();
    await handler({ method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: { action: 'customer', scenarioId: 'sc-outlook', question: 'Seit wann?' } }, ai);
    expect(ai.statusCode).toBe(503);
  });

  it('customer role-play goes through Gemini and is validated', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'k');
    vi.stubEnv('GEMINI_MODEL', 'm');
    const sb = mockSupabase({});
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        if (url.includes('generativelanguage')) {
          const prompt = JSON.parse(String(init?.body)).contents[0].parts[0].text as string;
          expect(prompt).toMatch(/Frau Huber/);
          expect(prompt).toMatch(/Erfinde KEINE/);
          return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ reply: 'Seit heute früh.', factIds: ['since', 'credman', 'bogus'] }) }] } }] }));
        }
        return sb(url, init);
      }),
    );
    const r = res();
    await handler({ method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: { action: 'customer', scenarioId: 'sc-outlook', question: 'Seit wann tritt das Problem auf?', revealed: [], history: [] } }, r);
    expect(r.statusCode).toBe(200);
    // credman is gated behind pwchange; bogus is unknown
    expect(r.body).toEqual({ reply: 'Seit heute früh.', factIds: ['since'] });
  });

  it('rejects unknown actions and GET', async () => {
    const r = res();
    await handler({ method: 'POST', headers: {}, body: { action: 'drop' } }, r);
    expect(r.statusCode).toBe(400);
    const g = res();
    await handler({ method: 'GET', headers: {} }, g);
    expect(g.statusCode).toBe(405);
  });
});
