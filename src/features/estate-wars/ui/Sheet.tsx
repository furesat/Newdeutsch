// Estate Wars — bottom sheet (side panel on wide screens), closes with Esc / backdrop.
import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useT } from '../i18n';

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const sheet = ref.current;
    sheet?.focus();
    // Everything behind the sheet is inert while it is open (no Tab, clicks or screen-reader focus).
    const parent = sheet?.parentElement;
    const behind = parent ? Array.from(parent.children).filter((el) => el !== sheet && !el.classList.contains('ew-backdrop')) : [];
    behind.forEach((el) => el.setAttribute('inert', ''));
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !sheet) return;
      const items = Array.from(sheet.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      behind.forEach((el) => el.removeAttribute('inert'));
      prev?.focus?.();
    };
  }, [onClose]);
  return (
    <>
      <div className="ew-backdrop" onClick={onClose} aria-hidden />
      <div ref={ref} className="ew-sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <div className="ew-grabber md:hidden" aria-hidden />
        <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-1">
          <h2 className="ew-display text-xl font-bold">{title}</h2>
          <button type="button" className="ew-ghost" onClick={onClose} aria-label={t('common.close')}>
            <X size={20} />
          </button>
        </div>
        <div className="ew-scroll flex-1 px-4 pb-5">{children}</div>
      </div>
    </>
  );
}
