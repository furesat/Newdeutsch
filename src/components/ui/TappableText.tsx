import { useRef, useState } from 'react';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { getDictionary } from '@/content/course';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

// Almanca metinde HER kelimeyi dokunulabilir yapar: tıkla / uzun bas / sağ tık →
// kelime menüsü (Dinle · Kopyala · Hazneye Ekle). Çeviri; verilen glossary,
// yoksa sözlük araması ile doldurulur. Her yerde (C1, ders, okuma) kullanılır.

let _dictMap: Map<string, { tr: string; pron?: string }> | null = null;
function dictLookup(key: string): { tr: string; pron?: string } | undefined {
  if (!_dictMap) {
    _dictMap = new Map();
    for (const d of getDictionary()) {
      const k = d.de.replace(/^(der|die|das)\s/, '').trim().toLowerCase();
      if (!_dictMap.has(k)) _dictMap.set(k, { tr: d.tr, pron: d.pron });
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
  const timer = useRef<number>();

  function open(word: string, e?: { clientX: number; clientY: number }) {
    const w = cleanWord(word);
    if (w.length < 2) return;
    const key = keyOf(w);
    const tr = (glossary && glossary[key]) || dictLookup(key)?.tr;
    const pron = dictLookup(key)?.pron;
    const isFavorite = savedWords.some((s) => s.de.trim().toLowerCase() === key);
    setMenu({ de: w, tr, pron, source, isFavorite, position: e ? { x: e.clientX, y: e.clientY } : undefined });
  }

  function cancelTimer() {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = undefined;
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
              onClick={() => open(w)}
              onContextMenu={(e) => {
                e.preventDefault();
                open(w, e);
              }}
              onPointerDown={(e) => {
                const { clientX, clientY } = e;
                timer.current = window.setTimeout(() => open(w, { clientX, clientY }), 450);
              }}
              onPointerUp={cancelTimer}
              onPointerCancel={cancelTimer}
              onPointerLeave={cancelTimer}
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
          else saveWord({ de: word.de, tr: word.tr, pron: word.pron, article: word.article, source: word.source });
          setMenu(null);
        }}
      />
    </>
  );
}
