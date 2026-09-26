import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { accessToken, resetQuota, takeQuota } from '../../api/_lab';
import authHandler from '../../api/lab-auth';
import feedbackHandler from '../../api/lab-feedback';
import ttsHandler from '../../api/tts';
import replayHandler from '../../api/lab-replay';

function mockRes() {
  const res: any = { statusCode: 0, headers: {} as Record<string, string>, body: undefined as unknown };
  res.status = (c: number) => ((res.statusCode = c), res);
  res.json = (b: unknown) => ((res.body = b), res);
  res.send = (b: unknown) => ((res.body = b), res);
  res.setHeader = (k: string, v: string) => ((res.headers[k.toLowerCase()] = v), res);
  return res;
}
const withCookie = (code: string) => ({ cookie: `lab_access=${accessToken(code)}` });

const ENV = { ...process.env };
beforeEach(() => {
  process.env = { ...ENV, LAB_ACCESS_CODE: 'geheim-123', GEMINI_API_KEY: 'test-key', GEMINI_MODEL: 'test-model' };
  resetQuota();
});
afterEach(() => {
  process.env = { ...ENV };
  vi.unstubAllGlobals();
});

describe('/api/lab-auth', () => {
  it('yanlış kod 401, doğru kod HttpOnly çerez; çerezde kodun kendisi yok', async () => {
    const bad = mockRes();
    await authHandler({ method: 'POST', body: { code: 'yanlis' }, headers: {} }, bad);
    expect(bad.statusCode).toBe(401);
    const ok = mockRes();
    await authHandler({ method: 'POST', body: { code: 'geheim-123' }, headers: {} }, ok);
    expect(ok.statusCode).toBe(200);
    expect(ok.headers['set-cookie']).toMatch(/HttpOnly; Secure; SameSite=Strict/);
    expect(ok.headers['set-cookie']).not.toContain('geheim-123');
    const st = mockRes();
    await authHandler({ method: 'GET', headers: withCookie('geheim-123') }, st);
    expect(st.body).toEqual({ configured: true, aiConfigured: true, authorized: true });
  });
});

describe('/api/lab-feedback', () => {
  const body = { audioBase64: 'AAAA', mimeType: 'audio/webm;codecs=opus', task: { kind: 'explain', title: 'T', points: ['a', 'b'] } };

  it('çerezsiz 401; AI ayarsız 503; bozuk istek 400', async () => {
    const r1 = mockRes();
    await feedbackHandler({ method: 'POST', body, headers: {} }, r1);
    expect(r1.statusCode).toBe(401);
    delete process.env.GEMINI_API_KEY;
    const r2 = mockRes();
    await feedbackHandler({ method: 'POST', body, headers: withCookie('geheim-123') }, r2);
    expect(r2.statusCode).toBe(503);
    process.env.GEMINI_API_KEY = 'test-key';
    const r3 = mockRes();
    await feedbackHandler({ method: 'POST', body: { ...body, mimeType: 'text/html' }, headers: withCookie('geheim-123') }, r3);
    expect(r3.statusCode).toBe(400);
  });

  it('Gemini yanıtını doğrulayıp döner; anahtar başlıkta, URL/gövdede değil', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ transcript: 'äh hallo', mainError: null, coveredPoints: [1], confident: true }) }] } }],
      }),
    }));
    vi.stubGlobal('fetch', fetchMock);
    const res = mockRes();
    await feedbackHandler({ method: 'POST', body, headers: withCookie('geheim-123') }, res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ transcript: 'äh hallo', coveredPoints: [1], mainError: null });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).not.toContain('test-key');
    expect(String(init.body)).not.toContain('test-key');
    expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe('test-key');
  });

  it('günlük kota dolunca 429', async () => {
    process.env.LAB_DAILY_AI_CALLS = '1';
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) })));
    const a = mockRes();
    await feedbackHandler({ method: 'POST', body, headers: withCookie('geheim-123') }, a);
    const b = mockRes();
    await feedbackHandler({ method: 'POST', body, headers: withCookie('geheim-123') }, b);
    expect(b.statusCode).toBe(429);
    expect(takeQuota('x', 1)).toBe(true);
    expect(takeQuota('x', 1)).toBe(false);
  });
});

describe('/api/tts koruması', () => {
  it('kod ayarlıysa çerezsiz istek 401; kod yoksa eski davranış (Azure ayarsız → 503)', async () => {
    const r1 = mockRes();
    await ttsHandler({ query: { text: 'Hallo' }, headers: {} }, r1);
    expect(r1.statusCode).toBe(401);
    delete process.env.LAB_ACCESS_CODE;
    delete process.env.MIC1;
    delete process.env.MIC2;
    const r2 = mockRes();
    await ttsHandler({ query: { text: 'Hallo' }, headers: {} }, r2);
    expect(r2.statusCode).toBe(503);
  });
});

describe('/api/lab-replay', () => {
  it('çerezsiz 401, boş istek 400; Gemini önerisini doğrulayıp döner', async () => {
    const r1 = mockRes();
    await replayHandler({ method: 'POST', body: { text: 'x' }, headers: {} }, r1);
    expect(r1.statusCode).toBe(401);
    const r2 = mockRes();
    await replayHandler({ method: 'POST', body: {}, headers: withCookie('geheim-123') }, r2);
    expect(r2.statusCode).toBe(400);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      summaryTr: 'Olay',
                      chunks: [{ situation: 'S', de: 'Ich kläre das sofort für euch.', tr: 'T', en: 'E', fn: 'gain-time', register: 'plural' }],
                      roleplay: null,
                    }),
                  },
                ],
              },
            },
          ],
        }),
      })),
    );
    const r3 = mockRes();
    await replayHandler({ method: 'POST', body: { text: 'Bugün takıldım' }, headers: withCookie('geheim-123') }, r3);
    expect(r3.statusCode).toBe(200);
    expect(r3.body).toMatchObject({ summaryTr: 'Olay', chunks: [{ de: 'Ich kläre das sofort für euch.' }] });
  });
});
