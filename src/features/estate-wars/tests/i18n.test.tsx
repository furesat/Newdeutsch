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
