import { describe, it, expect, vi, beforeEach } from 'vitest';
import { defaultSettings, defaultProgress } from '@/types/progress';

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
    useStore.getState().toggleFavorite('Brücke');
    expect(useStore.getState().settings.savedWords.some((w) => w.de === 'Brücke')).toBe(true);
    useStore.getState().toggleFavorite('Brücke');
    expect(useStore.getState().settings.savedWords.some((w) => w.de === 'Brücke')).toBe(false);
  });
});
