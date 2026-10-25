import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1 } from '@/content/course';
import { EXAM } from '@/content/exam';
import { GOETHE_TESTS } from '@/content/goetheTests';
import { speakerGender, textGender, dialogueSpeakerGender } from '@/content/speakerGenders';
import { variedVoice } from '@/lib/azureSpeech';

const FEMALE_VOICES = /Ingrid|Katja|Louisa|Amala|Tanja/;
const MALE_VOICES = /Jonas|Conrad|Killian|Christoph|Ralf/;

// Kendini tanıtan her cümle: ad/meslek ipucu → cinsiyet. Kararsız kalan ipuçları bilerek listede.
const SELF_CUE =
  /\b(?:[Ii]ch heiße|[Mm]ein Name ist|[Ii]ch bin|[Hh]ier ist|[Hh]ier spricht)\s+(Frau|Herr|[A-ZÄÖÜ][\wäöüßıışğç]*(?:\s+[A-ZÄÖÜ][\wäöüßıışğç]*)?)/g;
// Ad değil (Ihr Schlüssel, Hunger, Einzelkind …) ya da iki cinsiyette de olan ad → ses rastgele kalabilir.
const NOT_A_PERSON = /^(Ihr|Ihre|Dein|Deine|Hunger|Einzelkind|Unsinn|Trinkgeld|Zimmer|Durst|Müde|Fertig|Wien|Berlin|Graz|Salzburg|Deutsch|Türkin|Österreicher|Berger|Deniz|Alex|Ich|Sie|Da|Hier|Mit|Am|Im|In|Bei|Seit|Noch|Schon|Auch|Gerade|Gleich|Jetzt|Heute|Morgen|Sehr|Ganz|Leider|Total|Froh|Gut)\b/;

function walk(v: unknown, out: string[]): void {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => walk(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => walk(x, out));
}

describe('textGender', () => {
  it('reads names, Frau/Herr and job forms', () => {
    expect(textGender('Hallo! Ich heiße Gülben. Wie heißt du?')).toBe('f');
    expect(textGender('Hallo Emma, hier ist Paul.')).toBe('m');
    expect(textGender('Guten Tag, hier ist Herr König.')).toBe('m');
    expect(textGender('Mein Name ist Deniz Aydın. Ich bin Krankenpflegerin.')).toBe('f');
    expect(textGender('Ich heiße Alex Costa. Ich bin Koch.')).toBe('m');
    expect(textGender('Ich bin Content Creatorin.')).toBe('f');
    expect(textGender('Hier ist Ihr Schlüssel.')).toBeUndefined();
    expect(textGender('Ich bin in Berlin.')).toBeUndefined();
  });

  it('a self-introduction always gets a voice of the same gender', () => {
    for (const accent of ['de-AT', 'de-DE'] as const) {
      expect(variedVoice('Ich heiße Gülben.', accent, 'f')).toMatch(FEMALE_VOICES);
      expect(variedVoice('Hallo, hier ist Tom.', accent, 'm')).toMatch(MALE_VOICES);
    }
  });
});

describe('içerik denetimi: konuşan ad ↔ ses', () => {
  it('no dialogue line introduces someone of the other gender than its speaker', () => {
    const bad: string[] = [];
    const visit = (v: unknown) => {
      if (v && typeof v === 'object') {
        const o = v as { type?: string; lines?: { speaker?: string; de?: string }[] };
        if (o.type === 'dialogue' && Array.isArray(o.lines)) {
          const lines = o.lines.filter((l): l is { speaker: string; de: string } => !!l.speaker && !!l.de);
          for (const l of lines) {
            const said = textGender(l.de);
            const who = dialogueSpeakerGender(l.speaker, lines);
            if (said && who && said !== who) bad.push(`${l.speaker}: ${l.de}`);
          }
        }
        Object.values(o).forEach(visit);
      }
    };
    visit(COURSE);
    visit(COURSE_A2);
    visit(COURSE_B1);
    visit(COURSE_EN_A1);
    expect(bad).toEqual([]);
  });

  it('every named self-introduction in A1, exam, Goethe and C1 resolves to a gender', () => {
    const texts: string[] = [];
    walk([COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1, EXAM, GOETHE_TESTS], texts);
    texts.push(readFileSync(resolve('public/c1/modules.md'), 'utf8'));
    const unresolved = new Set<string>();
    for (const t of texts) {
      for (const m of t.matchAll(SELF_CUE)) {
        if (NOT_A_PERSON.test(m[1])) continue;
        if (!textGender(m[0])) unresolved.add(m[0]);
      }
    }
    expect([...unresolved]).toEqual([]);
    // denetim gerçekten çalışıyor: yeterince tanıtım cümlesi bulundu
    expect(texts.join('\n').match(SELF_CUE)?.length ?? 0).toBeGreaterThan(40);
  });

  it('named dialogue speakers all have a known gender', () => {
    const names = new Set<string>();
    const visit = (v: unknown) => {
      if (v && typeof v === 'object') {
        const o = v as { type?: string; lines?: { speaker?: string }[] };
        if (o.type === 'dialogue' && Array.isArray(o.lines)) o.lines.forEach((l) => l.speaker && names.add(l.speaker));
        Object.values(o).forEach(visit);
      }
    };
    visit(COURSE);
    visit(COURSE_A2);
    visit(COURSE_B1);
    visit(COURSE_EN_A1);
    const ROLES = /^(Sen|Ben|A|B|C|Garson|Kellner|Kellnerin|Satıcı|Kasiyer|Doktor|Ärztin|Arzt|Eczacı|Görevli|Resepsiyon|Rezeption|Müşteri|Kunde|Kundin|Öğretmen|Polis|Şoför|Yolcu|Komşu|Arkadaş|Ev sahibi|Vermieter|Memur|Hemşire|Kuaför|Sekreter|Mitarbeiter|Mitarbeiterin|Gast|Verkäufer|Verkäuferin|Sahip|Yaya)$/;
    const unknown = [...names].filter((n) => !ROLES.test(n) && !speakerGender(n));
    expect(unknown).toEqual([]);
  });
});
