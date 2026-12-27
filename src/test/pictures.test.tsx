import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ART from '@/content/team/pictureArt.json';
import { ANCHORS, PIC_TOPICS } from '@/content/team/pictures';
import Pictures from '@/features/team/PicturesPage';
import { countSentence, full, jobTopics, otherTopics, picRound, placeSentence, sceneKey, STAGES } from '@/features/team/pictures';
import { PIC_COPY } from '@/features/team/picturesCopy';
import { DEPARTMENTS, saveMembership } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';
import { defaultProgress } from '@/types/progress';

vi.mock('@/lib/db', async (orig) => ({ ...(await orig<typeof import('@/lib/db')>()), saveProgress: vi.fn(async () => {}), saveSettings: vi.fn(async () => {}), saveProfileLearningSettings: vi.fn(async () => {}) }));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));

const art = ART as Record<string, string>;
const word = (id: string) => PIC_TOPICS.flatMap((t) => t.words).find((w) => w[0] === id)!;

describe('picture content', () => {
  it('has a picture for every word and a name for every topic', () => {
    for (const t of PIC_TOPICS) {
      expect(new Set(t.words.map((w) => w[0])).size, t.id).toBe(t.words.length);
      for (const w of t.words) expect(art[w[0]], w[2]).toBeTruthy();
      for (const [a, b] of t.places) {
        expect(t.words.some((w) => w[0] === a), `${t.id} ${a}`).toBe(true);
        expect(t.words.some((w) => w[0] === b) || ANCHORS[b], `${t.id} ${b}`).toBeTruthy();
      }
      for (const l of ['tr', 'de', 'en', 'es'] as const) expect(PIC_COPY[l].topic[t.id], `${l} ${t.id}`).toBeTruthy();
    }
    const used = new Set([...PIC_TOPICS.flatMap((t) => t.words.map((w) => w[0])), ...Object.keys(ANCHORS)]);
    expect(Object.keys(art).filter((k) => !used.has(k))).toEqual([]);
    for (const svg of Object.values(art)) expect(svg).not.toMatch(/<script|\son\w+=|href="(?!#)/i);
  });

  it('builds correct German sentences', () => {
    expect(placeSentence(word('schluessel'), 'unter', word('tisch'))).toBe('Der Schlüssel ist unter dem Tisch.');
    expect(placeSentence(word('hammer'), 'auf', word('leiter'))).toBe('Der Hammer ist auf der Leiter.');
    expect(placeSentence(word('koffer'), 'neben', word('bett'))).toBe('Der Koffer ist neben dem Bett.');
    expect(countSentence(word('ei'), 1)).toBe('Das ist ein Ei.');
    expect(countSentence(word('banane'), 1)).toBe('Das ist eine Banane.');
    expect(countSentence(word('apfel'), 3)).toBe('Das sind drei Äpfel.');
  });

  it('every round has one right answer among different options', () => {
    for (const t of PIC_TOPICS) for (const stage of STAGES) for (let seed = 1; seed <= 40; seed++) {
      const round = picRound(t, stage, seed);
      expect(round.length, `${t.id} ${stage}`).toBeGreaterThanOrEqual(6);
      for (const q of round) {
        const keys = q.kind === 'picture' ? q.options.map(sceneKey) : q.options;
        expect(new Set(keys).size, `${t.id} ${stage} ${q.say}`).toBe(keys.length);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        if (q.kind === 'picture' && stage === 1) expect(full(word(q.options[q.answer].pic))).toBe(q.say);
        if (q.kind === 'word') expect(q.options[q.answer]).toBe(q.say);
        if (q.kind === 'article') expect(`${q.options[q.answer]} ${q.noun}`).toBe(q.say);
        if (stage === 3 && q.kind === 'picture') {
          const s = q.options[q.answer];
          const at = 'rel' in s ? (PIC_TOPICS.flatMap((x) => x.words).find((w) => w[0] === s.at) ?? ANCHORS[s.at]) : undefined;
          expect('rel' in s ? placeSentence(word(s.pic), s.rel, at!) : countSentence(word(s.pic), s.n)).toBe(q.say);
        }
      }
    }
  });

  it('gives every department its own topics first', () => {
    for (const d of DEPARTMENTS) {
      expect(jobTopics(d).length, d).toBeGreaterThan(0);
      expect(jobTopics(d).length + otherTopics(d).length).toBe(PIC_TOPICS.length);
    }
  });
});

describe('picture round screen', () => {
  beforeEach(() => {
    useStore.setState({ progress: defaultProgress });
    saveMembership('kitchen', true);
  });
  afterEach(cleanup);

  it('plays a stage to the end, repeats a mistake and saves the first-try score', () => {
    render(<MemoryRouter initialEntries={['/eder/bilder?t=familie']}><Pictures /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: /Resme bak, kelimeyi seç/ }));
    const topic = PIC_TOPICS.find((t) => t.id === 'familie')!;
    const total = topic.words.length + 4;
    // İlk soru bilerek yanlış, sonra hep doğru: doğru cevap yanlıştan sonra yazar.
    let wrongDone = false;
    for (let i = 0; i < total + 1; i++) {
      const options = screen.getAllByRole('button').filter((b) => b.getAttribute('lang') === 'de');
      const svg = document.querySelector('.card svg')!.innerHTML;
      const w = topic.words.find((x) => { const d = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); d.innerHTML = art[x[0]]; return d.innerHTML === svg; })!;
      const right = options.find((b) => b.textContent === full(w) || b.textContent === w[1])!;
      fireEvent.click(wrongDone ? right : options.find((b) => b !== right)!);
      wrongDone = true;
      expect(right.className).toContain('border-teal');
      fireEvent.click(screen.getByRole('button', { name: 'Devam et' }));
    }
    expect(screen.getByRole('status')).toHaveTextContent(`${total - 1} / ${total}`);
    expect(useStore.getState().progress.pics).toEqual({ 'familie-2': Math.round(((total - 1) / total) * 100) });
  });

  it('shows the topics of the own department first', () => {
    render(<MemoryRouter initialEntries={['/eder/bilder']}><Pictures /></MemoryRouter>);
    expect(screen.getAllByRole('link').slice(1, 4).map((a) => a.getAttribute('href'))).toEqual(['/eder/bilder?t=fruehstueck', '/eder/bilder?t=kueche', '/eder/bilder?t=gemuese']);
  });
});
