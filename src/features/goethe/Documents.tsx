import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Armchair,
  Pencil,
  Phone,
  ShoppingBag,
  Bus,
  Coffee,
  Footprints,
  GlassWater,
  Mail,
  Maximize2,
  TrainFront,
  X,
} from 'lucide-react';
import type { GoetheQuestion } from '@/content/goetheA1';
import type { GoetheCopy } from './copy';

export function Picture({ kind }: { kind: string }) {
  const props = { size: 56, strokeWidth: 1.7, 'aria-hidden': true as const };
  if (kind === 'coffee') return <Coffee {...props} />;
  if (kind === 'tea')
    return (
      <div className="relative">
        <Coffee {...props} />
        <span className="absolute -right-2 bottom-0 rounded bg-white px-1 text-xs">
          Tee
        </span>
      </div>
    );
  if (kind === 'water') return <GlassWater {...props} />;
  if (kind === 'train') return <TrainFront {...props} />;
  if (kind === 'bus') return <Bus {...props} />;
  if (kind === 'walk') return <Footprints {...props} />;
  if (kind === 'book') return <BookOpen {...props} />;
  if (kind === 'pen') return <Pencil {...props} />;
  if (kind === 'phone') return <Phone {...props} />;
  if (kind === 'bag') return <ShoppingBag {...props} />;
  if (kind === 'bread')
    return (
      <svg
        width="80"
        height="60"
        viewBox="0 0 80 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden="true"
      >
        <path d="M8 38c0-18 12-26 32-26s32 8 32 26v9H8zM24 19l-6 13M42 15l-6 15M60 19l-6 13M8 40h64" />
      </svg>
    );
  if (kind === 'chair') return <Armchair {...props} />;
  // A clear, unlabeled action card matching the existing line-art visual language.
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      <path d="M20 15h80v90H20zM60 15v90M20 60h40M60 18l30 12v70l-30-12z" />
      <path d="M70 61h7" />
    </svg>
  );
}

export function ExamDocument({
  q,
  copy,
}: {
  q: GoetheQuestion;
  copy: GoetheCopy;
}) {
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (zoom) dialog.current?.showModal();
    else dialog.current?.close();
  }, [zoom]);
  if (q.imageText && !q.image)
    // Text-only advert pair (mock tests without printed advert images).
    return (
      <div lang="de" className="grid gap-3 sm:grid-cols-2">
        {q.imageText.split('\n\n').map((ad, side) => {
          const [head, ...lines] = ad.split('\n');
          return (
            <article
              key={side}
              className="goethe-paper rounded-xl border-2 border-slate-300 p-4 shadow-sm"
            >
              <h3 className="mb-2 border-b border-slate-300 pb-2 text-base font-extrabold tracking-wide">
                {head}
              </h3>
              {lines.map((line, i) => (
                <p
                  key={i}
                  className={i === 0 ? 'font-bold' : 'text-sm leading-relaxed'}
                >
                  {line}
                </p>
              ))}
            </article>
          );
        })}
      </div>
    );
  if (q.image)
    return (
      <figure className="space-y-2">
        {failed ? (
          <div lang="de" className="goethe-paper whitespace-pre-wrap p-5">
            {q.imageText}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => setZoom(true)}
                className="block w-full overflow-hidden rounded-xl border border-border bg-white"
                aria-label={`${copy.zoom} · ${side === 0 ? 'a' : 'b'}`}
              >
                <img
                  src={`/images/goethe-a1/${q.image}`}
                  alt={q.imageText?.split('\n\n')[side]}
                  onError={() => setFailed(true)}
                  style={{
                    width: '200%',
                    maxWidth: 'none',
                    transform: side ? 'translateX(-50%)' : undefined,
                  }}
                />
              </button>
            ))}
          </div>
        )}
        {!failed && (
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
          >
            <Maximize2 size={16} />
            {copy.zoom}
          </button>
        )}
        <dialog
          ref={dialog}
          onCancel={() => setZoom(false)}
          onClose={() => setZoom(false)}
          aria-label={copy.zoom}
          className="goethe-zoom rounded-xl bg-surface p-3 text-text backdrop:bg-black/70"
        >
          <button
            type="button"
            onClick={() => setZoom(false)}
            className="mb-3 flex min-h-11 items-center gap-2 rounded-lg border border-border px-3"
          >
            <X size={18} />
            {copy.close}
          </button>
          <div className="overflow-auto">
            <img
              src={`/images/goethe-a1/${q.image}`}
              alt={q.imageText}
              className="h-auto min-w-[900px]"
            />
          </div>
        </dialog>
      </figure>
    );
  if (!q.document) return null;
  if (q.part === 1)
    return (
      <article
        lang="de"
        className="goethe-paper overflow-hidden rounded-xl border border-slate-200 shadow-sm"
      >
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-3 text-xs font-bold">
          <Mail size={16} aria-hidden="true" />
          Nachricht
        </div>
        <p className="whitespace-pre-wrap px-5 py-6 text-base leading-relaxed">
          {q.document}
        </p>
      </article>
    );
  return (
    <aside
      lang="de"
      className="goethe-paper mx-auto max-w-lg rounded-sm border-4 border-double border-slate-700 p-6 text-center shadow-md"
    >
      <BookOpen size={30} className="mx-auto mb-3" aria-hidden="true" />
      {q.document.split('\n').map((line, i) => (
        <p
          key={i}
          className={
            i === 0
              ? 'mb-4 text-xl font-extrabold tracking-wide'
              : 'my-2 text-base leading-relaxed'
          }
        >
          {line}
        </p>
      ))}
    </aside>
  );
}
