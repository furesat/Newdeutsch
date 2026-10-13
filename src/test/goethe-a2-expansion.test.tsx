import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { GOETHE_A2_EXTRA_TESTS } from '@/content/goetheA2Expansion';
import { A2Document, A2Pictures } from '@/features/goethe/A2Documents';
import { createA2Attempt, gradeA2, safeA2Draft } from '@/lib/goetheA2';

afterEach(cleanup);

describe('20 original visual A2 exams', () => {
  it('adds exams 4–23 with distinct reading documents and listening clips', () => {
    expect(GOETHE_A2_EXTRA_TESTS.map(t => t.number)).toEqual(Array.from({ length: 20 }, (_, i) => i + 4));
    for (const part of [1, 2, 3, 4]) {
      const texts = GOETHE_A2_EXTRA_TESTS.map(t => t.parts.find(p => p.section === 'reading' && p.part === part)!.text);
      expect(new Set(texts).size).toBe(20);
    }
    const clips = GOETHE_A2_EXTRA_TESTS.flatMap(t => [
      ...t.questions.filter(q => q.audio).map(q => q.audio),
      ...t.parts.filter(p => p.audio).map(p => p.audio),
    ]);
    expect(clips).toHaveLength(240);
    expect(new Set(clips).size).toBe(clips.length);
  });

  it.each(GOETHE_A2_EXTRA_TESTS)('exam $number: one no-match ad, four unique matches, nine pictures, valid perfect score and draft', t => {
    const ads = t.questions.filter(q => q.section === 'reading' && q.part === 4);
    expect(ads.filter(q => q.answer === 6)).toHaveLength(1);
    expect(new Set(ads.filter(q => q.answer !== 6).map(q => q.answer)).size).toBe(4);
    const picturePart = t.parts.find(p => p.pictures)!;
    expect(picturePart.pictures!.labels).toHaveLength(9);
    expect(existsSync(`public${picturePart.pictures!.src}`)).toBe(true);
    const pictureAnswers = t.questions.filter(q => q.section === 'hearing' && q.part === 2);
    expect(new Set(pictureAnswers.map(q => q.answer)).size).toBe(5);
    expect(pictureAnswers.every(q => q.options.length === 9)).toBe(true);
    const a = createA2Attempt(t.id, 1);
    t.questions.forEach(q => { a.answers[q.id] = q.answer; });
    a.writing = ['Ein eigener Text.', 'Ein anderer eigener Text.'];
    a.writingRatings.fill(1);
    a.speakingRatings.fill(1);
    expect(gradeA2(a)).toMatchObject({ total: 100, passed: true });
    expect(safeA2Draft(a)?.testId).toBe(t.id);
  });

  it('renders six legible ads, a five-row direction board, and accessible picture labels even on image failure', () => {
    const t = GOETHE_A2_EXTRA_TESTS[0];
    const { unmount } = render(<A2Document part={t.parts[3]} />);
    expect(screen.getAllByRole('article')).toHaveLength(6);
    unmount();
    const board = render(<A2Document part={t.parts[1]} />);
    expect(screen.getByText('Erdgeschoss')).toBeTruthy();
    expect(screen.getByText('4. Stock')).toBeTruthy();
    board.unmount();
    render(<A2Pictures pictures={t.parts[5].pictures!} />);
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('alt', expect.stringContaining('a: Rad fahren'));
    fireEvent.error(image);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('schwimmen', { exact: false })).toBeTruthy();
  });
});
