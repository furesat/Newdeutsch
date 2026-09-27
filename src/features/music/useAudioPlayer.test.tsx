import { describe, it, expect, vi, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import { useAudioPlayer } from '@/features/music/useAudioPlayer';

function Player({ title }: { title: string }) {
  const { ref } = useAudioPlayer({ title, artist: 'Sänger' });
  return <audio ref={ref} />;
}

describe('useAudioPlayer Media Session', () => {
  const nav = navigator as Navigator & { mediaSession?: unknown };
  afterEach(() => {
    delete (nav as { mediaSession?: unknown }).mediaSession;
    vi.unstubAllGlobals();
  });

  it('kilit ekranı bilgisi + tuşları ayarlar, çıkışta temizler', () => {
    const handlers = new Map<string, unknown>();
    const ms = { metadata: null as unknown, setActionHandler: vi.fn((a: string, fn: unknown) => handlers.set(a, fn)) };
    Object.defineProperty(nav, 'mediaSession', { value: ms, configurable: true });
    vi.stubGlobal('MediaMetadata', class { constructor(public init: unknown) {} });
    const { unmount } = render(<Player title="Tage wie diese" />);
    expect((ms.metadata as { init: { title: string } }).init.title).toBe('Tage wie diese');
    expect(typeof handlers.get('play')).toBe('function');
    expect(typeof handlers.get('seekto')).toBe('function');
    unmount();
    expect(ms.metadata).toBeNull();
    expect(handlers.get('play')).toBeNull();
  });

  it('Media Session yoksa çökmez', () => {
    expect(() => render(<Player title="X" />)).not.toThrow();
  });
});
