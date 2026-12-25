import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { isRomantic, phraseOfTheDay, greetingOfTheDay } from '@/content/romantic';
import { defaultSettings, type Profile } from '@/types/progress';
import { useStore } from '@/store/useStore';
import Curriculum from '@/pages/Curriculum';

describe('kurs seviyesi', () => {
  it('varsayılan seviye A1', () => {
    expect(defaultSettings.level).toBe('A1');
  });

  it('Müfredat sayfası A1/C1 seviye seçici gösterir', () => {
    render(
      <MemoryRouter>
        <Curriculum />
      </MemoryRouter>,
    );
    expect(screen.getByText('A1 Müfredatı')).toBeInTheDocument();
    expect(screen.getByText('C1 (İleri)')).toBeInTheDocument();
  });

  it('C1 seçiliyken Müfredat C1 başlığını gösterir', () => {
    useStore.setState({ settings: { ...defaultSettings, level: 'C1' } });
    render(
      <MemoryRouter>
        <Curriculum />
      </MemoryRouter>,
    );
    expect(screen.getByText('14 modüllük C1 yolculuğu')).toBeInTheDocument();
    useStore.setState({ settings: { ...defaultSettings } }); // geri al
  });
});

describe('romantik profil', () => {
  const before: Profile = { id: 'p_default', name: 'Gülben Eser', email: '', accent: 'rose', createdAt: 0 };

  it('işaretli profil ve satıştan önce açılmış Gülben profili romantik kalır', () => {
    expect(isRomantic({ ...before, romantic: true, name: 'Ana' })).toBe(true);
    expect(isRomantic(before)).toBe(true);
  });

  it('yeni müşteri, adı Gülben olsa da, özel metin görmez', () => {
    expect(isRomantic({ ...before, id: 'p_new', createdAt: Date.UTC(2027, 0, 5) })).toBe(false);
    expect(isRomantic(defaultSettings.profiles[0])).toBe(false);
    expect(isRomantic(undefined)).toBe(false);
  });

  it('günün cümlesi ve selamı döner', () => {
    expect(phraseOfTheDay().de.length).toBeGreaterThan(0);
    expect(greetingOfTheDay().length).toBeGreaterThan(0);
  });
});
