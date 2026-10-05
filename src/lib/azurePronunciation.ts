// Real pronunciation assessment for short lesson phrases.
// Captures mono PCM in-browser, encodes 16 kHz WAV, and sends it to our
// server-side Azure Speech proxy. Azure credentials never reach the client.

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

export interface PronunciationRecording {
  stop: () => Promise<Blob>;
}

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

export function azurePronunciationSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  return !!Ctor && !!navigator.mediaDevices?.getUserMedia;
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

function downsample(input: Float32Array, inputRate: number, outputRate = 16_000): Float32Array {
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

export function encodePcm16Wav(samples: Float32Array, sampleRate = 16_000): Blob {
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

export async function startPronunciationRecording(): Promise<PronunciationRecording> {
  if (!azurePronunciationSupported()) throw new Error('microphone unsupported');

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: false,
      autoGainControl: false,
    },
  });

  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  if (!Ctor) {
    stream.getTracks().forEach((t) => t.stop());
    throw new Error('audio context unsupported');
  }

  const ctx = new Ctor();
  if (ctx.state === 'suspended') await ctx.resume();
  const source = ctx.createMediaStreamSource(stream);
  const processor = ctx.createScriptProcessor(4096, 1, 1);
  const sink = ctx.createGain();
  sink.gain.value = 0;
  const chunks: Float32Array[] = [];
  let stopped = false;

  processor.onaudioprocess = (event) => {
    const data = event.inputBuffer.getChannelData(0);
    chunks.push(new Float32Array(data));
  };

  source.connect(processor);
  processor.connect(sink);
  sink.connect(ctx.destination);

  return {
    stop: async () => {
      if (stopped) return encodePcm16Wav(new Float32Array(0));
      stopped = true;
      processor.onaudioprocess = null;
      source.disconnect();
      processor.disconnect();
      sink.disconnect();
      stream.getTracks().forEach((t) => t.stop());
      await ctx.close().catch(() => {});

      const pcm = merge(chunks);
      const mono16k = downsample(pcm, ctx.sampleRate, 16_000);
      return encodePcm16Wav(mono16k, 16_000);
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
