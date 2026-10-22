import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetAzureAvailability, speakAzure, stopAzure } from './azureSpeech';

// Codex #259: saved B1 listening mistakes replay through speakAzure, and /api/tts reads 600 characters.
const played: string[] = [];
let autoEnd = true;
class FakeAudio {
  onplaying?: () => void;
  onended?: () => void;
  onerror?: () => void;
  defaultPlaybackRate = 1;
  playbackRate = 1;
  constructor(public src: string) {}
  pause() {}
  play() {
    played.push(new URL(this.src, 'http://x').searchParams.get('text') ?? '');
    queueMicrotask(() => {
      this.onplaying?.();
      if (autoEnd) queueMicrotask(() => this.onended?.());
    });
    return Promise.resolve();
  }
}
const script = Array.from({ length: 30 }, (_, i) => `Satz ${i + 1}: Das ist ein ganz normaler deutscher Satz für den Test.`).join(' ');
const flush = async () => {
  for (let i = 0; i < 200; i++) await Promise.resolve();
};

beforeEach(() => {
  played.length = 0;
  autoEnd = true;
  vi.stubGlobal('Audio', FakeAudio);
});
afterEach(() => {
  resetAzureAvailability();
  vi.unstubAllGlobals();
});

describe('speakAzure reads long scripts completely', () => {
  it('requests parts of at most 600 characters, in order, and ends once', async () => {
    const onEnd = vi.fn();
    await speakAzure(script, { onEnd });
    await flush();
    expect(played.length).toBeGreaterThan(1);
    expect(played.every((t) => t.length <= 600)).toBe(true);
    expect(played.join(' ')).toBe(script);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('does not continue with the next part after stopAzure', async () => {
    autoEnd = false;
    const onEnd = vi.fn();
    await speakAzure(script, { onEnd });
    await flush();
    stopAzure();
    expect(played).toHaveLength(1);
    expect(onEnd).not.toHaveBeenCalled();
  });
});
