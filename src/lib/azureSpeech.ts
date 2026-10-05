// Azure Speech (TTS) istemci tarafı: sesi /api/tts sunucu vekilinden MP3 olarak
// çalar. Gizli anahtar istemcide bulunmaz. Azure ulaşılamazsa (yerel geliştirme,
// yapılandırılmamış, çevrimdışı) çağıran taraf Web Speech API'ye düşer.

// Doğal Almanca nöral sesler.
const VOICES: Record<'de-AT' | 'de-DE', string> = {
  'de-AT': 'de-AT-IngridNeural',
  'de-DE': 'de-DE-KatjaNeural',
};

export function azureVoiceFor(accent: 'de-AT' | 'de-DE'): string {
  return VOICES[accent] ?? VOICES['de-DE'];
}

/** Ses dosyası hızdan bağımsızdır (sunucuda tek arşiv kaydı); hız çalarken uygulanır. */
export function azureTtsUrl(text: string, accent: 'de-AT' | 'de-DE'): string {
  const params = new URLSearchParams({ text, voice: azureVoiceFor(accent) });
  return `/api/tts?${params.toString()}`;
}

// Azure başarısız olursa kısa bir süre denenmez (her kelimede boşuna istek atılmasın), sonra yeniden denenir.
// Eskiden tek bir hata (ör. erişim kodu girilmeden 401) oturum boyunca doğal sesi kapatıyordu.
const RETRY_AFTER_MS = 30_000;
let _unavailableUntil = 0;
let _current: HTMLAudioElement | null = null;

export function azureKnownUnavailable(now: number = Date.now()): boolean {
  return now < _unavailableUntil;
}

/** Erişim kodu girildiğinde vb. hemen yeniden denensin. */
export function resetAzureAvailability(): void {
  _unavailableUntil = 0;
}

export function stopAzure(): void {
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
  opts: { accent?: 'de-AT' | 'de-DE'; rate?: number; onEnd?: () => void } = {},
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !text) return reject(new Error('no-window'));
    const accent = opts.accent ?? 'de-AT';
    const url = azureTtsUrl(text, accent);
    stopAzure();
    const audio = new Audio(url);
    audio.defaultPlaybackRate = audio.playbackRate = opts.rate ?? 1;
    _current = audio;
    let started = false;
    audio.onplaying = () => {
      started = true;
      _unavailableUntil = 0;
      resolve();
    };
    audio.onended = () => {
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
  });
}
