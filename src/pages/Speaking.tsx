import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Ear, Gauge, Mic, PartyPopper, Repeat, Timer, Zap } from 'lucide-react';
import { CHUNK_CATEGORY_LABELS, DIALECT_ITEMS, SPEAKING_CHUNKS, type SpeakingChunk } from '@/content/speaking';
import { getAttemptsSince, getCardsForModule, updateCard, upsertCards } from '@/lib/db';
import { scheduleCard, isDue, type SrsRating } from '@/lib/srs';
import { triggerSync } from '@/lib/sync';
import { listenOnce, recognitionSupported, speak } from '@/lib/tts';
import { scorePronunciation, type PronResult } from '@/lib/pronunciation';
import {
  BLITZ_SECONDS,
  REGISTER_LABELS,
  cardFromChunk,
  chunkIdFromCardId,
  formatSeconds,
  latencyTrend,
  refreshChunkCard,
  pickBlitzRound,
  pickNewChunks,
} from '@/lib/speaking';
import { ReflexSession } from '@/features/speaking/Reflex';
import type { SrsCard } from '@/types/progress';
import { PageHeader } from '@/components/Layout';
import { Button, Card, Chip, EmptyState, ProgressBar, Skeleton } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

type Mode = 'home' | 'reflex' | 'chunks' | 'blitz' | 'dialect';

const CHUNK_BY_ID = new Map(SPEAKING_CHUNKS.map((c) => [c.id, c]));

const RATINGS: { key: SrsRating; label: string; cls: string }[] = [
  { key: 'again', label: 'Tekrar', cls: 'bg-danger/15 text-danger border-danger/40' },
  { key: 'hard', label: 'Zor', cls: 'bg-warn/15 text-warn border-warn/40' },
  { key: 'good', label: 'İyi', cls: 'bg-info/15 text-info border-info/40' },
  { key: 'easy', label: 'Kolay', cls: 'bg-teal/15 text-teal border-teal/40' },
];

export default function Speaking() {
  const [mode, setMode] = useState<Mode>('home');
  const back = () => setMode('home');

  if (mode === 'reflex') return <ReflexSession header={<SubHeader title="Reflex" onBack={back} />} />;
  if (mode === 'chunks') return <ChunkSession onBack={back} />;
  if (mode === 'blitz') return <BlitzSession onBack={back} />;
  if (mode === 'dialect') return <DialectList onBack={back} />;

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      <PageHeader title="Sprechtrainer" subtitle="Resepsiyon için konuşma antrenmanı" />

      <Card className="bg-gradient-to-br from-primary/10 to-surface text-sm">
        <p className="font-bold">Akşam rutini</p>
        <p className="mt-1 text-muted">
          Her kartı <strong>sesli</strong> söyle; kafanda kurmak yetmez. Yorgunsan sadece Blitz yap (3 dk) — kısa gün de
          sayılır.
        </p>
      </Card>

      <LatencyCard />

      <ModeCard
        icon={<Zap size={22} />}
        title="Reflex"
        desc="Durum ya da konuşma işlevi gör, 3 saniye içinde başla. Tepki süren ölçülür."
        onClick={() => setMode('reflex')}
      />
      <ModeCard
        icon={<Repeat size={22} />}
        title="Kalıp tekrarı"
        desc="Durumu gör, Almanca kalıbı sesli söyle, kontrol et."
        onClick={() => setMode('chunks')}
      />
      <ModeCard
        icon={<Timer size={22} />}
        title="Blitz"
        desc={`10 cümle · her biri ${BLITZ_SECONDS} saniye. Düşünmeden konuşma alıştırması.`}
        onClick={() => setMode('blitz')}
      />
      <ModeCard
        icon={<Ear size={22} />}
        title="Salzburg kulağı"
        desc={`${DIALECT_ITEMS.length} Avusturya/lehçe ifadesi — sadece anlamak için.`}
        onClick={() => setMode('dialect')}
      />
      <p className="px-1 text-xs text-muted">
        Sırada: gürültüde dinleme, resepsiyon rol oyunu ve karmaşık konu anlatımı.
      </p>
    </div>
  );
}

function LatencyCard() {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const [trend, setTrend] = useState<ReturnType<typeof latencyTrend> | null>(null);

  useEffect(() => {
    let alive = true;
    const now = Date.now();
    getAttemptsSince(now - 14 * 86_400_000)
      .then((a) => alive && setTrend(latencyTrend(a, now)))
      .catch(() => alive && setTrend(null));
    return () => {
      alive = false;
    };
  }, [activeProfileId]);

  if (!trend) return null;
  return (
    <Card className="flex items-center gap-3">
      <Gauge size={22} className="shrink-0 text-teal" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-bold">Tepki süresi (7 gün)</p>
        {trend.current === null ? (
          <p className="text-xs text-muted">Henüz ölçüm yok — Reflex ile başla.</p>
        ) : (
          <p className="text-xs text-muted">
            {trend.previous !== null ? `${formatSeconds(trend.previous)} → ` : ''}
            <span className="font-bold text-text">{formatSeconds(trend.current)}</span> · {trend.count} ölçüm
          </p>
        )}
      </div>
    </Card>
  );
}

function ModeCard({ icon, title, desc, onClick }: { icon: React.ReactNode; title: string; desc: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="block w-full text-left">
      <Card className="flex items-center gap-3 transition-transform hover:-translate-y-0.5">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-white">{icon}</div>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{title}</p>
          <p className="text-xs text-muted">{desc}</p>
        </div>
      </Card>
    </button>
  );
}

function SubHeader({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack: () => void }) {
  return (
    <PageHeader
      title={title}
      subtitle={subtitle}
      right={
        <button type="button" onClick={onBack} className="btn-ghost btn-md" aria-label="Sprechtrainer menüsüne dön">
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
        {listening ? 'Dinliyorum…' : 'Söyle ve kontrol et'}
      </Button>
      {failed && <p className="text-xs text-muted">Ses algılanamadı; tekrar dene ya da cevabı göster.</p>}
      {result && (
        <div className="rounded-xl border border-border p-3 text-sm">
          <p className="font-bold">Eşleşme: %{result.score}</p>
          <p className="mt-1 flex flex-wrap gap-1">
            {result.words.map((w, i) => (
              <span key={i} className={w.matched ? 'text-teal' : 'text-danger underline'}>
                {w.word}
              </span>
            ))}
          </p>
          <p className="mt-1 text-xs text-muted">Duyulan: {result.heard || '—'}</p>
        </div>
      )}
    </div>
  );
}

function ChunkSession({ onBack }: { onBack: () => void }) {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const addXp = useStore((s) => s.addXp);
  const markActive = useStore((s) => s.markActiveToday);
  const [queue, setQueue] = useState<SrsCard[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  useEffect(() => {
    let alive = true;
    setQueue(null);
    setIdx(0);
    setReviewed(0);
    void (async () => {
      const now = Date.now();
      const existing = await getCardsForModule('speak');
      const fresh = pickNewChunks(SPEAKING_CHUNKS, existing, now).map((c) => cardFromChunk(c, now));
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
      const due = all
        .filter((c) => isDue(c, now) && CHUNK_BY_ID.has(chunkIdFromCardId(c.id) ?? ''))
        .sort((a, b) => a.dueAt - b.dueAt)
        .slice(0, 20);
      if (alive) setQueue(due);
    })();
    return () => {
      alive = false;
    };
  }, [activeProfileId]);

  if (queue === null) {
    return (
      <div className="space-y-4 px-4 pt-2">
        <SubHeader title="Kalıp tekrarı" onBack={onBack} />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="px-4 pt-2">
        <SubHeader title="Kalıp tekrarı" onBack={onBack} />
        <EmptyState
          icon="🎉"
          title="Bugünlük kalıp kalmadı"
          desc="Tüm kalıpların güncel. Blitz ile hızını çalıştırabilirsin."
          action={<Button onClick={onBack}>Menüye dön</Button>}
        />
      </div>
    );
  }

  if (idx >= queue.length) {
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <div className="space-y-4 text-center">
          <PartyPopper size={52} className="mx-auto text-primary" />
          <h2 className="text-2xl font-extrabold">Tekrar tamamlandı!</h2>
          <p className="text-muted">{reviewed} kalıbı sesli çalıştın · +{reviewed * 2} XP</p>
          <Button onClick={onBack}>Menüye dön</Button>
        </div>
      </div>
    );
  }

  const card = queue[idx];
  const chunk = CHUNK_BY_ID.get(chunkIdFromCardId(card.id) ?? '');

  async function rate(rating: SrsRating) {
    await updateCard({ ...card, ...scheduleCard(card, rating) });
    triggerSync();
    if (reviewed === 0) markActive();
    addXp(2);
    setReviewed((r) => r + 1);
    setRevealed(false);
    setIdx((i) => i + 1);
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      <SubHeader title="Kalıp tekrarı" subtitle={`${idx + 1} / ${queue.length}`} onBack={onBack} />
      <ProgressBar value={(idx / queue.length) * 100} className="mb-4" />

      <Card className="space-y-3">
        {chunk && <ChunkMeta chunk={chunk} />}
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Durum</p>
        <p className="text-xl font-bold">{card.front}</p>
        {!revealed && <p className="text-sm text-muted">Almancasını yüksek sesle söyle, sonra kontrol et.</p>}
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
          {chunk?.focus && (
            <p className="rounded-lg bg-surface p-2 text-sm">
              <span className="font-bold">Dikkat: </span>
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
                {r.label}
              </button>
            ))}
          </div>
        ) : (
          <Button full size="lg" onClick={() => setRevealed(true)}>
            Cevabı göster
          </Button>
        )}
      </div>
    </div>
  );
}

function BlitzSession({ onBack }: { onBack: () => void }) {
  const ttsRate = useStore((s) => s.settings.ttsRate);
  const ttsAccent = useStore((s) => s.settings.ttsAccent);
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round, setRound] = useState(() => pickBlitzRound(SPEAKING_CHUNKS));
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
    setRound(pickBlitzRound(SPEAKING_CHUNKS));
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
              ? 'Zorlandığın kalıplar kalıp tekrarına eklendi.'
              : 'Hepsini süre içinde söyledin. Harika!'}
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
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={onBack}>
              Menü
            </Button>
            <Button onClick={restart}>Yeni tur</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      <SubHeader title="Blitz" subtitle={`${idx + 1} / ${round.length}`} onBack={onBack} />
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />

      <Card className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Almanca söyle</p>
        <p className="text-xl font-bold">{chunk.tr}</p>
        {!revealed && (
          <p className="text-4xl font-black tabular-nums text-primary" aria-live="polite" aria-label={`${left} saniye`}>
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
              Bilemedim
            </Button>
            <Button size="lg" onClick={() => next(true)}>
              Söyledim
            </Button>
          </div>
        ) : (
          <Button full size="lg" onClick={() => setRevealed(true)}>
            Cevabı göster
          </Button>
        )}
      </div>
    </div>
  );
}

function DialectList({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <div className="space-y-3 px-4 pb-8 pt-2">
      <SubHeader title="Salzburg kulağı" subtitle="Duyduğunu tahmin et, sonra dokun" onBack={onBack} />
      <ul className="space-y-2">
        {DIALECT_ITEMS.map((d) => {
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
                    <p className="text-xs text-muted">Anlamı için dokun</p>
                  )}
                </Card>
              </button>
            </li>
          );
        })}
      </ul>
      <Link to="/dictionary" className="block text-center text-xs font-semibold text-primary">
        Sözlükte ara →
      </Link>
    </div>
  );
}
