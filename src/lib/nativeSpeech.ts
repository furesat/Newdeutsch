// iOS kabuğunda Apple konuşma tanıma (SFSpeechRecognizer) — `listenOnce` ile aynı sözleşme.
// Web'de kullanılmaz; eklenti yalnızca native'de dinamik yüklenir.
import { hasNativePlugin } from '@/lib/pwa';

/** Son kısmi sonuçtan sonra bu kadar sessizlik → bitir. */
const SILENCE_MS = 1500;
/** Tek bir deneme için üst sınır (Web Speech continuous=false ile benzer). */
const MAX_MS = 10000;

export function nativeRecognitionAvailable(): boolean {
  return hasNativePlugin('SpeechRecognition');
}

export function nativeListenOnce(
  onResult: (text: string) => void,
  onError: (() => void) | undefined,
  lang: string,
): () => void {
  let done = false;
  let heard = '';
  let silenceTimer: ReturnType<typeof setTimeout> | undefined;
  let maxTimer: ReturnType<typeof setTimeout> | undefined;
  let cleanup: () => void = () => {};

  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(silenceTimer);
    clearTimeout(maxTimer);
    cleanup();
    if (heard.trim()) onResult(heard.trim());
    else onError?.();
  };

  void (async () => {
    try {
      const { SpeechRecognition: sr } = await import('@capgo/capacitor-speech-recognition');
      if (done) return;
      let perm = await sr.checkPermissions();
      if (perm.speechRecognition !== 'granted') perm = await sr.requestPermissions();
      if (perm.speechRecognition !== 'granted') return finish();
      if (done) return;

      const partial = await sr.addListener('partialResults', (e) => {
        const text = e.matches?.[0] ?? e.accumulatedText ?? '';
        if (!text) return;
        heard = text;
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(finish, SILENCE_MS);
      });
      const state = await sr.addListener('listeningState', (e) => {
        if (e.state === 'stopped' || e.status === 'stopped') finish();
      });
      cleanup = () => {
        void partial.remove();
        void state.remove();
        void sr.stop().catch(() => {});
      };
      if (done) return cleanup();

      maxTimer = setTimeout(finish, MAX_MS);
      await sr.start({ language: lang, maxResults: 1, partialResults: true, popup: false });
    } catch {
      finish();
    }
  })();

  // Web sürümündeki rec.stop() gibi: o ana kadar duyulanı teslim eder.
  return finish;
}
