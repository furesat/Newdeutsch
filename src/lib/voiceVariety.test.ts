import { describe, it, expect } from 'vitest';
import { AZURE_VOICE_NAMES, azureTtsUrl, dialogueVoices, variedVoice } from './azureSpeech';
import { speakerGender } from '@/content/speakerGenders';
import { COURSE } from '@/content/course';

describe('farklı sesler', () => {
  it('aynı metin aynı ses, farklı metinler birden çok ses', () => {
    expect(variedVoice('die Mutter', 'de-AT')).toBe(variedVoice('die Mutter ', 'de-AT'));
    const words = ['der Vater', 'die Mutter', 'das Kind', 'der Tisch', 'die Uhr', 'das Brot', 'der Käse', 'die Milch'];
    expect(new Set(words.map((w) => variedVoice(w, 'de-AT'))).size).toBeGreaterThan(2);
    for (const w of words) expect(AZURE_VOICE_NAMES).toContain(variedVoice(w, 'de-DE'));
  });
  it('de-DE seçiliyken Avusturya sesi gelmez', () => {
    for (const w of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']) expect(variedVoice(w, 'de-DE')).not.toMatch(/^de-AT/);
  });
  it('diyalogda konuşmacı başına ayrı ses, cinsiyet uyumlu', () => {
    const v = dialogueVoices(['Gülben', 'Jonas', 'Aylin', 'Garson'], 'de-AT', speakerGender);
    expect(new Set(Object.values(v)).size).toBe(4);
    const female = ['Ingrid', 'Katja', 'Louisa', 'Amala', 'Tanja'];
    expect(female.some((n) => v['Gülben'].includes(n))).toBe(true);
    expect(female.some((n) => v['Jonas'].includes(n))).toBe(false);
  });
  it('tüm A1 diyalog konuşmacıları sesli', () => {
    for (const m of COURSE.modules)
      for (const l of m.lessons)
        for (const b of l.blocks)
          if (b.type === 'dialogue') {
            const v = dialogueVoices(b.lines.map((x) => x.speaker), 'de-AT', speakerGender);
            for (const x of b.lines) expect(AZURE_VOICE_NAMES).toContain(v[x.speaker]);
          }
  });
  it('URL belirli sesi taşır', () => {
    expect(azureTtsUrl('Hallo', 'de-AT', 'de-DE-RalfNeural')).toContain('voice=de-DE-RalfNeural');
    expect(azureTtsUrl('Hallo', 'de-AT')).toContain('voice=de-AT-IngridNeural');
  });
});
