import type { ReactNode } from 'react';
import { SpeakButton } from './SpeakButton';
import { cn } from '@/lib/utils';

// C1 ders gövdesi için MarkdownLite'tan daha zengin bir okuyucu:
// başlıklar, tablolar (Almanca örneklerde TTS), alıntı/diyalog blokları,
// sıralı/sırasız listeler, kalın/italik/kod ve paragraflar.

function inline(text: string, keyBase: string): ReactNode[] {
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

// "Deutscher Satz. = Türkçe karşılık." → Almanca kısım için dinle butonu.
function ExampleCell({ text, keyBase }: { text: string; keyBase: string }) {
  const eq = text.indexOf(' = ');
  if (eq === -1) return <>{inline(text, keyBase)}</>;
  const de = text.slice(0, eq).trim();
  const tr = text.slice(eq + 3).trim();
  return (
    <span className="inline-flex flex-wrap items-baseline gap-1">
      <SpeakButton text={de} size={14} className="translate-y-0.5" />
      <span className="font-medium text-text">{inline(de, `${keyBase}-de`)}</span>
      <span className="text-muted">— {inline(tr, `${keyBase}-tr`)}</span>
    </span>
  );
}

function Table({ rows, keyBase }: { rows: string[][]; keyBase: string }) {
  if (!rows.length) return null;
  const [header, ...body] = rows;
  return (
    <div className="my-2 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {header.map((h, i) => (
              <th key={i} className="border-b border-border px-2 py-1.5 text-left font-bold text-muted">
                {inline(h, `${keyBase}-h${i}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((cells, r) => (
            <tr key={r} className="align-top">
              {cells.map((c, ci) => (
                <td key={ci} className="border-b border-border/60 px-2 py-1.5">
                  {ci === 0 ? (
                    <span className="inline-flex items-baseline gap-1">
                      <SpeakButton text={c.replace(/\*/g, '')} size={14} className="translate-y-0.5" />
                      <span className="font-semibold text-text">{inline(c, `${keyBase}-${r}-${ci}`)}</span>
                    </span>
                  ) : c.includes(' = ') ? (
                    <ExampleCell text={c} keyBase={`${keyBase}-${r}-${ci}`} />
                  ) : (
                    inline(c, `${keyBase}-${r}-${ci}`)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function splitRow(line: string): string[] {
  return line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
}
const isTableSep = (line: string) => /^\|?[\s:|-]+\|?$/.test(line) && line.includes('-');

export function C1Markdown({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Tablo
    if (trimmed.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        if (!isTableSep(lines[i].trim())) tableLines.push(lines[i].trim());
        i++;
      }
      blocks.push(<Table key={`t${i}`} rows={tableLines.map(splitRow)} keyBase={`t${i}`} />);
      continue;
    }

    // Alıntı / diyalog / okuma
    if (trimmed.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quote.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote key={`q${i}`} className="my-2 space-y-1 rounded-xl border-l-4 border-primary/40 bg-surface-2 px-3 py-2 text-sm">
          {quote.filter(Boolean).map((q, qi) => (
            <div key={qi} className="flex items-start gap-1.5">
              <SpeakButton text={q.replace(/[–-]\s*/g, '').replace(/\*/g, '')} size={14} className="mt-0.5 shrink-0" />
              <span>{inline(q, `q${i}-${qi}`)}</span>
            </div>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Başlık (#, ##, ### …)
    const h = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      blocks.push(
        <h4 key={`h${i}`} className="mt-3 text-sm font-extrabold text-text">
          {inline(h[2], `h${i}`)}
        </h4>,
      );
      i++;
      continue;
    }

    // Yatay çizgi
    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={`hr${i}`} className="my-3 border-border" />);
      i++;
      continue;
    }

    // Sıralı liste
    if (/^\d+\.\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i++;
      }
      blocks.push(
        <ol key={`ol${i}`} className="my-1.5 list-decimal space-y-1 pl-5 text-sm">
          {items.map((it, ii) => <li key={ii}>{inline(it, `ol${i}-${ii}`)}</li>)}
        </ol>,
      );
      continue;
    }

    // Sırasız liste
    if (/^[-*]\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul${i}`} className="my-1.5 space-y-1 pl-1 text-sm">
          {items.map((it, ii) => (
            <li key={ii} className="flex gap-2">
              <span className="text-primary">•</span>
              <span>{inline(it, `ul${i}-${ii}`)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // "🟩 **Etiket**" gibi yalnız-kalın satırlar → alt başlık görünümü
    if (/^\W*\*\*[^*]+\*\*\W*$/.test(trimmed)) {
      blocks.push(
        <p key={`lb${i}`} className="mt-2.5 text-sm font-bold text-primary">
          {inline(trimmed, `lb${i}`)}
        </p>,
      );
      i++;
      continue;
    }

    // Paragraf
    blocks.push(
      <p key={`p${i}`} className="text-sm leading-relaxed text-text/90">
        {inline(trimmed, `p${i}`)}
      </p>,
    );
    i++;
  }

  return <div className={cn('space-y-1.5', className)}>{blocks}</div>;
}
