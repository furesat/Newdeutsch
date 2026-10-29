import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { de } from '../i18n/de';
import { tr } from '../i18n/tr';

// `{name:loc}` / `{to:dat}` are Turkish case markers on the same parameter.
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)(?::\w+)?\}/g)].map((m) => m[1]).sort();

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

describe('Estate Wars game log, reasons and errors in German', () => {
  it('the engine stores a key with every log line and still writes the same Turkish text', async () => {
    const { started } = await import('./helpers');
    const { applyAction } = await import('../engine/engine');
    const { trText } = await import('../engine/messageText');
    const s = applyAction(started(), 0, { type: 'ROLL' }, { int: () => 2 }, 1);
    expect(s.log.length).toBeGreaterThan(0);
    for (const e of s.log.slice(-4)) {
      if (!e.msg) continue;
      expect(trText(e.msg)).toBe(e.text);
    }
    expect(s.log.at(-1)?.msg).toBeTruthy();
  });

  it('a log line reads in each reader\'s language with the chosen board names; old entries stay as they were', async () => {
    const { logText } = await import('../i18n/messages');
    const e = { text: '', msg: { k: 'ev.paid' as const, p: { name: 'Mert', to: 'Furkan', amount: 1500, why: { k: 'why.rent' as const, p: { tile: 1 } } } } };
    expect(logText('tr', e)).toBe("Mert Furkan'a ₺1.500 ödedi (Kars Çarşısı kirası).");
    expect(logText('de', e)).toBe('Mert hat Furkan ₺1.500 bezahlt (Miete für Kars-Basar).');
    expect(logText('de', { text: '', msg: { k: 'ev.turn', p: { name: 'Gülben' } } })).toBe('Gülben ist dran! 🎲');
    expect(logText('tr', { text: '', msg: { k: 'ev.turn', p: { name: 'Gülben' } } })).toBe("Sıra Gülben'de! 🎲");
    expect(logText('de', { text: 'Eski satır.' })).toBe('Eski satır.');
    // Unknown keys (a newer server) fall back to the stored text.
    expect(logText('de', { text: 'Yedek', msg: { k: 'ev.nope' as never } })).toBe('Yedek');
  });

  it('rule checks and errors carry keys that German covers', async () => {
    const { started } = await import('./helpers');
    const { checkBuild } = await import('../engine/rules');
    const { applyAction, errorMsg } = await import('../engine/engine');
    const { msgText } = await import('../i18n/messages');
    const c = checkBuild(started(), 0, 1);
    expect(c.ok).toBe(false);
    if (!c.ok) expect(msgText('de', c.msg)).toBe(de[c.msg.k]);
    let caught: unknown;
    try { applyAction(started(), 1, { type: 'ROLL' }, { int: () => 0 }, 1); } catch (e) { caught = e; }
    expect(msgText('de', errorMsg(caught))).toBe('Du bist nicht dran.');
  });

  it('banners follow the keys, not Turkish wording', async () => {
    const { bannerFor } = await import('../animations/banners');
    const rent = { seq: 1, at: 0, kind: 'money' as const, text: 'Mert hat Furkan ₺600 bezahlt (Miete für X).', from: 0, to: 1, amount: 600, msg: { k: 'ev.paid' as const, p: { why: { k: 'why.rent' as const, p: { tile: 1 } } } } };
    expect(bannerFor(rent, null)).not.toBeNull();
    const tax = { ...rent, msg: { k: 'ev.paid' as const, p: { why: { k: 'why.card' as const, p: { card: 'k03' } } } } };
    expect(bannerFor(tax, null)).toBeNull();
    // Rent debt from a game saved before reason keys: the stored Turkish reason still counts as rent.
    const legacyRent = { ...rent, msg: { k: 'ev.paid' as const, p: { why: { k: 'why.raw' as const, p: { text: 'Kars Çarşısı kirası' } } } } };
    expect(bannerFor(legacyRent, null)).not.toBeNull();
    expect(bannerFor({ seq: 2, at: 0, kind: 'turn', text: 'Das Spiel beginnt!', seat: 0, msg: { k: 'ev.started' } }, null)?.title).toBeTruthy();
  });
});

describe('Estate Wars ticker language', () => {
  it('re-reads the last event when the language changes, without waiting for the next one', async () => {
    const { renderHook, act } = await import('@testing-library/react');
    const { started } = await import('./helpers');
    const { applyAction, toPublicView } = await import('../engine');
    const { setLang } = await import('../i18n');
    const { useAnimations } = await import('../animations/useAnimations');
    setLang('tr');
    const view = toPublicView(applyAction(started(), 0, { type: 'ROLL' }, { int: () => 2 }, 1));
    const none: never[] = []; // stable: a new array each render re-queues the hook's effect
    const { result } = renderHook(() => useAnimations(view, none, true));
    const before = result.current.anim.ticker;
    act(() => setLang('de'));
    expect(result.current.anim.ticker).not.toBe(before);
    expect(result.current.anim.ticker).not.toMatch(/ulaştı|durağına|zarları bıraktı/);
  });
});
