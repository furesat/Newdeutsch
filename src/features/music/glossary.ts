import { normalizeSongWord } from '@/content/songs';

export type SongGlossaryPhrase = { de: string; tr: string; words: string[] };

function songGlossaryWords(value: string): string[] {
  return value.split(/\s+/).map(normalizeSongWord).filter(Boolean);
}

export function buildSongGlossaryPhrases(glossary: Record<string, string>): SongGlossaryPhrase[] {
  return Object.entries(glossary)
    .map(([de, tr]) => ({ de, tr, words: songGlossaryWords(de) }))
    .filter((phrase) => phrase.words.length > 1 && phrase.tr.trim())
    .sort((a, b) => b.words.length - a.words.length);
}

export function matchSongGlossaryPhrase(
  tokens: string[],
  start: number,
  phrases: SongGlossaryPhrase[],
): { phrase: SongGlossaryPhrase; end: number } | undefined {
  const first = normalizeSongWord(tokens[start]);
  if (!first) return undefined;

  for (const phrase of phrases) {
    if (phrase.words[0] !== first) continue;
    let tokenIndex = start;
    let wordIndex = 0;
    let lastWordToken = start;

    while (tokenIndex < tokens.length && wordIndex < phrase.words.length) {
      const current = tokens[tokenIndex];
      if (/^\s+$/.test(current)) {
        tokenIndex++;
        continue;
      }
      const word = normalizeSongWord(current);
      if (!word || word !== phrase.words[wordIndex]) break;
      lastWordToken = tokenIndex;
      wordIndex++;
      tokenIndex++;
    }

    if (wordIndex === phrase.words.length) return { phrase, end: lastWordToken + 1 };
  }
  return undefined;
}
