// Work Replay: "Bugün takıldım" (ses ≤60 sn ve/veya yazı) → Gemini → kalıp + mini rol oyunu önerisi.
// Öneriler kullanıcı onayından sonra istemcide karta dönüşür; sunucu hiçbir şey saklamaz.
import { AUDIO_TYPES, MAX_AUDIO_B64, callGeminiJson, dailyLimit, isAuthorized, safeJson, type GeminiPart } from './_lab.js';
import { takeSharedQuota } from './_quota.js';
import { REPLAY_TEXT_MAX, buildReplayPrompt, validateReplay } from '../src/lib/labReplay.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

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
  const model = process.env.GEMINI_MODEL;
  if (!key || !model) {
    res.status(503).json({ error: 'ai not configured' });
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const text = typeof body?.text === 'string' ? body.text.trim().slice(0, REPLAY_TEXT_MAX) : '';
  const audio = typeof body?.audioBase64 === 'string' ? body.audioBase64 : '';
  const mimeType = typeof body?.mimeType === 'string' ? body.mimeType : '';
  if (!text && !audio) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  if (audio && !AUDIO_TYPES.test(mimeType)) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  if (audio.length > MAX_AUDIO_B64) {
    res.status(413).json({ error: 'audio too large' });
    return;
  }
  if (!(await takeSharedQuota(req, 'replay', dailyLimit()))) {
    res.status(429).json({ error: 'daily limit reached' });
    return;
  }
  try {
    const parts: GeminiPart[] = [{ text: buildReplayPrompt(text || null) }];
    if (audio) parts.push({ inline_data: { mime_type: mimeType.split(';')[0], data: audio } });
    const r = await callGeminiJson(key, model, parts);
    if (!r.ok) {
      res.status(502).json({ error: 'ai request failed', status: r.status });
      return;
    }
    const suggestion = validateReplay(r.json);
    if (!suggestion) {
      res.status(502).json({ error: 'invalid ai response' });
      return;
    }
    res.status(200).json(suggestion);
  } catch {
    res.status(500).json({ error: 'replay error' });
  }
}
