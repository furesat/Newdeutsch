import { describe, it, expect } from 'vitest';
import { getAccent, resolveTheme, applyAppearance, ACCENTS, ACCENT_LIST } from './theme';
import { defaultSettings, defaultProfiles } from '@/types/progress';

describe('theme/accent', () => {
  it('bilinmeyen veya tanımsız accent için kırmızıya düşer', () => {
    expect(getAccent(undefined).key).toBe('red');
    expect(getAccent('yok-boyle-renk').key).toBe('red');
  });

  it('bilinen accent anahtarını döndürür', () => {
    expect(getAccent('blue').hex).toBe('#457B9D');
    expect(getAccent('rose').key).toBe('rose');
  });

  it('her accent "r g b" formatında geçerli rgb taşır', () => {
    for (const a of ACCENT_LIST) {
      expect(a.rgb).toMatch(/^\d{1,3} \d{1,3} \d{1,3}$/);
      expect(a.hex).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });

  it('light/dark çözülür, system geçerli bir değere düşer', () => {
    expect(resolveTheme('light')).toBe('light');
    expect(resolveTheme('dark')).toBe('dark');
    expect(['light', 'dark']).toContain(resolveTheme('system'));
  });
});

describe('varsayılan profiller', () => {
  it('ilk profil Gülben Eser, ikinci Furkan Yonat', () => {
    expect(defaultProfiles[0].name).toBe('Gülben Eser');
    expect(defaultProfiles[1].name).toBe('Furkan Yonat');
  });

  it('aktif profil varsayılan olarak Gülben Eser', () => {
    const active = defaultSettings.profiles.find((p) => p.id === defaultSettings.activeProfileId);
    expect(active?.name).toBe('Gülben Eser');
  });

  it('her profilin accenti geçerli bir renk anahtarı', () => {
    for (const p of defaultProfiles) {
      expect(ACCENTS[p.accent]).toBeTruthy();
    }
  });

  it('üç renk teması her zaman açık, kırmızı vurgulu ve html.theme-tricolor sınıflı', () => {
    expect(resolveTheme('tricolor')).toBe('light');
    const root = document.documentElement;
    applyAppearance('tricolor', 'purple', 1, false);
    expect(root.classList.contains('theme-tricolor')).toBe(true);
    expect(root.classList.contains('dark')).toBe(false);
    expect(root.style.getPropertyValue('--primary')).toBe('200 16 46');
    applyAppearance('dark', 'purple', 1, false);
    expect(root.classList.contains('theme-tricolor')).toBe(false);
    expect(root.classList.contains('dark')).toBe(true);
    expect(root.style.getPropertyValue('--primary')).toBe(ACCENTS.purple.rgb);
  });
});
