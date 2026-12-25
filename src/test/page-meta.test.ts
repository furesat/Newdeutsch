import { readFileSync } from 'node:fs';
import { createElement, type ReactNode } from 'react';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { initLang, LOCALES, setLang, UI_LANGS } from '@/i18n';
import { getPageMeta, PAGE_META, updatePageMeta, usePageMeta } from '@/lib/pageMeta';

const routes = Object.keys(PAGE_META);
const content = (selector: string) => document.head.querySelector<HTMLMetaElement>(selector)?.content;

describe('localized page metadata', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.head.innerHTML = '<link rel="canonical" href="https://www.deutschda.org/">';
  });
  afterEach(() => cleanup());

  it('gives the detective game localized metadata within the existing game route', () => {
    for (const lang of UI_LANGS) {
      expect(getPageMeta('/spiele/sprachdetektiv', lang)).toMatchObject({ title: 'Sprachdetektiv | Deutsch da!', noindex: true });
      expect(getPageMeta('/spiele/sprachdetektiv/', lang).description).toBeTruthy();
    }
  });

  it('covers exactly the documented and implemented routes', () => {
    const agents = readFileSync('AGENTS.md', 'utf8');
    const routeLine = agents.split('\n').find((line) => line.startsWith('- **Routes:**'))!;
    const documented = [...routeLine.matchAll(/`(\/[^`]*?) \|/g)].map((match) => match[1]);
    const app = readFileSync('src/App.tsx', 'utf8');
    const implemented = [...app.matchAll(/path="([^"]+)"/g)].map((match) => match[1]).filter((p) => p !== '*');
    expect(routes.slice().sort()).toEqual(documented.sort());
    expect(routes.slice().sort()).toEqual(implemented.sort());
  });

  it.each(routes)('%s has a title and description in all three languages', (route) => {
    for (const lang of UI_LANGS) {
      expect(PAGE_META[route][lang].title.trim()).not.toBe('');
      expect(PAGE_META[route][lang].description.trim()).not.toBe('');
      const path = route.replace(/:[^/]+/g, 'example');
      expect(getPageMeta(path, lang).title).toBe(PAGE_META[route][lang].title);
      expect(getPageMeta(path + (path === '/' ? '' : '/'), lang).title).toBe(PAGE_META[route][lang].title);
    }
  });

  it.each(UI_LANGS)('%s titles are unique across routes', (lang) => {
    const titles = routes.map((route) => PAGE_META[route][lang].title);
    expect(new Set(titles).size).toBe(routes.length);
  });

  it.each(UI_LANGS)('updates every head field in %s without duplicating tags', (lang) => {
    for (const route of routes) {
      updatePageMeta(route.replace(/:[^/]+/g, 'example'), lang);
      const expected = PAGE_META[route][lang];
      expect(document.title).toBe(expected.title);
      expect(document.documentElement.lang).toBe(lang);
      for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
        expect(content(selector)).toBe(expected.description);
        expect(document.head.querySelectorAll(selector)).toHaveLength(1);
      }
      for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
        expect(content(selector)).toBe(expected.title);
        expect(document.head.querySelectorAll(selector)).toHaveLength(1);
      }
      expect(content('meta[name="robots"]')).toBe(PAGE_META[route].noindex ? 'noindex, follow' : undefined);
    }
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://www.deutschda.org/');
  });

  it('reacts to navigation and same-page language changes, clearing noindex on exit', async () => {
    const wrapper = ({ children }: { children: ReactNode }) => createElement(MemoryRouter, { initialEntries: ['/review'] }, children);
    const hook = renderHook(() => { usePageMeta(); return useNavigate(); }, { wrapper });
    expect(content('meta[name="robots"]')).toBe('noindex, follow');
    await act(async () => { setLang('de'); });
    await waitFor(() => expect(document.title).toBe(PAGE_META['/review'].de.title));
    act(() => hook.result.current('/music/mit-dir'));
    expect(document.title).toBe(PAGE_META['/music/:id'].de.title);
    expect(content('meta[name="robots"]')).toBeUndefined();
    await act(async () => { setLang('en'); });
    await waitFor(() => expect(content('meta[property="og:title"]')).toBe(PAGE_META['/music/:id'].en.title));
    expect(document.documentElement.lang).toBe('en');
  });

  it('uses the existing query language and reacts to storage changes', async () => {
    window.history.replaceState(null, '', '/?lang=de');
    await initLang();
    const wrapper = ({ children }: { children: ReactNode }) => createElement(MemoryRouter, { initialEntries: ['/grammar'] }, children);
    renderHook(() => usePageMeta(), { wrapper });
    expect(document.title).toBe(PAGE_META['/grammar'].de.title);
    await act(async () => {
      localStorage.setItem('deutschweg:ui-lang', 'en');
      window.dispatchEvent(new StorageEvent('storage', { key: 'deutschweg:ui-lang', newValue: 'en' }));
    });
    await waitFor(() => expect(document.title).toBe(PAGE_META['/grammar'].en.title));
  });

  it('keeps OG locales aligned through repeated language changes without stale alternates', () => {
    document.head.insertAdjacentHTML('beforeend', '<meta property="og:locale:alternate" content="de_DE"><meta property="og:locale:alternate" content="de_DE">');
    for (const lang of ['de', 'en', 'tr', 'en', 'de', 'tr'] as const) {
      updatePageMeta('/grammar', lang);
      expect(content('meta[property="og:locale"]')).toBe(LOCALES[lang].replace('-', '_'));
      expect(document.head.querySelectorAll('meta[property="og:locale"]')).toHaveLength(1);
      const alternates = [...document.head.querySelectorAll<HTMLMetaElement>('meta[property="og:locale:alternate"]')].map((tag) => tag.content);
      expect(alternates.sort()).toEqual(UI_LANGS.filter((value) => value !== lang).map((value) => LOCALES[value].replace('-', '_')).sort());
    }
  });

  it('keeps documented noindex routes out of the sitemap and allows crawling', () => {
    const noindex = routes.filter((route) => PAGE_META[route].noindex).sort();
    expect(noindex).toEqual(['/akademie/*', '/app', '/artikel', '/eder', '/eder-collection', '/eder/bilder', '/eder/hoeren', '/eder/lehrer', '/eder/ort', '/gulben', '/mistakes', '/more', '/path', '/profile', '/review', '/settings', '/spiele', '/spiele/:id', '/sprechen', '/unterwegs', '/vocabulary']);
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
    expect(paths.length).toBeGreaterThan(0);
    for (const path of paths) {
      expect(routes).toContain(path);
      expect(getPageMeta(path, 'tr').noindex).toBe(false);
    }
    const robots = readFileSync('public/robots.txt', 'utf8');
    expect(robots).toContain('Allow: /');
    expect(robots).not.toMatch(/^Disallow:\s*\/\s*$/m);
    expect(robots).toContain('Sitemap: https://www.deutschda.org/sitemap.xml');
  });

  it('keeps a Turkish static fallback, OG alternates and the existing canonical', () => {
    const html = readFileSync('index.html', 'utf8');
    expect(html).toContain('<html lang="tr"');
    expect(html).toContain('<meta property="og:locale" content="tr_TR"');
    expect(html).toContain('<meta property="og:locale:alternate" content="de_DE"');
    expect(html).toContain('<meta property="og:locale:alternate" content="en_GB"');
    expect(html).toContain('<link rel="canonical" href="https://www.deutschda.org/"');
    const config = readFileSync('vite.config.ts', 'utf8');
    expect(config).toContain("description: 'Deutsch lernen · Almanca öğren · Learn German'");
    expect(config).toContain("lang: 'tr'");
    expect(config).toContain("dir: 'ltr'");
  });
});
