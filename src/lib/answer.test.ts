import { describe, it, expect } from 'vitest';
import { checkAnswer, normalizeLoose, sameSentence } from './answer';

describe('checkAnswer (yazım toleransı)', () => {
  it('büyük/küçük harf farkını yok sayar', () => {
    expect(checkAnswer('ich bin', 'Ich bin')).toBe(true);
  });

  it('baş/son boşlukları ve fazla boşlukları temizler', () => {
    expect(checkAnswer('  Ich   bin  ', 'Ich bin')).toBe(true);
  });

  it('noktalama farkını yok sayar', () => {
    expect(checkAnswer('Die Rechnung, bitte', 'Die Rechnung bitte!')).toBe(true);
  });

  it('umlaut/ß farkına toleranslıdır', () => {
    expect(checkAnswer('fuenf', 'fünf')).toBe(true);
    expect(checkAnswer('funf', 'fünf')).toBe(true);
    expect(checkAnswer('strasse', 'Straße')).toBe(true);
  });

  it('alternatif cevapları kabul eder', () => {
    expect(checkAnswer('Wie viel', 'Was', ['Wie viel'])).toBe(true);
  });

  it('yanlış cevabı reddeder', () => {
    expect(checkAnswer('Ich habe', 'Ich bin')).toBe(false);
  });

  it('boş cevabı reddeder', () => {
    expect(checkAnswer('   ', 'Ich bin')).toBe(false);
  });
});

describe('normalizeLoose', () => {
  it('umlautları sadeleştirir', () => {
    expect(normalizeLoose('Tür')).toBe('tur');
    expect(normalizeLoose('Größe')).toBe('grosse');
  });
});

describe('sameSentence', () => {
  it('umlautı korur ama case/space sadeleştirir', () => {
    expect(sameSentence('Ich gehe nach Hause', 'ich  gehe nach hause')).toBe(true);
    expect(sameSentence('fünf', 'funf')).toBe(false);
  });
});
