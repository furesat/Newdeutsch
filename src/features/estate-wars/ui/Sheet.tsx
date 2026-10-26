// Estate Wars — bottom sheet (side panel on wide screens), closes with Esc / backdrop.
import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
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
          <button type="button" className="ew-ghost" onClick={onClose} aria-label="Kapat">
            <X size={20} />
          </button>
        </div>
        <div className="ew-scroll flex-1 px-4 pb-5">{children}</div>
      </div>
    </>
  );
}
