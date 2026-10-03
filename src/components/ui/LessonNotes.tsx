import { useEffect, useRef, useState } from 'react';
import { getLang, translate, type MessageKey } from '@/i18n';

const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);
import { NotebookPen, ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

export function LessonNotes({ lessonId }: { lessonId: string }) {
  const setLessonNote = useStore((s) => s.setLessonNote);
  const note = useStore((s) => (s.progress.lessonNotes ?? {})[lessonId] ?? '');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(note);
  const saveTimer = useRef<number>();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync draft when note changes externally (e.g. profile switch)
  useEffect(() => {
    setDraft(note);
  }, [note]);

  // Auto-expand textarea
  useEffect(() => {
    if (open && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [open]);

  function handleChange(val: string) {
    setDraft(val);
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      setLessonNote(lessonId, val);
    }, 800);
  }

  return (
    <div className="mt-4 rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          <NotebookPen size={16} className="text-primary" />
          {tt('notes.title')}
          {note.trim() && (
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
              {tt('notes.lines', { n: note.trim().split('\n').length })}
            </span>
          )}
        </span>
        {open ? <ChevronUp size={16} className="text-muted" /> : <ChevronDown size={16} className="text-muted" />}
      </button>

      <div className={cn('overflow-hidden transition-all', open ? 'max-h-96' : 'max-h-0')}>
        <div className="px-4 pb-4">
          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={tt('notes.placeholder')}
            rows={5}
            className="input resize-none text-sm leading-relaxed"
            aria-label={tt('notes.aria')}
          />
          <p className="mt-1 text-right text-[11px] text-muted">Otomatik kaydedilir</p>
        </div>
      </div>
    </div>
  );
}
