// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { COURSE_B1 } from '@/content/b1';
import type { Exercise } from '@/types/content';

const all: Exercise[] = COURSE_B1.modules.flatMap((m) => [
  ...m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m.test.items,
]);
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('B1 accepts natural correct answers', () => {
  it('Turkish "o" and "iş arkadaşı" are gender-neutral', () => {
    expect(accepts('"Kendi küçük dükkânını açmaya karar verdi."', 'Sie hat sich für ein eigenes kleines Geschäft entschieden.')).toBe(true);
    expect(accepts('"Kendi küçük dükkânını açmaya karar verdi."', 'Er hat sich entschieden, ein eigenes kleines Geschäft zu eröffnen.')).toBe(true);
    expect(accepts('"Gerçi bursu var ama yine de çalışıyor."', 'Er hat zwar ein Stipendium, aber er arbeitet trotzdem.')).toBe(true);
    expect(accepts('"İş arkadaşımla bit pazarında karşılaştım."', 'Ich habe meine Kollegin auf dem Flohmarkt getroffen.')).toBe(true);
  });
  it('tense and word order', () => {
    expect(accepts('"Babam o zamanlar bir fabrikada çalışıyordu."', 'Mein Vater hat damals in einer Fabrik gearbeitet.')).toBe(true);
    expect(accepts('"Memleketimden ayrılmadan önce bütün arkadaşlarımla vedalaştım."', 'Ich verabschiedete mich von allen Freunden, bevor ich meine Heimat verließ.')).toBe(true);
    expect(accepts('"Trende tesadüfen eski bir arkadaşıma rastladım."', 'Ich habe im Zug zufällig eine alte Freundin getroffen.')).toBe(true);
    expect(accepts('"Yarı zamanlı bir iş bulmak kolay değil."', 'Es ist nicht einfach, eine Teilzeitstelle zu finden.')).toBe(true);
    expect(accepts('"Hasta pazartesi taburcu edildi."', 'Die Patientin ist am Montag entlassen worden.')).toBe(true);
    expect(accepts('"Havayolunun kurallarını önceden okumalıydım."', 'Ich hätte vorher die Regeln der Fluggesellschaft lesen sollen.')).toBe(true);
  });
  it('present counterfactual for "sorardım"', () => {
    expect(accepts('"Senin yerinde olsam hemen tazminat sorardım."', 'An deiner Stelle würde ich sofort nach einer Entschädigung fragen.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('"Memleketimden ayrılmadan önce bütün arkadaşlarımla vedalaştım."', 'Bevor ich verließ meine Heimat, verabschiedete ich mich von allen Freunden.')).toBe(false);
    expect(accepts('"Senin yerinde olsam hemen tazminat sorardım."', 'An deiner Stelle ich würde sofort nach einer Entschädigung fragen.')).toBe(false);
    expect(accepts('"Hasta pazartesi taburcu edildi."', 'Der Patient hat am Montag entlassen worden.')).toBe(false);
  });
});
