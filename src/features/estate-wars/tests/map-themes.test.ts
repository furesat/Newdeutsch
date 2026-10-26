import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SETTINGS, GROUP_NAMES, TILES, createGame, mapTheme, MAP_THEMES,
  nameDative, nameLocative, themeGroupName, themeText, themeTile,
} from '../engine';

describe('Estate Wars regional boards', () => {
  it('offers four validated map choices, rejecting unknown client values', () => {
    expect(MAP_THEMES.map((x) => x.id)).toEqual(['mixed', 'cyprus', 'austria', 'istanbul']);
    expect(mapTheme('istanbul')).toBe('istanbul');
    expect(mapTheme('unsafe-value')).toBe('mixed');
    expect(mapTheme(null)).toBe('mixed');
  });

  it('only changes labels, never any property prices, rent, or groups', () => {
    for (const option of MAP_THEMES) {
      const ownedNames = new Set<string>();
      for (const base of TILES) {
        const themed = themeTile(base.index, option.id);
        expect(themed.index).toBe(base.index);
        expect(themed.kind).toBe(base.kind);
        expect(themed.group).toBe(base.group);
        expect(themed.price).toBe(base.price);
        expect(themed.rent).toEqual(base.rent);
        expect(themed.houseCost).toBe(base.houseCost);
        expect(themed.short.length).toBeGreaterThan(0);
        if (['street', 'rail', 'utility'].includes(base.kind)) {
          expect(ownedNames.has(themed.name)).toBe(false);
          ownedNames.add(themed.name);
        }
      }
      expect(ownedNames.size).toBe(28);
    }
  });

  it('keeps chosen region in game settings and supports old saved games', () => {
    const state = createGame({ name: 'Furkan', pawn: 'rocket' }, 100, { ...DEFAULT_SETTINGS, mapTheme: 'cyprus' });
    expect(state.settings.mapTheme).toBe('cyprus');
    expect(themeTile(1, state.settings.mapTheme).name).toBe('Lefkoşa Bandabuliya');
    expect(themeTile(1).name).toBe('Kars Çarşısı'); // Pre-theme sessions retain their classic board.
    expect(themeGroupName('brown', 'cyprus')).toBe('Lefkoşa');
    expect(themeGroupName('rail')).toBe(GROUP_NAMES.rail);
  });

  it('rewrites stored historic logs into friendly Turkish without revealing a different destination', () => {
    expect(themeText('Sıra Furkan adlı oyuncuda.', 'cyprus')).toBe("Sıra Furkan'da! 🎲");
    expect(themeText('Sıra Gülben adlı oyuncuda.', 'austria')).toBe("Sıra Gülben'de! 🎲");
    expect(themeText('Gülben hapse girdi (Hapse Gir karesi).', 'mixed')).toBe('Gülben hapse girdi! 🚓');
    expect(themeText('Furkan Kars Çarşısı karesine ilerledi.', 'istanbul')).toContain('Kadıköy Çarşısı');
    expect(themeText('Furkan Haydarpaşa Garı', 'cyprus')).toContain('Lefkoşa Otobüs Terminali');
  });

  it('declines natural Turkish player names accurately', () => {
    expect(nameLocative('Furkan')).toBe("Furkan'da");
    expect(nameLocative('Gülben')).toBe("Gülben'de");
    expect(nameLocative('Mert')).toBe("Mert'te");
    expect(nameDative('Furkan')).toBe("Furkan'a");
    expect(nameDative('Gülben')).toBe("Gülben'e");
    expect(nameDative('Ayşe')).toBe("Ayşe'ye");
  });
});
