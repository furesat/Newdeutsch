import { describe, expect, it } from 'vitest';
import { base64ToPcm16, downsample, floatToPcm16, parseServerMessage, pcm16ToBase64, pcm16ToFloat } from './liveAudio';

describe('Live ses dönüşümleri', () => {
  it('48 kHz → 16 kHz: uzunluk üçte bir, ortalama korunur', () => {
    const x = new Float32Array(4800).fill(0.5);
    const y = downsample(x, 48000, 16000);
    expect(y.length).toBe(1600);
    expect(y[0]).toBeCloseTo(0.5, 6);
    expect(downsample(x, 16000, 16000)).toBe(x);
  });

  it('float ↔ PCM16 ve base64 gidiş-dönüş; taşma kırpılır', () => {
    const pcm = floatToPcm16(new Float32Array([0, 0.5, -0.5, 2, -2]));
    expect(Array.from(pcm)).toEqual([0, 16383, -16384, 32767, -32768]);
    const back = base64ToPcm16(pcm16ToBase64(pcm));
    expect(Array.from(back)).toEqual(Array.from(pcm));
    expect(pcm16ToFloat(new Int16Array([-32768]))[0]).toBe(-1);
  });
});

describe('Live sunucu mesajı', () => {
  it('kurulum, ses parçaları, söz kesme ve transkripsiyon', () => {
    expect(parseServerMessage({ setupComplete: {} })).toEqual({ setupComplete: true });
    const ev = parseServerMessage({
      serverContent: {
        modelTurn: { parts: [{ inlineData: { mimeType: 'audio/pcm;rate=24000', data: 'AAAA' } }, { text: 'x' }] },
        interrupted: true,
        inputTranscription: { text: 'Grüß Gott' },
        outputTranscription: { text: 'Hallo!' },
      },
    });
    expect(ev).toMatchObject({ audio: ['AAAA'], interrupted: true, inputText: 'Grüß Gott', outputText: 'Hallo!' });
    expect(parseServerMessage({ inputTranscription: { text: 'üst düzey' } }).inputText).toBe('üst düzey');
    expect(parseServerMessage('çöp')).toEqual({});
  });
});
