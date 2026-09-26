// Gespräch Live ses yardımcıları (saf): mikrofon float → 16 kHz PCM16, model PCM16 24 kHz → float,
// base64 dönüşümleri ve sunucu mesajı ayrıştırma. Tarayıcı katmanı: src/lib/liveClient.ts.

export const INPUT_RATE = 16_000;
export const OUTPUT_RATE = 24_000;

/** Basit ortalama ile yeniden örnekleme (ör. 48 kHz → 16 kHz). */
export function downsample(input: Float32Array, fromRate: number, toRate = INPUT_RATE): Float32Array {
  if (fromRate === toRate) return input;
  const ratio = fromRate / toRate;
  const out = new Float32Array(Math.floor(input.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(input.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let j = start; j < end; j++) sum += input[j];
    out[i] = sum / Math.max(1, end - start);
  }
  return out;
}

export function floatToPcm16(input: Float32Array): Int16Array {
  const out = new Int16Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

export function pcm16ToFloat(input: Int16Array): Float32Array {
  const out = new Float32Array(input.length);
  for (let i = 0; i < input.length; i++) out[i] = input[i] / 0x8000;
  return out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode(...bytes.subarray(i, i + CH));
  return btoa(bin);
}

export function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function pcm16ToBase64(pcm: Int16Array): string {
  return bytesToBase64(new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength));
}

export function base64ToPcm16(b64: string): Int16Array {
  const bytes = base64ToBytes(b64);
  return new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
}

export interface LiveEvent {
  setupComplete?: boolean;
  audio?: string[];
  inputText?: string;
  outputText?: string;
  interrupted?: boolean;
  turnComplete?: boolean;
  goAway?: boolean;
}

/** Live API sunucu mesajı → sade olay (bilinmeyen alanlar yok sayılır). */
export function parseServerMessage(raw: unknown): LiveEvent {
  const ev: LiveEvent = {};
  if (!raw || typeof raw !== 'object') return ev;
  const m = raw as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (m.setupComplete) ev.setupComplete = true;
  if (m.goAway) ev.goAway = true;
  const sc = m.serverContent;
  if (sc && typeof sc === 'object') {
    const parts: unknown[] = Array.isArray(sc.modelTurn?.parts) ? sc.modelTurn.parts : [];
    const audio = parts
      .map((p) => (p as { inlineData?: { mimeType?: string; data?: string } }).inlineData)
      .filter((d): d is { mimeType?: string; data: string } => !!d && typeof d.data === 'string' && (d.mimeType ?? 'audio/pcm').startsWith('audio/'))
      .map((d) => d.data);
    if (audio.length) ev.audio = audio;
    if (sc.interrupted) ev.interrupted = true;
    if (sc.turnComplete) ev.turnComplete = true;
    if (typeof sc.inputTranscription?.text === 'string') ev.inputText = sc.inputTranscription.text;
    if (typeof sc.outputTranscription?.text === 'string') ev.outputText = sc.outputTranscription.text;
  }
  // Bazı sürümlerde transkripsiyon üst düzeyde gelir.
  if (!ev.inputText && typeof m.inputTranscription?.text === 'string') ev.inputText = m.inputTranscription.text;
  if (!ev.outputText && typeof m.outputTranscription?.text === 'string') ev.outputText = m.outputTranscription.text;
  return ev;
}
