import type { ReactNode } from 'react';
import { SpeakButton } from './SpeakButton';
import { PronunciationPractice } from './PronunciationPractice';
import { TappableText } from './TappableText';
import { cn } from '@/lib/utils';

// C1 ders gövdesi için MarkdownLite'tan daha zengin bir okuyucu:
// başlıklar, tablolar (Almanca örneklerde TTS + dokunulabilir kelimeler),
// alıntı/diyalog blokları, listeler, kalın/italik/kod ve paragraflar.
// `source` verilirse Almanca metinler dokunularak hazneye eklenebilir.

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

const hasMarkup = (t: string) => /[*`]/.test(t);
const TURKISH_CHARS = /[çğıİşŞ]/;
const GERMAN_HINTS = /[äöüß]|\b(der|die|das|ich|du|er|sie|es|wir|ihr|Sie|nicht|kein|eine?|einen|einem|ist|sind|wird|werden|kann|könnte|sollte|muss|mit|auf|für|von|zur|zum|dass|weil|obwohl|während|indem|wenn|Meines|Erachtens)\b/;

function isLikelyGermanText(text: string): boolean {
  const cleaned = text.replace(/[^\p{L}\säöüßÄÖÜ-]/gu, ' ').trim();
  if (!cleaned || TURKISH_CHARS.test(cleaned)) return false;
  return GERMAN_HINTS.test(cleaned);
}

// Markup yoksa ve source varsa → dokunulabilir; aksi halde düz inline.
function renderText(text: string, keyBase: string, source?: string): ReactNode {
  if (source && !hasMarkup(text) && isLikelyGermanText(text)) return <TappableText text={text} source={source} />;
  return <>{inline(text, keyBase)}</>;
}

function ExampleCell({ text, keyBase, source }: { text: string; keyBase: string; source?: string }) {
  const eq = text.indexOf(' = ');
  if (eq === -1) return <>{renderText(text, keyBase, source)}</>;
  const de = text.slice(0, eq).trim();
  const tr = text.slice(eq + 3).trim();
  return (
    <div className="flex flex-wrap items-baseline gap-1">
      <SpeakButton text={de} size={14} className="translate-y-0.5" />
      <span className="font-medium text-text">{source ? <TappableText text={de} source={source} /> : inline(de, `${keyBase}-de`)}</span>
      <span className="text-muted">— {inline(tr, `${keyBase}-tr`)}</span>
      <PronunciationPractice
        text={de}
        className="contents"
        buttonClassName="h-7 w-7 translate-y-0.5"
        feedbackClassName="basis-full"
        size={14}
      />
    </div>
  );
}

function Table({ rows, keyBase, source }: { rows: string[][]; keyBase: string; source?: string }) {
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
                    <div className="flex flex-wrap items-baseline gap-1">
                      <SpeakButton text={c.replace(/\*/g, '')} size={14} className="translate-y-0.5" />
                      <span className="font-semibold text-text">
                        {source && isLikelyGermanText(c) ? <TappableText text={c.replace(/\*/g, '')} source={source} /> : inline(c, `${keyBase}-${r}-${ci}`)}
                      </span>
                      {isLikelyGermanText(c) && (
                        <PronunciationPractice
                          text={c.replace(/\*/g, '')}
                          className="contents"
                          buttonClassName="h-7 w-7 translate-y-0.5"
                          feedbackClassName="basis-full"
                          size={14}
                        />
                      )}
                    </div>
                  ) : c.includes(' = ') ? (
                    <ExampleCell text={c} keyBase={`${keyBase}-${r}-${ci}`} source={source} />
                  ) : (
                    <>{inline(c, `${keyBase}-${r}-${ci}`)}</>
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

export function C1Markdown({ text, className, source }: { text: string; className?: string; source?: string }) {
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
      blocks.push(<Table key={`t${i}`} rows={tableLines.map(splitRow)} keyBase={`t${i}`} source={source} />);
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
          {quote.filter(Boolean).map((q, qi) => {
            // "– Almanca = Türkçe" satırı: yalnız Almanca kısım okunur / telaffuz edilir, çeviri soluk gösterilir.
            const eq = q.indexOf(' = ');
            const de = eq === -1 ? q : q.slice(0, eq).trim();
            const tr = eq === -1 ? '' : q.slice(eq + 3).trim();
            // Paragraf etiketi "(Einleitung)" gibi baştaki parantez okunmaz.
            const spoken = de.replace(/^[–-]\s*/, '').replace(/\*/g, '').replace(/^\([^)]*\)\s*/, '');
            // "DE = TR" satırında sol taraf her zaman Almancadır (kısa "Und am Ende?" dahil).
            const german = eq !== -1 || isLikelyGermanText(de);
            return (
              <div key={qi} className="flex flex-wrap items-start gap-1.5">
                {german ? <SpeakButton text={spoken} size={14} className="mt-0.5 shrink-0" /> : <span className="w-[26px] shrink-0" aria-hidden />}
                <span className="min-w-0 flex-1">
                  {renderText(de, `q${i}-${qi}`, source)}
                  {tr && <span className="mt-0.5 block text-muted">{inline(tr, `q${i}-${qi}-tr`)}</span>}
                </span>
                {german && (
                  <PronunciationPractice
                    text={spoken}
                    className="contents"
                    buttonClassName="h-7 w-7"
                    feedbackClassName="basis-full"
                    size={14}
                  />
                )}
              </div>
            );
          })}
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
          {items.map((it, ii) => <li key={ii}>{renderText(it, `ol${i}-${ii}`, source)}</li>)}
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
              <span>{renderText(it, `ul${i}-${ii}`, source)}</span>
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
        {renderText(trimmed, `p${i}`, source)}
      </p>,
    );
    i++;
  }

  return <div className={cn('space-y-1.5', className)}>{blocks}</div>;
}
