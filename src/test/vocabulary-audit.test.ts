import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getDictionary, COURSE, getLesson } from '@/content/course';
import { isValidVocabularyItem, safeVocabularyId, vocabItemToVocabularyItem } from '@/lib/vocabulary';
import { getLessonVocabularyItems, isShortLearnablePair } from '@/lib/lessonVocabulary';

interface MarkdownVocabularyRow {
  file: string;
  line: number;
  de: string;
  tr: string;
}

function normalizeGermanKey(text: string): string {
  return text
    .replace(/`/g, '')
    .toLowerCase()
    .replace(/^(der|die|das)\s+/i, '')
    .replace(/[^a-z0-9äöüß]+/gi, ' ')
    .trim();
}

function readProjectFile(path: string): string {
  return readFileSync(resolve(process.cwd(), path), 'utf8');
}

function extractMarkdownVocabularyRows(file: string): MarkdownVocabularyRow[] {
  const lines = readProjectFile(file).split(/\r?\n/);
  const rows: MarkdownVocabularyRow[] = [];
  const reviewedHeaderPairs: Array<{ de: RegExp; tr: RegExp }> = [
    { de: /^Almanca$/i, tr: /^Türkçe$/i },
    { de: /^Kalıp$/i, tr: /^Türkçe$/i },
    { de: /^Ön$/i, tr: /^Arka$/i },
    { de: /^Avusturya$/i, tr: /^Türkçe$/i },
  ];

  for (let i = 0; i < lines.length; i += 1) {
    const headerLine = lines[i];
    if (!headerLine.startsWith('|')) continue;

    const headers = headerLine.split('|').slice(1, -1).map((cell) => cell.trim());
    const headerPair = reviewedHeaderPairs
      .map((pair) => ({
        deIndex: headers.findIndex((header) => pair.de.test(header)),
        trIndex: headers.findIndex((header) => pair.tr.test(header)),
      }))
      .find((pair) => pair.deIndex >= 0 && pair.trIndex >= 0);
    const deIndex = headerPair?.deIndex ?? -1;
    const trIndex = headerPair?.trIndex ?? -1;
    if (deIndex < 0 || trIndex < 0) continue;

    i += 2; // header separator line
    while (i < lines.length && lines[i].startsWith('|')) {
      const cells = lines[i].split('|').slice(1, -1).map((cell) => cell.trim());
      const de = cells[deIndex]?.replace(/`/g, '').trim();
      const tr = cells[trIndex]?.trim();
      if (de && tr && !/^[-: ]+$/.test(de)) rows.push({ file, line: i + 1, de, tr });
      i += 1;
    }
  }

  return rows;
}

describe('static vocabulary audit', () => {
  it('dictionary vocabulary has stable ids, levels, and Turkish meanings', () => {
    const entries = getDictionary();
    const ids = new Set<string>();
    const duplicates = new Set<string>();
    const invalid: string[] = [];

    for (const entry of entries) {
      const item = vocabItemToVocabularyItem(entry, {
        id: entry.id ?? safeVocabularyId(entry.level ?? 'A1', entry.moduleId, entry.de),
        level: entry.level ?? 'A1',
        lessonId: entry.moduleId,
        source: entry.moduleTitle,
      });
      if (!isValidVocabularyItem(item)) invalid.push(`${entry.moduleId}: ${entry.de}`);
      if (ids.has(item.id)) duplicates.add(item.id);
      ids.add(item.id);
      if (entry.example?.de) expect(entry.example.tr, `${entry.de} exampleTr`).toMatch(/\p{L}/u);
    }

    expect(invalid).toEqual([]);
    expect([...duplicates]).toEqual([]);
  });

  it('lesson education vocabulary coverage includes short paired grammar table entries but not long sentences', () => {
    const dictionary = getDictionary();
    const byGerman = new Map(dictionary.map((entry) => [entry.de.toLowerCase(), entry]));

    expect(byGerman.get('sehr gut!')?.tr).toBe('çok iyi');
    expect(byGerman.get('wie geht es ihnen? – sehr gut, danke. und ihnen?')).toBeUndefined();
    expect(isShortLearnablePair('Sehr gut!')).toBe(true);
    expect(isShortLearnablePair('Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?')).toBe(false);
  });

  it('all explicit lesson vocab blocks have addable structured data', () => {
    const missing: string[] = [];
    let totalExplicitVocab = 0;
    for (const module of COURSE.modules) {
      for (const lesson of module.lessons) {
        let count = 0;
        for (const block of lesson.blocks) {
          if (block.type !== 'vocab') continue;
          count += block.items.length;
          for (const item of block.items) {
            const structured = vocabItemToVocabularyItem(item, {
              id: safeVocabularyId('A1', module.id, item.de),
              level: 'A1',
              lessonId: lesson.id,
              source: module.title,
            });
            if (!isValidVocabularyItem(structured)) missing.push(`${lesson.id}: ${item.de}`);
          }
        }
        totalExplicitVocab += count;
      }
    }

    expect(totalExplicitVocab).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  it('builds a validated current-lesson vocabulary panel list from explicit and short paired items', () => {
    const found = getLesson('m01-l1');
    expect(found).toBeDefined();
    const items = getLessonVocabularyItems(found!.module, found!.lesson);
    const byGerman = new Map(items.map((item) => [item.german.toLowerCase(), item]));

    expect(byGerman.get('hallo')?.turkish).toMatch(/merhaba/);
    expect(byGerman.get('sehr gut!')?.turkish).toBe('çok iyi');
    expect(byGerman.get('wie geht es ihnen? – sehr gut, danke. und ihnen?')).toBeUndefined();
    expect(items.every(isValidVocabularyItem)).toBe(true);
  });

  it('keeps reviewed C1 markdown vocabulary tables available in the structured dictionary', () => {
    const c1Rows = [
      ...extractMarkdownVocabularyRows('public/c1/modules.md'),
      ...extractMarkdownVocabularyRows('public/c1/reference.md'),
    ];
    const dictionaryKeys = new Set(
      getDictionary().map((entry) => normalizeGermanKey(entry.de)),
    );
    const missing = c1Rows
      .filter((row) => !dictionaryKeys.has(normalizeGermanKey(row.de)))
      .map((row) => `${row.file}:${row.line} ${row.de}`);

    expect(c1Rows.length).toBeGreaterThan(300);
    expect(missing).toEqual([]);
  });

  it('does not treat unreviewed C1 prose and long examples as addable vocabulary', () => {
    const dictionaryKeys = new Set(
      getDictionary().map((entry) => normalizeGermanKey(entry.de)),
    );

    expect(dictionaryKeys.has(normalizeGermanKey('Meines Erachtens ...'))).toBe(true);
    expect(dictionaryKeys.has(normalizeGermanKey('Gern. Mir geht es nicht darum, die Idee abzulehnen, sondern ihre Folgen realistischer einzuschätzen.'))).toBe(false);
    expect(dictionaryKeys.has(normalizeGermanKey('Homeoffice kann die Produktivität erhöhen, birgt aber Risiken für Teamkommunikation und klare Arbeitsgrenzen.'))).toBe(false);
    expect(dictionaryKeys.has(normalizeGermanKey('Die Idee ist grundsätzlich vielversprechend, weist jedoch mehrere praktische Schwachstellen auf.'))).toBe(false);
  });

  it('rejects empty Turkish meanings and Turkish text as German vocabulary', () => {
    expect(isValidVocabularyItem({ id: 'bad_empty_tr', german: 'obwohl', turkish: '', level: 'B1' })).toBe(false);
    expect(isValidVocabularyItem({ id: 'bad_turkish_de', german: 'yağmur', turkish: 'Regen', level: 'A1' })).toBe(false);
  });

  it('accepts complete German vocabulary with Turkish meaning', () => {
    expect(isValidVocabularyItem({ id: 'vocab_b1_obwohl_001', german: 'obwohl', turkish: '-e rağmen / rağmen', level: 'B1' })).toBe(true);
  });
});

describe('music vocabulary safety', () => {
  it('keeps music glossary and vocab addable only as German + Turkish pairs', async () => {
    const { SONGS, getSongDictionaryItems } = await import('@/content/songs');
    const badGlossary: string[] = [];
    for (const song of SONGS) {
      for (const [de, tr] of Object.entries(song.glossary)) {
        if (!de.trim() || !tr.trim() || /[çğıİşŞ]/.test(de)) badGlossary.push(`${song.id}:${de}`);
      }
      for (const item of song.vocab) {
        expect(item.de.trim(), `${song.id}:${item.de}`).not.toBe('');
        expect(item.tr.trim(), `${song.id}:${item.de}`).not.toBe('');
      }
    }
    expect(badGlossary).toEqual([]);
    expect(getSongDictionaryItems().every((item) => item.de.trim() && item.tr.trim())).toBe(true);
  });
});
