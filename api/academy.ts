// IT-Techniker Akademie API (members only, see api/_academy.ts).
// POST { action: 'access' | 'catalog' | 'customer' | 'feedback' | 'lab' }.
// Content is never public: it ships only in this function's response. AI keys stay server-side.
import { verifyMember } from './_academy.js';
import { callGeminiJson, dailyLimit, safeJson, takeQuota, type GeminiPart } from './_lab.js';
import { academyCatalog } from '../src/academy/content/index.js';
import {
  IMAGE_TYPES,
  LAB_OUTPUT_MAX,
  MAX_IMAGE_B64,
  buildCustomerPrompt,
  buildFeedbackPrompt,
  buildLabPrompt,
  sanitizeHistory,
  validateCustomer,
  validateFeedback,
  validateLabReview,
} from '../src/academy/ai.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

const ACTIONS = new Set(['access', 'catalog', 'customer', 'feedback', 'lab']);

export default async function handler(req: any, res: any): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, private');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const action = typeof body?.action === 'string' ? body.action : '';
  if (!ACTIONS.has(action)) {
    res.status(400).json({ error: 'bad request' });
    return;
  }

  const member = await verifyMember(req);
  if (!member.ok) {
    res.status(member.status).json({ error: member.status === 503 ? 'not configured' : member.status === 401 ? 'unauthorized' : 'forbidden' });
    return;
  }

  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  const aiConfigured = !!(key && model);

  if (action === 'access') {
    res.status(200).json({ member: true, aiConfigured });
    return;
  }
  if (action === 'catalog') {
    res.status(200).json(academyCatalog());
    return;
  }

  if (!aiConfigured) {
    res.status(503).json({ error: 'ai not configured' });
    return;
  }
  const cat = academyCatalog();

  try {
    if (action === 'customer') {
      const sc = cat.scenarios.find((s) => s.id === body?.scenarioId);
      const question = typeof body?.question === 'string' ? body.question.trim().slice(0, 600) : '';
      if (!sc || !question) return void res.status(400).json({ error: 'bad request' });
      const revealed = Array.isArray(body?.revealed) ? body.revealed.filter((x: unknown) => typeof x === 'string').slice(0, 40) : [];
      if (!takeQuota('academy', dailyLimit() * 3)) return void res.status(429).json({ error: 'daily limit reached' });
      const r = await callGeminiJson(key!, model!, [{ text: buildCustomerPrompt(sc, revealed, sanitizeHistory(body?.history), question) }]);
      if (!r.ok) return void res.status(502).json({ error: 'ai request failed', status: r.status });
      const out = validateCustomer(r.json, sc, revealed);
      if (!out) return void res.status(502).json({ error: 'invalid ai response' });
      return void res.status(200).json(out);
    }

    if (action === 'feedback') {
      const sc = cat.scenarios.find((s) => s.id === body?.scenarioId);
      const lines = sanitizeHistory(body?.history);
      if (!sc || !lines.some((l) => l.role === 'tech')) return void res.status(400).json({ error: 'bad request' });
      const diagnosis = typeof body?.diagnosis === 'string' ? body.diagnosis : '';
      const actions = Array.isArray(body?.actions) ? body.actions.filter((x: unknown) => typeof x === 'string').slice(0, 10) : [];
      if (!takeQuota('academy-feedback', dailyLimit())) return void res.status(429).json({ error: 'daily limit reached' });
      const r = await callGeminiJson(key!, model!, [{ text: buildFeedbackPrompt(sc, lines, { diagnosis, actions }) }]);
      if (!r.ok) return void res.status(502).json({ error: 'ai request failed', status: r.status });
      const out = validateFeedback(r.json);
      if (!out) return void res.status(502).json({ error: 'invalid ai response' });
      return void res.status(200).json(out);
    }

    // action === 'lab'
    const lab = cat.labs.find((l) => l.id === body?.labId);
    const output = typeof body?.output === 'string' ? body.output.slice(0, LAB_OUTPUT_MAX) : '';
    const answer = typeof body?.answer === 'string' ? body.answer.slice(0, 600) : '';
    const image = typeof body?.imageBase64 === 'string' ? body.imageBase64 : '';
    const imageType = typeof body?.imageType === 'string' ? body.imageType : '';
    const hasImage = !!image && IMAGE_TYPES.test(imageType);
    if (!lab || (!output.trim() && !hasImage)) return void res.status(400).json({ error: 'bad request' });
    if (image.length > MAX_IMAGE_B64) return void res.status(413).json({ error: 'image too large' });
    if (!takeQuota('academy-feedback', dailyLimit())) return void res.status(429).json({ error: 'daily limit reached' });
    const parts: GeminiPart[] = [{ text: buildLabPrompt(lab, output, answer, hasImage) }];
    if (hasImage) parts.push({ inline_data: { mime_type: imageType, data: image } });
    const r = await callGeminiJson(key!, model!, parts);
    if (!r.ok) return void res.status(502).json({ error: 'ai request failed', status: r.status });
    const out = validateLabReview(r.json);
    if (!out) return void res.status(502).json({ error: 'invalid ai response' });
    res.status(200).json(out);
  } catch {
    res.status(500).json({ error: 'academy error' });
  }
}
