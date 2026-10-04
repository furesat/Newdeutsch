// Telefon hattı benzetimi: 300–3400 Hz bant (dar bant telefon), hafif sıkıştırma ve 8 kHz örnekleme.
// OfflineAudioContext ile cihazda işlenir; desteklenmiyorsa ya da çözülemezse orijinal ses döner.

type OfflineCtor = new (channels: number, length: number, sampleRate: number) => OfflineAudioContext;

function offlineCtor(): OfflineCtor | null {
  const w = globalThis as unknown as { OfflineAudioContext?: OfflineCtor; webkitOfflineAudioContext?: OfflineCtor };
  return w.OfflineAudioContext ?? w.webkitOfflineAudioContext ?? null;
}

export const PHONE_RATE = 8000;

export async function phoneFilter(blob: Blob): Promise<Blob> {
  const Ctor = offlineCtor();
  if (!Ctor) return blob;
  try {
    const data = await blob.arrayBuffer();
    // Çözmek için geçici bağlam (örnekleme hızı kaynakla aynı kalsın diye 1 kanal 1 örnek).
    const probe = new Ctor(1, 1, 44_100);
    const src = await probe.decodeAudioData(data.slice(0));
    const length = Math.ceil(src.duration * PHONE_RATE) + PHONE_RATE / 10;
    const ctx = new Ctor(1, length, PHONE_RATE);
    const node = ctx.createBufferSource();
    node.buffer = src;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 300;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3400;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = 6;
    node.connect(hp).connect(lp).connect(comp).connect(ctx.destination);
    node.start();
    const out = await ctx.startRendering();
    return new Blob([encodeWav(out.getChannelData(0), PHONE_RATE)], { type: 'audio/wav' });
  } catch {
    return blob;
  }
}

/** 16 bit mono PCM WAV. */
export function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  v.setUint32(4, 36 + samples.length * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const x = Math.max(-1, Math.min(1, samples[i]));
    v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true);
  }
  return buf;
}
