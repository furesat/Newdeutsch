// Speaking Lab erişim kodu: GET durum, POST {code} doğrula + çerez, DELETE çıkış.
import { accessConfigured, accessCookie, clearedCookie, isAuthorized, safeEqual } from './_lab.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

export default async function handler(req: any, res: any): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');
  const configured = accessConfigured();
  const aiConfigured = !!(process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL);
  const liveConfigured = !!(process.env.GEMINI_API_KEY && process.env.GEMINI_LIVE_MODEL);
  const speechConfigured = !!(process.env.GEMINI_API_KEY && process.env.GEMINI_TTS_MODEL);

  if (req.method === 'GET') {
    res.status(200).json({ configured, open: !configured, aiConfigured, liveConfigured, speechConfigured, authorized: isAuthorized(req) });
    return;
  }
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearedCookie());
    res.status(200).json({ authorized: false });
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  const code = process.env.LAB_ACCESS_CODE;
  if (!code) {
    res.status(503).json({ error: 'access code not configured' });
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const given = typeof body?.code === 'string' ? body.code.trim() : '';
  if (!given || !safeEqual(given, code)) {
    await new Promise((r) => setTimeout(r, 400)); // deneme yanılmayı yavaşlat
    res.status(401).json({ error: 'wrong code' });
    return;
  }
  res.setHeader('Set-Cookie', accessCookie(code));
  res.status(200).json({ authorized: true });
}

function safeJson(s: string): any {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
