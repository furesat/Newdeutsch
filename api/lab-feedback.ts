// Speaking Lab AI geri bildirimi: kayıt (base64) + görev bağlamı → Gemini → doğrulanmış JSON.
// Anahtar yalnızca sunucuda. Model adı ortamdan (GEMINI_MODEL; güncel ad Google dokümanından).
import { AUDIO_TYPES, MAX_AUDIO_B64, callGeminiJson, dailyLimit, isAuthorized, safeJson } from './_lab.js';
import { takeSharedQuota } from './_quota.js';
import { LESSON_LEVELS, buildFeedbackPrompt, validateFeedback, type FeedbackTask, type LessonLevel } from '../src/lib/labFeedback.js';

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
  const audio = typeof body?.audioBase64 === 'string' ? body.audioBase64 : '';
  const mimeType = typeof body?.mimeType === 'string' ? body.mimeType : '';
  const task = parseTask(body?.task);
  const transcript = typeof body?.transcript === 'string' ? body.transcript.trim().slice(0, 6000) : '';
  const hasAudio = !!audio && AUDIO_TYPES.test(mimeType);
  if (!task || (!hasAudio && !transcript)) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  if (audio.length > MAX_AUDIO_B64) {
    res.status(413).json({ error: 'audio too large' });
    return;
  }
  if (!(await takeSharedQuota(req, 'feedback', dailyLimit()))) {
    res.status(429).json({ error: 'daily limit reached' });
    return;
  }

  try {
    const r = await callGeminiJson(
      key,
      model,
      hasAudio
        ? [{ text: buildFeedbackPrompt(task) }, { inline_data: { mime_type: mimeType.split(';')[0], data: audio } }]
        : [{ text: buildFeedbackPrompt(task, transcript) }],
    );
    if (!r.ok) {
      res.status(502).json({ error: 'ai request failed', status: r.status });
      return;
    }
    const feedback = validateFeedback(r.json, task.points.length);
    if (!feedback) {
      res.status(502).json({ error: 'invalid ai response' });
      return;
    }
    res.status(200).json(feedback);
  } catch {
    res.status(500).json({ error: 'feedback error' });
  }
}

function parseTask(t: any): FeedbackTask | null {
  if (!t || (t.kind !== 'explain' && t.kind !== 'shadow' && t.kind !== 'live')) return null;
  const title = typeof t.title === 'string' ? t.title.slice(0, 200) : '';
  const points = Array.isArray(t.points) ? t.points.filter((p: unknown) => typeof p === 'string').slice(0, 10).map((p: string) => p.slice(0, 200)) : [];
  const modelText = typeof t.modelText === 'string' ? t.modelText.slice(0, 1500) : undefined;
  if (!title) return null;
  if (t.context === 'lesson') {
    const level = LESSON_LEVELS.includes(t.level) ? (t.level as LessonLevel) : 'A1';
    return { kind: t.kind, title, points, modelText, context: 'lesson', level };
  }
  return { kind: t.kind, title, points, modelText, ...(t.context === 'c1' || t.context === 'a2' ? { context: t.context as 'c1' | 'a2' } : {}) };
}

