import { afterEach, describe, expect, it, vi } from 'vitest';
import handler from '../../api/tts';
import { ttsStoreEnabled, ttsStorePath } from '../../api/_ttsStore';

const blob = vi.hoisted(() => ({ store: new Map<string, ArrayBuffer>(), puts: 0 }));
vi.mock('@vercel/blob', () => ({
  get: vi.fn(async (path: string) => {
    const b = blob.store.get(path);
    return b ? { statusCode: 200, stream: new Response(b).body } : null;
  }),
  put: vi.fn(async (path: string, body: Uint8Array) => {
    blob.puts++;
    blob.store.set(path, new Uint8Array(body).buffer as ArrayBuffer);
    return { url: `https://store/${path}` };
  }),
}));

function mockRes() {
  const res: { code?: number; body?: unknown; headers: Record<string, string> } & Record<string, unknown> = { headers: {} };
  res.status = (c: number) => ((res.code = c), res);
  res.json = (b: unknown) => ((res.body = b), res);
  res.send = (b: unknown) => ((res.body = b), res);
  res.setHeader = (k: string, v: string) => ((res.headers[k] = v), res);
  return res;
}

afterEach(() => {
  blob.store.clear();
  blob.puts = 0;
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

describe('/api/tts permanent archive (Vercel Blob)', () => {
  it('reads Azure once, then serves the stored MP3 without calling Azure', async () => {
    vi.stubEnv('MIC1', 'k1');
    vi.stubEnv('REGION', 'westeurope');
    vi.stubEnv('LAB_ACCESS_CODE', '');
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', 'vercel_blob_rw_test');
    const azure = vi.fn(async () => new Response(new Uint8Array([7, 8, 9]), { status: 200 }));
    vi.stubGlobal('fetch', azure);
    const q = { query: { text: 'Grüß Gott', voice: 'de-AT-IngridNeural', rate: '0.9' }, headers: {} };
    const first = mockRes();
    await handler(q, first);
    expect(first.code).toBe(200);
    expect(first.headers['X-TTS-Source']).toBe('azure');
    expect(blob.puts).toBe(1);
    const second = mockRes();
    await handler(q, second);
    expect(second.code).toBe(200);
    expect(second.headers['X-TTS-Source']).toBe('archive');
    expect([...(second.body as Buffer)]).toEqual([7, 8, 9]);
    // Eski istemcinin farklı `rate` değeri de aynı arşiv dosyasını kullanır.
    const third = mockRes();
    await handler({ ...q, query: { ...q.query, rate: '1.2' } }, third);
    expect(third.headers['X-TTS-Source']).toBe('archive');
    expect(azure).toHaveBeenCalledTimes(1);
    expect(String((azure.mock.calls[0] as unknown[])[1] && JSON.stringify((azure.mock.calls[0] as unknown[])[1]))).not.toContain('prosody');
  });
  it('without a Blob token behaves as before (no archive)', async () => {
    vi.stubEnv('MIC1', 'k1');
    vi.stubEnv('REGION', 'westeurope');
    vi.stubEnv('LAB_ACCESS_CODE', '');
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', '');
    vi.stubEnv('BLOB_STORE_ID', '');
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array([1]), { status: 200 })));
    const res = mockRes();
    await handler({ query: { text: 'Hallo' }, headers: {} }, res);
    expect(res.code).toBe(200);
    expect(blob.puts).toBe(0);
  });
  it('is enabled by an OIDC store id alone (new Vercel Blob stores have no RW token)', async () => {
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', '');
    vi.stubEnv('BLOB_STORE_ID', 'store_test');
    expect(ttsStoreEnabled()).toBe(true);
  });
  it('leaves a suspended store alone for a while instead of asking it for every sentence', async () => {
    vi.resetModules();
    const { get } = await import('@vercel/blob');
    const store = await import('../../api/_ttsStore');
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', 'vercel_blob_rw_test');
    vi.mocked(get).mockRejectedValueOnce(new Error('Vercel Blob: This store has been suspended.'));
    expect(store.ttsStoreEnabled()).toBe(true);
    expect(await store.readStoredSpeech('tts/v2/x/y.mp3')).toBeNull();
    expect(store.ttsStoreEnabled()).toBe(false);
    await store.saveStoredSpeech('tts/v2/x/y.mp3', Buffer.from([1]));
    expect(blob.puts).toBe(0);
  });
  it('keys by voice and text only — one file per sentence, speed applied on the client', () => {
    const a = ttsStorePath('de-AT-IngridNeural', 'Hallo');
    expect(a).toMatch(/^tts\/v2\/de-AT-IngridNeural\/[0-9a-f]{64}\.mp3$/);
    expect(ttsStorePath('de-AT-IngridNeural', 'Hallo')).toBe(a);
    expect(ttsStorePath('de-DE-KatjaNeural', 'Hallo')).not.toBe(a);
    expect(ttsStorePath('de-AT-IngridNeural', 'Hallo!')).not.toBe(a);
  });
});
