// Gülben köprü kartlarının küçük etkileşimli görselleri. Hareket framer-motion ile; App'teki MotionConfig
// azaltılmış hareket tercihinde animasyonları kapatır, içerik yine okunur kalır.
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { speak } from '@/lib/tts';
import { cn } from '@/lib/utils';
import type { Visual } from './plan';

type Of<K extends Visual['kind']> = Extract<Visual, { kind: K }>;

function Segmented({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (i: number) => void }) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">{options.map((o, i) => <button key={o} type="button" aria-pressed={value === i} onClick={() => onChange(i)} className={cn('rounded-full border px-3 py-1 text-sm font-semibold', value === i ? 'border-primary bg-primary text-white' : 'border-border bg-surface-2')}>{o}</button>)}</div>;
}

function Frame({ caption, children }: { caption: string; children: ReactNode }) {
  return <figure className="space-y-3 rounded-xl border border-border bg-surface-2/70 p-3"><figcaption className="text-xs text-muted">{caption}</figcaption>{children}</figure>;
}

function TableVisual({ v }: { v: Of<'table'> }) {
  const [active, setActive] = useState<string | null>(null);
  const hot = (r: number, c: number) => v.hot?.some(([hr, hc]) => hr === r && hc === c);
  return <Frame caption={v.caption}>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{v.head.map((h) => <th key={h} className="whitespace-nowrap border-b border-border px-2 py-1 text-xs uppercase text-muted">{h}</th>)}</tr></thead>
      <tbody>{v.rows.map((row, r) => <tr key={r} className="border-b border-border/50">{row.map((cell, c) => {
        const id = `${r}:${c}`;
        const speakable = v.speak?.includes(c);
        const cls = cn('px-2 py-1.5', cell.length <= 16 ? 'whitespace-nowrap' : 'min-w-[9rem]', c === 0 && 'font-semibold text-muted', hot(r, c) && 'bg-amber-100 font-bold text-amber-900', active === id && 'ring-2 ring-primary');
        return <td key={id} className={cls}>{speakable
          ? <button type="button" className="inline-flex items-center gap-1 text-left" aria-label={c === 0 ? cell : `${row[0]} ${cell}`} onClick={() => { setActive(id); speak(c === 0 || (c === row.length - 1 && cell.includes(' ')) ? cell : `${row[0].split(' ')[0]} ${cell}`); }}><Volume2 size={12} aria-hidden className="shrink-0 text-primary" />{cell}</button>
          : cell}</td>;
      })}</tr>)}</tbody></table></div>
  </Frame>;
}

function SwapVisual({ v }: { v: Of<'swap'> }) {
  const [i, setI] = useState(0);
  const state = v.states[i];
  return <Frame caption={v.caption}>
    <Segmented label="Cümle biçimi" options={v.states.map((s) => s.label)} value={i} onChange={setI} />
    <div className="flex min-h-[3.5rem] flex-wrap items-center gap-2" role="img" aria-label={state.chips.map((c) => c.text).join(' ')}>
      <AnimatePresence initial={false} mode="popLayout">
        {state.chips.map((c) => <motion.span layout key={c.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }} className={cn('rounded-lg border px-3 py-1.5 text-base font-semibold', c.hot ? 'border-amber-400 bg-amber-100 text-amber-900' : 'border-border bg-surface-2')}>{c.text}</motion.span>)}
      </AnimatePresence>
    </div>
    <p role="status" className="text-sm">{state.note}</p>
    <button type="button" className="inline-flex items-center gap-1 text-xs text-primary underline" onClick={() => speak(state.chips.map((c) => c.text).join(' '))}><Volume2 size={12} aria-hidden /> Cümleyi dinle</button>
  </Frame>;
}

function CaseVisual({ v }: { v: Of<'case'> }) {
  const [akk, setAkk] = useState(0);
  return <Frame caption={v.caption}>
    <Segmented label="Hâl" options={['Nominativ', 'Akkusativ']} value={akk} onChange={setAkk} />
    <ul className="grid gap-2 sm:grid-cols-2">{v.rows.map(([nom, ak]) => {
      const changes = nom !== ak;
      const text = akk ? ak : nom;
      return <li key={nom} className={cn('flex items-center justify-between rounded-lg border px-3 py-2', changes ? (akk ? 'border-amber-400 bg-amber-100 text-amber-900' : 'border-border bg-surface-2') : 'border-border bg-surface opacity-70')}>
        <AnimatePresence mode="wait" initial={false}><motion.strong key={text} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }} transition={{ duration: 0.18 }}>{text}</motion.strong></AnimatePresence>
        <span className="text-xs text-muted">{changes ? (akk ? 'değişti' : 'eril') : 'aynı'}</span>
      </li>;
    })}</ul>
    <p role="status" className="text-sm">{v.notes[akk]}</p>
  </Frame>;
}

const TIMELINE = [
  { label: 'seit', sentence: 'Ich wohne seit drei Jahren in Wien.', note: 'Çizgi geçmişten bugüne uzanır: hâlâ sürüyor.' },
  { label: 'vor', sentence: 'Vor drei Tagen war ich krank.', note: 'Geçmişte tek bir nokta: bitti, geride kaldı.' },
  { label: 'nach', sentence: 'Nach der Arbeit trinke ich Tee.', note: 'Bir olayın hemen arkasındaki an.' },
];
function TimelineVisual({ v }: { v: Of<'timeline'> }) {
  const [i, setI] = useState(0);
  const t = TIMELINE[i];
  return <Frame caption={v.caption}>
    <Segmented label="Zaman edatı" options={TIMELINE.map((x) => x.label)} value={i} onChange={setI} />
    <svg key={i} viewBox="0 0 300 90" className="w-full" role="img" aria-label={t.note}>
      <line x1="10" y1="55" x2="290" y2="55" stroke="currentColor" className="text-border" strokeWidth="3" strokeLinecap="round" />
      <line x1="230" y1="45" x2="230" y2="65" stroke="currentColor" strokeWidth="3" />
      <text x="230" y="82" textAnchor="middle" fontSize="11" fill="currentColor">heute</text>
      {i === 0 && <><motion.rect x="60" y="48" height="14" rx="7" className="fill-primary" initial={{ width: 0 }} animate={{ width: 170 }} transition={{ duration: 1.1 }} /><circle cx="60" cy="55" r="7" className="fill-primary" /><text x="60" y="30" textAnchor="middle" fontSize="11" fill="currentColor">Anfang</text></>}
      {i === 1 && <><circle cx="90" cy="55" r="8" className="fill-amber-500" /><text x="90" y="30" textAnchor="middle" fontSize="11" fill="currentColor">vor drei Tagen</text><motion.path d="M 225 38 Q 160 8 98 40" fill="none" className="stroke-primary" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} /></>}
      {i === 2 && <><circle cx="100" cy="55" r="8" className="fill-primary" /><text x="100" y="30" textAnchor="middle" fontSize="11" fill="currentColor">Arbeit</text><motion.circle cx="175" cy="55" r="8" className="fill-amber-500" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: 'spring' }} /><motion.path d="M 112 55 L 164 55" className="stroke-primary" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} /><text x="175" y="30" textAnchor="middle" fontSize="11" fill="currentColor">danach: Tee</text></>}
    </svg>
    <p role="status" className="text-sm"><strong>{t.sentence}</strong> {t.note}</p>
    <button type="button" className="inline-flex items-center gap-1 text-xs text-primary underline" onClick={() => speak(t.sentence)}><Volume2 size={12} aria-hidden /> Cümleyi dinle</button>
  </Frame>;
}

const PLACE_ROWS = [['der Tisch', 'dem Tisch', 'den Tisch'], ['die Kommode', 'der Kommode', 'die Kommode'], ['das Regal', 'dem Regal', 'das Regal']];
function PlaceVisual({ v }: { v: Of<'place'> }) {
  const [wohin, setWohin] = useState(0);
  const [run, setRun] = useState(0);
  const hin = wohin === 1;
  const sentence = hin ? ['Ich lege das Buch auf ', 'den', ' Tisch.'] : ['Das Buch liegt auf ', 'dem', ' Tisch.'];
  return <Frame caption={v.caption}>
    <Segmented label="Frage" options={['Wo?', 'Wohin?']} value={wohin} onChange={(i) => { setWohin(i); setRun((n) => n + 1); }} />
    <div className="relative h-32 overflow-hidden rounded-lg bg-surface-2" aria-hidden>
      <div className="absolute bottom-0 left-1/2 h-3 w-40 -translate-x-1/2 rounded bg-amber-700" />
      <div className="absolute bottom-0 left-1/2 ml-[-72px] h-8 w-2 bg-amber-800" /><div className="absolute bottom-0 left-1/2 ml-[64px] h-8 w-2 bg-amber-800" />
      <motion.div key={`${wohin}-${run}`} className="absolute bottom-3 left-1/2 -ml-4 text-3xl" initial={hin ? { x: -110, y: -70, rotate: -25, opacity: 0 } : false} animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>📖</motion.div>
      {hin && <motion.div key={`arrow-${run}`} className="absolute left-6 top-4 text-xs font-bold text-primary" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 1.2 }}>→ Bewegung</motion.div>}
    </div>
    <p role="status" className="text-base">{sentence[0]}<mark className="rounded bg-amber-100 px-1 font-bold text-amber-900">{sentence[1]}</mark>{sentence[2]} <span className="text-sm text-muted">· {hin ? 'Akkusativ' : 'Dativ'}</span></p>
    <table className="w-full text-sm"><thead><tr><th className="text-left text-xs uppercase text-muted">İsim</th><th className={cn('px-2 text-left text-xs uppercase', !hin && 'text-primary')}>Wo? (Dativ)</th><th className={cn('px-2 text-left text-xs uppercase', hin && 'text-primary')}>Wohin? (Akk.)</th></tr></thead>
      <tbody>{PLACE_ROWS.map(([n, d, a]) => <tr key={n}><td className="py-1 font-semibold text-muted">{n}</td><td className={cn('px-2', !hin && 'bg-amber-100 font-bold text-amber-900')}>auf {d}</td><td className={cn('px-2', hin && 'bg-amber-100 font-bold text-amber-900')}>auf {a}</td></tr>)}</tbody></table>
    <button type="button" className="inline-flex items-center gap-1 text-xs text-primary underline" onClick={() => speak(sentence.join(''))}><Volume2 size={12} aria-hidden /> Cümleyi dinle</button>
  </Frame>;
}

export function BridgeVisual({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case 'table': return <TableVisual v={visual} />;
    case 'swap': return <SwapVisual v={visual} />;
    case 'case': return <CaseVisual v={visual} />;
    case 'timeline': return <TimelineVisual v={visual} />;
    case 'place': return <PlaceVisual v={visual} />;
  }
}
