import { useState } from 'react';
import type { A2Part } from '@/content/goetheA2';

/** Real task documents, with selectable text rather than text baked into a photo. */
export function A2Document({ part }: { part: Pick<A2Part, 'text' | 'document'> }) {
  const text = part.text ?? '';
  if (!part.document) return <p lang="de" className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{text}</p>;
  if (part.document === 'ads') return (
    <div lang="de" className="grid gap-3 sm:grid-cols-2">
      {text.split('\n\n').map((ad) => {
        const [title, ...lines] = ad.split('\n');
        return <article key={title} className="goethe-paper bg-[#fffefb] text-[#18212f] rounded-sm border-2 border-slate-400 p-4 shadow-sm">
          <h3 className="mb-3 border-b border-slate-300 pb-2 font-extrabold">{title}</h3>
          <p className="whitespace-pre-line text-sm leading-relaxed">{lines.join('\n')}</p>
        </article>;
      })}
    </div>
  );
  if (part.document === 'board') return (
    <div lang="de" className="goethe-paper bg-[#fffefb] text-[#18212f] overflow-hidden rounded-sm border-4 border-double border-slate-600">
      {text.split('\n').map((line) => {
        const at = line.indexOf(':');
        return <div key={line} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-slate-300 p-3 last:border-b-0">
          <span className="text-sm font-extrabold">{line.slice(0, at)}</span>
          <span className="text-sm leading-relaxed">{line.slice(at + 1)}</span>
        </div>;
      })}
    </div>
  );
  const [heading, ...body] = text.split('\n\n');
  return <article lang="de" className="goethe-paper bg-[#fffefb] text-[#18212f] rounded-sm border border-slate-300 p-5 shadow-sm">
    <h3 className={part.document === 'article' ? 'mb-4 border-b-2 border-slate-600 pb-3 font-serif text-xl font-bold' : 'mb-4 font-semibold'}>{heading}</h3>
    {body.map((paragraph, i) => <p key={i} className="mb-3 whitespace-pre-line text-sm leading-relaxed last:mb-0">{paragraph}</p>)}
  </article>;
}

export function A2Pictures({ pictures }: { pictures: NonNullable<A2Part['pictures']> }) {
  const [failed, setFailed] = useState(false);
  return <figure lang="de" className="space-y-2">
    {!failed && <div className="relative mx-auto max-w-2xl overflow-hidden rounded-xl border border-border">
      <img src={pictures.src} width={1254} height={1254} alt={pictures.labels.map((label, i) => `${String.fromCharCode(97 + i)}: ${label}`).join('; ')} className="h-auto w-full" loading="lazy" onError={() => setFailed(true)} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
        {pictures.labels.map((label, i) => <div key={label} className="p-1 sm:p-2"><span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/85 font-bold text-white">{String.fromCharCode(97 + i)}</span></div>)}
      </div>
    </div>}
    {/* Also keeps the exercise answerable when images are unavailable or unseen. */}
    <figcaption className="grid grid-cols-3 gap-2 text-xs leading-relaxed">
      {pictures.labels.map((label, i) => <span key={label}><b>{String.fromCharCode(97 + i)})</b> {label}</span>)}
    </figcaption>
  </figure>;
}
