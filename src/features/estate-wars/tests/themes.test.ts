import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, MAP_THEMES, TILES, createGame, nameDative, nameLocative, themeText, themeTile } from '../engine';

describe('Estate Wars regional boards and friendly Turkish copy', () => {
  it('keeps the original board and old room names when no theme is stored', () => {
    for (const t of TILES) expect(themeTile(t.index)).toEqual(t);
    expect(themeText('Furkan, Salzburg Merkezi karesine ilerledi.')).toContain('Salzburg Merkezi');
  });

  it('has four board themes with 40 unchanged classic tiles, economics and group colors', () => {
    expect(MAP_THEMES.map((x) => x.id)).toEqual(['mixed', 'cyprus', 'austria', 'istanbul']);
    for (const theme of MAP_THEMES) {
      for (const tile of TILES) {
        const themed = themeTile(tile.index, theme.id);
        expect(themed.index).toBe(tile.index);
        expect(themed.kind).toBe(tile.kind);
        expect(themed.group).toBe(tile.group);
        expect(themed.price).toBe(tile.price);
        expect(themed.rent).toEqual(tile.rent);
        expect(themed.houseCost).toBe(tile.houseCost);
      }
    }
  });

  it('stores theme in a room without changing game settings', () => {
    const state = createGame({ name: 'Furkan', pawn: 'rocket' }, Date.now(), { ...DEFAULT_SETTINGS, mapTheme: 'cyprus' });
    expect(state.settings.mapTheme).toBe('cyprus');
    expect(state.settings.goSalary).toBe(200);
    expect(state.settings.startCash).toBe(1500);
  });

  it('puts everyday names in natural Turkish grammatical cases', () => {
    expect(nameLocative('Furkan')).toBe("Furkan'da");
    expect(nameLocative('Gülben')).toBe("Gülben'de");
    expect(nameLocative('Mert')).toBe("Mert'te");
    expect(nameDative('Furkan')).toBe("Furkan'a");
    expect(nameDative('Ayşe')).toBe("Ayşe'ye");
    expect(themeText('Sıra Furkan adlı oyuncuda.')).toBe("Sıra Furkan'da! 🎲");
    expect(themeText('Gülben hapse girdi (Hapse Gir karesi).')).toBe('Gülben hapse girdi! 🚓');
  });

  it('keeps regional names consistent with themed announcements', () => {
    expect(themeTile(1, 'istanbul').name).toMatch(/Kadıköy/);
    expect(themeTile(6, 'cyprus').name).toMatch(/Girne/);
    expect(themeTile(11, 'austria').name).toMatch(/Salzburg/);
    const line = themeText('Furkan, Kars Çarşısı karesine ilerledi.', 'istanbul');
    expect(line).toContain('Kadıköy');
    expect(line).not.toContain('Kars');
  });
});
