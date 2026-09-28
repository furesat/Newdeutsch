import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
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
import { MusicPlayerProvider } from '@/features/music/MusicPlayer';
import { SONGS, getSong, getSongGlossary } from '@/content/songs';
import { parseLyrics, lyricsForTitle, parseLyricTranslations } from '@/features/music/lyrics';
import { buildCloze, buildPairs, pronScore } from '@/features/music/exercises';
import { buildSongGlossaryPhrases, matchSongGlossaryPhrase } from '@/features/music/glossary';

describe('müzik içeriği bütünlüğü', () => {
  it('en az 8 şarkı vardır ve id’ler benzersizdir', () => {
    expect(SONGS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(SONGS.map((s) => s.id)).size).toBe(SONGS.length);
  });

  it('her şarkıda ses yolu, lyricsTitle, sözlük, kelime ve dil bilgisi vardır', () => {
    for (const s of SONGS) {
      expect(s.audio).toMatch(/^\/songs\/.+\.mp3$/);
      expect(s.lyricsTitle.length).toBeGreaterThan(0);
      expect(Object.keys(s.glossary).length).toBeGreaterThan(3);
      expect(s.vocab.length).toBeGreaterThan(0);
      expect(s.grammar.length).toBeGreaterThan(0);
    }
  });

  it('getSong id veya slug ile şarkı bulur', () => {
    expect(getSong('tage-wie-diese')?.title).toBe('Tage wie diese');
    expect(getSong('wunder')?.artist).toContain('AYLIVA');
    expect(getSong('yok-boyle-sarki')).toBeUndefined();
  });
});

describe('söz dosyası ayrıştırma (parseLyrics)', () => {
  const sample = [
    '[Songtext zu „Test“]',
    '',
    '[Strophe 1]',
    'Hallo Welt',
    'Ich singe gern',
    'You might also like',
    'Some Recommendation',
    'Another Artist',
    '[Refrain]',
    'Noch eine Zeile5Embed',
    '[Songtext zu „Zweite“]',
    'Nur eine Zeile',
  ].join('\n');

  it('başlığa göre böler ve normalize başlıkla bulunur', () => {
    const map = parseLyrics(sample);
    expect(map.size).toBe(2);
    expect(lyricsForTitle(map, 'Test').length).toBeGreaterThan(0);
    expect(lyricsForTitle(map, 'zweite').length).toBe(1);
  });

  it('Genius artıklarını (öneriler, Embed) ayıklar, bölüm başlıklarını korur', () => {
    const items = lyricsForTitle(parseLyrics(sample), 'Test');
    const texts = items.map((i) => i.text);
    expect(texts).toContain('Hallo Welt');
    expect(texts).toContain('Noch eine Zeile'); // "5Embed" temizlendi
    expect(texts).not.toContain('Some Recommendation');
    expect(texts).not.toContain('Another Artist');
    expect(items.some((i) => i.section && i.text === 'Refrain')).toBe(true);
  });
});


describe('söz çevirileri ayrıştırma (parseLyricTranslations)', () => {
  it('eski translate dosyası biçiminden slug bazlı satır çevirilerini okur', () => {
    const translations = parseLyricTranslations(String.raw`
      'test-song': [
        'İlk satır',
        "İçinde kesme işareti olan Hawaii'de satırı",
        'Kaçışlı \'tırnak\' satırı',
      ],
    `);

    expect(translations['test-song']).toEqual([
      'İlk satır',
      "İçinde kesme işareti olan Hawaii'de satırı",
      "Kaçışlı 'tırnak' satırı",
    ]);
  });

  it('tırnaksız slug anahtarlarını da okur', () => {
    const translations = parseLyricTranslations(String.raw`
      wunder: [
        'Umarım',
        'Benim gibi görünmüyordur',
      ],
      whatever: [
        'Bu, açık ara en kötü haftaydı',
      ],
    `);

    expect(translations.wunder).toEqual(['Umarım', 'Benim gibi görünmüyordur']);
    expect(translations.whatever).toEqual(['Bu, açık ara en kötü haftaydı']);
  });
});

describe('alıştırma üreteci', () => {
  const items = [
    { text: 'Strophe', section: true },
    { text: 'Ich warte seit Wochen', section: false },
    { text: 'auf diesen schönen Tag', section: false },
  ];
  const glossary = { warte: 'beklemek', wochen: 'haftalar', schönen: 'güzel' };

  it('buildCloze sözlükteki kelimeyi boşluğa çevirir', () => {
    const cloze = buildCloze(items, glossary, 5);
    expect(cloze.length).toBeGreaterThan(0);
    for (const c of cloze) {
      expect(c.line.toLowerCase()).toContain(c.answer.toLowerCase());
      expect(c.answer.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('buildPairs sözlükten çift üretir', () => {
    const pairs = buildPairs(glossary, 6);
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs[0]).toHaveProperty('de');
    expect(pairs[0]).toHaveProperty('tr');
  });

  it('pronScore kelime örtüşmesini puanlar', () => {
    expect(pronScore('ich warte seit wochen', 'Ich warte seit Wochen')).toBe(100);
    expect(pronScore('völlig falsch', 'Ich warte seit Wochen')).toBe(0);
  });
});



describe('şarkı sözlüğü çok kelimeli ifade eşleştirme', () => {
  it('mevcut song.vocab kaynaklı çok kelimeli ifadeyi tek eşleşme yapar', () => {
    const song = getSong('mit-dir');
    expect(song).toBeTruthy();
    const glossary = getSongGlossary(song!);
    const phrases = buildSongGlossaryPhrases(glossary);
    const tokens = 'Ich bleibe für immer bei dir'.split(/(\s+)/);
    const match = matchSongGlossaryPhrase(tokens, 4, phrases);

    expect(match?.phrase).toMatchObject({ de: 'für immer', tr: 'sonsuza dek' });
    expect(tokens.slice(4, match?.end).join('')).toBe('für immer');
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
    expect(screen.getByText('Wunder')).toBeInTheDocument();
  });

  it('şarkı çalışma sayfası (oynatıcı + sekmeler) çökmeden render olur', () => {
    render(
      <MemoryRouter initialEntries={['/music/tage-wie-diese']}>
        <MusicPlayerProvider>
          <Routes>
            <Route path="/music/:id" element={<SongStudy />} />
          </Routes>
        </MusicPlayerProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText('Tage wie diese')).toBeInTheDocument();
    expect(screen.getByText('Die Toten Hosen')).toBeInTheDocument();
    expect(screen.getByText('Arkadaşlık')).toBeInTheDocument();
    expect(screen.getByText('Kelimeler')).toBeInTheDocument();
    expect(screen.getByText('Alıştırma')).toBeInTheDocument();
  });
});


describe('şarkı sözleri iOS dokunma güvenliği', () => {
  it('söz satırı ve dokunulabilir kelime düğmeleri öğrenme no-select sınıfını kullanır', () => {
    const source = readFileSync('src/pages/SongStudy.tsx', 'utf8');
    expect(source).toContain('className="learning-no-select min-w-0 flex-1 font-semibold leading-snug"');
    expect(source).toContain('learning-no-select rounded underline');
    expect(source).toContain('onContextMenu={(e) => {');
    expect(source).toContain('e.preventDefault();');
  });
});
