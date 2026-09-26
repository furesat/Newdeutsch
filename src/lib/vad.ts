// Yerel ses etkinliği algılama (VAD) — tepki süresi ölçümü için (SPEAKING_LAB_SPEC §7).
// Enerji tabanlı: 20 ms çerçeve RMS → dBFS; eşik = ortam gürültüsü + 9,5 dB (≈ ×3 genlik),
// en az −50 dBFS. Konuşma başlangıcı = eşik üstü ≥ 3 ardışık çerçeve (60 ms).
// Ses buluta gönderilmez; yalnızca seviye ölçülür.

export const VAD_FRAME_MS = 20;
export const VAD_MIN_ONSET_FRAMES = 3;
export const VAD_THRESHOLD_MARGIN_DB = 9.5;
export const VAD_MIN_THRESHOLD_DB = -50;
export const VAD_SILENCE_END_MS = 1500;

export function frameRms(samples: ArrayLike<number>): number {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

export function rmsToDb(rms: number): number {
  return rms > 0 ? 20 * Math.log10(rms) : -120;
}

/** Ortam gürültüsü çerçevelerinden (dB) konuşma eşiği. Medyan kullanılır (tek tık sesine dayanıklı). */
export function calibrateThreshold(noiseDb: number[]): number {
  if (!noiseDb.length) return VAD_MIN_THRESHOLD_DB;
  const sorted = [...noiseDb].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  return Math.max(VAD_MIN_THRESHOLD_DB, median + VAD_THRESHOLD_MARGIN_DB);
}

/** Eşik üstü ≥ minFrames ardışık çerçevenin ilkinin indeksi; yoksa -1. */
export function detectOnset(framesDb: number[], thresholdDb: number, minFrames = VAD_MIN_ONSET_FRAMES): number {
  let run = 0;
  for (let i = 0; i < framesDb.length; i++) {
    run = framesDb[i] >= thresholdDb ? run + 1 : 0;
    if (run >= minFrames) return i - minFrames + 1;
  }
  return -1;
}

/**
 * Akış hâlinde çerçeve alan durum makinesi. Mikrofon ve test aynı mantığı kullanır.
 * `push` her çerçeve için çağrılır; başlangıç/bitiş olayları zaman damgasıyla döner.
 */
export class OnsetTracker {
  private run = 0;
  private runStart = 0;
  private lastVoice = 0;
  onsetAt: number | null = null;
  endedAt: number | null = null;

  constructor(
    private thresholdDb: number,
    private silenceEndMs = VAD_SILENCE_END_MS,
    private minFrames = VAD_MIN_ONSET_FRAMES,
  ) {}

  push(db: number, at: number): 'onset' | 'end' | null {
    if (this.endedAt !== null) return null;
    const voiced = db >= this.thresholdDb;
    if (this.onsetAt === null) {
      if (voiced) {
        if (this.run === 0) this.runStart = at;
        this.run += 1;
        if (this.run >= this.minFrames) {
          this.onsetAt = this.runStart;
          this.lastVoice = at;
          return 'onset';
        }
      } else {
        this.run = 0;
      }
      return null;
    }
    if (voiced) this.lastVoice = at;
    else if (at - this.lastVoice >= this.silenceEndMs) {
      this.endedAt = at;
      return 'end';
    }
    return null;
  }
}

export function micSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia &&
    typeof window !== 'undefined' &&
    typeof (window.AudioContext ?? (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext) === 'function'
  );
}

/** Mikrofon seviyesini 20 ms aralıkla dBFS olarak bildirir. */
export class MicLevelMeter {
  private stream: MediaStream | null = null;
  private ctx: AudioContext | null = null;
  private timer: number | null = null;

  async start(onFrame: (db: number, at: number) => void): Promise<void> {
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false },
    });
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    const source = this.ctx.createMediaStreamSource(this.stream);
    const analyser = this.ctx.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    this.timer = window.setInterval(() => {
      analyser.getFloatTimeDomainData(buf);
      onFrame(rmsToDb(frameRms(buf)), performance.now());
    }, VAD_FRAME_MS);
  }

  /** Kayıt için aynı mikrofon akışı (ikinci izin istemeden). */
  getStream(): MediaStream | null {
    return this.stream;
  }

  stop(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    void this.ctx?.close().catch(() => {});
    this.ctx = null;
  }
}
