import { describe, it, expect, vi, beforeEach } from 'vitest';
import { defaultSettings, defaultProgress, defaultProfileLearningSettings } from '@/types/progress';
import { savedWordToVocabularyItem } from '@/lib/vocabulary';

vi.mock('@/lib/db', () => ({
  saveProgress: vi.fn(async () => {}),
  saveSettings: vi.fn(async () => {}),
  loadProfileLearningSettings: vi.fn(async (profileId: string) => (
    profileId === 'p_furkan'
      ? { favorites: ['das Auto'], savedWords: [{ id: 'furkan-auto', de: 'das Auto', tr: 'araba', level: 'A1', addedAt: 2 }], level: 'C1' }
      : { ...defaultProfileLearningSettings }
  )),
  saveProfileLearningSettings: vi.fn(async () => {}),
  pickProfileLearningSettings: vi.fn((settings) => ({ favorites: settings.favorites ?? [], savedWords: settings.savedWords ?? [], level: settings.level ?? 'A1' })),
  loadProgress: vi.fn(async () => ({ ...defaultProgress })),
  loadSettings: vi.fn(async () => ({ ...defaultSettings })),
  setActiveProfileId: vi.fn(() => {}),
  getActiveProfileId: vi.fn(() => 'p_default'),
  upsertCards: vi.fn(async () => {}),
  getLocalUpdatedAt: vi.fn(async () => 0),
  setLocalUpdatedAt: vi.fn(async () => {}),
}));

import { useStore } from '@/store/useStore';

beforeEach(() => {
  useStore.setState({ settings: { ...defaultSettings, favorites: [], savedWords: [] } });
});

describe('zengin kelime haznesi (saveWord / removeWord)', () => {
  it('saveWord hem savedWords hem favorites listesine ekler', () => {
    useStore.getState().saveWord({ de: 'das Haus', tr: 'ev', source: 'C1 · M1' });
    const s = useStore.getState().settings;
    expect(s.savedWords.some((w) => w.de === 'das Haus' && w.tr === 'ev')).toBe(true);
    expect(s.favorites).toContain('das Haus');
  });

  it('aynı kelimeyi (büyük/küçük harf) tekrar eklemez, eksik alanı doldurur', () => {
    useStore.getState().saveWord({ de: 'Haus' });
    useStore.getState().saveWord({ de: 'haus', tr: 'ev' });
    const saved = useStore.getState().settings.savedWords.filter((w) => w.de.toLowerCase() === 'haus');
    expect(saved.length).toBe(1);
    expect(saved[0].tr).toBe('ev');
  });

  it('removeWord her iki listeden de çıkarır', () => {
    useStore.getState().saveWord({ de: 'Auto', tr: 'araba' });
    useStore.getState().removeWord('auto');
    const s = useStore.getState().settings;
    expect(s.savedWords.some((w) => w.de.toLowerCase() === 'auto')).toBe(false);
    expect(s.favorites.some((f) => f.toLowerCase() === 'auto')).toBe(false);
  });

  it('toggleFavorite kayıtlı değilse ekler, kayıtlıysa çıkarır', () => {
    useStore.getState().toggleFavorite('das Haus');
    expect(useStore.getState().settings.savedWords.some((w) => w.de === 'das Haus')).toBe(true);
    useStore.getState().toggleFavorite('das Haus');
    expect(useStore.getState().settings.savedWords.some((w) => w.de === 'das Haus')).toBe(false);
  });
});

it('Türkçe anlamı olmayan veya Türkçe açıklama gibi görünen kelimeyi kaydetmez', () => {
  useStore.getState().saveWord({ id: 'bad-empty', de: 'obwohl', tr: '', level: 'B1' });
  useStore.getState().saveWord({ id: 'bad-tr', de: 'yağmur', tr: 'Regen', level: 'A1' });
  expect(useStore.getState().settings.savedWords).toHaveLength(0);
});

it('stable id ile tekrar eklenen kelime için kopya oluşturmaz', () => {
  useStore.getState().saveWord({ id: 'vocab_obwohl_b1_001', de: 'obwohl', tr: '-e rağmen / rağmen', level: 'B1' });
  useStore.getState().saveWord({ id: 'vocab_obwohl_b1_001', de: 'obwohl', tr: '-e rağmen / rağmen', level: 'B1' });
  expect(useStore.getState().settings.savedWords).toHaveLength(1);
  expect(useStore.getState().settings.savedWords[0]).toMatchObject({ de: 'obwohl', tr: '-e rağmen / rağmen', level: 'B1' });
});


it('legacy saved words without level default to A1 instead of becoming invalid', () => {
  const item = savedWordToVocabularyItem({ id: 'legacy-haus', de: 'Haus', tr: 'ev' });
  expect(item).toMatchObject({ german: 'Haus', turkish: 'ev', level: 'A1' });
});


it('profil değiştirirken aktif profil kelime haznesini sızdırmaz', async () => {
  useStore.setState({
    settings: {
      ...defaultSettings,
      profiles: [...defaultSettings.profiles, { ...defaultSettings.profiles[0], id: 'p_furkan', name: 'İkinci profil' }],
      activeProfileId: 'p_default',
      favorites: ['das Haus'],
      savedWords: [{ id: 'gulben-haus', de: 'das Haus', tr: 'ev', level: 'A1', addedAt: 1 }],
      level: 'A1',
    },
    progress: { ...defaultProgress, xp: 10 },
  });

  await useStore.getState().switchProfile('p_furkan');

  const s = useStore.getState().settings;
  expect(s.activeProfileId).toBe('p_furkan');
  expect(s.savedWords).toHaveLength(1);
  expect(s.savedWords[0]).toMatchObject({ id: 'furkan-auto', de: 'das Auto', tr: 'araba' });
  expect(s.favorites).toEqual(['das Auto']);
  expect(s.level).toBe('C1');
});
