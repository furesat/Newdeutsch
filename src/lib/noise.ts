// Lobby Noise saf matematiği (SPEAKING_LAB_SPEC §5.2): SNR kazancı ve 2-down/1-up merdiven.
// Ses işleme yok; tarayıcıya bağlı kısım src/lib/noiseAudio.ts'te.

export const SNR_START_DB = 12;
export const SNR_MIN_DB = -6;
export const SNR_MAX_DB = 15;
/** İlk dönüşe kadar büyük adım, sonra ince adım. */
export const SNR_STEP_COARSE_DB = 4;
export const SNR_STEP_FINE_DB = 2;

export function rms(samples: ArrayLike<number>): number {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

/**
 * Konuşma sabitken istenen SNR'yi veren gürültü kazancı:
 * SNR = 20·log10(rmsSpeech / (gain·rmsNoise)) → gain = rmsSpeech / (rmsNoise · 10^(SNR/20)).
 */
export function noiseGainForSnr(speechRms: number, noiseRms: number, snrDb: number): number {
  if (speechRms <= 0 || noiseRms <= 0) return 0;
  return speechRms / (noiseRms * 10 ** (snrDb / 20));
}

export function snrOf(speechRms: number, noiseRms: number, noiseGain: number): number {
  return 20 * Math.log10(speechRms / (noiseRms * noiseGain));
}

export interface Staircase {
  snrDb: number;
  /** Üst üste doğru sayısı (2 doğru → zorlaş). */
  streak: number;
  /** Son yön: -1 zorlaşıyor (SNR düşüyor), +1 kolaylaşıyor, 0 başlangıç. */
  direction: -1 | 0 | 1;
  reversals: number[];
  trials: number;
}

export function newStaircase(start = SNR_START_DB): Staircase {
  return { snrDb: start, streak: 0, direction: 0, reversals: [], trials: 0 };
}

const clampSnr = (v: number) => Math.min(SNR_MAX_DB, Math.max(SNR_MIN_DB, v));

/** 2-down/1-up: ~%71 doğruluk noktasına yakınsar (Levitt, 1971). */
export function stepStaircase(s: Staircase, correct: boolean): Staircase {
  const step = s.reversals.length ? SNR_STEP_FINE_DB : SNR_STEP_COARSE_DB;
  let { snrDb, streak, direction } = s;
  const reversals = [...s.reversals];
  let move: -1 | 0 | 1 = 0;
  if (correct) {
    streak += 1;
    if (streak >= 2) {
      move = -1;
      streak = 0;
    }
  } else {
    move = 1;
    streak = 0;
  }
  if (move !== 0) {
    if (direction !== 0 && move !== direction) reversals.push(snrDb);
    direction = move;
    snrDb = clampSnr(snrDb + move * step);
  }
  return { snrDb, streak, direction, reversals, trials: s.trials + 1 };
}

/** Eşik tahmini: son 6 dönüm noktasının ortalaması; dönüş yoksa en son seviye. */
export function staircaseThreshold(s: Staircase): number {
  const last = s.reversals.slice(-6);
  if (!last.length) return s.snrDb;
  return Math.round((last.reduce((a, b) => a + b, 0) / last.length) * 10) / 10;
}

/** Eşik (dB) → beceri puanı: −6 dB (zor ortamda anlıyor) = 100, +15 dB = 0. */
export function thresholdToScore(db: number): number {
  return Math.round(Math.min(100, Math.max(0, ((SNR_MAX_DB - db) / (SNR_MAX_DB - SNR_MIN_DB)) * 100)));
}

/** Programatik pembe gürültü (Paul Kellet filtresi), deterministik rastgele ile testlenebilir. */
export function pinkNoise(length: number, random: () => number = Math.random): Float32Array {
  const out = new Float32Array(length);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  return out;
}

/** Birden çok sesi kaydırarak toplar (babble); sonuç uzunluğu `length`. */
export function mixBabble(voices: Float32Array[], length: number, offsets: number[]): Float32Array {
  const out = new Float32Array(length);
  voices.forEach((v, k) => {
    if (!v.length) return;
    const off = offsets[k] ?? 0;
    for (let i = 0; i < length; i++) out[i] += v[(i + off) % v.length];
  });
  return out;
}
