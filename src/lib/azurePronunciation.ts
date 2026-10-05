// Cross-platform real pronunciation assessment for short lesson phrases.
// Captures mono PCM in-browser, encodes 16 kHz WAV, and sends it to our
// server-side Azure Speech proxy. Azure credentials never reach the client.
//
// Tested design targets:
// - Android Chrome / installed PWA
// - Windows/macOS Chrome, Edge and Firefox
// - iOS Safari / Capacitor WebView

export interface AzurePhonemeScore {
  phoneme: string;
  accuracyScore: number | null;
}

export interface AzureWordScore {
  word: string;
  accuracyScore: number | null;
  errorType: string;
  phonemes: AzurePhonemeScore[];
}

export interface AzurePronunciationResult {
  source: 'azure';
  text: string;
  pronunciationScore: number | null;
  accuracyScore: number | null;
  fluencyScore: number | null;
  completenessScore: number | null;
  words: AzureWordScore[];
}

export type PronunciationPermission = 'granted' | 'prompt' | 'denied' | 'unknown';

export type PronunciationCaptureErrorCode =
  | 'unsupported'
  | 'permission-denied'
  | 'no-device'
  | 'device-busy'
  | 'audio-start-failed';

export class PronunciationCaptureError extends Error {
  constructor(
    public readonly code: PronunciationCaptureErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'PronunciationCaptureError';
  }
}

export interface PronunciationRecording {
  stop: () => Promise<Blob>;
}

export interface PronunciationRecordingOptions {
  /** Called after speech has started and then stays quiet for long enough. */
  onAutoStop?: () => void;
  /** Hard capture limit. UI also has its own safety timer. */
  maxMs?: number;
}

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

const OUTPUT_RATE = 16_000;
const VOICE_RMS = 0.012;
const END_SILENCE_MS = 900;
const MIN_VOICE_MS = 300;

export function azurePronunciationSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  return Boolean(window.isSecureContext && Ctor && navigator.mediaDevices?.getUserMedia);
}

export async function pronunciationPermissionState(): Promise<PronunciationPermission> {
  if (!azurePronunciationSupported()) return 'unknown';
  const permissions = navigator.permissions;
  if (!permissions?.query) return 'unknown';
  try {
    const status = await permissions.query({ name: 'microphone' as PermissionName });
    if (status.state === 'granted' || status.state === 'prompt' || status.state === 'denied') return status.state;
  } catch {
    // Safari/WebView may not expose microphone through Permissions API.
  }
  return 'unknown';
}

function merge(chunks: Float32Array[]): Float32Array {
  const length = chunks.reduce((n, c) => n + c.length, 0);
  const out = new Float32Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

export function downsamplePcm(input: Float32Array, inputRate: number, outputRate = OUTPUT_RATE): Float32Array {
  if (inputRate === outputRate) return input;
  if (outputRate > inputRate) return input;

  const ratio = inputRate / outputRate;
  const length = Math.max(1, Math.round(input.length / ratio));
  const out = new Float32Array(length);
  let inOffset = 0;

  for (let i = 0; i < length; i++) {
    const next = Math.min(input.length, Math.round((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = inOffset; j < next; j++) {
      sum += input[j];
      count += 1;
    }
    out[i] = count ? sum / count : 0;
    inOffset = next;
  }
  return out;
}

export function encodePcm16Wav(samples: Float32Array, sampleRate = OUTPUT_RATE): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const write = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
  };

  write(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (const sample of samples) {
    const s = Math.max(-1, Math.min(1, sample));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function captureError(error: unknown): PronunciationCaptureError {
  const name = (error as { name?: string } | null)?.name ?? '';
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return new PronunciationCaptureError('permission-denied', 'microphone permission denied');
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return new PronunciationCaptureError('no-device', 'microphone not found');
  }
  if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') {
    return new PronunciationCaptureError('device-busy', 'microphone unavailable or in use');
  }
  return new PronunciationCaptureError('audio-start-failed', 'microphone capture failed');
}

function rms(samples: Float32Array): number {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

export async function startPronunciationRecording(
  options: PronunciationRecordingOptions = {},
): Promise<PronunciationRecording> {
  if (!azurePronunciationSupported()) {
    throw new PronunciationCaptureError('unsupported', 'secure microphone capture unsupported');
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: false,
      },
    });
  } catch (error) {
    throw captureError(error);
  }

  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  if (!Ctor) {
    stream.getTracks().forEach((t) => t.stop());
    throw new PronunciationCaptureError('unsupported', 'audio context unsupported');
  }

  let ctx: AudioContext;
  try {
    ctx = new Ctor();
    if (ctx.state === 'suspended') await ctx.resume();
  } catch {
    stream.getTracks().forEach((t) => t.stop());
    throw new PronunciationCaptureError('audio-start-failed', 'audio context failed');
  }

  const source = ctx.createMediaStreamSource(stream);
  // ScriptProcessor remains the broadest common path across Android Chrome,
  // desktop browsers and WKWebView. This is intentionally tiny/short-lived.
  const processor = ctx.createScriptProcessor(2048, 1, 1);
  const sink = ctx.createGain();
  sink.gain.value = 0;
  const chunks: Float32Array[] = [];
  let stopped = false;
  let voiceStartedAt = 0;
  let lastVoiceAt = 0;
  let autoStopQueued = false;
  const captureStartedAt = performance.now();
  const hardLimit = window.setTimeout(() => queueAutoStop(), options.maxMs ?? 8_000);

  function queueAutoStop() {
    if (stopped || autoStopQueued) return;
    autoStopQueued = true;
    queueMicrotask(() => options.onAutoStop?.());
  }

  processor.onaudioprocess = (event) => {
    const data = event.inputBuffer.getChannelData(0);
    const copy = new Float32Array(data);
    chunks.push(copy);

    const now = performance.now();
    if (rms(copy) >= VOICE_RMS) {
      if (!voiceStartedAt) voiceStartedAt = now;
      lastVoiceAt = now;
      return;
    }

    if (
      voiceStartedAt &&
      now - voiceStartedAt >= MIN_VOICE_MS &&
      now - lastVoiceAt >= END_SILENCE_MS
    ) {
      queueAutoStop();
    }

    // Covers very quiet microphones that never cross VOICE_RMS.
    if (!voiceStartedAt && now - captureStartedAt >= (options.maxMs ?? 8_000)) queueAutoStop();
  };

  source.connect(processor);
  processor.connect(sink);
  sink.connect(ctx.destination);

  return {
    stop: async () => {
      if (stopped) return encodePcm16Wav(new Float32Array(0));
      stopped = true;
      window.clearTimeout(hardLimit);
      processor.onaudioprocess = null;
      try { source.disconnect(); } catch {}
      try { processor.disconnect(); } catch {}
      try { sink.disconnect(); } catch {}
      stream.getTracks().forEach((t) => t.stop());

      const inputRate = ctx.sampleRate;
      await ctx.close().catch(() => {});

      const pcm = merge(chunks);
      const mono16k = downsamplePcm(pcm, inputRate, OUTPUT_RATE);
      return encodePcm16Wav(mono16k, OUTPUT_RATE);
    },
  };
}

export async function assessAzurePronunciation(
  referenceText: string,
  audio: Blob,
  signal?: AbortSignal,
): Promise<AzurePronunciationResult> {
  const response = await fetch(`/api/pronunciation?reference=${encodeURIComponent(referenceText)}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/octet-stream' },
    body: audio,
    signal,
  });

  if (!response.ok) {
    let detail = '';
    try {
      const body = await response.json() as { error?: string };
      detail = body.error ?? '';
    } catch {
      // ignore non-JSON upstream errors
    }
    throw new Error(detail || `pronunciation failed (${response.status})`);
  }

  return response.json() as Promise<AzurePronunciationResult>;
}
