import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { LANDING_COPY } from '@/features/landing/copy';
import { LANDING_FEATURE_IMAGES, LANDING_IMAGES } from '@/features/landing/images';
import { LANDING_SCREENS, LANDING_STATS, screenSrc } from '@/features/landing/stats';
import { COURSE, COURSE_A2, COURSE_B1, getDictionary } from '@/content/course';
import { GOETHE_TESTS } from '@/content/goetheTests';
import { GOETHE_B1_TESTS } from '@/content/goetheB1';
import { GOETHE_A2_TESTS } from '@/content/goetheA2';

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

describe('landing copy', () => {
  it('tr, de and en have the same structure and no empty strings', () => {
    expect(shape(LANDING_COPY.de)).toEqual(shape(LANDING_COPY.tr));
    expect(shape(LANDING_COPY.en)).toEqual(shape(LANDING_COPY.tr));
    const strings = JSON.stringify(LANDING_COPY).match(/"[^"]*"/g) ?? [];
    expect(strings).not.toContain('""');
  });

  it('makes no price or official-endorsement claims and states independence', () => {
    for (const c of Object.values(LANDING_COPY)) {
      const all = JSON.stringify(c);
      expect(all).not.toMatch(/€|\$|kostenlos|ücretsiz|free of charge/i);
      expect(c.independent).toMatch(/Deutsch da!/);
      expect(c.faq.some((f) => /Goethe/.test(f.a))).toBe(true);
    }
  });

  it('landing photos exist in public/ (originals stay in docs/) and the share image is set', () => {
    for (const src of [...Object.values(LANDING_IMAGES), ...Object.values(LANDING_FEATURE_IMAGES)]) {
      expect(src).toMatch(/^\/images\/landing\/[\w-]+\.webp$/);
      expect(existsSync(`public${src}`), src).toBe(true);
    }
    expect(existsSync('public/images/landing/og.jpg')).toBe(true);
    expect(existsSync('public/images/landing/hero.png')).toBe(false);
    expect(readFileSync('index.html', 'utf8')).toContain('https://www.deutschda.org/images/landing/og.jpg');
  });

  it('numbers on the landing never exceed the real content', () => {
    const typed = [COURSE, COURSE_A2, COURSE_B1].reduce((n, c) => n + c.modules.reduce((k, m) => k + m.lessons.length, 0), 0);
    const c1 = (readFileSync('public/c1/modules.md', 'utf8').match(/^## \S+ Lektion /gm) ?? []).length;
    expect(typed + c1).toBeGreaterThanOrEqual(LANDING_STATS.lessons);
    expect(getDictionary().length).toBeGreaterThanOrEqual(LANDING_STATS.words);
    expect(GOETHE_TESTS.length + GOETHE_A2_TESTS.length + GOETHE_B1_TESTS.length).toBe(LANDING_STATS.exams);
    for (const c of Object.values(LANDING_COPY)) expect(c.screens).toHaveLength(LANDING_SCREENS.length);
    for (const name of LANDING_SCREENS) for (const l of Object.keys(LANDING_COPY)) expect(existsSync(`public${screenSrc(name, l)}`), `${name}-${l}`).toBe(true);
  });
});

describe('landing page', () => {
  it('renders one h1 and the der/die/das demo gives feedback', async () => {
    const { vi } = await import('vitest');
    vi.doMock('@/lib/tts', () => ({ speak: vi.fn() }));
    const { render, screen, fireEvent } = await import('@testing-library/react');
    const { MemoryRouter } = await import('react-router-dom');
    const { default: Landing } = await import('@/pages/Landing');
    const { container } = render(
      <MemoryRouter initialEntries={['/welcome']}>
        <Landing />
      </MemoryRouter>,
    );
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    const fures = container.querySelector('a[href="https://fures.tech"]');
    expect(fures?.querySelector('img')?.getAttribute('alt')).toBe('Fures');
    expect(existsSync('public/images/brand/fures.webp')).toBe(true);
    const c = LANDING_COPY.tr;
    const group = screen.getByRole('group', { name: c.demoQuestion });
    fireEvent.click(group.querySelector('button:nth-child(3)')!); // das Brot
    expect(await screen.findByText(c.demoRight)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: c.demoNext }));
    expect(await screen.findByText('Bahnhof')).toBeTruthy();
  });
});

