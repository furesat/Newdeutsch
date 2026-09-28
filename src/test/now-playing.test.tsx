import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { NowPlaying } from '@/features/music/NowPlaying';
import { SONGS } from '@/content/songs';
import { MusicPlayerProvider } from '@/features/music/MusicPlayer';

describe('Şimdi Çalıyor', () => {
  it('satırı, kontrolleri gösterir; oynat/sonraki/kapat çağrılır', () => {
    const controls = { play: vi.fn(), pause: vi.fn(), toggle: vi.fn(), seek: vi.fn(), setRate: vi.fn() };
    const onNext = vi.fn();
    const onClose = vi.fn();
    render(
      <MusicPlayerProvider>
      <NowPlaying
        song={SONGS[0]}
        state={{ playing: false, currentTime: 10, duration: 200, rate: 1, ready: true, error: false }}
        controls={controls}
        line={{ index: 0, de: 'Ich wart seit Wochen', tr: 'Haftalardır bekliyorum' }}
        repeating={null}
        onToggleRepeat={vi.fn()}
        onNext={onNext}
        onClose={onClose}
      />
      </MusicPlayerProvider>,
    );
    expect(screen.getByRole('dialog', { name: /Şimdi çalıyor/ })).toBeInTheDocument();
    expect(screen.getByText('Ich wart seit Wochen')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Oynat' }));
    expect(controls.toggle).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Sonraki şarkı' }));
    expect(onNext).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Çalma hızı/ }));
    expect(controls.setRate).toHaveBeenCalledWith(1.25);
    fireEvent.click(screen.getByRole('button', { name: 'Önceki şarkı' }));
    expect(controls.seek).toHaveBeenCalledWith(0);
    fireEvent.click(screen.getByRole('button', { name: 'Kapat' }));
    expect(onClose).toHaveBeenCalled();
  });
});
