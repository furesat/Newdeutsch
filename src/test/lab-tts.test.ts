import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handler, { buildTtsPrompt, pcmToWav } from '../../api/lab-tts';
import { resetQuota } from '../../api/_lab';

function mockRes() {
  const res: Record<string, unknown> & { statusCode?: number; body?: unknown; headers: Record<string, string> } = { headers: {} };
  res.status = (c: number) => ((res.statusCode = c), res);
  res.json = (b: unknown) => ((res.body = b), res);
  res.send = (b: unknown) => ((res.body = b), res);
  res.setHeader = (k: string, v: string) => ((res.headers[k] = v), res);
  return res;
}

beforeEach(() => {
  resetQuota();
  vi.stubEnv('LAB_ACCESS_CODE', '');
  vi.stubEnv('GEMINI_API_KEY', 'secret-key');
  vi.stubEnv('GEMINI_TTS_MODEL', 'tts-model');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('/api/lab-tts', () => {
  it('returns WAV from Gemini PCM; key only in the header; style in the prompt', async () => {
    const pcm = Buffer.from([1, 0, 2, 0]);
    const fetchMock = vi.fn(async (_u: string, _init: { headers: Record<string, string>; body: string }) =>
      new Response(JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;codec=pcm;rate=24000', data: pcm.toString('base64') } }] } }] })),
    );
    vi.stubGlobal('fetch', fetchMock);
    const res = mockRes();
    await handler({ method: 'POST', body: { text: 'Griaß di!', style: 'salzburg' }, headers: {} }, res);
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toBe('audio/wav');
    const wav = res.body as Buffer;
    expect(wav.subarray(0, 4).toString()).toBe('RIFF');
    expect(wav.readUInt32LE(24)).toBe(24000);
    expect(wav.subarray(44)).toEqual(pcm);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain('/models/tts-model:generateContent');
    expect(url).not.toContain('secret-key');
    expect(init.headers['x-goog-api-key']).toBe('secret-key');
    const sent = JSON.parse(init.body);
    expect(sent.generationConfig.responseModalities).toEqual(['AUDIO']);
    expect(sent.contents[0].parts[0].text).toContain('Salzburg');
    expect(sent.contents[0].parts[0].text).toContain('Griaß di!');
  });
  it('503 without model, 400 for bad style or long text, 401 when the access code is set', async () => {
    vi.stubEnv('GEMINI_TTS_MODEL', '');
    const r1 = mockRes();
    await handler({ method: 'POST', body: { text: 'x', style: 'salzburg' }, headers: {} }, r1);
    expect(r1.statusCode).toBe(503);
    vi.stubEnv('GEMINI_TTS_MODEL', 'tts-model');
    const r2 = mockRes();
    await handler({ method: 'POST', body: { text: 'x', style: 'berlin' }, headers: {} }, r2);
    expect(r2.statusCode).toBe(400);
    const r3 = mockRes();
    await handler({ method: 'POST', body: { text: 'x'.repeat(301), style: 'wien' }, headers: {} }, r3);
    expect(r3.statusCode).toBe(400);
    vi.stubEnv('LAB_ACCESS_CODE', 'code');
    const r4 = mockRes();
    await handler({ method: 'POST', body: { text: 'x', style: 'wien' }, headers: {} }, r4);
    expect(r4.statusCode).toBe(401);
  });
  it('helpers', () => {
    expect(buildTtsPrompt('Servus', 'tirol')).toMatch(/Tirol[\s\S]*Servus$/);
    expect(pcmToWav(Buffer.alloc(10), 16000).length).toBe(54);
  });
});
