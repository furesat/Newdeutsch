// Azure Speech (TTS) istemci tarafı: sesi /api/tts sunucu vekilinden MP3 olarak
// çalar. Gizli anahtar istemcide bulunmaz. Azure ulaşılamazsa (yerel geliştirme,
// yapılandırılmamış, çevrimdışı) çağıran taraf Web Speech API'ye düşer.
import { ttsParts } from './ttsParts';

// Doğal Almanca nöral sesler.
const VOICES: Record<'de-AT' | 'de-DE', string> = {
  'de-AT': 'de-AT-IngridNeural',
  'de-DE': 'de-DE-KatjaNeural',
};

export function azureVoiceFor(accent: 'de-AT' | 'de-DE'): string {
  return VOICES[accent] ?? VOICES['de-DE'];
}

// Farklı konuşmacılar (hepsi canlıda /api/tts ile denendi, 2026-10-05). İlk ikisi Avusturya aksanı.
const FEMALE: Record<'de-AT' | 'de-DE', string[]> = {
  'de-AT': ['de-AT-IngridNeural', 'de-DE-KatjaNeural', 'de-DE-LouisaNeural', 'de-DE-AmalaNeural', 'de-DE-TanjaNeural'],
  'de-DE': ['de-DE-KatjaNeural', 'de-DE-LouisaNeural', 'de-DE-AmalaNeural', 'de-DE-TanjaNeural'],
};
const MALE: Record<'de-AT' | 'de-DE', string[]> = {
  'de-AT': ['de-AT-JonasNeural', 'de-DE-ConradNeural', 'de-DE-KillianNeural', 'de-DE-ChristophNeural', 'de-DE-RalfNeural'],
  'de-DE': ['de-DE-ConradNeural', 'de-DE-KillianNeural', 'de-DE-ChristophNeural', 'de-DE-RalfNeural'],
};
// Tek kelime/cümle: Avusturya aksanı seçiliyken Avusturyalı sesler daha sık gelir.
const MIXED: Record<'de-AT' | 'de-DE', string[]> = {
  'de-AT': [
    'de-AT-IngridNeural', 'de-AT-JonasNeural', 'de-AT-IngridNeural', 'de-AT-JonasNeural',
    'de-DE-KatjaNeural', 'de-DE-ConradNeural', 'de-DE-LouisaNeural', 'de-DE-KillianNeural', 'de-DE-AmalaNeural', 'de-DE-ChristophNeural',
  ],
  'de-DE': [
    'de-DE-KatjaNeural', 'de-DE-ConradNeural', 'de-DE-LouisaNeural', 'de-DE-KillianNeural',
    'de-DE-AmalaNeural', 'de-DE-ChristophNeural', 'de-DE-TanjaNeural', 'de-DE-RalfNeural',
  ],
};

export const AZURE_VOICE_NAMES = [...new Set([...Object.values(FEMALE), ...Object.values(MALE)].flat())];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Aynı metin hep aynı sesle (arşivde tek dosya), farklı metinler farklı seslerle. */
export function variedVoice(text: string, accent: 'de-AT' | 'de-DE', gender?: SpeakerGender): string {
  const pools = gender === 'f' ? FEMALE : gender === 'm' ? MALE : MIXED;
  const pool = pools[accent] ?? pools['de-DE'];
  return pool[hash(text.trim().toLowerCase()) % pool.length];
}

export type SpeakerGender = 'f' | 'm' | undefined;

/**
 * Diyalogda her konuşmacıya ayrı ses: kadın adlarına kadın, erkek adlarına erkek sesi;
 * rol adları (Garson, Satıcı…) sırayla iki cinsiyete dağıtılır. Başlangıç sesi diyalogdan diyaloğa değişir.
 */
export function dialogueVoices(
  speakers: string[],
  accent: 'de-AT' | 'de-DE',
  genderOf: (speaker: string) => SpeakerGender,
): Record<string, string> {
  const unique = [...new Set(speakers)];
  const offset = hash(unique.join('|'));
  const used = { f: 0, m: 0 };
  const out: Record<string, string> = {};
  for (const sp of unique) {
    const g = genderOf(sp) ?? (used.f <= used.m ? 'f' : 'm');
    const pool = (g === 'f' ? FEMALE : MALE)[accent] ?? (g === 'f' ? FEMALE : MALE)['de-DE'];
    out[sp] = pool[(offset + used[g]) % pool.length];
    used[g]++;
  }
  return out;
}

/** Ses dosyası hızdan bağımsızdır (sunucuda tek arşiv kaydı); hız çalarken uygulanır. */
export function azureTtsUrl(text: string, accent: 'de-AT' | 'de-DE', voice?: string): string {
  const params = new URLSearchParams({ text, voice: voice ?? azureVoiceFor(accent) });
  return `/api/tts?${params.toString()}`;
}

// Azure başarısız olursa kısa bir süre denenmez (her kelimede boşuna istek atılmasın), sonra yeniden denenir.
// Eskiden tek bir hata (ör. erişim kodu girilmeden 401) oturum boyunca doğal sesi kapatıyordu.
const RETRY_AFTER_MS = 30_000;
let _unavailableUntil = 0;
let _current: HTMLAudioElement | null = null;
let _chain: object | null = null;

export function azureKnownUnavailable(now: number = Date.now()): boolean {
  return now < _unavailableUntil;
}

/** Erişim kodu girildiğinde vb. hemen yeniden denensin. */
export function resetAzureAvailability(): void {
  _unavailableUntil = 0;
}

export function stopAzure(): void {
  _chain = null;
  if (_current) {
    _current.pause();
    _current = null;
  }
}

/**
 * Azure ile seslendir. Başarılıysa promise çözülür (ses çalmaya başlar),
 * başarısızsa reddedilir → çağıran Web Speech'e düşmeli.
 */
export function speakAzure(
  text: string,
  opts: { accent?: 'de-AT' | 'de-DE'; voice?: string; rate?: number; onEnd?: () => void } = {},
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !text) return reject(new Error('no-window'));
    const accent = opts.accent ?? 'de-AT';
    // /api/tts reads 600 characters per request: a long script is played part by part as one track.
    const parts = ttsParts(text);
    stopAzure();
    const chain = {};
    _chain = chain;
    let started = false;
    const playPart = (i: number) => {
      const audio = new Audio(azureTtsUrl(parts[i], accent, opts.voice));
      audio.defaultPlaybackRate = audio.playbackRate = opts.rate ?? 1;
      _current = audio;
      audio.onplaying = () => {
        if (started) return;
        started = true;
        _unavailableUntil = 0;
        resolve();
      };
      audio.onended = () => {
        if (_chain !== chain) return;
        if (i + 1 < parts.length) {
          playPart(i + 1);
          return;
        }
        if (_current === audio) _current = null;
        opts.onEnd?.();
      };
      audio.onerror = () => {
        _unavailableUntil = Date.now() + RETRY_AFTER_MS;
        if (_current === audio) _current = null;
        if (!started) reject(new Error('azure-failed'));
      };
      // play() reddi genelde tarayıcının otomatik oynatma kuralıdır, Azure hatası değil: işaretleme.
      audio.play().catch(() => {
        if (!started) reject(new Error('azure-blocked'));
      });
    };
    playPart(0);
  });
}
