import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { defaultProgress, defaultSettings } from '@/types/progress';

// Mock the Dexie/IndexedDB layer so hydrate() resolves in jsdom and we can
// drive the loading → hydrated re-render that previously crashed (React #310:
// a hook was called after an early return, so render counts differed).
vi.mock('@/lib/db', () => ({
  loadProgress: vi.fn(async () => ({ ...defaultProgress })),
  saveProgress: vi.fn(async () => {}),
  loadSettings: vi.fn(async () => ({ ...defaultSettings, onboarded: true })),
  saveSettings: vi.fn(async () => {}),
  loadProfileLearningSettings: vi.fn(async () => ({ ...defaultSettings, favorites: [], savedWords: [], level: 'A1' })),
  saveProfileLearningSettings: vi.fn(async () => {}),
  pickProfileLearningSettings: vi.fn((settings) => ({ favorites: settings.favorites ?? [], savedWords: settings.savedWords ?? [], level: settings.level ?? 'A1' })),
  setActiveProfileId: vi.fn(() => {}),
  getActiveProfileId: vi.fn(() => 'p_default'),
  resetAll: vi.fn(async () => {}),
  countDue: vi.fn(async () => 0),
  countAllCards: vi.fn(async () => 0),
  getDueCards: vi.fn(async () => []),
  // used by the cloud-sync layer
  getLocalUpdatedAt: vi.fn(async () => 0),
  setLocalUpdatedAt: vi.fn(async () => {}),
  exportData: vi.fn(async () => ({})),
  importData: vi.fn(async () => {}),
}));

import App from '@/App';
import { useStore } from '@/store/useStore';

beforeEach(() => {
  act(() => {
    useStore.setState({ hydrated: false, progress: { ...defaultProgress }, settings: { ...defaultSettings } });
  });
});

describe('App (hook-order / mount regression)', () => {
  it('loading ekranından hidrate olmuş duruma geçerken çökmeden render eder', async () => {
    render(
      <MemoryRouter initialEntries={['/curriculum']}>
        <App />
      </MemoryRouter>,
    );
    // İlk render: yükleme ekranı
    expect(screen.getByText(/yükleniyor/i)).toBeInTheDocument();
    // hydrate() çözülünce uygulama çökmeden tam ağacı render etmeli
    // "Ana Sayfa" hem sidebar hem mobil navda bulunur; en az biri mevcut olmalı.
    await waitFor(() => expect(screen.getAllByText('Ana Sayfa').length).toBeGreaterThan(0));
  });

  it('ilk kez gelen ziyaretçi / adresinde tanıtım sayfasını görür (uygulama düzeni olmadan)', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { level: 1, name: 'Almanca, tam da hayatının ortasında.' })).toBeInTheDocument();
    expect(screen.queryByText('Ana Sayfa')).toBeNull();
    // hreflang + JSON-LD are added in an effect after the first paint; wait for it under CI load.
    await waitFor(() => expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(4));
    const ld = JSON.parse(document.getElementById('landing-ld')!.textContent!);
    expect(ld[1]['@type']).toBe('FAQPage');
    expect(ld[1].mainEntity).toHaveLength(5);
  });
});
