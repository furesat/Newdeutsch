// Speaking Lab AI geri bildirimi: kayıt (base64) + görev bağlamı → Gemini → doğrulanmış JSON.
// Anahtar yalnızca sunucuda. Model adı ortamdan (GEMINI_MODEL; güncel ad Google dokümanından).
import { dailyLimit, isAuthorized, takeQuota } from './_lab';
import { buildFeedbackPrompt, validateFeedback, type FeedbackTask } from '../src/lib/labFeedback';

/* eslint-disable @typescript-eslint/no-explicit-any */

const MAX_AUDIO_B64 = 4_000_000; // Vercel gövde sınırının altında (~3 MB ses)
const AUDIO_TYPES = /^audio\/(webm|mp4|ogg|mpeg|wav|x-wav|aac)(;.*)?$/;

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
  if (!audio || !AUDIO_TYPES.test(mimeType) || !task) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  if (audio.length > MAX_AUDIO_B64) {
    res.status(413).json({ error: 'audio too large' });
    return;
  }
  if (!takeQuota('feedback', dailyLimit())) {
    res.status(429).json({ error: 'daily limit reached' });
    return;
  }

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: buildFeedbackPrompt(task) }, { inline_data: { mime_type: mimeType.split(';')[0], data: audio } }],
          },
        ],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
      }),
    });
    if (!r.ok) {
      res.status(502).json({ error: 'ai request failed', status: r.status });
      return;
    }
    const data: any = await r.json();
    const text: string = data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text ?? '').join('') ?? '';
    const feedback = validateFeedback(safeJson(text), task.points.length);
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
  if (!t || (t.kind !== 'explain' && t.kind !== 'shadow')) return null;
  const title = typeof t.title === 'string' ? t.title.slice(0, 200) : '';
  const points = Array.isArray(t.points) ? t.points.filter((p: unknown) => typeof p === 'string').slice(0, 10).map((p: string) => p.slice(0, 200)) : [];
  const modelText = typeof t.modelText === 'string' ? t.modelText.slice(0, 1500) : undefined;
  if (!title) return null;
  return { kind: t.kind, title, points, modelText };
}

function safeJson(s: string): any {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
