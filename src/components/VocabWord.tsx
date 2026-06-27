import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Article } from '@/types/content';
import { useStore } from '@/store/useStore';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';

export interface LessonVocabItem {
  de: string;
  tr?: string;
  pron?: string;
  article?: Article;
  plural?: string;
  exampleDe?: string;
  exampleTr?: string;
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  topic?: string;
  wordType?: string;
  source?: string;
}

function wordKey(de: string) {
  return de.trim().toLowerCase();
}

export function VocabWord({ item, children }: { item: LessonVocabItem; children?: ReactNode }) {
  const savedWords = useStore((s) => s.settings.savedWords);
  const saveWord = useStore((s) => s.saveWord);
  const isSaved = savedWords.some((w) => wordKey(w.de) === wordKey(item.de));
  const [menuWord, setMenuWord] = useState<WordActionMenuState | null>(null);

  useEffect(() => {
    if (!menuWord) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuWord(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuWord]);

  function openMenu(position?: { x: number; y: number }) {
    setMenuWord({
      de: item.de,
      tr: item.tr,
      pron: item.pron,
      article: item.article,
      source: item.source ?? item.topic,
      isFavorite: isSaved,
      position,
    });
  }

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        className="vocab-word"
        aria-label={`${item.de} kelime kartını aç`}
        onClick={(event) => {
          event.stopPropagation();
          openMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openMenu();
          }
        }}
        onContextMenu={(event) => {
          event.preventDefault();
          event.stopPropagation();
          openMenu({ x: event.clientX, y: event.clientY });
        }}
      >
        {children ?? item.de}
      </span>
      <WordActionMenu
        word={menuWord}
        onClose={() => setMenuWord(null)}
        onAdd={(word) => {
          saveWord({
            de: item.de,
            tr: item.tr,
            pron: item.pron,
            article: item.article,
            source: item.source ?? item.topic ?? word.source ?? 'Ders',
            plural: item.plural,
            level: item.level,
            status: 'Yeni',
            wordType: item.wordType,
            example: item.exampleDe ? { de: item.exampleDe, tr: item.exampleTr ?? '' } : undefined,
          });
          setMenuWord(null);
        }}
      />
    </>
  );
}
