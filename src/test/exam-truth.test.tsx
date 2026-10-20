// P1-07: mock exam results separate automatically graded parts from self-assessed parts and
// never present a self-assessed total as a plain "passed".
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createA2Attempt, type A2Attempt } from '@/lib/goetheA2';
import { GOETHE_A2_COPY } from '@/features/goethe/copyA2';
import { A2Result } from '@/features/goethe/GoetheA2';
import { MemoryRouter } from 'react-router-dom';

afterEach(cleanup);

describe('A2 result truthfulness', () => {
  const c = GOETHE_A2_COPY.tr;
  it('labels each section as automatic or self-assessed and shows the objective subtotal', () => {
    const a: A2Attempt = { ...createA2Attempt(), finished: true, writingRatings: Array<1>(8).fill(1), speakingRatings: [1, 1, 1] };
    render(
      <MemoryRouter>
        <A2Result c={c} a={a} nf={(n) => String(n)} onAgain={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getAllByText(c.autoTag)).toHaveLength(2);
    expect(screen.getAllByText(c.selfTag)).toHaveLength(2);
    expect(screen.getByText(c.objectiveSum)).toBeInTheDocument();
    expect(screen.queryByText(/^Geçti$/)).toBeNull();
  });

  it('pass/fail wording is an estimate in every language', () => {
    for (const lang of ['tr', 'de', 'en'] as const) {
      const k = GOETHE_A2_COPY[lang];
      expect(k.passed).toMatch(/tahmin|voraussichtlich|estimated/i);
      expect(k.failed).toMatch(/tahmin|voraussichtlich|estimated/i);
    }
  });
});
