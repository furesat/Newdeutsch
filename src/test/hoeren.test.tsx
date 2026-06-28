import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { COURSE } from '@/content/course';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { setAzureVoice } from '@/lib/tts';
import type { Exercise } from '@/types/content';

// jsdom'da speechSynthesis yok; Azure'u kapatınca speak() güvenle no-op olur.
beforeAll(() => setAzureVoice(false));

function allExercises(): Exercise[] {
  const out: Exercise[] = [];
  for (const m of COURSE.modules)
    for (const lesson of m.lessons)
      for (const block of lesson.blocks)
        if (block.type === 'exercise') out.push(...block.items);
  return out;
}

describe('Hören (dinleme) içeriği', () => {
  const items = allExercises();

  it('müfredatta dikte (dictation) egzersizleri vardır', () => {
    const dict = items.filter((i) => i.kind === 'dictation');
    expect(dict.length).toBeGreaterThanOrEqual(13);
    for (const d of dict) {
      if (d.kind !== 'dictation') continue;
      expect(d.audioText.length).toBeGreaterThan(0);
      expect(d.answer.length).toBeGreaterThan(0);
    }
  });

  it('sesli boşluklu dinleme (fill + audioText) egzersizleri vardır', () => {
    const audioFills = items.filter((i) => i.kind === 'fill' && Boolean(i.audioText));
    expect(audioFills.length).toBeGreaterThanOrEqual(13);
    for (const fl of audioFills) {
      if (fl.kind !== 'fill') continue;
      expect(fl.promptMd).toContain('___');
      expect(fl.blanks.length).toBeGreaterThan(0);
    }
  });
});

describe('Dinleme egzersizi render', () => {
  it('dikte egzersizi dinle butonu ve cevap girişi gösterir', () => {
    render(
      <ExerciseItemView
        item={{ kind: 'dictation', audioText: 'Ich wohne in Wien.', answer: 'Ich wohne in Wien.', tr: 'Viyana’da oturuyorum.' }}
        onDone={() => {}}
      />,
    );
    expect(screen.getByText(/Dikte/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tekrar dinle' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Yavaş dinle' })).toBeInTheDocument();
    expect(screen.getByLabelText('Cevap')).toBeInTheDocument();
  });

  it('sesli fill egzersizi dinle kontrolü ve boşluk gösterir', () => {
    render(
      <ExerciseItemView
        item={{ kind: 'fill', promptMd: '🎧 Dinle: Es ist ___ heute.', blanks: [{ answer: 'kalt' }], audioText: 'Es ist kalt heute.' }}
        onDone={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: 'Dinle' })).toBeInTheDocument();
    expect(screen.getByLabelText('Boşluk 1')).toBeInTheDocument();
  });
});
