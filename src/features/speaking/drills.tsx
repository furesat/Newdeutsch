// Speaking Lab alıştırma bileşenleri: kalıp tekrarı, Blitz, Salzburg kulağı.
// Tek başına (menüden) ya da oturum oynatıcısında (limit + onDone) çalışır.
import { useEffect, useState } from 'react';
import { formatPct, getLang, translate, type MessageKey } from '@/i18n';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mic, PartyPopper } from 'lucide-react';
import { CHUNK_CATEGORY_LABELS, DIALECT_ITEMS, SPEAKING_CHUNKS, type SpeakingChunk } from '@/content/speaking';
import { getCardsForModule, loadLabModel, loadReplayStore, updateCard, upsertCards } from '@/lib/db';
import { topErrorTags } from '@/lib/labModel';
import { scheduleCard, isDue, type SrsRating } from '@/lib/srs';
import { triggerSync } from '@/lib/sync';
import { listenOnce, recognitionSupported, speak } from '@/lib/tts';
import { scorePronunciation, type PronResult } from '@/lib/pronunciation';
import {
  BLITZ_ROUND_SIZE,
  BLITZ_SECONDS,
  REGISTER_LABELS,
  cardFromChunk,
  chunkIdFromCardId,
  pickBlitzRound,
  PRACTICE_MODULES,
  pickNewChunks,
  refreshChunkCard,
} from '@/lib/speaking';
import type { BlockResult } from '@/lib/labPlanner';
import type { SrsCard } from '@/types/progress';
import { PageHeader } from '@/components/Layout';
import { Button, Card, Chip, EmptyState, ProgressBar, Skeleton } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

const CHUNK_BY_ID = new Map(SPEAKING_CHUNKS.map((c) => [c.id, c]));

export const RATINGS: { key: SrsRating; label: MessageKey; cls: string }[] = [
  { key: 'again', label: 'rate.again', cls: 'bg-danger/15 text-danger border-danger/40' },
  { key: 'hard', label: 'rate.hard', cls: 'bg-warn/15 text-warn border-warn/40' },
  { key: 'good', label: 'rate.good', cls: 'bg-info/15 text-info border-info/40' },
  { key: 'easy', label: 'rate.easy', cls: 'bg-teal/15 text-teal border-teal/40' },
];
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);


type DrillProps = { onBack: () => void; limit?: number; onDone?: (r: BlockResult) => void };

export function SubHeader({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack: () => void }) {
  return (
    <PageHeader
      title={title}
      subtitle={subtitle}
      right={
        <button type="button" onClick={onBack} className="btn-ghost btn-md" aria-label={tt('drill.back')}>
          <ArrowLeft size={18} />
        </button>
      }
    />
  );
}

function ChunkMeta({ chunk }: { chunk: SpeakingChunk }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Chip>{CHUNK_CATEGORY_LABELS[chunk.category]}</Chip>
      <Chip>{REGISTER_LABELS[chunk.register]}</Chip>
    </div>
  );
}

/** Mikrofonla söyle → hedef kalıpla kelime kelime karşılaştır (tarayıcı destekliyorsa). */
function SayCheck({ target }: { target: string }) {
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<PronResult | null>(null);
  const [failed, setFailed] = useState(false);
  if (!recognitionSupported()) return null;

  function start() {
    setListening(true);
    setFailed(false);
    listenOnce(
      (heard) => {
        setListening(false);
        setResult(scorePronunciation(heard, target));
      },
      () => {
        setListening(false);
        setFailed(true);
      },
    );
  }

  return (
    <div className="space-y-2">
      <Button variant="secondary" full onClick={start} disabled={listening}>
        <Mic size={18} className="mr-2" />
        {listening ? tt('drill.listening') : tt('drill.sayCheck')}
      </Button>
      {failed && <p className="text-xs text-muted">{tt('drill.noVoice')}</p>}
      {result && (
        <div className="rounded-xl border border-border p-3 text-sm">
          <p className="font-bold">{tt('drill.match', { p: formatPct(result.score, getLang()) })}</p>
          <p className="mt-1 flex flex-wrap gap-1">
            {result.words.map((w, i) => (
              <span key={i} className={w.matched ? 'text-teal' : 'text-danger underline'}>
                {w.word}
              </span>
            ))}
          </p>
          <p className="mt-1 text-xs text-muted">{tt('drill.heard', { s: result.heard || '—' })}</p>
        </div>
      )}
    </div>
  );
}

export function ChunkSession({ onBack, limit = 20, onDone }: DrillProps) {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const addXp = useStore((s) => s.addXp);
  const markActive = useStore((s) => s.markActiveToday);
  const [queue, setQueue] = useState<SrsCard[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [ratings, setRatings] = useState<SrsRating[]>([]);
  const [replayMeta, setReplayMeta] = useState<Record<string, { tr: string; focus?: string }>>({});
  const finish = () => (onDone ? onDone({ kind: 'chunk-srs', ratings }) : onBack());

  useEffect(() => {
    let alive = true;
    setQueue(null);
    setIdx(0);
    setReviewed(0);
    void (async () => {
      const now = Date.now();
      const existing = await getCardsForModule('speak');
      // Kişisel sık hatalarla ilgili kalıplar önce gelir.
      const tags = await loadLabModel()
        .then((m) => topErrorTags(m))
        .catch(() => []);
      const fresh = pickNewChunks(SPEAKING_CHUNKS, existing, now, tags).map((c) => cardFromChunk(c, now));
      await upsertCards(fresh);
      const all = await getCardsForModule('speak');
      // İçeriği değişmiş eski kartları (ör. Sie → du/ihr) yerinde güncelle.
      for (let i = 0; i < all.length; i++) {
        const chunk = CHUNK_BY_ID.get(chunkIdFromCardId(all[i].id) ?? '');
        const fresh = chunk && refreshChunkCard(all[i], chunk);
        if (fresh) {
          await updateCard(fresh);
          all[i] = fresh;
        }
      }
      // AI düzeltmeleri ve "Bugün takıldım" kalıpları da aynı sesli tekrarda çalışılır.
      const extra = (await Promise.all(PRACTICE_MODULES.slice(1).map((m) => getCardsForModule(m)))).flat();
      const meta = (await loadReplayStore().catch(() => null))?.meta ?? {};
      const due = [...all.filter((c) => CHUNK_BY_ID.has(chunkIdFromCardId(c.id) ?? '')), ...extra]
        .filter((c) => isDue(c, now))
        .sort((a, b) => a.dueAt - b.dueAt)
        .slice(0, limit);
      if (alive) {
        setReplayMeta(meta);
        setQueue(due);
      }
    })();
    return () => {
      alive = false;
    };
  }, [activeProfileId, limit]);

  if (queue === null) {
    return (
      <div className="space-y-4 px-4 pt-2">
        <SubHeader title={tt('lab.chunks')} onBack={onBack} />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="px-4 pt-2">
        <SubHeader title={tt('lab.chunks')} onBack={onBack} />
        <EmptyState
          icon="🎉"
          title={tt('drill.noneDue')}
          desc={tt('drill.noneDueDesc')}
          action={<Button onClick={finish}>{onDone ? tt('ex.continue') : tt('sess.menu')}</Button>}
        />
      </div>
    );
  }

  if (idx >= queue.length) {
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <div className="space-y-4 text-center">
          <PartyPopper size={52} className="mx-auto text-primary" />
          <h2 className="text-2xl font-extrabold">{tt('drill.reviewDone')}</h2>
          <p className="text-muted">{reviewed} kalıbı sesli çalıştın · +{reviewed * 2} XP</p>
          <Button onClick={finish}>{onDone ? tt('ex.continue') : tt('sess.menu')}</Button>
        </div>
      </div>
    );
  }

  const card = queue[idx];
  const chunk = CHUNK_BY_ID.get(chunkIdFromCardId(card.id) ?? '');
  const rawId = card.id.includes('::') ? card.id.slice(card.id.indexOf('::') + 2) : card.id;
  const extraMeta = chunk ? undefined : replayMeta[rawId];

  async function rate(rating: SrsRating) {
    await updateCard({ ...card, ...scheduleCard(card, rating) });
    triggerSync();
    if (reviewed === 0) markActive();
    addXp(2);
    setReviewed((r) => r + 1);
    setRatings((r) => [...r, rating]);
    setRevealed(false);
    setIdx((i) => i + 1);
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      <SubHeader title={tt('lab.chunks')} subtitle={`${idx + 1} / ${queue.length}`} onBack={onBack} />
      <ProgressBar value={(idx / queue.length) * 100} className="mb-4" />

      <Card className="space-y-3">
        {chunk && <ChunkMeta chunk={chunk} />}
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('drill.situation')}</p>
        <p className="text-xl font-bold">{card.front}</p>
        {!revealed && <p className="text-sm text-muted">{tt('drill.sayAloud')}</p>}
      </Card>

      {!revealed && (
        <div className="mt-4">
          <SayCheck key={card.id} target={card.back} />
        </div>
      )}

      {revealed && (
        <Card className="mt-4 space-y-2 border-primary/40 bg-primary-soft">
          <div className="flex items-start gap-2">
            <p className="flex-1 text-lg font-bold" lang="de">
              {card.back}
            </p>
            <SpeakButton text={card.back} size={24} />
          </div>
          {chunk && <p className="text-sm text-muted">{chunk.tr}</p>}
          {extraMeta && <p className="text-sm text-muted">{extraMeta.tr}</p>}
          {extraMeta?.focus && (
            <p className="rounded-lg bg-surface p-2 text-sm">
              <span className="font-bold">{tt('drill.note')}</span>
              {extraMeta.focus}
            </p>
          )}
          {chunk?.focus && (
            <p className="rounded-lg bg-surface p-2 text-sm">
              <span className="font-bold">{tt('drill.note')}</span>
              {chunk.focus}
            </p>
          )}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {revealed ? (
          <div className="grid grid-cols-4 gap-2">
            {RATINGS.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => void rate(r.key)}
                className={cn('rounded-xl border py-3 text-sm font-bold transition-transform active:scale-95', r.cls)}
              >
                {tt(r.label)}
              </button>
            ))}
          </div>
        ) : (
          <Button full size="lg" onClick={() => setRevealed(true)}>
            {tt('drill.show')}
          </Button>
        )}
      </div>
    </div>
  );
}

export function BlitzSession({ onBack, limit = BLITZ_ROUND_SIZE, onDone }: DrillProps) {
  const ttsRate = useStore((s) => s.settings.ttsRate);
  const ttsAccent = useStore((s) => s.settings.ttsAccent);
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round, setRound] = useState(() => pickBlitzRound(SPEAKING_CHUNKS, limit));
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(BLITZ_SECONDS);
  const [revealed, setRevealed] = useState(false);
  const [missed, setMissed] = useState<SpeakingChunk[]>([]);
  const done = idx >= round.length;
  const chunk = round[idx];

  useEffect(() => {
    if (done || revealed) return;
    if (left <= 0) {
      setRevealed(true);
      return;
    }
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left, revealed, done]);

  useEffect(() => {
    if (revealed && chunk) speak(chunk.de, { rate: ttsRate, accent: ttsAccent });
  }, [revealed, chunk, ttsRate, ttsAccent]);

  useEffect(() => {
    if (!done) return;
    markActive();
    addXp(round.length - missed.length);
    // Zorlanılan kalıplar tekrar havuzuna girer (varsa dokunulmaz).
    if (missed.length) {
      void upsertCards(missed.map((c) => cardFromChunk(c))).then(() => triggerSync());
    }
  }, [done]);

  function next(knew: boolean) {
    if (!knew && chunk) setMissed((m) => [...m, chunk]);
    setRevealed(false);
    setLeft(BLITZ_SECONDS);
    setIdx((i) => i + 1);
  }

  function restart() {
    setRound(pickBlitzRound(SPEAKING_CHUNKS, limit));
    setIdx(0);
    setMissed([]);
    setRevealed(false);
    setLeft(BLITZ_SECONDS);
  }

  if (done) {
    return (
      <div className="px-4 pt-2">
        <SubHeader title="Blitz" onBack={onBack} />
        <Card className="space-y-3 text-center">
          <p className="text-2xl font-extrabold">
            {round.length - missed.length} / {round.length}
          </p>
          <p className="text-sm text-muted">
            {missed.length
              ? tt('drill.blitzMissed')
              : tt('drill.blitzAll')}
          </p>
          {missed.length > 0 && (
            <ul className="space-y-1 text-left text-sm">
              {missed.map((c) => (
                <li key={c.id} lang="de">
                  • {c.de}
                </li>
              ))}
            </ul>
          )}
          {onDone ? (
            <Button full onClick={() => onDone({ kind: 'chunk-blitz', knew: round.length - missed.length, total: round.length })}>
              {tt('ex.continue')}
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={onBack}>
                {tt('drill.menu')}
              </Button>
              <Button onClick={restart}>{tt('drill.newRound')}</Button>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      <SubHeader title="Blitz" subtitle={`${idx + 1} / ${round.length}`} onBack={onBack} />
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />

      <Card className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('drill.sayDe')}</p>
        <p className="text-xl font-bold">{chunk.tr}</p>
        {!revealed && (
          <p className="text-4xl font-black tabular-nums text-primary" aria-live="polite" aria-label={tt('drill.seconds', { n: left })}>
            {left}
          </p>
        )}
      </Card>

      {revealed && (
        <Card className="mt-4 space-y-2 border-primary/40 bg-primary-soft">
          <div className="flex items-start gap-2">
            <p className="flex-1 text-lg font-bold" lang="de">
              {chunk.de}
            </p>
            <SpeakButton text={chunk.de} size={24} />
          </div>
          {chunk.focus && <p className="text-sm text-muted">{chunk.focus}</p>}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {revealed ? (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" size="lg" onClick={() => next(false)}>
              {tt('drill.didnt')}
            </Button>
            <Button size="lg" onClick={() => next(true)}>
              {tt('drill.did')}
            </Button>
          </div>
        ) : (
          <Button full size="lg" onClick={() => setRevealed(true)}>
            {tt('drill.show')}
          </Button>
        )}
      </div>
    </div>
  );
}

export function DialectList({ onBack, limit, onDone }: DrillProps) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [items] = useState(() =>
    limit ? [...DIALECT_ITEMS].sort(() => Math.random() - 0.5).slice(0, limit) : DIALECT_ITEMS,
  );
  return (
    <div className="space-y-3 px-4 pb-8 pt-2">
      <SubHeader title={tt('lab.dialect')} subtitle={tt('drill.dialectSub')} onBack={onBack} />
      <ul className="space-y-2">
        {items.map((d) => {
          const isOpen = !!open[d.id];
          return (
            <li key={d.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => ({ ...o, [d.id]: !o[d.id] }))}
                className="block w-full text-left"
              >
                <Card className="space-y-1">
                  <p className="font-bold" lang="de-AT">
                    {d.heard}
                  </p>
                  {isOpen ? (
                    <>
                      <p className="text-sm" lang="de">
                        = {d.standard}
                      </p>
                      <p className="text-sm text-muted">{d.tr}</p>
                    </>
                  ) : (
                    <p className="text-xs text-muted">{tt('drill.tapMeaning')}</p>
                  )}
                </Card>
              </button>
            </li>
          );
        })}
      </ul>
      {onDone ? (
        <Button full onClick={() => onDone({ kind: 'ear', total: items.length })}>
          {tt('ex.continue')}
        </Button>
      ) : (
        <Link to="/dictionary" className="block text-center text-xs font-semibold text-primary">
          Sözlükte ara →
        </Link>
      )}
    </div>
  );
}
