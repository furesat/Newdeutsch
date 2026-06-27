import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  Pause,
  Repeat,
  Repeat1,
  ListMusic,
  BookOpen,
  GraduationCap,
  PencilLine,
  Star,
  Plus,
  Check,
  X,
  Languages,
  AlertCircle,
} from 'lucide-react';
import { getSong, type Song, type SongLyricLine } from '@/content/songs';
import { useAudioPlayer, fmtTime } from '@/features/music/useAudioPlayer';
import { Button, Card, Chip, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { MarkdownLite } from '@/components/ui/MarkdownLite';
import { useStore } from '@/store/useStore';
import { checkAnswer } from '@/lib/answer';
import { upsertCards } from '@/lib/db';
import { newCard } from '@/lib/srs';
import { articleColor, cn } from '@/lib/utils';

type Tab = 'lyrics' | 'vocab' | 'grammar' | 'exercise';

const TABS: { id: Tab; label: string; icon: typeof ListMusic }[] = [
  { id: 'lyrics', label: 'Sözler', icon: ListMusic },
  { id: 'vocab', label: 'Kelimeler', icon: BookOpen },
  { id: 'grammar', label: 'Dil Bilgisi', icon: GraduationCap },
  { id: 'exercise', label: 'Alıştırma', icon: PencilLine },
];

const RATES = [0.5, 0.75, 1, 1.25];

// ── Karaoke yardımcıları ──────────────────────────────────────────────
function hasRealTimes(lyrics: SongLyricLine[]): boolean {
  return lyrics.some((l) => typeof l.t === 'number');
}

function lineBounds(i: number, lyrics: SongLyricLine[], duration: number): [number, number] {
  const line = lyrics[i];
  if (typeof line.t === 'number') {
    const next = lyrics[i + 1];
    const end = typeof next?.t === 'number' ? next.t : duration || line.t + 4;
    return [line.t, end];
  }
  if (!duration) return [0, 0];
  const seg = duration / lyrics.length;
  return [i * seg, (i + 1) * seg];
}

function activeIndex(currentTime: number, lyrics: SongLyricLine[], duration: number): number {
  if (hasRealTimes(lyrics)) {
    let idx = 0;
    for (let i = 0; i < lyrics.length; i++) if ((lyrics[i].t ?? Infinity) <= currentTime) idx = i;
    return idx;
  }
  if (!duration) return 0;
  return Math.min(lyrics.length - 1, Math.floor((currentTime / duration) * lyrics.length));
}

export default function SongStudy() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const song = useMemo(() => getSong(id), [id]);
  const markActive = useStore((s) => s.markActiveToday);

  useEffect(() => {
    // Şarkı çalışmak da günlük aktivite sayılır (seri/streak).
    if (song) markActive();
  }, [song, markActive]);

  if (!song) {
    return (
      <div className="p-4 pt-10">
        <EmptyState
          icon="🎵"
          title="Şarkı bulunamadı"
          desc="Bu şarkı mevcut değil."
          action={<Link to="/music" className="btn-primary btn-md">Müziğe dön</Link>}
        />
      </div>
    );
  }

  return <SongStudyInner song={song} onBack={() => navigate('/music')} />;
}

function SongStudyInner({ song, onBack }: { song: Song; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>('lyrics');
  const { ref, state, controls } = useAudioPlayer();

  return (
    <div className="flex min-h-[100dvh] flex-col pb-40">
      <audio ref={ref} src={song.audio} preload="metadata" />

      {/* Üst başlık */}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-bg/95 px-3 py-3 backdrop-blur">
        <button
          type="button"
          aria-label="Geri"
          onClick={onBack}
          className="rounded-full p-1.5 text-muted hover:bg-surface-2"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold leading-tight">{song.title}</p>
          <p className="truncate text-xs text-muted">{song.artist}</p>
        </div>
        <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-bold text-muted">
          {song.level}
        </span>
      </header>

      {/* Kapak + tema */}
      <div className="px-4 pt-4">
        <div className={cn('flex items-center gap-3 rounded-2xl bg-gradient-to-br p-4', song.gradient)}>
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-bg/30 text-4xl" aria-hidden>
            {song.emoji}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {song.themes.map((t) => (
              <Chip key={t} className="bg-bg/40 text-text">{t}</Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Sekmeler */}
      <div className="sticky top-[57px] z-20 mt-3 flex gap-1 border-b border-border bg-bg/95 px-2 backdrop-blur">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex flex-1 flex-col items-center gap-0.5 border-b-2 px-1 py-2 text-[11px] font-semibold transition-colors',
              tab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text',
            )}
          >
            <t.icon size={18} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 px-4 py-4">
        {state.error && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-warn/40 bg-warn/10 p-3 text-xs text-warn">
            <AlertCircle size={16} /> Ses dosyası yüklenemedi — sözler ve alıştırmalar yine de çalışır.
          </div>
        )}
        {tab === 'lyrics' && <LyricsTab song={song} state={state} controls={controls} />}
        {tab === 'vocab' && <VocabTab song={song} />}
        {tab === 'grammar' && <GrammarTab song={song} />}
        {tab === 'exercise' && <ExerciseTab song={song} />}
      </div>

      <PlayerBar song={song} state={state} controls={controls} />
    </div>
  );
}

// ── Sözler sekmesi (karaoke) ──────────────────────────────────────────
function LyricsTab({
  song,
  state,
  controls,
}: {
  song: Song;
  state: ReturnType<typeof useAudioPlayer>['state'];
  controls: ReturnType<typeof useAudioPlayer>['controls'];
}) {
  const showTr = useStore((s) => s.settings.showTranslation);
  const [autoScroll, setAutoScroll] = useState(true);
  const [localTr, setLocalTr] = useState(showTr);
  const [gloss, setGloss] = useState<{ de: string; tr: string } | null>(null);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);

  const active = state.playing || state.currentTime > 0
    ? activeIndex(state.currentTime, song.lyrics, state.duration)
    : -1;

  useEffect(() => {
    if (!autoScroll || active < 0) return;
    lineRefs.current[active]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [active, autoScroll]);

  const estimated = !hasRealTimes(song.lyrics);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className={cn(
            'rounded-full border px-3 py-1.5 text-xs font-semibold',
            autoScroll ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
          )}
        >
          {autoScroll ? '🎯 Otomatik takip açık' : 'Otomatik takip kapalı'}
          {autoScroll && estimated && <span className="ml-1 opacity-70">(tahmini)</span>}
        </button>
        <button
          onClick={() => setLocalTr((v) => !v)}
          aria-pressed={localTr}
          className="flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted"
        >
          <Languages size={14} /> {localTr ? 'Çeviri açık' : 'Çeviri kapalı'}
        </button>
      </div>

      <ul className="space-y-1.5">
        {song.lyrics.map((line, i) => {
          const isActive = i === active;
          return (
            <li
              key={i}
              ref={(el) => (lineRefs.current[i] = el)}
              className={cn(
                'group rounded-xl border p-3 transition-colors',
                isActive ? 'border-primary/40 bg-primary-soft/60' : 'border-transparent hover:bg-surface-2',
              )}
            >
              <div className="flex items-start gap-2">
                <button
                  type="button"
                  aria-label="Bu satıra git"
                  onClick={() => {
                    const [start] = lineBounds(i, song.lyrics, state.duration);
                    controls.seek(start);
                    controls.play();
                  }}
                  className={cn(
                    'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold',
                    isActive ? 'bg-primary text-primary-fg' : 'bg-surface-2 text-muted',
                  )}
                >
                  {i + 1}
                </button>
                <div className="min-w-0 flex-1">
                  <p className={cn('font-semibold leading-snug', isActive ? 'text-text' : 'text-text')}>
                    <TappableLine line={line.de} glossary={song.glossary} onWord={setGloss} />
                  </p>
                  {localTr && <p className="mt-0.5 text-sm text-muted">{line.tr}</p>}
                </div>
                <SpeakButton text={line.de} className="mt-0.5" />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 rounded-xl bg-surface-2 p-3 text-xs text-muted">
        📝 Sözler öğrenme amaçlı seçilmiş alıntılardır. Bir kelimeye dokunarak anlamını gör,
        satır numarasına dokunarak şarkıyı oradan dinle. Tam sözler ve zaman damgaları{' '}
        <code className="rounded bg-bg px-1">songs.ts</code> dosyasından eklenebilir.
      </p>

      {/* Dokunulan kelimenin anlamı */}
      {gloss && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 bottom-32 z-30 mx-auto flex max-w-md items-center gap-3 px-4 sm:max-w-lg"
        >
          <div className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface p-3 shadow-lift">
            <SpeakButton text={gloss.de} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{gloss.de}</p>
              <p className="truncate text-sm text-muted">{gloss.tr}</p>
            </div>
            <button onClick={() => setGloss(null)} aria-label="Kapat" className="p-1 text-muted">
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function TappableLine({
  line,
  glossary,
  onWord,
}: {
  line: string;
  glossary: Record<string, string>;
  onWord: (g: { de: string; tr: string }) => void;
}) {
  const tokens = line.split(/(\s+)/);
  return (
    <>
      {tokens.map((tok, i) => {
        const key = tok.toLowerCase().replace(/^[^a-zäöüß]+|[^a-zäöüß]+$/gi, '');
        const tr = key && glossary[key];
        if (!tr) return <span key={i}>{tok}</span>;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onWord({ de: tok.replace(/^[^\wäöüßÄÖÜ]+|[^\wäöüßÄÖÜ]+$/g, ''), tr })}
            className="rounded underline decoration-primary/40 decoration-dotted underline-offset-4 hover:bg-primary-soft hover:decoration-primary"
          >
            {tok}
          </button>
        );
      })}
    </>
  );
}

// ── Kelimeler sekmesi ─────────────────────────────────────────────────
function VocabTab({ song }: { song: Song }) {
  const favorites = useStore((s) => s.settings.favorites);
  const toggleFav = useStore((s) => s.toggleFavorite);
  const addXp = useStore((s) => s.addXp);
  const [added, setAdded] = useState(false);

  function addToDeck() {
    const cards = song.vocab.map((v) =>
      newCard({ id: `song:${song.id}:${v.de.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-')}`, front: v.tr, back: v.de, pron: v.pron, moduleId: `song:${song.id}` }),
    );
    void upsertCards(cards);
    addXp(5);
    setAdded(true);
  }

  return (
    <div>
      <button
        onClick={addToDeck}
        disabled={added}
        className={cn(
          'mb-3 flex w-full items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold',
          added ? 'border-success/40 bg-success/10 text-success' : 'border-primary bg-primary-soft text-primary',
        )}
      >
        {added ? <><Check size={16} /> Tekrar destesine eklendi (+5 XP)</> : <><Plus size={16} /> Kelimeleri tekrar destesine ekle</>}
      </button>

      <ul className="space-y-2">
        {song.vocab.map((v) => {
          const fav = favorites.includes(v.de);
          return (
            <Card key={v.de} className="flex items-center gap-3 p-3">
              <SpeakButton text={v.example?.de ?? v.de} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  {v.article && <span className={cn('text-sm font-bold', articleColor(v.article))}>{v.article}</span>}
                  <span className="font-semibold">{v.de.replace(/^(der|die|das)\s/, '')}</span>
                  {v.pron && <span className="text-xs text-muted">[{v.pron}]</span>}
                </div>
                <div className="text-sm text-muted">{v.tr}</div>
                {v.example && <div className="mt-0.5 text-xs italic text-muted">„{v.example.de}" — {v.example.tr}</div>}
              </div>
              <button
                type="button"
                aria-label={fav ? 'Favoriden çıkar' : 'Favoriye ekle'}
                onClick={() => toggleFav(v.de)}
                className={cn('p-1', fav ? 'text-warn' : 'text-muted')}
              >
                <Star size={18} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </Card>
          );
        })}
      </ul>
    </div>
  );
}

// ── Dil bilgisi sekmesi ───────────────────────────────────────────────
function GrammarTab({ song }: { song: Song }) {
  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-info/10 to-surface">
        <p className="text-sm leading-relaxed text-muted">
          <span className="font-bold text-text">Bu şarkı hakkında — </span>
          <MarkdownLite text={song.about} className="mt-1 inline" />
        </p>
      </Card>
      {song.grammar.map((g, i) => (
        <Card key={i}>
          <h3 className="mb-1.5 flex items-center gap-2 font-bold">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-primary-soft text-xs text-primary">{i + 1}</span>
            {g.title}
          </h3>
          <MarkdownLite text={g.bodyMd} className="text-sm text-muted" />
        </Card>
      ))}
    </div>
  );
}

// ── Alıştırma sekmesi (boşluk doldurma) ───────────────────────────────
function ExerciseTab({ song }: { song: Song }) {
  const recordExercise = useStore((s) => s.recordExercise);
  const markActive = useStore((s) => s.markActiveToday);

  useEffect(() => {
    markActive();
  }, [markActive]);

  if (!song.cloze.length) {
    return <EmptyState icon="✍️" title="Alıştırma yok" desc="Bu şarkı için henüz alıştırma eklenmedi." />;
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Şarkıyı dinle ve eksik kelimeyi yaz. 🎧</p>
      {song.cloze.map((c, i) => (
        <ClozeItem
          key={i}
          line={song.lyrics[c.lineIndex]}
          answer={c.answer}
          alts={c.alts}
          onResult={recordExercise}
        />
      ))}
    </div>
  );
}

function ClozeItem({
  line,
  answer,
  alts,
  onResult,
}: {
  line: SongLyricLine;
  answer: string;
  alts?: string[];
  onResult: (correct: boolean) => void;
}) {
  const [val, setVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'no'>('idle');

  const idx = line.de.indexOf(answer);
  const before = idx >= 0 ? line.de.slice(0, idx) : line.de + ' ';
  const after = idx >= 0 ? line.de.slice(idx + answer.length) : '';

  function check() {
    if (status === 'ok') return;
    const correct = checkAnswer(val, answer, alts);
    setStatus(correct ? 'ok' : 'no');
    onResult(correct);
  }

  return (
    <Card className={cn('p-3', status === 'ok' && 'border-success/50', status === 'no' && 'border-danger/50')}>
      <div className="flex flex-wrap items-center gap-1.5 text-[15px] font-semibold leading-relaxed">
        <span>{before}</span>
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && check()}
          disabled={status === 'ok'}
          placeholder="…"
          aria-label="Eksik kelime"
          className="w-28 rounded-lg border border-border bg-surface-2 px-2 py-1 text-center focus:border-primary focus:outline-none"
        />
        <span>{after}</span>
        <SpeakButton text={line.de} />
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <p className="text-xs text-muted">{line.tr}</p>
        {status === 'ok' ? (
          <span className="flex items-center gap-1 text-xs font-bold text-success"><Check size={14} /> Doğru</span>
        ) : status === 'no' ? (
          <button onClick={check} className="flex items-center gap-1 text-xs font-bold text-danger">
            <X size={14} /> Tekrar dene
          </button>
        ) : (
          <Button size="sm" onClick={check}>Kontrol et</Button>
        )}
      </div>
      {status === 'no' && (
        <p className="mt-1 text-xs text-muted">İpucu: {answer.length} harf, „{answer[0]}…" ile başlar.</p>
      )}
    </Card>
  );
}

// ── Alttaki kalıcı oynatıcı ───────────────────────────────────────────
function PlayerBar({
  song,
  state,
  controls,
}: {
  song: Song;
  state: ReturnType<typeof useAudioPlayer>['state'];
  controls: ReturnType<typeof useAudioPlayer>['controls'];
}) {
  // Bölüm (satır) tekrarı: aktif söz satırını sürekli döngüye alır.
  const [repeatIndex, setRepeatIndex] = useState<number | null>(null);

  useEffect(() => {
    if (repeatIndex === null) return;
    const [start, end] = lineBounds(repeatIndex, song.lyrics, state.duration);
    if (end <= 0) return;
    if (state.currentTime >= end || state.currentTime < start - 0.4) {
      controls.seek(start);
    }
  }, [state.currentTime, state.duration, repeatIndex, song.lyrics, controls]);

  function toggleRepeat() {
    if (repeatIndex !== null) {
      setRepeatIndex(null);
      return;
    }
    const i = activeIndex(state.currentTime, song.lyrics, state.duration);
    const [start] = lineBounds(i, song.lyrics, state.duration);
    setRepeatIndex(i);
    controls.seek(start);
    controls.play();
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-surface/95 px-4 pb-3 pt-2 backdrop-blur safe-bottom sm:max-w-lg">
      {/* İlerleme çubuğu */}
      <div className="flex items-center gap-2 text-[10px] font-semibold tabular-nums text-muted">
        <span>{fmtTime(state.currentTime)}</span>
        <input
          type="range"
          min={0}
          max={state.duration || 0}
          step={0.1}
          value={Math.min(state.currentTime, state.duration || 0)}
          onChange={(e) => controls.seek(Number(e.target.value))}
          aria-label="Şarkıda ilerle"
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-surface-2 accent-primary"
        />
        <span>{fmtTime(state.duration)}</span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        {/* Hız */}
        <div className="flex items-center gap-1">
          {RATES.map((r) => (
            <button
              key={r}
              onClick={() => controls.setRate(r)}
              className={cn(
                'rounded-md px-1.5 py-1 text-[11px] font-bold',
                state.rate === r ? 'bg-primary text-primary-fg' : 'bg-surface-2 text-muted',
              )}
            >
              {r}×
            </button>
          ))}
        </div>

        {/* Oynat / Duraklat */}
        <button
          onClick={controls.toggle}
          aria-label={state.playing ? 'Duraklat' : 'Oynat'}
          className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-fg shadow-soft active:scale-95"
        >
          {state.playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-0.5" />}
        </button>

        {/* Satır tekrarı */}
        <button
          onClick={toggleRepeat}
          aria-pressed={repeatIndex !== null}
          aria-label="Satır tekrarı"
          className={cn(
            'flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold',
            repeatIndex !== null ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted',
          )}
        >
          {repeatIndex !== null ? <Repeat1 size={16} /> : <Repeat size={16} />}
          {repeatIndex !== null ? `S.${repeatIndex + 1}` : 'Tekrar'}
        </button>
      </div>
    </div>
  );
}
