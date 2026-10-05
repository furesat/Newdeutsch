// Kalıcı ses arşivi (Vercel Blob): her cümle Azure'da bir kez okunur, MP3 saklanır, sonra hep arşivden gelir.
// Blob deposu bağlı değilse (BLOB_READ_WRITE_TOKEN veya OIDC için BLOB_STORE_ID yok) hiçbir şey yapmaz → eski davranış.
// Yeni Vercel depoları token yerine OIDC + BLOB_STORE_ID verir; @vercel/blob ikisini de kendisi çözer.
// Depo "Private" oluşturulmalı; arşiv hatası sesi asla engellemez (yalnızca loglanır).
import { createHash } from 'node:crypto';

export function ttsStoreEnabled(): boolean {
  return !!(process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim());
}

/** Aynı ses + hız + metin → aynı dosya. v1: Azure SSML/format değişirse sürüm artırılır. */
export function ttsStorePath(voice: string, rate: number, text: string): string {
  const r = (Math.round(rate * 100) / 100).toFixed(2);
  const hash = createHash('sha256').update(`${voice}\n${r}\n${text}`).digest('hex');
  return `tts/v1/${voice.replace(/[^A-Za-z0-9-]/g, '')}/${r}/${hash}.mp3`;
}

export async function readStoredSpeech(path: string): Promise<Buffer | null> {
  if (!ttsStoreEnabled()) return null;
  try {
    const { get } = await import('@vercel/blob');
    const hit = await get(path, { access: 'private' });
    if (!hit || hit.statusCode !== 200) return null;
    const buf = Buffer.from(await new Response(hit.stream).arrayBuffer());
    return buf.length ? buf : null;
  } catch (e) {
    console.warn('[tts-store] read failed', e instanceof Error ? e.message : e);
    return null;
  }
}

export async function saveStoredSpeech(path: string, buf: Buffer): Promise<void> {
  if (!ttsStoreEnabled() || !buf.length) return;
  try {
    const { put } = await import('@vercel/blob');
    await put(path, buf, {
      access: 'private',
      contentType: 'audio/mpeg',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } catch (e) {
    console.warn('[tts-store] save failed', e instanceof Error ? e.message : e);
  }
}
