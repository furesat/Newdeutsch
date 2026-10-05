// Vercel Serverless Function — Azure Speech Pronunciation Assessment proxy.
// Browser records short 16 kHz mono PCM WAV. Azure keys never leave the server.

/* eslint-disable @typescript-eslint/no-explicit-any */

import { accessConfigured, isAuthorized, logUpstream } from './_lab.js';

function clean(v?: string): string {
  return (v ?? '').trim().replace(/^['"]|['"]$/g, '').trim();
}

function regionFrom(endpoint?: string): string | undefined {
  if (!endpoint) return undefined;
  const m = endpoint.match(/https?:\/\/([a-z0-9-]+)\.(?:api\.cognitive|tts\.speech|stt\.speech)/i);
  return m?.[1];
}

async function rawBody(req: any): Promise<Buffer> {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (req.body instanceof Uint8Array) return Buffer.from(req.body);
  if (typeof req.body === 'string') return Buffer.from(req.body, 'binary');

  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks);
}

function num(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 10) / 10 : null;
}

function normalizeAzure(payload: any) {
  const best = payload?.NBest?.[0] ?? {};
  const pa = best?.PronunciationAssessment ?? {};
  const words = Array.isArray(best?.Words)
    ? best.Words.map((w: any) => ({
        word: String(w?.Word ?? ''),
        accuracyScore: num(w?.PronunciationAssessment?.AccuracyScore),
        errorType: String(w?.PronunciationAssessment?.ErrorType ?? 'None'),
        phonemes: Array.isArray(w?.Phonemes)
          ? w.Phonemes.map((p: any) => ({
              phoneme: String(p?.Phoneme ?? ''),
              accuracyScore: num(p?.PronunciationAssessment?.AccuracyScore),
            }))
          : [],
      }))
    : [];

  return {
    source: 'azure',
    text: String(best?.Display ?? payload?.DisplayText ?? ''),
    pronunciationScore: num(pa?.PronScore),
    accuracyScore: num(pa?.AccuracyScore),
    fluencyScore: num(pa?.FluencyScore),
    completenessScore: num(pa?.CompletenessScore),
    words,
  };
}

export default async function handler(req: any, res: any): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  if (accessConfigured() && !isAuthorized(req)) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  try {
    const reference = String(req.query?.reference ?? '').trim().slice(0, 600);
    if (!reference) {
      res.status(400).json({ error: 'reference required' });
      return;
    }

    const audio = await rawBody(req);
    if (audio.length < 64) {
      res.status(400).json({ error: 'audio required' });
      return;
    }
    if (audio.length > 4_000_000) {
      res.status(413).json({ error: 'audio too large' });
      return;
    }

    const keys = [...new Set([clean(process.env.MIC1), clean(process.env.MIC2)].filter(Boolean))];
    const regions = [
      ...new Set([
        clean(process.env.REGION).toLowerCase().replace(/\s+/g, ''),
        regionFrom(clean(process.env.ENDPUNKT)) ?? '',
      ].filter(Boolean)),
    ];
    if (!keys.length || !regions.length) {
      res.status(503).json({ error: 'azure not configured' });
      return;
    }

    const assessment = Buffer.from(JSON.stringify({
      ReferenceText: reference,
      GradingSystem: 'HundredMark',
      Granularity: 'Phoneme',
      Dimension: 'Comprehensive',
      EnableMiscue: true,
    }), 'utf8').toString('base64');

    let azure: Response | undefined;
    let used = '';

    attempts: for (const [ki, key] of keys.entries()) {
      for (const region of regions) {
        const url =
          `https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=de-DE&format=detailed`;
        azure = await fetch(url, {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': key,
            'Pronunciation-Assessment': assessment,
            'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000',
            Accept: 'application/json',
          },
          body: audio,
        });
        used = `key=MIC${ki + 1} region=${region}`;
        if (azure.ok || (azure.status !== 401 && azure.status !== 403)) break attempts;
        await logUpstream('azure pronunciation', azure, used);
      }
    }

    if (!azure || !azure.ok) {
      if (azure && azure.status !== 401 && azure.status !== 403) {
        await logUpstream('azure pronunciation', azure, used);
      }
      res.status(502).json({ error: 'azure pronunciation failed', status: azure?.status ?? 0 });
      return;
    }

    const payload = await azure.json() as any;
    if (payload?.RecognitionStatus && payload.RecognitionStatus !== 'Success') {
      res.status(422).json({ error: 'speech not recognized', status: payload.RecognitionStatus });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(normalizeAzure(payload));
  } catch (error) {
    console.error('[pronunciation]', error);
    res.status(500).json({ error: 'pronunciation error' });
  }
}
