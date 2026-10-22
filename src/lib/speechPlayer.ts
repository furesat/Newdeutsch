// Sıralı, iptal edilebilir konuşma: önce /api/tts (Azure, anahtar sunucuda), olmazsa cihaz sesi.
// Goethe dinleme ve Yolda Almanca bunu kullanır.
import { fetchSpeech } from '@/lib/speakerPool';
import { ttsParts } from '@/lib/ttsParts';

export { ttsParts };

const cache = new Map<string, Promise<Blob>>();
const abortError = () => new DOMException('Playback cancelled', 'AbortError');

const wordCount = (text: string) => text.trim().split(/\s+/u).length;

/** Longest a track may play: 40 s, or about 0.6 s per word plus a margin for long scripts. */
export function playLimitMs(text: string, rate = 1) {
  return Math.max(40_000, Math.round((wordCount(text) * 600) / rate) + 20_000);
}

export interface SpeechOpts {
  /** Azure voice name, e.g. de-DE-KatjaNeural. */
  voice: string;
  /** Device fallback language, e.g. de-DE / tr-TR. */
  lang: string;
  rate?: number;
  useAzure: boolean;
  /** Text for device speech when it differs (e.g. a dialogue turn with its speaker label: one device voice cannot tell speakers apart). */
  deviceText?: string;
}

/** Uses the existing server TTS proxy, then device speech. No keys / speech uploads. */
export async function playSpeech(
  text: string,
  opts: SpeechOpts,
  signal: AbortSignal,
  onStart: () => void = () => {},
) {
  const rate = opts.rate ?? 1;
  if (signal.aborted) throw abortError();
  if (opts.useAzure) {
    // Long scripts are read part by part; together they count as one play.
    const parts = ttsParts(text);
    const pending = parts.map((part) => cachedSpeech(part, opts.voice));
    let started = false;
    const startOnce = () => {
      if (!started) {
        started = true;
        onStart();
      }
    };
    try {
      for (let i = 0; i < parts.length; i++) {
        const blob = await speechBlob(pending[i], signal, 8000 + wordCount(parts[i]) * 30);
        if (signal.aborted) throw abortError();
        const url = URL.createObjectURL(blob);
        try {
          await playAudio(url, signal, startOnce, rate, playLimitMs(parts[i], rate));
        } finally {
          URL.revokeObjectURL(url);
        }
      }
      return;
    } catch (e) {
      if (
        signal.aborted ||
        (e instanceof DOMException && e.name === 'AbortError')
      )
        throw abortError();
      // If a started track fails, do not silently restart it with another voice.
      if (started || (e instanceof Error && e.message === 'audio-interrupted'))
        throw new Error('audio-interrupted');
    }
  }
  await playDevice(opts.deviceText ?? text, opts.lang, rate, signal, onStart);
}

/** Starts fetching server speech early (e.g. the next speaker of a dialogue); errors are left to playSpeech. */
export function prefetchSpeech(text: string, voice: string) {
  for (const part of ttsParts(text)) cachedSpeech(part, voice).catch(() => {});
}

function cachedSpeech(text: string, voice: string) {
  const key = `${voice}|${text}`;
  let pending = cache.get(key);
  if (!pending) {
    pending = fetchSpeech(text, voice);
    cache.set(key, pending);
    pending.catch(() => cache.delete(key));
    // Keep the in-memory cache bounded for long playlists.
    if (cache.size > 80) cache.delete(cache.keys().next().value!);
  }
  return pending;
}

function speechBlob(pending: Promise<Blob>, signal: AbortSignal, waitMs: number) {
  return new Promise<Blob>((resolve, reject) => {
    const clean = () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', abort);
    };
    const abort = () => {
      clean();
      reject(abortError());
    };
    const timer = window.setTimeout(() => {
      clean();
      reject(new Error('tts-timeout'));
    }, waitMs);
    signal.addEventListener('abort', abort, { once: true });
    if (signal.aborted) {
      abort();
      return;
    }
    pending.then(
      (blob) => {
        clean();
        resolve(blob);
      },
      (error) => {
        clean();
        reject(error);
      },
    );
  });
}

function playAudio(url: string, signal: AbortSignal, onStart: () => void, rate: number, limitMs: number) {
  return new Promise<void>((resolve, reject) => {
    const audio = new Audio(url);
    audio.defaultPlaybackRate = audio.playbackRate = rate;
    let started = false;
    const finish = (error?: Error) => {
      clearTimeout(timeout);
      signal.removeEventListener('abort', abort);
      audio.onended = audio.onerror = audio.onplaying = null;
      audio.pause();
      audio.removeAttribute('src');
      if (error) reject(error);
      else resolve();
    };
    const abort = () => finish(abortError());
    const timeout = window.setTimeout(
      () => finish(new Error(started ? 'audio-interrupted' : 'audio-timeout')),
      limitMs,
    );
    signal.addEventListener('abort', abort, { once: true });
    audio.onplaying = () => {
      if (!started) {
        started = true;
        onStart();
      }
    };
    audio.onended = () => finish();
    audio.onerror = () =>
      finish(new Error(started ? 'audio-interrupted' : 'audio-error'));
    audio.play().catch(() => finish(new Error('audio-blocked')));
  });
}
function playDevice(text: string, lang: string, rate: number, signal: AbortSignal, onStart: () => void) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(abortError());
      return;
    }
    if (
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      reject(new Error('no-audio'));
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    const base = lang.slice(0, 2);
    utterance.voice =
      speechSynthesis.getVoices().find((v) => v.lang === lang) ??
      speechSynthesis.getVoices().find((v) => v.lang.startsWith(base)) ??
      null;
    const finish = (error?: Error) => {
      clearTimeout(timeout);
      signal.removeEventListener('abort', abort);
      utterance.onend = utterance.onerror = utterance.onstart = null;
      if (error) reject(error);
      else resolve();
    };
    const abort = () => {
      speechSynthesis.cancel();
      finish(abortError());
    };
    const timeout = window.setTimeout(() => {
      speechSynthesis.cancel();
      finish(new Error('audio-timeout'));
    }, playLimitMs(text, rate));
    signal.addEventListener('abort', abort, { once: true });
    utterance.onstart = () => onStart();
    utterance.onend = () => finish();
    utterance.onerror = () => finish(new Error('device-audio-error'));
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  });
}

export function waitAudio(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(abortError());
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(abortError());
    };
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal.addEventListener('abort', abort, { once: true });
  });
}
