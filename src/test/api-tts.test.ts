import { afterEach, describe, expect, it, vi } from 'vitest';
import handler from '../../api/tts';

function mockRes() {
  const res: { code?: number; body?: unknown; headers: Record<string, string> } & Record<string, unknown> = { headers: {} };
  res.status = (c: number) => ((res.code = c), res);
  res.json = (b: unknown) => ((res.body = b), res);
  res.send = (b: unknown) => ((res.body = b), res);
  res.setHeader = (k: string, v: string) => ((res.headers[k] = v), res);
  return res;
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('/api/tts Azure credentials', () => {
  it('trims pasted values and falls back to MIC2 when MIC1 is rejected', async () => {
    vi.stubEnv('MIC1', ' bad-key ');
    vi.stubEnv('MIC2', '"good-key"');
    vi.stubEnv('REGION', ' GermanyWestCentral ');
    vi.stubEnv('LAB_ACCESS_CODE', '');
    const calls: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: { headers: Record<string, string> }) => {
      calls.push(`${url}|${init.headers['Ocp-Apim-Subscription-Key']}`);
      return init.headers['Ocp-Apim-Subscription-Key'] === 'good-key'
        ? new Response(new Uint8Array([1, 2, 3]), { status: 200 })
        : new Response('', { status: 401 });
    }));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const res = mockRes();
    await handler({ query: { text: 'Hallo', voice: 'de-AT-IngridNeural' }, headers: {} }, res);
    expect(res.code).toBe(200);
    expect(calls).toEqual([
      'https://germanywestcentral.tts.speech.microsoft.com/cognitiveservices/v1|bad-key',
      'https://germanywestcentral.tts.speech.microsoft.com/cognitiveservices/v1|good-key',
    ]);
  });
  it('reports 502 with the Azure status when every pair is rejected', async () => {
    vi.stubEnv('MIC1', 'k1');
    vi.stubEnv('MIC2', '');
    vi.stubEnv('REGION', 'westeurope');
    vi.stubEnv('LAB_ACCESS_CODE', '');
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 401 })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = mockRes();
    await handler({ query: { text: 'Hallo' }, headers: {} }, res);
    expect(res.code).toBe(502);
    expect(res.body).toMatchObject({ status: 401 });
  });
});
