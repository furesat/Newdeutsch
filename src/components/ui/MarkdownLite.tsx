import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Very small markdown subset: **bold**, *italic*, `code`, line breaks, and
// "- " / numbered list lines. Enough for our TR explanation strings.
function renderInline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith('**')) out.push(<strong key={key} className="font-bold text-text">{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('`')) out.push(<code key={key} className="rounded bg-surface-2 px-1 py-0.5 text-[0.85em]">{tok.slice(1, -1)}</code>);
    else out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function MarkdownLite({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  return (
    <div className={cn('space-y-1.5 leading-relaxed', className)}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (/^[-*]\s/.test(trimmed)) {
          return (
            <div key={idx} className="flex gap-2">
              <span className="text-primary">•</span>
              <span>{renderInline(trimmed.replace(/^[-*]\s/, ''), `l${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInline(trimmed, `l${idx}`)}</p>;
      })}
    </div>
  );
}
