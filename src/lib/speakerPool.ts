// Austrian Ear konuşmacı havuzu (SPEAKING_LAB_SPEC §5.5): aynı cümle farklı seslerden,
// değişken hız ve ses seviyesiyle (yüksek değişkenlikli dinleme eğitimi).
// Ses adları Azure nöral ses listesinden; de-CH sesleri to verify (Azure dokümanı).

export type SpeakerAccent = 'de-AT' | 'de-DE' | 'de-CH';

export interface Speaker {
  voice: string;
  accent: SpeakerAccent;
}

export const SPEAKER_POOL: Speaker[] = [
  { voice: 'de-AT-IngridNeural', accent: 'de-AT' },
  { voice: 'de-AT-JonasNeural', accent: 'de-AT' },
  { voice: 'de-DE-KatjaNeural', accent: 'de-DE' },
  { voice: 'de-DE-ConradNeural', accent: 'de-DE' },
  { voice: 'de-CH-LeniNeural', accent: 'de-CH' },
  { voice: 'de-CH-JanNeural', accent: 'de-CH' },
];

export const ACCENT_LABELS: Record<SpeakerAccent, string> = {
  'de-AT': 'Avusturya',
  'de-DE': 'Almanya',
  'de-CH': 'İsviçre',
};

/** n farklı konuşmacı; ilki her zaman Avusturyalı (hedef ortam Salzburg), sıra karışık değil. */
export function pickSpeakers(random: () => number = Math.random, n = 3): Speaker[] {
  const at = SPEAKER_POOL.filter((s) => s.accent === 'de-AT');
  const first = at[Math.floor(random() * at.length)];
  const rest = SPEAKER_POOL.filter((s) => s !== first);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [first, ...rest].slice(0, Math.max(1, Math.min(n, SPEAKER_POOL.length)));
}

/** Konuşma hızı 0,9–1,2 (0,05 adım). */
export function pickRate(random: () => number = Math.random): number {
  return Math.round((0.9 + random() * 0.3) * 20) / 20;
}

/** Çalma seviyesi 0,55–1 (sessiz misafir dahil). */
export function pickVolume(random: () => number = Math.random): number {
  return Math.round((0.55 + random() * 0.45) * 100) / 100;
}

/** Sunucu her cümleyi normal hızda verir (tek arşiv dosyası); hız çalarken `playbackRate` ile uygulanır. */
export function ttsUrl(text: string, voice: string): string {
  return `/api/tts?${new URLSearchParams({ text, voice })}`;
}

/** Azure sesini indirir; servis yoksa/yetki yoksa hata fırlatır (Web Speech ile ses değiştirilemez). */
export async function fetchSpeech(text: string, voice: string): Promise<Blob> {
  const r = await fetch(ttsUrl(text, voice), { credentials: 'same-origin' });
  if (!r.ok) throw new Error(`tts ${r.status}`);
  const blob = await r.blob();
  if (!blob.size) throw new Error('empty audio');
  return blob;
}
