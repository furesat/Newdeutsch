import { describe, expect, it } from 'vitest';
import { buildFeedbackPrompt, validateFeedback } from './labFeedback';

const good = {
  transcript: 'Äh, der Gast hat gesagt, dass er gestern schon bezahlt hat, aber wir können nicht finden die Zahlung.',
  mainError: {
    excerpt: 'wir können nicht finden die Zahlung',
    correction: 'wir können die Zahlung nicht finden',
    tag: 'verb-second',
    severity: 'critical',
    hintTr: 'Modal fiille mastar cümlenin sonuna gider.',
    promptDe: 'Kannst du den letzten Teil noch einmal formulieren?',
  },
  secondary: [{ excerpt: 'x', correction: 'y', tag: 'bogus-tag' }, { excerpt: '', correction: 'z' }],
  naturalAlternative: { de: 'Wir finden die Zahlung leider nicht.', tr: 'Ödemeyi maalesef bulamıyoruz.' },
  coveredPoints: [0, 2, 2, 9, -1, 1.5],
  confident: true,
};

describe('AI geri bildirim doğrulama', () => {
  it('belirsiz veya güven bayrağı eksik düzeltmeleri hata kartına dönüştürmez', () => {
    for (const confident of [false, undefined]) {
      const result = validateFeedback({ ...good, confident }, 3)!;
      expect(result.confident).toBe(false);
      expect(result.mainError).toBeNull();
      expect(result.secondary).toEqual([]);
    }
  });
  it('geçerli yanıtı normalize eder; bilinmeyen etiket → word-choice; kapsam indeksleri sınırlı', () => {
    const f = validateFeedback(good, 3)!;
    expect(f.mainError?.tag).toBe('verb-second');
    expect(f.secondary).toEqual([{ excerpt: 'x', correction: 'y', tag: 'word-choice' }]);
    expect(f.coveredPoints).toEqual([0, 2]);
    expect(f.transcript).toContain('Äh');
  });

  it('bozuk yanıtı reddeder; aynı düzeltmeyi hata saymaz', () => {
    expect(validateFeedback(null, 3)).toBeNull();
    expect(validateFeedback({ mainError: null }, 3)).toBeNull();
    const same = validateFeedback({ transcript: 'ok', mainError: { excerpt: 'a', correction: 'a' } }, 0)!;
    expect(same.mainError).toBeNull();
  });

  it('prompt temel kuralları içerir (du/ihr, Avusturya varyantı, verbatim, JSON)', () => {
    const p = buildFeedbackPrompt({ kind: 'explain', title: 'Test', points: ['A', 'B'] });
    expect(p).toMatch(/du\/ihr/);
    expect(p).toMatch(/NIE du\/ihr zu Sie/);
    expect(p).toMatch(/Österreichische Varianten/);
    expect(p).toMatch(/verbatim/);
    expect(p).toContain('0: A');
    expect(p).toContain('"transcript"');
  });

  it('a2 context: exam level, register from the task, no hotel du/ihr rule', () => {
    const task = { kind: 'explain' as const, context: 'a2' as const, title: 'Schreiben Teil 2 (Sie): E-Mail an Frau Huber', points: ['Grund', 'Termin'] };
    const written = buildFeedbackPrompt(task, 'Sehr geehrte Frau Huber, ich bin krank.');
    expect(written).toMatch(/Goethe-Zertifikat A2/);
    expect(written).toMatch(/Anrede \(du oder Sie\)/);
    expect(written).toMatch(/schriftliche Antwort/);
    expect(written).not.toMatch(/NIE du\/ihr zu Sie/);
    expect(written).not.toMatch(/Rezeptionist/);
    expect(buildFeedbackPrompt(task)).toMatch(/verbatim/);
  });

  it('lesson context: judged at the lesson level, register from the task, no hotel rule', () => {
    const task = { kind: 'explain' as const, context: 'lesson' as const, level: 'B1' as const, title: 'Schreibe eine E-Mail an deine Vermieterin.', points: [] };
    const p = buildFeedbackPrompt(task, 'Sehr geehrte Frau Berger, die Heizung ist kaputt.');
    expect(p).toMatch(/Niveau B1/);
    expect(p).toMatch(/Erwarte keine Sprache über B1/);
    expect(p).toMatch(/schriftliche Antwort/);
    expect(p).toMatch(/Anrede \(du oder Sie\)/);
    expect(p).not.toMatch(/NIE du\/ihr zu Sie/);
    expect(p).not.toMatch(/Rezeptionist/);
    expect(p).not.toMatch(/Goethe/);
  });
});
