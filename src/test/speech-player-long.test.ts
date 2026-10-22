import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/speakerPool', () => ({ fetchSpeech: vi.fn() }));
import { fetchSpeech } from '@/lib/speakerPool';
import { playSpeech, playLimitMs } from '@/lib/speechPlayer';

// Codex #259: B1 listening scripts (170–290 words) run longer than the old fixed 40 s limit.
let endAfter = 0;
const devices = { speak: vi.fn(), cancel: vi.fn(), getVoices: vi.fn(() => [{ lang: 'de-DE' }]) };
class DeviceUtterance {
  constructor(public text: string) {}
  onstart?: () => void;
  onend?: () => void;
  onerror?: () => void;
}
class AudioTrack {
  onplaying?: () => void;
  onended?: () => void;
  onerror?: () => void;
  pause = vi.fn();
  removeAttribute = vi.fn();
  play() {
    this.onplaying?.();
    if (endAfter) setTimeout(() => this.onended?.(), endAfter);
    return Promise.resolve();
  }
}
const words = (n: number) => Array.from({ length: n }, (_, i) => `Wort${i}`).join(' ');
const opts = (useAzure: boolean) => ({ voice: 'de-DE-KatjaNeural', lang: 'de-DE', useAzure });

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  vi.stubGlobal('Audio', AudioTrack);
  vi.stubGlobal('SpeechSynthesisUtterance', DeviceUtterance);
  vi.stubGlobal('speechSynthesis', devices);
  devices.speak.mockImplementation((u: DeviceUtterance) => {
    u.onstart?.();
    if (endAfter) setTimeout(() => u.onend?.(), endAfter);
  });
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  endAfter = 0;
});

describe('speech player limits follow the length of the text', () => {
  it('keeps 40 s for short texts and grows for long scripts', () => {
    expect(playLimitMs('Kurzer Satz.', 1)).toBe(40_000);
    expect(playLimitMs(words(300), 1)).toBeGreaterThan(150_000);
  });

  it('lets a 300-word device track play for 100 s', async () => {
    endAfter = 100_000;
    const done = playSpeech(words(300), opts(false), new AbortController().signal);
    await vi.advanceTimersByTimeAsync(100_000);
    await expect(done).resolves.toBeUndefined();
  });

  it('lets a 300-word server track play for 100 s', async () => {
    endAfter = 100_000;
    vi.mocked(fetchSpeech).mockResolvedValueOnce(new Blob(['audio']));
    const done = playSpeech(words(300), opts(true), new AbortController().signal);
    await vi.advanceTimersByTimeAsync(100_000);
    await expect(done).resolves.toBeUndefined();
    expect(devices.speak).not.toHaveBeenCalled();
  });

  it('still stops a short track that never ends', async () => {
    const done = playSpeech('Kurzer Satz.', opts(false), new AbortController().signal);
    const check = expect(done).rejects.toThrow('audio-timeout');
    await vi.advanceTimersByTimeAsync(40_001);
    await check;
  });
});
