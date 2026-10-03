import { afterEach, describe, expect, it, vi } from 'vitest';
import { azureKnownUnavailable, resetAzureAvailability, speakAzure } from './azureSpeech';

let mode: 'error' | 'blocked' | 'ok' = 'error';
class FakeAudio {
  onplaying?: () => void;
  onended?: () => void;
  onerror?: () => void;
  pause() {}
  play() {
    if (mode === 'blocked') return Promise.reject(new Error('NotAllowedError'));
    queueMicrotask(() => (mode === 'error' ? this.onerror?.() : this.onplaying?.()));
    return Promise.resolve();
  }
}
vi.stubGlobal('Audio', FakeAudio);
afterEach(() => resetAzureAvailability());

describe('Azure availability', () => {
  it('pauses Azure only briefly after a server error, then retries', async () => {
    mode = 'error';
    await expect(speakAzure('Hallo')).rejects.toThrow();
    expect(azureKnownUnavailable()).toBe(true);
    expect(azureKnownUnavailable(Date.now() + 31_000)).toBe(false);
  });
  it('does not disable Azure when the browser blocks autoplay', async () => {
    mode = 'blocked';
    await expect(speakAzure('Hallo')).rejects.toThrow();
    expect(azureKnownUnavailable()).toBe(false);
  });
  it('can be re-enabled at once (after entering the access code)', async () => {
    mode = 'error';
    await expect(speakAzure('Hallo')).rejects.toThrow();
    resetAzureAvailability();
    expect(azureKnownUnavailable()).toBe(false);
    mode = 'ok';
    await expect(speakAzure('Hallo')).resolves.toBeUndefined();
  });
});
