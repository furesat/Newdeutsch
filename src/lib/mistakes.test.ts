import { describe, expect, it } from 'vitest';
import {
  addMistake,
  dayStartPlus,
  dueMistakes,
  emptyMistakeStore,
  mistakeId,
  mistakeSummary,
  normalizeMistakeStore,
  openMistakes,
  removeMistake,
  resolvedCount,
  reviewMistake,
  RESOLVE_STREAK,
  type MistakeInput,
} from './mistakes';

const T0 = new Date(2026, 9, 3, 21, 30).getTime(); // akşam
const DAY = 86_400_000;
const fill: MistakeInput = {
  source: 'lesson',
  ref: 'm01-l1',
  label: 'Selamlaşma',
  item: { kind: 'fill', promptMd: 'Ich ___ Mert.', blanks: [{ answer: 'heiße' }] },
};

describe('Hata Defteri', () => {
  it('yeni hata ertesi gün gece yarısından itibaren sorulur', () => {
    const s = addMistake(emptyMistakeStore(), fill, T0);
    expect(s.items).toHaveLength(1);
    expect(s.items[0].dueAt).toBe(dayStartPlus(T0, 1));
    expect(dueMistakes(s, T0)).toHaveLength(0);
    expect(dueMistakes(s, dayStartPlus(T0, 1))).toHaveLength(1);
  });

  it('aynı soru ikinci kez yanlışsa kopya oluşmaz, sayaç artar', () => {
    let s = addMistake(emptyMistakeStore(), fill, T0);
    s = addMistake(s, fill, T0 + 1000);
    expect(s.items).toHaveLength(1);
    expect(s.items[0].wrongCount).toBe(2);
    expect(mistakeId(fill.item)).toBe(s.items[0].id);
  });

  it('üst üste iki doğru → çözüldü; arada yanlış → sıfırlanır', () => {
    let s = addMistake(emptyMistakeStore(), fill, T0);
    const id = s.items[0].id;
    const day1 = dayStartPlus(T0, 1) + 9 * 3_600_000;
    s = reviewMistake(s, id, true, day1);
    expect(s.items[0].streak).toBe(1);
    expect(s.items[0].dueAt).toBe(dayStartPlus(day1, 3));
    expect(openMistakes(s)).toHaveLength(1);

    s = reviewMistake(s, id, false, day1 + 3 * DAY);
    expect(s.items[0].streak).toBe(0);
    expect(s.items[0].wrongCount).toBe(2);
    expect(s.items[0].dueAt).toBe(dayStartPlus(day1 + 3 * DAY, 1));

    for (let i = 0; i < RESOLVE_STREAK; i++) s = reviewMistake(s, id, true, day1 + (5 + i * 4) * DAY);
    expect(s.items[0].resolvedAt).toBeDefined();
    expect(openMistakes(s)).toHaveLength(0);
    expect(resolvedCount(s)).toBe(1);
  });

  it('çözülmüş hata yeniden yanlışlanırsa deftere geri döner', () => {
    let s = addMistake(emptyMistakeStore(), fill, T0);
    const id = s.items[0].id;
    s = reviewMistake(s, id, true, T0 + DAY);
    s = reviewMistake(s, id, true, T0 + 5 * DAY);
    expect(openMistakes(s)).toHaveLength(0);
    s = addMistake(s, fill, T0 + 9 * DAY);
    expect(openMistakes(s)).toHaveLength(1);
    expect(s.items[0].streak).toBe(0);
  });

  it('silme ve bozuk kayıt ayıklama', () => {
    const s = addMistake(emptyMistakeStore(), fill, T0);
    expect(removeMistake(s, s.items[0].id).items).toHaveLength(0);
    const n = normalizeMistakeStore({ items: [s.items[0], { id: 1 }, null, { id: 'x', dueAt: 1 }] });
    expect(n.items).toHaveLength(1);
    expect(normalizeMistakeStore('çöp').items).toEqual([]);
  });

  it('en fazla 400 kayıt; önce eski çözülmüşler düşer', () => {
    let s = emptyMistakeStore();
    for (let i = 0; i < 405; i++) {
      s = addMistake(s, { source: 'lesson', item: { kind: 'translate', direction: 'tr-de', prompt: `p${i}`, answer: `a${i}` } }, T0 + i);
    }
    expect(s.items).toHaveLength(400);
    expect(s.items.some((m) => m.item.kind === 'translate' && m.item.prompt === 'p0')).toBe(false);
  });

  it('özet: soru ve doğru cevap', () => {
    expect(mistakeSummary(fill.item)).toEqual({ prompt: 'Ich ___ Mert.', answer: 'heiße' });
    expect(mistakeSummary({ kind: 'mc', promptMd: '**Wie** geht’s?', options: ['Gut', 'Nein'], correctIndex: 0 })).toEqual({ prompt: 'Wie geht’s?', answer: 'Gut' });
    expect(mistakeSummary({ kind: 'tf', statement: 'Er ist Lehrer.', answer: false }).answer).toBe(false);
    expect(mistakeSummary({ kind: 'fix', wrong: 'Ich habe gegangen', correct: 'Ich bin gegangen' })).toEqual({ prompt: 'Ich habe gegangen', answer: 'Ich bin gegangen' });
  });
});
