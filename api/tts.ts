// Vercel Serverless Function — Azure Speech (Text-to-Speech) vekili.
// Gizli anahtarlar (MIC1/MIC2) yalnızca sunucuda kalır; istemci asla görmez.
// İstemci /api/tts?text=...&voice=... çağırır, MP3 döner.
//
// Vercel ortam değişkenleri (kullanıcı tarafından eklendi):
//   MIC1 / MIC2 = Azure Speech abonelik anahtarları (key1 / key2)
//   REGION      = Azure bölgesi (ör. westeurope)
//   ENDPUNKT    = Azure Cognitive Services endpoint (opsiyonel, bölge çıkarımı için)
//   LAB_ACCESS_CODE = (opsiyonel) ayarlanırsa yalnızca erişim çerezi olan cihazlar kullanabilir

/* eslint-disable @typescript-eslint/no-explicit-any */

import { accessConfigured, isAuthorized, logUpstream } from './_lab.js';
import { readStoredSpeech, saveStoredSpeech, ttsStorePath } from './_ttsStore.js';

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function regionFrom(endpoint?: string): string | undefined {
  if (!endpoint) return undefined;
  const m = endpoint.match(/https?:\/\/([a-z0-9-]+)\.(?:api\.cognitive|tts\.speech)/i);
  return m?.[1];
}

export default async function handler(req: any, res: any): Promise<void> {
  // LAB_ACCESS_CODE ayarlıysa yalnızca erişim çerezi olan cihazlar Azure'u kullanabilir
  // (ayarlı değilse eski davranış: açık). İstemci 401'de Web Speech'e düşer.
  if (accessConfigured() && !isAuthorized(req)) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }
  try {
    const q = req.query ?? {};
    const text = String(q.text ?? '').slice(0, 600).trim();
    const voice = String(q.voice ?? 'de-AT-IngridNeural');
    // Hız sunucuda uygulanmaz: her cümle tek dosya (normal hız) olarak okunur/arşivlenir,
    // istemci çalarken playbackRate ile yavaşlatır/hızlandırır (eski istemcilerin `rate` parametresi yok sayılır).
    if (!text) {
      res.status(400).json({ error: 'text required' });
      return;
    }

    // Erişim kodu açıkken CDN'de paylaşılan önbellek olmaz (şifresiz istek önbellekten ses almasın).
    const cacheControl = accessConfigured() ? 'private, max-age=2592000, immutable' : 'public, max-age=2592000, immutable';

    // Daha önce okunduysa kalıcı arşivden ver (Azure'a hiç gitmeden).
    const storePath = ttsStorePath(voice, text);
    const stored = await readStoredSpeech(storePath);
    if (stored) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', cacheControl);
      res.setHeader('X-TTS-Source', 'archive');
      res.status(200).send(stored);
      return;
    }

    // Copy-pasted env values often carry spaces/quotes → Azure 401. Try every key × region pair.
    const clean = (v?: string) => (v ?? '').trim().replace(/^['"]|['"]$/g, '').trim();
    const keys = [...new Set([clean(process.env.MIC1), clean(process.env.MIC2)].filter(Boolean))];
    const regions = [
      ...new Set([clean(process.env.REGION).toLowerCase().replace(/\s+/g, ''), regionFrom(clean(process.env.ENDPUNKT)) ?? ''].filter(Boolean)),
    ];
    if (!keys.length || !regions.length) {
      res.status(503).json({ error: 'azure not configured' });
      return;
    }

    // tr-TR / es-ES / en-GB: Yolda Almanca reads the meaning (voice name to verify in Azure voice list).
    const lang = voice.startsWith('de-AT')
      ? 'de-AT'
      : voice.startsWith('de-CH')
        ? 'de-CH'
        : voice.startsWith('tr-TR')
          ? 'tr-TR'
          : voice.startsWith('es-ES')
            ? 'es-ES'
            : voice.startsWith('en-GB')
              ? 'en-GB'
              : 'de-DE';
    const ssml =
      `<speak version='1.0' xml:lang='${lang}'>` +
      `<voice xml:lang='${lang}' name='${escapeXml(voice)}'>` +
      `${escapeXml(text)}` +
      `</voice></speak>`;

    let azure: Response | undefined;
    let used = '';
    attempts: for (const [ki, key] of keys.entries())
      for (const region of regions) {
        azure = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': key,
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
            'User-Agent': 'deutschweg',
          },
          body: ssml,
        });
        used = `key=MIC${ki + 1} region=${region}`;
        // Only auth errors are worth retrying with another key/region.
        if (azure.ok || (azure.status !== 401 && azure.status !== 403)) break attempts;
        await logUpstream('azure tts', azure, `${used} voice=${voice}`);
      }

    if (!azure || !azure.ok) {
      if (azure && azure.status !== 401 && azure.status !== 403) await logUpstream('azure tts', azure, `${used} voice=${voice}`);
      res.status(502).json({ error: 'azure tts failed', status: azure?.status ?? 0 });
      return;
    }
    if (used !== `key=MIC1 region=${regions[0]}`) console.warn(`[azure] fallback worked: ${used}`);

    const buf = Buffer.from(await azure.arrayBuffer());
    // Önce arşive yaz (yanıt sonrası sunucusuz işlev donabilir); hata sesi engellemez.
    await saveStoredSpeech(storePath, buf);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('X-TTS-Source', 'azure');
    res.status(200).send(buf);
  } catch {
    res.status(500).json({ error: 'tts error' });
  }
}
