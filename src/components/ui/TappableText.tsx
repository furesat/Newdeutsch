import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { getCourseDictionary, getTeamDictionary } from '@/content/course';
import type { CourseLang } from '@/types/progress';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { safeVocabularyId } from '@/lib/vocabulary';
import { isShortLearnablePair } from '@/lib/lessonVocabulary';

// Almanca metinde yapılandırılmış sözlükteki kelime/ifadeleri dokunulabilir yapar:
// tıkla / sağ tıkla → kelime menüsü (Dinle · Kopyala · Hazneye Ekle).
// Çok kelimeli eşleşmeler yalnızca mevcut dictionary kayıtlarından gelir; serbest
// prose split veya yeni çeviri üretimi yapılmaz.

type TappableDictionaryHit = {
  id?: string;
  de: string;
  tr: string;
  pron?: string;
  article?: 'der' | 'die' | 'das';
  source?: string;
  level?: string;
  example?: { de: string; tr: string };
  words: string[];
};

type DictionaryIndex = {
  singles: Map<string, TappableDictionaryHit>;
  phrases: TappableDictionaryHit[];
};

const _dictIndex: Partial<Record<CourseLang, DictionaryIndex>> = {};

const cleanWord = (tok: string) => tok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
const keyOf = (w: string) => w.toLowerCase();
const wordsOf = (text: string) => text.split(/\s+/).map(cleanWord).filter(Boolean).map(keyOf);
const TURKISH_CHARS = /[çğıİşŞ]/;

function addHit(index: DictionaryIndex, key: string, hit: TappableDictionaryHit) {
  if (key && !index.singles.has(key)) index.singles.set(key, hit);
}

function dictIndex(lang: CourseLang): DictionaryIndex {
  if (!_dictIndex[lang]) {
    const index: DictionaryIndex = { singles: new Map(), phrases: [] };
    for (const d of [...getCourseDictionary(lang), ...getTeamDictionary(lang)]) {
      const canonicalWords = wordsOf(d.de);
      if (!canonicalWords.length) continue;
      const hit: TappableDictionaryHit = {
        id: d.id,
        de: d.de,
        tr: d.tr,
        pron: d.pron,
        article: d.article,
        source: d.moduleTitle,
        level: d.level ?? 'A1',
        example: d.example,
        words: canonicalWords,
      };
      if (canonicalWords.length > 1 && isShortLearnablePair(d.de)) index.phrases.push(hit);
      addHit(index, d.de.trim().toLowerCase(), hit);
      addHit(index, d.de.replace(/^(der|die|das)\s/, '').trim().toLowerCase(), hit);
    }
    index.phrases.sort((a, b) => b.words.length - a.words.length);
    _dictIndex[lang] = index;
  }
  return _dictIndex[lang]!;
}

function dictLookup(key: string, lang: CourseLang): TappableDictionaryHit | undefined {
  return dictIndex(lang).singles.get(key);
}

function matchPhrase(tokens: string[], start: number, lang: CourseLang): { hit: TappableDictionaryHit; end: number } | undefined {
  const first = cleanWord(tokens[start]);
  if (!first) return undefined;

  for (const hit of dictIndex(lang).phrases) {
    if (hit.words[0] !== keyOf(first)) continue;
    let tokenIndex = start;
    let wordIndex = 0;
    let lastWordToken = start;

    while (tokenIndex < tokens.length && wordIndex < hit.words.length) {
      const current = tokens[tokenIndex];
      if (/^\s+$/.test(current)) {
        tokenIndex++;
        continue;
      }
      const word = cleanWord(current);
      if (!word || keyOf(word) !== hit.words[wordIndex]) break;
      lastWordToken = tokenIndex;
      wordIndex++;
      tokenIndex++;
    }

    if (wordIndex === hit.words.length) return { hit, end: lastWordToken + 1 };
  }
  return undefined;
}

export function TappableText({
  text,
  glossary,
  source,
  className,
  lang = 'tr',
}: {
  text: string;
  glossary?: Record<string, string>;
  source?: string;
  className?: string;
  /** Kurs anlatım dili: 'en' derslerinde anlamlar İngilizce kurs sözlüğünden gelir. */
  lang?: CourseLang;
}) {
  const saveWord = useStore((s) => s.saveWord);
  const removeWord = useStore((s) => s.removeWord);
  const savedWords = useStore((s) => s.settings.savedWords);
  const [menu, setMenu] = useState<WordActionMenuState | null>(null);
  const longPressTimer = useRef<number>();
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  function cancelLongPress() {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = undefined;
    pointerStart.current = null;
  }

  useEffect(() => cancelLongPress, []);

  function isSaved(german: string) {
    const key = keyOf(german);
    return savedWords.some((s) => keyOf(s.de.trim()) === key);
  }

  function openHit(hit: TappableDictionaryHit, e?: { clientX: number; clientY: number }) {
    setMenu({
      id: hit.id,
      de: hit.de,
      tr: hit.tr,
      pron: hit.pron,
      article: hit.article,
      source: hit.source ?? source,
      example: hit.example,
      level: hit.level ?? (source?.startsWith('C1') ? 'C1' : 'A1'),
      isFavorite: isSaved(hit.de),
      meaningLang: lang === 'en' ? 'en' : undefined,
      position: e ? { x: e.clientX, y: e.clientY } : undefined,
    });
  }

  function open(word: string, e?: { clientX: number; clientY: number }) {
    const w = cleanWord(word);
    if (w.length < 2 || TURKISH_CHARS.test(w)) return;
    const key = keyOf(w);
    const hit = dictLookup(key, lang);
    const tr = (glossary && glossary[key]) || hit?.tr;
    if (!tr?.trim()) return;
    setMenu({
      id: hit?.id,
      de: hit?.de ?? w,
      tr,
      pron: hit?.pron,
      article: hit?.article,
      source: hit?.source ?? source,
      example: hit?.example,
      level: hit?.level ?? (source?.startsWith('C1') ? 'C1' : 'A1'),
      isFavorite: isSaved(hit?.de ?? w),
      meaningLang: lang === 'en' ? 'en' : undefined,
      position: e ? { x: e.clientX, y: e.clientY } : undefined,
    });
  }

  function tokenPointerDown(e: PointerEvent<HTMLButtonElement>, onLongPress: () => void) {
    if (e.pointerType === 'mouse') {
      if (e.button === 0) e.preventDefault();
      return;
    }
    cancelLongPress();
    pointerStart.current = { x: e.clientX, y: e.clientY };
    longPressTimer.current = window.setTimeout(onLongPress, 450);
  }

  function tokenPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const start = pointerStart.current;
    if (!start) return;
    if (Math.abs(e.clientX - start.x) > 8 || Math.abs(e.clientY - start.y) > 8) cancelLongPress();
  }

  const tokens = text.split(/(\s+)/);
  const nodes = [];
  for (let i = 0; i < tokens.length;) {
    const tok = tokens[i];
    const phrase = matchPhrase(tokens, i, lang);
    if (phrase) {
      const label = tokens.slice(i, phrase.end).join('');
      const saved = isSaved(phrase.hit.de);
      nodes.push(
        <button
          key={i}
          type="button"
          onClick={(e) => openHit(phrase.hit, e)}
          onContextMenu={(e) => {
            e.preventDefault();
            cancelLongPress();
            openHit(phrase.hit, e);
          }}
          onPointerDown={(e) => tokenPointerDown(e, () => openHit(phrase.hit))}
          onPointerMove={tokenPointerMove}
          onPointerUp={cancelLongPress}
          onPointerCancel={cancelLongPress}
          onPointerLeave={cancelLongPress}
          className={cn(
            'learning-no-select rounded px-px text-left hover:bg-primary-soft',
            saved && 'bg-warn/10',
            !saved && 'underline decoration-primary/30 decoration-dotted underline-offset-2',
          )}
        >
          {label}
        </button>,
      );
      i = phrase.end;
      continue;
    }

    const w = cleanWord(tok);
    if (!w || w.length < 2 || TURKISH_CHARS.test(w)) {
      nodes.push(<span key={i}>{tok}</span>);
      i++;
      continue;
    }
    const key = keyOf(w);
    const hit = dictLookup(key, lang);
    const known = !!((glossary && glossary[key]) || hit);
    if (!known) {
      nodes.push(<span key={i}>{tok}</span>);
      i++;
      continue;
    }
    const saved = isSaved(hit?.de ?? w);
    nodes.push(
      <button
        key={i}
        type="button"
        onClick={(e) => open(w, e)}
        onContextMenu={(e) => {
          e.preventDefault();
          cancelLongPress();
          open(w, e);
        }}
        onPointerDown={(e) => tokenPointerDown(e, () => open(w))}
        onPointerMove={tokenPointerMove}
        onPointerUp={cancelLongPress}
        onPointerCancel={cancelLongPress}
        onPointerLeave={cancelLongPress}
        className={cn(
          'learning-no-select rounded px-px text-left hover:bg-primary-soft',
          saved && 'bg-warn/10',
          known && !saved && 'underline decoration-primary/30 decoration-dotted underline-offset-2',
        )}
      >
        {tok}
      </button>,
    );
    i++;
  }

  return (
    <>
      <span className={cn('learning-no-select', className)}>{nodes}</span>
      <WordActionMenu
        word={menu}
        onClose={() => setMenu(null)}
        onAdd={(word) => {
          if (word.isFavorite) removeWord(word.de);
          else {
            const level = word.level || (word.source?.startsWith('C1') ? 'C1' : 'A1');
            saveWord({
              id: word.id || safeVocabularyId(level, word.source ?? 'text', word.de),
              de: word.de,
              tr: word.tr,
              pron: word.pron,
              article: word.article,
              source: word.source,
              level,
              example: word.example,
              meaningLang: word.meaningLang,
            });
          }
          setMenu(null);
        }}
      />
    </>
  );
}
