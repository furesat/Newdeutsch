// Konuşmacı kulağı (deneysel): Gemini TTS ile "Avusturya tarzı" seslendirme. Metin + bölge tarzı → WAV.
// Anahtar yalnızca sunucuda. Model adı ortamdan: GEMINI_TTS_MODEL (güncel adı Google dokümanından; to verify).
import { dailyLimit, isAuthorized, logUpstream, safeJson } from './_lab.js';
import { takeSharedQuota } from './_quota.js';

/* eslint-disable @typescript-eslint/no-explicit-any */

export const TTS_STYLES = {
  salzburg: 'wie ein freundlicher Hotelgast aus Salzburg, mit natürlichem österreichischem (bairisch-österreichischem) Akzent und entspannter Sprechweise',
  wien: 'wie eine Wienerin oder ein Wiener im Alltag, mit deutlichem Wiener Tonfall und gemütlichem Sprechtempo',
  tirol: 'wie ein Gast aus Tirol, mit hörbarem Tiroler Akzent',
} as const;
export type TtsStyle = keyof typeof TTS_STYLES;
/** Hazır Gemini sesleri (ad listesi Google dokümanından; to verify). */
export const TTS_VOICES = ['Kore', 'Puck', 'Charon', 'Aoede'] as const;
const MAX_TEXT = 300;

export function buildTtsPrompt(text: string, style: TtsStyle): string {
  return `Lies den folgenden deutschen Satz laut vor, ${TTS_STYLES[style]}. Sprich nur den Satz, ohne Einleitung:\n${text}`;
}

/** Ham 16 bit PCM → WAV (Gemini TTS ham PCM döndürür). */
export function pcmToWav(pcm: Buffer, sampleRate: number): Buffer {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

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
  const model = process.env.GEMINI_TTS_MODEL;
  if (!key || !model) {
    res.status(503).json({ error: 'speech not configured' });
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const text = typeof body?.text === 'string' ? body.text.trim() : '';
  const style = body?.style as TtsStyle;
  const voice = TTS_VOICES.includes(body?.voice) ? (body.voice as string) : TTS_VOICES[0];
  if (!text || text.length > MAX_TEXT || !(style in TTS_STYLES)) {
    res.status(400).json({ error: 'bad request' });
    return;
  }
  // Her cümle bir çağrı: genel AI kotasının iki katı (varsayılan 120/gün, örnek başına).
  if (!(await takeSharedQuota(req, 'speech', dailyLimit() * 2))) {
    res.status(429).json({ error: 'daily limit reached' });
    return;
  }
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: buildTtsPrompt(text, style) }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
        },
      }),
    });
    if (!r.ok) {
      await logUpstream('gemini tts', r, model);
      res.status(502).json({ error: 'speech failed', status: r.status });
      return;
    }
    const data: any = await r.json();
    const part = data?.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data || p?.inline_data?.data);
    const inline = part?.inlineData ?? part?.inline_data;
    if (!inline?.data) {
      res.status(502).json({ error: 'no audio' });
      return;
    }
    const mime: string = inline.mimeType ?? inline.mime_type ?? '';
    const rate = Number(/rate=(\d+)/.exec(mime)?.[1]) || 24_000;
    const wav = pcmToWav(Buffer.from(inline.data, 'base64'), rate);
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'private, max-age=604800');
    res.status(200).send(wav);
  } catch {
    res.status(500).json({ error: 'speech error' });
  }
}
