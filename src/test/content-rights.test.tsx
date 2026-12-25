// P0-04: every public song recording is listed in the rights manifest, and the owner can switch
// song audio + full lyrics off with one env value without losing learners' progress.
import { readdirSync, readFileSync } from 'node:fs';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SONGS } from '@/content/songs';
import { songsEnabled } from '@/lib/contentRights';
import Landing from '@/pages/Landing';
import More from '@/pages/More';
import { SongsUnavailable } from '@/features/music/SongsUnavailable';

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe('content rights', () => {
  it('every MP3 in public/songs is listed in docs/CONTENT_RIGHTS.md with a status', () => {
    const doc = readFileSync('docs/CONTENT_RIGHTS.md', 'utf8');
    for (const f of readdirSync('public/songs').filter((x) => x.endsWith('.mp3'))) expect(doc, f).toContain(f);
    for (const s of SONGS) expect(doc, s.title).toContain(s.title);
  });

  it('switch: VITE_SONGS_AUDIO=off disables songs, anything else keeps them', () => {
    expect(songsEnabled({})).toBe(true);
    expect(songsEnabled({ VITE_SONGS_AUDIO: 'on' })).toBe(true);
    expect(songsEnabled({ VITE_SONGS_AUDIO: 'off' })).toBe(false);
  });

  it('unavailable notice keeps progress and points to the dictionary', () => {
    render(
      <MemoryRouter>
        <SongsUnavailable />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Şarkılar şu an kapalı/);
    expect(screen.getByText(/ilerlemen korunur/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Sözlüğe git/ })).toHaveAttribute('href', '/dictionary');
  });

  it.each(['on', 'off'])('songs %s: landing and menu offer songs only when they are published', (state) => {
    vi.stubEnv('VITE_SONGS_AUDIO', state);
    for (const Page of [Landing, More]) {
      const { container } = render(<MemoryRouter><Page /></MemoryRouter>);
      expect(!!container.querySelector('a[href="/music"]')).toBe(state === 'on');
      if (Page === Landing) expect(/şarkı/i.test(container.textContent ?? '')).toBe(state === 'on');
      cleanup();
    }
  });
});
