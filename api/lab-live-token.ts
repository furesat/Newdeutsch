// Gespräch Live: tarayıcının Gemini Live'a doğrudan bağlanması için kısa ömürlü, tek kullanımlık,
// KISITLI ephemeral token. Model, sistem talimatı ve ses ayarları token içinde kilitli
// (bidiGenerateContentSetup) — istemci değiştiremez. Ana anahtar sunucuda kalır.
// Biçim @google/genai SDK'sının tokens.create eşlemesinden doğrulandı (v1alpha/auth_tokens).
import { dailyLimit, isAuthorized, logUpstream, safeJson } from './_lab.js';
import { takeSharedQuota } from './_quota.js';
import { LIVE_SCENARIOS, buildLiveInstruction } from '../src/content/speaking/liveScenarios.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

/** Bir oturumun istemci tarafı üst sınırı (dk). Token ömrü bunun biraz üzerinde tutulur. */
export const LIVE_SESSION_MINUTES = 5;

export default async function handler(req: any, res: any): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  if (!isAuthorized(req)) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_LIVE_MODEL;
  if (!key || !model) {
    res.status(503).json({ error: 'live not configured' });
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const scenario = LIVE_SCENARIOS.find((s) => s.id === body?.scenarioId);
  if (!scenario) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  const sessionsPerDay = Number(process.env.LAB_DAILY_LIVE_SESSIONS) > 0 ? Math.floor(Number(process.env.LAB_DAILY_LIVE_SESSIONS)) : 4;
  if (!(await takeSharedQuota(req, 'live', Math.min(sessionsPerDay, dailyLimit()), process.env, fetch, sessionsPerDay))) {
    res.status(429).json({ error: 'daily limit reached' });
    return;
  }

  const now = Date.now();
  const modelName = model.startsWith('models/') ? model : `models/${model}`;
  const tokenBody = {
    uses: 1,
    expireTime: new Date(now + (LIVE_SESSION_MINUTES + 2) * 60_000).toISOString(),
    newSessionExpireTime: new Date(now + 60_000).toISOString(),
    bidiGenerateContentSetup: {
      model: modelName,
      generationConfig: { responseModalities: ['AUDIO'], temperature: 0.8 },
      systemInstruction: { parts: [{ text: buildLiveInstruction(scenario) }] },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
    },
  };

  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1alpha/auth_tokens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(tokenBody),
    });
    if (!r.ok) {
      await logUpstream('gemini auth_tokens', r, modelName);
      res.status(502).json({ error: 'token request failed', status: r.status });
      return;
    }
    const data: any = await r.json();
    if (typeof data?.name !== 'string' || !data.name.startsWith('auth_tokens/')) {
      res.status(502).json({ error: 'invalid token response' });
      return;
    }
    res.status(200).json({ token: data.name, model: modelName, maxMinutes: LIVE_SESSION_MINUTES });
  } catch {
    res.status(500).json({ error: 'token error' });
  }
}
