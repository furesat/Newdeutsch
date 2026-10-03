import { fetchSpeech } from '@/lib/speakerPool';

const cache = new Map<string, Promise<Blob>>();
const abortError = () => new DOMException('Playback cancelled', 'AbortError');

/** Uses the existing server TTS proxy, then device German speech. No keys / speech uploads. */
export async function playGoethe(
  text: string,
  useAzure: boolean,
  signal: AbortSignal,
  onStart: () => void = () => {},
) {
  if (signal.aborted) throw abortError();
  if (useAzure) {
    try {
      let pending = cache.get(text);
      if (!pending) {
        pending = fetchSpeech(text, 'de-DE-KatjaNeural', 1);
        cache.set(text, pending);
        pending.catch(() => cache.delete(text));
      }
      const blob = await speechBlob(pending, signal);
      if (signal.aborted) throw abortError();
      const url = URL.createObjectURL(blob);
      try {
        await playAudio(url, signal, onStart);
        return;
      } finally {
        URL.revokeObjectURL(url);
      }
    } catch (e) {
      if (
        signal.aborted ||
        (e instanceof DOMException && e.name === 'AbortError')
      )
        throw abortError();
      // If a started track fails, do not silently restart it with another voice.
      if (e instanceof Error && e.message === 'audio-interrupted') throw e;
    }
  }
  await playDevice(text, signal, onStart);
}

function speechBlob(pending: Promise<Blob>, signal: AbortSignal) {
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
    }, 8000);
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

function playAudio(url: string, signal: AbortSignal, onStart: () => void) {
  return new Promise<void>((resolve, reject) => {
    const audio = new Audio(url);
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
      40_000,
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
function playDevice(text: string, signal: AbortSignal, onStart: () => void) {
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
    utterance.lang = 'de-DE';
    utterance.rate = 1;
    utterance.voice =
      speechSynthesis.getVoices().find((v) => v.lang === 'de-DE') ??
      speechSynthesis.getVoices().find((v) => v.lang.startsWith('de')) ??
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
    }, 40_000);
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
