import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

type Listener = (e: Record<string, unknown>) => void;
const listeners: Record<string, Listener> = {};
const sr = {
  checkPermissions: vi.fn(async () => ({ speechRecognition: 'granted' })),
  requestPermissions: vi.fn(async () => ({ speechRecognition: 'granted' })),
  addListener: vi.fn(async (name: string, fn: Listener) => {
    listeners[name] = fn;
    return { remove: vi.fn(async () => {}) };
  }),
  start: vi.fn(async () => ({})),
  stop: vi.fn(async () => {}),
};
vi.mock('@capgo/capacitor-speech-recognition', () => ({ SpeechRecognition: sr }));

import { nativeListenOnce, nativeRecognitionAvailable } from '@/lib/nativeSpeech';
import { recognitionSupported } from '@/lib/tts';

const w = window as Window & { Capacitor?: unknown };

describe('nativeSpeech', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    w.Capacitor = { isNativePlatform: () => true, isPluginAvailable: (n: string) => n === 'SpeechRecognition' };
  });
  afterEach(() => {
    vi.useRealTimers();
    delete w.Capacitor;
  });

  it('web ortamında kapalı; eklentisiz eski iOS derlemesinde de kapalı', () => {
    delete w.Capacitor;
    expect(nativeRecognitionAvailable()).toBe(false);
    w.Capacitor = { isNativePlatform: () => true, isPluginAvailable: () => false };
    expect(nativeRecognitionAvailable()).toBe(false);
  });

  it('native eklenti varsa recognitionSupported true', () => {
    expect(recognitionSupported()).toBe(true);
  });

  it('kısmi sonuçtan sonra sessizlikte son metni bir kez teslim eder', async () => {
    const onResult = vi.fn();
    const onError = vi.fn();
    nativeListenOnce(onResult, onError, 'de-AT');
    await vi.advanceTimersByTimeAsync(0);
    expect(sr.start).toHaveBeenCalledWith(expect.objectContaining({ language: 'de-AT', partialResults: true }));
    listeners.partialResults({ matches: ['Grüß'] });
    listeners.partialResults({ matches: ['Grüß Gott'] });
    await vi.advanceTimersByTimeAsync(1600);
    listeners.listeningState({ state: 'stopped' });
    expect(onResult).toHaveBeenCalledTimes(1);
    expect(onResult).toHaveBeenCalledWith('Grüß Gott');
    expect(onError).not.toHaveBeenCalled();
    expect(sr.stop).toHaveBeenCalled();
  });

  it('hiçbir şey duyulmazsa üst sınırda hata verir', async () => {
    const onResult = vi.fn();
    const onError = vi.fn();
    nativeListenOnce(onResult, onError, 'de-DE');
    await vi.advanceTimersByTimeAsync(10050);
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onResult).not.toHaveBeenCalled();
  });

  it('izin reddi → hata, dinleme başlamaz', async () => {
    sr.checkPermissions.mockResolvedValueOnce({ speechRecognition: 'denied' });
    sr.requestPermissions.mockResolvedValueOnce({ speechRecognition: 'denied' });
    const onError = vi.fn();
    nativeListenOnce(vi.fn(), onError, 'de-AT');
    await vi.advanceTimersByTimeAsync(0);
    expect(onError).toHaveBeenCalledTimes(1);
    expect(sr.start).not.toHaveBeenCalled();
  });
});
