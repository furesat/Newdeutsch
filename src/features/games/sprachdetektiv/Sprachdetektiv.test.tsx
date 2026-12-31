import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASES } from './content';
import Sprachdetektiv from './Sprachdetektiv';
const state = vi.hoisted(() => ({
  settings: { activeProfileId: 'detective-test' },
  lang: 'tr' as 'tr' | 'de' | 'en',
}));
vi.mock('@/store/useStore', () => ({
  useStore: (select: (s: typeof state) => unknown) => select(state),
}));
vi.mock('@/i18n', () => ({ useLang: () => state.lang }));
vi.mock('@/lib/tts', () => ({ stopSpeaking: vi.fn() }));
vi.mock('@/components/ui/SpeakButton', () => ({
  SpeakButton: ({ text }: { text: string }) => (
    <button aria-label={`Listen: ${text}`}>Audio</button>
  ),
}));
vi.mock('../GameShell', () => ({
  GameBackLink: () => <a href="/spiele">Games</a>,
  useGameMusicButton: () => null,
}));
vi.mock('../wordBank', () => ({ saveBest: vi.fn() }));
vi.mock('./sounds', () => ({
  clueSound: vi.fn(),
  rethinkSound: vi.fn(),
  solvedSound: vi.fn(),
}));
function click(name: string) {
  fireEvent.click(
    screen.getByRole('button', {
      name: (accessible) =>
        accessible.startsWith(name), // blok alt satırlar ada boşluksuz eklenir
    }),
  );
}
function open(index: number) {
  const h = screen.getByRole('heading', {
    name: CASES[index].title[state.lang],
    level: 3,
  });
  fireEvent.click(h.closest('button')!);
}
function answerClues(index: number) {
  const f = CASES[index];
  for (const e of f.evidence) {
    const button = within(
      document.querySelector('.sd-choices') as HTMLElement,
    ).getByRole('button', {
      name: new RegExp(
        e.options[e.answer].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      ),
    });
    fireEvent.click(button);
    click('Araştırmaya devam');
  }
  fireEvent.click(
    within(document.querySelector('.sd-choices') as HTMLElement).getByRole(
      'button',
      {
        name: new RegExp(
          f.options[f.answer].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        ),
      },
    ),
  );
  click('Araştırmaya devam');
}
function buildPhrase(index: number) {
  const pool = document.querySelector('.sd-tiles')!;
  for (const word of CASES[index].phrase.split(' ')) {
    const buttons = within(pool as HTMLElement).getAllByRole('button', {
      name: word,
    });
    fireEvent.click(buttons.find((b) => !(b as HTMLButtonElement).disabled)!);
  }
}
beforeEach(() => {
  localStorage.clear();
  state.settings.activeProfileId = 'detective-test';
  state.lang = 'tr';
});
afterEach(cleanup);
describe('Sprachdetektiv player', () => {
  it.each(CASES.map((c, i) => [c.id, i] as const))(
    'completes %s through all five stages and saves a perfect result',
    (_, index) => {
      render(<Sprachdetektiv />);
      open(index);
      answerClues(index);
      buildPhrase(index);
      click('Cümleyi kontrol et');
      click('Vakayı tamamla');
      expect(screen.getByText('Vaka çözüldü.')).toBeTruthy();
      expect(
        JSON.parse(
          localStorage.getItem('deutschweg:sprachdetektiv:v1:detective-test')!,
        )[CASES[index].id].score,
      ).toBe(100);
      click('Vaka panosuna dön');
      click('Cümleleri hatırla');
      expect(screen.queryByText(CASES[index].phrase)).toBeNull();
      click('Cevabı göster');
      expect(screen.getByText(CASES[index].phrase)).toBeTruthy();
      click('Hatırladım · devam');
      expect(
        screen.getByRole('heading', { name: 'Vaka dosyaları' }),
      ).toBeTruthy();
    },
  );
  it('recovers from a wrong clue and an incorrectly ordered sentence', () => {
    render(<Sprachdetektiv />);
    open(0);
    const bad = screen.getByRole('button', { name: /Auf dem Tisch\./ });
    fireEvent.click(bad);
    expect((bad as HTMLButtonElement).disabled).toBe(true);
    answerClues(0);
    const pool = document.querySelector('.sd-tiles')!;
    for (const word of [...CASES[0].phrase.split(' ')].reverse())
      fireEvent.click(
        within(pool as HTMLElement).getByRole('button', { name: word }),
      );
    click('Cümleyi kontrol et');
    expect(screen.getByText(/Henüz olmadı/)).toBeTruthy();
    click('Yeniden sırala');
    buildPhrase(0);
    click('Cümleyi kontrol et');
    click('Vakayı tamamla');
    expect(
      JSON.parse(
        localStorage.getItem('deutschweg:sprachdetektiv:v1:detective-test')!,
      )[CASES[0].id].score,
    ).toBe(80);
  });
  it('resets the active session when the profile changes and renders translated UI', () => {
    const view = render(<Sprachdetektiv />);
    open(0);
    state.settings.activeProfileId = 'other';
    state.lang = 'de';
    view.rerender(<Sprachdetektiv />);
    expect(screen.getByRole('heading', { name: 'Die Fallakten' })).toBeTruthy();
    expect(screen.queryByText('Cümleleri hatırla')).toBeNull();
    state.lang = 'en';
    view.rerender(<Sprachdetektiv />);
    expect(screen.getByRole('heading', { name: 'Case files' })).toBeTruthy();
  });
  it('finishes safely if device storage is unavailable', () => {
    render(<Sprachdetektiv />);
    open(0);
    answerClues(0);
    buildPhrase(0);
    click('Cümleyi kontrol et');
    const spy = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('blocked');
      });
    click('Vakayı tamamla');
    expect(screen.getByText('Vaka çözüldü.')).toBeTruthy();
    expect(screen.getByText(/Kaydedilemiyor/)).toBeTruthy();
    spy.mockRestore();
  });
});
