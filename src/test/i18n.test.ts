import { describe, it, expect, beforeEach } from 'vitest';
import { getLang, initLang, setLang, translate } from '@/i18n';
import { tr } from '@/i18n/tr';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

describe('arayüz dili', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('üç dilde aynı anahtarlar, boş çeviri yok', () => {
    const keys = Object.keys(tr).sort();
    for (const d of [de, en]) {
      expect(Object.keys(d).sort()).toEqual(keys);
      expect(Object.values(d).every((v) => v.trim().length > 0)).toBe(true);
    }
  });

  it('değişken yerleştirir', () => {
    expect(translate('de', 'home.cta.review', { n: 3 })).toBe('3 Karten wiederholen');
    expect(translate('tr', 'home.cta.review', { n: 3 })).toBe('3 kartı tekrarla');
  });

  it('varsayılan Türkçe; ?lang=de kaydedilir ve <html lang> ayarlanır', () => {
    expect(getLang()).toBe('tr');
    window.history.replaceState(null, '', '/?lang=de');
    initLang();
    expect(getLang()).toBe('de');
    expect(document.documentElement.lang).toBe('de');
    setLang('tr');
    expect(getLang()).toBe('tr');
  });
});
