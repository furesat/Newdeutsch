// The AI teacher: which pages show it, and which text may leave the page with a question.
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AskSingra, lessonText } from '@/features/lesson/AskSingra';
import { grammarFor, grammarNotes } from '@/features/lesson/askGrammar';

const set = vi.fn();
beforeEach(() => {
  set.mockClear();
  window.singraHelfer = { set, open: () => undefined };
});
afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  delete window.singraHelfer;
});
const at = (path: string) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AskSingra lifted={false} />
    </MemoryRouter>,
  );
  return set.mock.lastCall?.[0];
};

describe('Ask Singra', () => {
  it('is there in lessons and at home, and quiet in tests', () => {
    expect(at('/lesson/m01-l1').hidden).toBe(false);
    cleanup();
    expect(at('/app').hidden).toBe(false);
    for (const path of ['/exam', '/c1/test/x', '/onboarding', '/eder/lehrer']) {
      cleanup();
      expect(at(path).hidden).toBe(true);
    }
  });

  it('sends page text only from teaching pages', () => {
    const main = document.createElement('main');
    main.innerText = 'der Tisch';
    document.body.append(main);
    expect(lessonText('/lesson/m01-l1')).toBe('der Tisch');
    for (const path of ['/profile', '/eder', '/eder/lehrer', '/mistakes', '/settings']) expect(lessonText(path)).toBe('');
  });

  it('opens the right page of the Grammar Bank', () => {
    const first = (q: string) => grammarFor(q).map((g) => g.title).join(' | ');
    expect(first('Ich habe gestern nach Salzburg gegangen. Doğru mu?')).toMatch(/Perfekt/);
    expect(first('When do I use "den" and when "dem"?')).toBe('Nominativ ve Akkusativ | Dativ (temel)');
    expect(first('dem mi den mi?')).toBe('Nominativ ve Akkusativ | Dativ (temel)');
    expect(first('weil ile denn arasındaki fark ne?')).toMatch(/weil/);
    expect(grammarNotes('Dativ ne zaman kullanılır?').length).toBeLessThan(4300);
    expect(grammarNotes('?')).toBe('');
  });
});
