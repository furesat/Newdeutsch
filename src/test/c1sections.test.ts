import { describe, it, expect } from 'vitest';
import { parseLessonSections, splitAnswers, parseCards } from '@/content/c1sections';

const sample = [
  '🎯 **Mikro-hedef:** Test hedefi.',
  '🟩 **C1 KELİME / REDEMITTEL**',
  '| Almanca | Türkçe | Örnek |',
  '|---|---|---|',
  '| differenziert | nüanslı | Eine differenzierte Sicht. = Nüanslı bakış. |',
  '🟦 **DİL BİLGİSİ / STRATEJİ**',
  'Açıklama metni burada.',
  '✍️ **ALIŞTIRMALAR**',
  '1. Soru bir.',
  '**CEVAP ANAHTARI**',
  '1) Cevap bir.',
  '🧠 **KARTLAR:** [nüanslı] → *differenziert* · [net] → *präzise*',
  '🎯 **MİNİ GÖREV:** Bir görev yaz.',
].join('\n');

describe('C1 ders bölümleri (parseLessonSections)', () => {
  const sections = parseLessonSections(sample);
  const kinds = sections.map((s) => s.kind);

  it('bölümleri doğru türlere ayırır', () => {
    expect(kinds).toContain('goal');
    expect(kinds).toContain('vocab');
    expect(kinds).toContain('grammar');
    expect(kinds).toContain('exercises');
    expect(kinds).toContain('cards');
    expect(kinds).toContain('task');
  });

  it('hedef bölümü mikro-hedef metnini içerir', () => {
    const goal = sections.find((s) => s.kind === 'goal');
    expect(goal?.md).toContain('Test hedefi');
  });

  it('konuşma vs alıştırma karışmaz', () => {
    // "KONUŞMA ALIŞTIRMASI" speaking olmalı, "ALIŞTIRMALAR" exercises
    const speak = parseLessonSections('🗣️ **KONUŞMA ALIŞTIRMASI:** 60 saniye konuş.');
    expect(speak[0].kind).toBe('speaking');
  });
});

describe('splitAnswers', () => {
  it('soru ile cevap anahtarını ayırır', () => {
    const ex = parseLessonSections(sample).find((s) => s.kind === 'exercises')!;
    const { question, answer } = splitAnswers(ex.md);
    expect(question).toContain('Soru bir');
    expect(question).not.toContain('Cevap bir');
    expect(answer).toContain('Cevap bir');
  });

  it('test başlığı "CEVAP ANAHTARI / DEĞERLENDİRME" temiz ayrılır (yarım ** kalmaz)', () => {
    const { question, answer } = splitAnswers('1. Soru\n\n**CEVAP ANAHTARI / DEĞERLENDİRME**\n1) Cevap');
    expect(question).toBe('1. Soru');
    expect(answer).toBe('1) Cevap');
  });

  it('cevap yoksa answer undefined', () => {
    const { question, answer } = splitAnswers('Sadece soru.');
    expect(question).toBe('Sadece soru.');
    expect(answer).toBeUndefined();
  });
});

describe('parseCards', () => {
  it('[ön] → arka çiftlerini ayırır', () => {
    const cards = parseCards('[nüanslı] → *differenziert* · [net] → *präzise*');
    expect(cards).toEqual([
      { front: 'nüanslı', back: 'differenziert' },
      { front: 'net', back: 'präzise' },
    ]);
  });
});
