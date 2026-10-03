import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/speakerPool', () => ({ fetchSpeech: vi.fn() }));
import { fetchSpeech } from '@/lib/speakerPool';
import { playGoethe } from '@/features/goethe/audio';

let interrupted = false;
const devices = {
  speak: vi.fn(),
  cancel: vi.fn(),
  getVoices: vi.fn(() => [{ lang: 'de-DE' }]),
};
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
    queueMicrotask(() => (interrupted ? this.onerror?.() : this.onended?.()));
    return Promise.resolve();
  }
}
beforeEach(() => {
  vi.clearAllMocks();
  interrupted = false;
  vi.stubGlobal('Audio', AudioTrack);
  vi.stubGlobal('SpeechSynthesisUtterance', DeviceUtterance);
  vi.stubGlobal('speechSynthesis', devices);
  devices.speak.mockImplementation((u: DeviceUtterance) => {
    u.onstart?.();
    queueMicrotask(() => u.onend?.());
  });
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();
});
afterEach(() => vi.unstubAllGlobals());
describe('Goethe audio delivery', () => {
  it('falls back to German device speech when the existing TTS proxy is unavailable', async () => {
    vi.mocked(fetchSpeech).mockRejectedValueOnce(new Error('tts 401'));
    const start = vi.fn();
    await playGoethe(
      'Fallback test',
      true,
      new AbortController().signal,
      start,
    );
    expect(start).toHaveBeenCalledTimes(1);
    expect(devices.speak).toHaveBeenCalledTimes(1);
    expect(devices.speak.mock.calls[0][0]).toMatchObject({
      lang: 'de-DE',
      rate: 1,
    });
  });
  it('caches the original audio between scheduled repeats and revokes playback URLs', async () => {
    vi.mocked(fetchSpeech).mockResolvedValueOnce(new Blob(['audio']));
    const start = vi.fn();
    await playGoethe(
      'Cached track test',
      true,
      new AbortController().signal,
      start,
    );
    await playGoethe(
      'Cached track test',
      true,
      new AbortController().signal,
      start,
    );
    expect(fetchSpeech).toHaveBeenCalledTimes(1);
    expect(start).toHaveBeenCalledTimes(2);
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2);
    expect(devices.speak).not.toHaveBeenCalled();
  });
  it('does not grant a hidden extra replay by falling back after a started track fails', async () => {
    interrupted = true;
    vi.mocked(fetchSpeech).mockResolvedValueOnce(new Blob(['audio']));
    const start = vi.fn();
    await expect(
      playGoethe(
        'Interrupted track test',
        true,
        new AbortController().signal,
        start,
      ),
    ).rejects.toThrow('audio-interrupted');
    expect(start).toHaveBeenCalledTimes(1);
    expect(devices.speak).not.toHaveBeenCalled();
    expect(URL.revokeObjectURL).toHaveBeenCalled();
  });
  it('does not start late audio after navigation while its TTS fetch is pending', async () => {
    let resolve!: (blob: Blob) => void;
    vi.mocked(fetchSpeech).mockReturnValueOnce(
      new Promise((r) => {
        resolve = r;
      }),
    );
    const ctrl = new AbortController();
    const start = vi.fn();
    const playing = playGoethe('Late track test', true, ctrl.signal, start);
    const assertion = expect(playing).rejects.toMatchObject({
      name: 'AbortError',
    });
    ctrl.abort();
    resolve(new Blob(['late']));
    await assertion;
    expect(start).not.toHaveBeenCalled();
    expect(devices.speak).not.toHaveBeenCalled();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
  it('cancels device speech when leaving the exam', async () => {
    devices.speak.mockImplementation((u: DeviceUtterance) => u.onstart?.());
    const ctrl = new AbortController();
    const playing = playGoethe('Cancelled device test', false, ctrl.signal);
    const assertion = expect(playing).rejects.toMatchObject({
      name: 'AbortError',
    });
    ctrl.abort();
    await assertion;
    expect(devices.cancel).toHaveBeenCalled();
  });
});
