import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { isRomantic, phraseOfTheDay, greetingOfTheDay } from '@/content/romantic';
import { defaultSettings, defaultProfiles, type Profile } from '@/types/progress';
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
  const gulben = defaultProfiles.find((p) => p.id === 'p_default') as Profile;
  const furkan = defaultProfiles.find((p) => p.id === 'p_furkan') as Profile;

  it('Gülben profili romantik (işaret + ad)', () => {
    expect(isRomantic(gulben)).toBe(true);
    expect(isRomantic({ ...gulben, romantic: false })).toBe(true); // ad yine eşleşir
    expect(isRomantic({ ...furkan, name: 'Gülben Yeni' })).toBe(true);
  });

  it('Furkan profili romantik değil', () => {
    expect(isRomantic(furkan)).toBe(false);
    expect(isRomantic(undefined)).toBe(false);
  });

  it('günün cümlesi ve selamı döner', () => {
    expect(phraseOfTheDay().de.length).toBeGreaterThan(0);
    expect(greetingOfTheDay().length).toBeGreaterThan(0);
  });
});
