// Almanca telaffuz (TTS): önce Azure Speech (doğal nöral ses, /api/tts vekili),
// olmazsa Web Speech API'ye düşer. Ayrıca opsiyonel konuşma tanıma.
import { speakAzure, stopAzure, azureKnownUnavailable, variedVoice, type SpeakerGender } from './azureSpeech';
import { textGender } from '@/content/speakerGenders';
import { nativeRecognitionAvailable, nativeListenOnce } from './nativeSpeech';

// Azure tercihi (Ayarlar'dan açılıp kapanır; varsayılan açık).
let preferAzure = true;
export function setAzureVoice(on: boolean): void {
  preferAzure = on;
}

let voicesCache: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  if (voicesCache.length) return voicesCache;
  voicesCache = window.speechSynthesis.getVoices();
  return voicesCache;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    voicesCache = window.speechSynthesis.getVoices();
  };
}

export function ttsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice(preferred: 'de-AT' | 'de-DE'): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  return (
    voices.find((v) => v.lang === preferred) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('de-at')) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('de')) ||
    undefined
  );
}

export interface SpeakOpts {
  rate?: number;
  accent?: 'de-AT' | 'de-DE';
  /** Belirli Azure sesi (diyalog konuşmacısı). */
  voice?: string;
  /** true: metne göre değişen ses; false: aksanın tek varsayılan sesi. */
  vary?: boolean;
  /** Konuşanın cinsiyeti (ör. "Ich heiße Gülben" içeren bir blok); yoksa metinden çıkarılır. */
  gender?: SpeakerGender;
  onEnd?: () => void;
}

function speakWeb(text: string, opts: SpeakOpts = {}): void {
  if (!ttsSupported() || !text) {
    opts.onEnd?.();
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const accent = opts.accent ?? 'de-AT';
  const voice = pickVoice(accent);
  if (voice) u.voice = voice;
  u.lang = voice?.lang ?? accent;
  u.rate = opts.rate ?? 0.9;
  u.pitch = 1;
  if (opts.onEnd) u.onend = opts.onEnd;
  synth.speak(u);
}

export function speak(text: string, opts: SpeakOpts = {}): void {
  if (!text) {
    opts.onEnd?.();
    return;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
  // Azure tercih ediliyorsa ve daha önce başarısız olmadıysa önce onu dene.
  if (preferAzure && !azureKnownUnavailable()) {
    const accent = opts.accent ?? 'de-AT';
    const voice = opts.voice ?? (opts.vary ? variedVoice(text, accent, opts.gender ?? textGender(text)) : undefined);
    speakAzure(text, { accent, voice, rate: opts.rate ?? 0.9, onEnd: opts.onEnd }).catch(() =>
      speakWeb(text, opts),
    );
    return;
  }
  speakWeb(text, opts);
}

export function stopSpeaking(): void {
  stopAzure();
  if (ttsSupported()) window.speechSynthesis.cancel();
}

// ── Speech recognition (opsiyonel) ────────────────────────────────────
type SpeechRecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: unknown) => void) | null;
  onend: (() => void) | null;
};

export function recognitionSupported(): boolean {
  if (nativeRecognitionAvailable()) return true;
  return (
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  );
}

export function listenOnce(
  onResult: (text: string) => void,
  onError?: () => void,
  accent: 'de-AT' | 'de-DE' = 'de-AT',
): () => void {
  // iOS kabuğu: Apple konuşma tanıma (WKWebView'daki Web Speech güvenilmez).
  if (nativeRecognitionAvailable()) return nativeListenOnce(onResult, onError, accent);
  if (!recognitionSupported()) {
    onError?.();
    return () => {};
  }
  const Ctor = (window as unknown as { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor })
    .SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: SpeechRecognitionCtor }).webkitSpeechRecognition;
  if (!Ctor) {
    onError?.();
    return () => {};
  }
  const rec = new Ctor();
  rec.lang = accent;
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.continuous = false;
  rec.onresult = (e) => {
    const t = e.results?.[0]?.[0]?.transcript ?? '';
    onResult(t);
  };
  rec.onerror = () => onError?.();
  try {
    rec.start();
  } catch {
    onError?.();
  }
  return () => rec.stop();
}
