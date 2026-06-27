import { useState } from 'react';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { getDictionary } from '@/content/course';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { safeVocabularyId } from '@/lib/vocabulary';

// Almanca metinde HER kelimeyi dokunulabilir yapar: tıkla / sağ tıkla →
// kelime menüsü (Dinle · Kopyala · Hazneye Ekle).
// Sadece vocab elementlerinde user-select: none; mobil'de hiçbir zaman
// tam ekran seçim olmaz.

type TappableDictionaryHit = {
  id?: string;
  tr: string;
  pron?: string;
  article?: 'der' | 'die' | 'das';
  source?: string;
  level?: string;
  example?: { de: string; tr: string };
};

let _dictMap: Map<string, TappableDictionaryHit> | null = null;
function dictLookup(key: string): TappableDictionaryHit | undefined {
  if (!_dictMap) {
    _dictMap = new Map();
    for (const d of getDictionary()) {
      const keys = [
        d.de.trim().toLowerCase(),
        d.de.replace(/^(der|die|das)\s/, '').trim().toLowerCase(),
      ];
      const hit: TappableDictionaryHit = {
        id: d.id,
        tr: d.tr,
        pron: d.pron,
        article: d.article,
        source: d.moduleTitle,
        level: d.level ?? 'A1',
        example: d.example,
      };
      for (const k of keys) {
        if (k && !_dictMap.has(k)) _dictMap.set(k, hit);
      }
    }
  }
  return _dictMap.get(key);
}

const cleanWord = (tok: string) => tok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
const keyOf = (w: string) => w.toLowerCase();

export function TappableText({
  text,
  glossary,
  source,
  className,
}: {
  text: string;
  glossary?: Record<string, string>;
  source?: string;
  className?: string;
}) {
  const saveWord = useStore((s) => s.saveWord);
  const removeWord = useStore((s) => s.removeWord);
  const savedWords = useStore((s) => s.settings.savedWords);
  const [menu, setMenu] = useState<WordActionMenuState | null>(null);

  function open(word: string, e?: { clientX: number; clientY: number }) {
    const w = cleanWord(word);
    if (w.length < 2) return;
    const key = keyOf(w);
    const hit = dictLookup(key);
    const tr = (glossary && glossary[key]) || hit?.tr;
    const isFavorite = savedWords.some((s) => s.de.trim().toLowerCase() === key);
    setMenu({
      de: w,
      tr,
      pron: hit?.pron,
      article: hit?.article,
      source: hit?.source ?? source,
      example: hit?.example,
      level: hit?.level ?? (source?.startsWith('C1') ? 'C1' : 'A1'),
      isFavorite,
      position: e ? { x: e.clientX, y: e.clientY } : undefined,
    });
  }

  const tokens = text.split(/(\s+)/);
  return (
    <>
      <span className={className}>
        {tokens.map((tok, i) => {
          const w = cleanWord(tok);
          if (!w || w.length < 2) return <span key={i}>{tok}</span>;
          const key = keyOf(w);
          const known = !!((glossary && glossary[key]) || dictLookup(key));
          const saved = savedWords.some((s) => s.de.trim().toLowerCase() === key);
          return (
            <button
              key={i}
              type="button"
              // Tap on mobile, click on desktop — no long-press timer (avoids native selection)
              onClick={(e) => open(w, e)}
              onContextMenu={(e) => {
                e.preventDefault();
                open(w, e);
              }}
              // Critical: prevent native text selection on long press (mobile)
              style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'manipulation' }}
              className={cn(
                'rounded px-px text-left hover:bg-primary-soft',
                saved && 'bg-warn/10',
                known && !saved && 'underline decoration-primary/30 decoration-dotted underline-offset-2',
              )}
            >
              {tok}
            </button>
          );
        })}
      </span>
      <WordActionMenu
        word={menu}
        onClose={() => setMenu(null)}
        onAdd={(word) => {
          if (word.isFavorite) removeWord(word.de);
          else {
            const level = word.level || (word.source?.startsWith('C1') ? 'C1' : 'A1');
            saveWord({
              id: safeVocabularyId(level, word.source ?? 'text', word.de),
              de: word.de,
              tr: word.tr,
              pron: word.pron,
              article: word.article,
              source: word.source,
              level,
              example: word.example,
            });
          }
          setMenu(null);
        }}
      />
    </>
  );
}
