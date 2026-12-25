// Kalıcı ses arşivi (Vercel Blob): her cümle Azure'da bir kez okunur, MP3 saklanır, sonra hep arşivden gelir.
// Blob deposu bağlı değilse (BLOB_READ_WRITE_TOKEN veya OIDC için BLOB_STORE_ID yok) hiçbir şey yapmaz → eski davranış.
// Yeni Vercel depoları token yerine OIDC + BLOB_STORE_ID verir; @vercel/blob ikisini de kendisi çözer.
// Depo "Private" oluşturulmalı; arşiv hatası sesi asla engellemez (yalnızca loglanır).
import { createHash } from 'node:crypto';

/** Depo reddederse (kota doldu, askıya alındı) bu süre boyunca hiç denenmez: her istek boşuna iki tur beklemesin. */
const PAUSE_MS = 60 * 60 * 1000;
let pausedUntil = 0;

function noteFailure(e: unknown): void {
  if (/suspended|403|forbidden/i.test(e instanceof Error ? e.message : String(e))) pausedUntil = Date.now() + PAUSE_MS;
}

export function ttsStoreEnabled(): boolean {
  if (Date.now() < pausedUntil) return false;
  return !!(process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim());
}

/** Aynı ses + metin → tek dosya (normal hızda; hızı istemci çalarken uygular). v2: Azure SSML/format değişirse sürüm artırılır. */
export function ttsStorePath(voice: string, text: string): string {
  const hash = createHash('sha256').update(`${voice}\n${text}`).digest('hex');
  return `tts/v2/${voice.replace(/[^A-Za-z0-9-]/g, '')}/${hash}.mp3`;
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
    noteFailure(e);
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
    noteFailure(e);
    console.warn('[tts-store] save failed', e instanceof Error ? e.message : e);
  }
}
