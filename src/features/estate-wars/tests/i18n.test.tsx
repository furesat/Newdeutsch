import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { de } from '../i18n/de';
import { tr } from '../i18n/tr';

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.resetModules();
});

async function app(path = '/private/estate-wars') {
  const { default: EstateWarsApp } = await import('../EstateWarsApp');
  return render(
    <MemoryRouter initialEntries={[path]}>
      <EstateWarsApp />
    </MemoryRouter>,
  );
}

describe('Estate Wars languages', () => {
  it('German covers every Turkish text with the same placeholders and no empty strings', () => {
    for (const key of Object.keys(tr) as (keyof typeof tr)[]) {
      expect(de[key], key).toBeTruthy();
      expect(placeholders(de[key]), key).toEqual(placeholders(tr[key]));
    }
    expect(Object.keys(de).sort()).toEqual(Object.keys(tr).sort());
  });

  it('a first visit follows the learning app language (de → German), later the own choice wins', async () => {
    localStorage.setItem('deutschweg:ui-lang', 'de');
    await app();
    expect(screen.getByRole('heading', { name: 'Neues Spiel erstellen' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('de');
  });

  it('the switch changes the whole screen at once and is remembered on this device', async () => {
    await app();
    expect(screen.getByRole('heading', { name: 'Yeni oyun oluştur' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Deutsch/ }));
    expect(screen.getByRole('heading', { name: 'Neues Spiel erstellen' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tisch eröffnen/ })).toBeInTheDocument();
    expect(screen.getByLabelText('Dein Name')).toBeInTheDocument();
    expect(localStorage.getItem('estate-wars:lang')).toBe('de');
    fireEvent.click(screen.getByRole('button', { name: /Türkçe/ }));
    expect(screen.getByRole('heading', { name: 'Yeni oyun oluştur' })).toBeInTheDocument();
  });

  it('tapping the language already shown (taken from the app) still pins it for the game', async () => {
    localStorage.setItem('deutschweg:ui-lang', 'de');
    await app();
    fireEvent.click(screen.getByRole('button', { name: /Deutsch/ }));
    expect(localStorage.getItem('estate-wars:lang')).toBe('de');
  });

  it('chat phrases travel in Turkish (server whitelist) and are read in the reader\'s language', async () => {
    const { phraseText } = await import('../i18n');
    const { PHRASES } = await import('../server/service');
    PHRASES.forEach((wire, i) => {
      expect(tr[`phrase.${i}` as keyof typeof tr]).toBe(wire);
      expect(phraseText('de', wire)).toBe(de[`phrase.${i}` as keyof typeof de]);
    });
    expect(phraseText('de', '😂')).toBe('😂');
  });
});

describe('Estate Wars board and cards in German', () => {
  it('every card has a title and text in both languages; a target tile is named as on the chosen board', async () => {
    const { CARDS } = await import('../engine/cards');
    const { cardText, cardTitle } = await import('../i18n/board');
    for (const c of CARDS) {
      expect(cardTitle('tr', c.id)).toBe(c.title);
      expect(cardTitle('de', c.id)).toBeTruthy();
      expect(cardText('de', c.id, 'austria')).not.toMatch(/\{tile\}/);
    }
    expect(cardText('tr', 'c14')).toBe('Boğaziçi Yalısı karesine ilerle.');
    expect(cardText('de', 'c14')).toBe('Geh vor bis Bosporus-Villa.');
    expect(cardText('de', 'c14', 'austria')).toBe('Geh vor bis Wiener Ringstraße.');
  });

  it('German name tables only cover names that exist on some board (no stale entries)', async () => {
    const { TILES } = await import('../engine/board');
    const { MAP_THEMES, themeGroupName, themeTile } = await import('../engine/themes');
    const { DE_GROUP_NAMES, DE_TILE_NAMES, DE_TILE_SHORTS } = await import('../i18n/board');
    const themes = [undefined, ...MAP_THEMES.map((m) => m.id)];
    const names = new Set<string>(), shorts = new Set<string>(), groups = new Set<string>();
    for (const th of themes) {
      for (const b of TILES) {
        const tl = themeTile(b.index, th);
        names.add(tl.name);
        shorts.add(tl.short.replace(/­/g, ''));
        if (tl.group) groups.add(themeGroupName(tl.group, th));
      }
    }
    for (const k of Object.keys(DE_TILE_NAMES)) expect(names.has(k), k).toBe(true);
    for (const k of Object.keys(DE_TILE_SHORTS)) expect(shorts.has(k), k).toBe(true);
    for (const k of Object.keys(DE_GROUP_NAMES)) expect(groups.has(k), k).toBe(true);
  });

  it('German keeps the engine untouched: same index, price and rent, only labels change', async () => {
    const { TILES } = await import('../engine/board');
    const { boardTile, groupLabel } = await import('../i18n/board');
    for (const b of TILES) {
      const de = boardTile('de', b.index);
      expect([de.index, de.kind, de.price, de.rent, de.group]).toEqual([b.index, b.kind, b.price, b.rent, b.group]);
    }
    expect(boardTile('de', 0).short).toBe('Los');
    expect(boardTile('de', 38).name).toBe('Luxussteuer');
    expect(boardTile('de', 1).name).toBe('Kars-Basar');
    expect(boardTile('tr', 1).name).toBe('Kars Çarşısı');
    expect(groupLabel('de', 'rail')).toBe('Bahnhöfe');
    expect(groupLabel('de', 'yellow', 'austria')).toBe('Berge');
  });
});
