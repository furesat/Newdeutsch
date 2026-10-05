import { describe, expect, it } from 'vitest';
import { downsamplePcm, encodePcm16Wav } from '@/lib/azurePronunciation';

describe('azure pronunciation audio helpers', () => {
  it('downsamples mono PCM for Azure 16 kHz input', () => {
    const input = new Float32Array(48_000).fill(0.25);
    const out = downsamplePcm(input, 48_000, 16_000);
    expect(out.length).toBe(16_000);
    expect(out[100]).toBeCloseTo(0.25, 4);
  });

  it('encodes a valid mono PCM WAV header', async () => {
    const wav = encodePcm16Wav(new Float32Array([0, 0.5, -0.5]), 16_000);
    // jsdom Blob'unda arrayBuffer() yok; FileReader destekleniyor.
    const bytes = new Uint8Array(await new Promise<ArrayBuffer>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as ArrayBuffer);
      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(wav);
    }));
    const text = (from: number, to: number) => String.fromCharCode(...bytes.slice(from, to));
    const view = new DataView(bytes.buffer);

    expect(text(0, 4)).toBe('RIFF');
    expect(text(8, 12)).toBe('WAVE');
    expect(text(12, 16)).toBe('fmt ');
    expect(text(36, 40)).toBe('data');
    expect(view.getUint16(22, true)).toBe(1);
    expect(view.getUint32(24, true)).toBe(16_000);
    expect(view.getUint16(34, true)).toBe(16);
  });
});
