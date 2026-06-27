import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { defaultProgress, defaultSettings } from '@/types/progress';

// Dexie/IndexedDB jsdom'da yok → SongStudy mount'ta markActiveToday() çağırır.
vi.mock('@/lib/db', () => ({
  saveProgress: vi.fn(async () => {}),
  saveSettings: vi.fn(async () => {}),
  loadProgress: vi.fn(async () => ({ ...defaultProgress })),
  loadSettings: vi.fn(async () => ({ ...defaultSettings })),
  setActiveProfileId: vi.fn(() => {}),
  getActiveProfileId: vi.fn(() => 'p_default'),
  upsertCards: vi.fn(async () => {}),
  getLocalUpdatedAt: vi.fn(async () => 0),
  setLocalUpdatedAt: vi.fn(async () => {}),
}));

import MusicLibrary from '@/pages/Music';
import SongStudy from '@/pages/SongStudy';
import { SONGS, getSong } from '@/content/songs';

describe('müzik içeriği bütünlüğü', () => {
  it('en az 4 şarkı vardır ve id’ler benzersizdir', () => {
    expect(SONGS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(SONGS.map((s) => s.id)).size).toBe(SONGS.length);
  });

  it('her şarkıda ses yolu, söz, kelime, dil bilgisi ve alıştırma vardır', () => {
    for (const s of SONGS) {
      expect(s.audio).toMatch(/^\/songs\/.+\.mp3$/);
      expect(s.lyrics.length).toBeGreaterThan(0);
      expect(s.vocab.length).toBeGreaterThan(0);
      expect(s.grammar.length).toBeGreaterThan(0);
      expect(s.cloze.length).toBeGreaterThan(0);
    }
  });

  it('her cloze geçerli bir söz satırına işaret eder ve cevap o satırda geçer', () => {
    for (const s of SONGS) {
      for (const c of s.cloze) {
        const line = s.lyrics[c.lineIndex];
        expect(line).toBeDefined();
        expect(line.de.toLowerCase()).toContain(c.answer.toLowerCase());
      }
    }
  });

  it('getSong id veya slug ile şarkı bulur', () => {
    expect(getSong('tage-wie-diese')?.title).toBe('Tage wie diese');
    expect(getSong('yok-boyle-sarki')).toBeUndefined();
  });
});

describe('Müzik sayfaları render', () => {
  it('liste sayfası şarkıları gösterir', () => {
    render(
      <MemoryRouter>
        <MusicLibrary />
      </MemoryRouter>,
    );
    expect(screen.getByText('Müzik ile Almanca')).toBeInTheDocument();
    expect(screen.getByText('Tage wie diese')).toBeInTheDocument();
  });

  it('şarkı çalışma sayfası (oynatıcı + sekmeler) çökmeden render olur', () => {
    render(
      <MemoryRouter initialEntries={['/music/tage-wie-diese']}>
        <Routes>
          <Route path="/music/:id" element={<SongStudy />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Tage wie diese')).toBeInTheDocument();
    expect(screen.getByText('Die Toten Hosen')).toBeInTheDocument();
    expect(screen.getByText('Arkadaşlık')).toBeInTheDocument();
    // Sekmeler
    expect(screen.getByText('Kelimeler')).toBeInTheDocument();
    expect(screen.getByText('Alıştırma')).toBeInTheDocument();
  });
});
