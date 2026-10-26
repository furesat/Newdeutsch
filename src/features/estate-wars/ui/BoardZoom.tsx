import { useEffect, useId, useRef } from 'react';
import { ZoomIn } from 'lucide-react';

export function BoardZoom({ value, onChange, open, onOpenChange }: {
  value: number; onChange: (value: number) => void; open: boolean; onOpenChange: (open: boolean) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open) return;
    slider.current?.focus();
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) onOpenChange(false); };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onOpenChange(false); trigger.current?.focus(); }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open, onOpenChange]);
  return <div ref={root} className="ew-zoom" onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
    onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) onOpenChange(false); }}>
    <button ref={trigger} type="button" className="ew-ghost" aria-label="Tahta yakınlaştırma" aria-expanded={open}
      aria-controls={id} onClick={() => onOpenChange(!open)}><ZoomIn size={16} aria-hidden />{Math.round(value * 100)}%</button>
    {open && <div id={id} className="ew-zoom-panel" role="group" aria-labelledby={`${id}-label`}>
      <label id={`${id}-label`} htmlFor={`${id}-range`}>Tahta yakınlaştırma</label>
      <div className="ew-zoom-value"><output htmlFor={`${id}-range`}>{Math.round(value * 100)}%</output>
        <button type="button" className="ew-ghost" onClick={() => onChange(1)}>Sığdır</button></div>
      <input ref={slider} id={`${id}-range`} type="range" min={100} max={200} step={5} value={Math.round(value * 100)}
        aria-valuetext={`%${Math.round(value * 100)}`} onChange={e => onChange(Number(e.currentTarget.value) / 100)} />
      <div className="ew-zoom-ends"><span>100%</span><span>200%</span></div>
    </div>}
  </div>;
}
