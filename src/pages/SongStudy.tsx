import { useGoBack } from '@/lib/navHistory';
import { forwardRef, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { SongCover } from '@/components/ui/SongCover';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NowPlaying } from '@/features/music/NowPlaying';
import {
  ArrowLeft,
  SkipBack,
  SkipForward,
  Copy,
  ChevronUp,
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
  AlertCircle,
  Mic,
  Timer,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { SONGS, getSong, getSongGlossary, normalizeSongWord, type Song } from '@/content/songs';
import { useAudioPlayer, fmtTime } from '@/features/music/useAudioPlayer';
import { useMusicPlayer, useSongPlayer } from '@/features/music/MusicPlayer';
import { useLyrics, useLyricTranslations, type LyricItem } from '@/features/music/lyrics';
import { activeLyricIdx, lyricBounds } from '@/features/music/lyricTiming';
import { useSongTimes, type TimesSource } from '@/features/music/useSongTimes';
import { toLrc } from '@/features/music/lrc';
import { LOCALES, formatPct, getLang, translate, type MessageKey } from '@/i18n';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import type { Exercise } from '@/types/content';

const SOURCE_LABEL: Record<TimesSource, MessageKey> = {
  manual: 'song.src.manual',
  shared: 'song.src.shared',
  auto: 'song.src.auto',
  estimate: 'song.src.estimate',
};
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);
import { buildCloze, buildPairs, pronScore } from '@/features/music/exercises';
import { buildSongGlossaryPhrases, matchSongGlossaryPhrase } from '@/features/music/glossary';
import { Button, Card, Chip, EmptyState, Skeleton } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { MarkdownLite } from '@/components/ui/MarkdownLite';
import { useStore } from '@/store/useStore';
import { checkAnswer } from '@/lib/answer';
import { upsertCards } from '@/lib/db';
import { newCard } from '@/lib/srs';
import { recognitionSupported, listenOnce } from '@/lib/tts';
import { articleColor, cn, shuffle } from '@/lib/utils';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { safeVocabularyId } from '@/lib/vocabulary';

type Tab = 'lyrics' | 'vocab' | 'grammar' | 'exercise';

const TABS: { id: Tab; label: MessageKey; icon: typeof ListMusic }[] = [
  { id: 'lyrics', label: 'song.tab.lyrics', icon: ListMusic },
  { id: 'vocab', label: 'song.tab.vocab', icon: BookOpen },
  { id: 'grammar', label: 'more.grammar', icon: GraduationCap },
  { id: 'exercise', label: 'song.tab.exercise', icon: PencilLine },
];

const RATES = [0.5, 0.75, 1, 1.25];


export default function SongStudy() {
  const { id = '' } = useParams();
  const goBack = useGoBack();
  const song = useMemo(() => getSong(id), [id]);
  const markActive = useStore((s) => s.markActiveToday);

  useEffect(() => {
    if (song) markActive();
  }, [song, markActive]);

  if (!song) {
    return (
      <div className="p-4 pt-10">
        <EmptyState
          icon="🎵"
          title={tt('song.notFound')}
          desc={tt('song.notFoundDesc')}
          action={<Link to="/music" className="btn-primary btn-md">{tt('song.back')}</Link>}
        />
      </div>
    );
  }

  return <SongStudyInner key={song.id} song={song} onBack={() => goBack('/music')} />;
}

function SongStudyInner({ song, onBack }: { song: Song; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>('lyrics');
  const player = useMusicPlayer();
  const { state, controls } = useSongPlayer(song);
  const { items, loading } = useLyrics(song.lyricsTitle);
  const { translations } = useLyricTranslations(song.slug);

  const lyricLines = useMemo(() => items.filter((i) => !i.section), [items]);
  const lyricIndexOf = useMemo(() => {
    let n = -1;
    return items.map((i) => (i.section ? -1 : ++n));
  }, [items]);

  const lineTexts = useMemo(() => lyricLines.map((l) => l.text), [lyricLines]);
  const sync = useSongTimes(song, lineTexts, state.duration);
  const times = sync.times;
  const setTimes = sync.setManual;
  const [repeatIndex, setRepeatIndex] = useState<number | null>(null);
  const location = useLocation();
  const fromPlayer = (location.state as { np?: boolean } | null)?.np === true;
  const [expanded, setExpanded] = useState(fromPlayer);
  const navigate = useNavigate();

  const lyricCount = lyricLines.length;

  useEffect(() => {
    if (repeatIndex === null) return;
    const [start, end] = lyricBounds(repeatIndex, lyricCount, state.duration, times);
    if (end <= 0) return;
    if (state.currentTime >= end || state.currentTime < start - 0.4) controls.seek(start);
  }, [state.currentTime, state.duration, repeatIndex, lyricCount, times, controls]);

  function toggleRepeat() {
    if (repeatIndex !== null) {
      setRepeatIndex(null);
      return;
    }
    const i = Math.max(0, activeLyricIdx(state.currentTime, lyricCount, state.duration, times));
    const [start] = lyricBounds(i, lyricCount, state.duration, times);
    setRepeatIndex(i);
    controls.seek(start);
    controls.play();
  }

  // Tam ekrandan önceki/sonraki: dokunma anında yükle + çal (iOS kuralı), sonra sayfaya geç.
  function goSong(s: Song, full = true) {
    player.load(s, { autoplay: true });
    navigate(`/music/${s.slug}`, { state: { np: full } });
  }

  const songIdx = SONGS.findIndex((x) => x.id === song.id);
  const prevSong = songIdx > 0 ? SONGS[songIdx - 1] : undefined;
  const nextSong = songIdx >= 0 ? SONGS[(songIdx + 1) % SONGS.length] : undefined;
  const activeIdx = state.currentTime > 0 || state.playing ? activeLyricIdx(state.currentTime, lyricCount, state.duration, times) : -1;
  const npLine =
    activeIdx >= 0 && lyricLines[activeIdx]
      ? { index: activeIdx, de: lyricLines[activeIdx].text, tr: translations[activeIdx], next: lyricLines[activeIdx + 1]?.text }
      : lyricLines[0]
        ? { index: 0, de: lyricLines[0].text, tr: translations[0], next: lyricLines[1]?.text }
        : null;

  return (
    <div className="flex min-h-[100dvh] flex-col pb-40">

      <header className="sticky top-[env(safe-area-inset-top,0px)] z-30 flex items-center gap-3 border-b border-border bg-bg/95 px-3 py-3 backdrop-blur">
        <button type="button" aria-label={tt('song.backAria')} onClick={onBack} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-bold leading-tight">{song.title}</h1>
          <p className="truncate text-xs text-muted">{song.artist}</p>
        </div>
        <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-bold text-muted">{song.level}</span>
      </header>

      <div className="px-4 pt-4">
        <div className={cn('flex items-center gap-3 rounded-2xl bg-gradient-to-br p-4', song.gradient)}>
          <button type="button" onClick={() => setExpanded(true)} aria-label={tt('song.openNp')} className="shrink-0 rounded-2xl">
            <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} spinning={state.playing} className="h-16 w-16" />
          </button>
          <div className="flex flex-wrap gap-1.5">
            {song.themes.map((t) => (
              <Chip key={t} className="bg-bg/40 text-text">{t}</Chip>
            ))}
          </div>
        </div>
      </div>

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
            {tt(t.label)}
          </button>
        ))}
      </div>

      <div className="flex-1 px-4 py-4">
        {state.error && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-warn/40 bg-warn/10 p-3 text-xs text-warn">
            <AlertCircle size={16} /> {tt('song.audioError')}
          </div>
        )}
        {tab === 'lyrics' && (
          <LyricsTab
            song={song}
            items={items}
            lyricLines={lyricLines}
            lyricIndexOf={lyricIndexOf}
            loading={loading}
            state={state}
            controls={controls}
            times={times}
            setTimes={setTimes}
            sync={sync}
            translations={translations}
          />
        )}
        {tab === 'vocab' && <VocabTab song={song} />}
        {tab === 'grammar' && <GrammarTab song={song} />}
        {tab === 'exercise' && <ExerciseTab song={song} items={items} />}
      </div>

      <PlayerBar
        state={state}
        controls={controls}
        repeatIndex={repeatIndex}
        onToggleRepeat={toggleRepeat}
        onExpand={() => setExpanded(true)}
        onPrev={() => {
          if (state.currentTime > 3 || !prevSong) controls.seek(0);
          else goSong(prevSong, false);
        }}
        onNext={nextSong ? () => goSong(nextSong, false) : undefined}
      />
      <AnimatePresence>
        {expanded && (
          <NowPlaying
            song={song}
            state={state}
            controls={controls}
            line={npLine}
            repeating={repeatIndex}
            onToggleRepeat={toggleRepeat}
            onPrev={prevSong ? () => goSong(prevSong) : undefined}
            onNext={nextSong ? () => goSong(nextSong) : undefined}
            onClose={() => setExpanded(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Sözler sekmesi (karaoke + senkronize + mikrofon) ──────────────────
function LyricsTab({
  song,
  items,
  lyricLines,
  lyricIndexOf,
  loading,
  state,
  controls,
  times,
  setTimes,
  sync,
  translations,
}: {
  song: Song;
  items: LyricItem[];
  lyricLines: LyricItem[];
  lyricIndexOf: number[];
  loading: boolean;
  state: ReturnType<typeof useAudioPlayer>['state'];
  controls: ReturnType<typeof useAudioPlayer>['controls'];
  times: number[] | null;
  setTimes: (t: number[] | null) => void;
  sync: ReturnType<typeof useSongTimes>;
  translations: string[];
}) {
  const [autoScroll, setAutoScroll] = useState(true);
  const [showTranslations, setShowTranslations] = useState(true);
  const [gloss, setGloss] = useState<{ de: string; tr: string } | null>(null);
  const songGlossary = useMemo(() => getSongGlossary(song), [song]);
  const favorites = useStore((s) => s.settings.favorites);
  const saveWord = useStore((s) => s.saveWord);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [syncing, setSyncing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [syncTimes, setSyncTimes] = useState<number[]>([]);

  const count = lyricLines.length;
  const active = syncing
    ? syncTimes.length
    : state.playing || state.currentTime > 0
      ? activeLyricIdx(state.currentTime, count, state.duration, times)
      : -1;

  useEffect(() => {
    if (!autoScroll || active < 0) return;
    const itemIdx = lyricIndexOf.indexOf(active);
    rowRefs.current[itemIdx]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [active, autoScroll, lyricIndexOf]);

  const micOk = recognitionSupported();

  function startSync() {
    setSyncTimes([]);
    setSyncing(true);
    controls.seek(0);
    controls.play();
  }
  function tapSync() {
    const next = [...syncTimes, state.currentTime];
    if (next.length >= count) {
      setTimes(next);
      setSyncing(false);
      setSyncTimes([]);
    } else {
      setSyncTimes(next);
    }
  }
  function stopSync() {
    if (syncTimes.length) {
      setTimes(syncTimes);
    }
    setSyncing(false);
    setSyncTimes([]);
  }
  function resetSync() {
    setTimes(null);
  }

  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        icon="📄"
        title={tt('song.noLyrics')}
        desc={tt('song.noLyricsDesc', { t: song.lyricsTitle })}
      />
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className={cn(
            'rounded-full border px-3 py-1.5 text-xs font-semibold',
            autoScroll ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
          )}
        >
          {autoScroll ? `🎯 ${tt('song.followOn')}` : tt('song.followOff')}
          {autoScroll && <span className="ml-1 opacity-70">({tt(SOURCE_LABEL[sync.source])}{sync.loading ? '…' : ''})</span>}
        </button>
        <button
          onClick={() => setShowTranslations((v) => !v)}
          className={cn(
            'rounded-full border px-3 py-1.5 text-xs font-semibold',
            showTranslations ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
          )}
        >
          🇹🇷 {showTranslations ? tt('song.trOn') : tt('song.trOff')}
        </button>
        {!syncing ? (
          <button
            onClick={startSync}
            className="flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted"
          >
            <Timer size={14} /> {tt('song.sync')}
          </button>
        ) : (
          <button
            onClick={stopSync}
            className="flex items-center gap-1 rounded-full border border-danger/50 bg-danger/10 px-3 py-1.5 text-xs font-semibold text-danger"
          >
            <Check size={14} /> {tt('song.syncSave')}
          </button>
        )}
        {times && !syncing && (
          <span className="flex items-center gap-1 rounded-full border border-border bg-surface px-1 py-0.5 text-xs font-semibold text-muted" aria-label={tt('song.fineTune')}>
            <button type="button" onClick={() => sync.nudge(-0.5)} className="rounded-full px-2 py-1" aria-label={tt('song.earlier')}>{(-0.5).toLocaleString(LOCALES[getLang()])}</button>
            <span className="tabular-nums">{sync.offset > 0 ? '+' : ''}{sync.offset.toLocaleString(LOCALES[getLang()])} {tt('song.sec')}</span>
            <button type="button" onClick={() => sync.nudge(0.5)} className="rounded-full px-2 py-1" aria-label={tt('song.later')}>+{(0.5).toLocaleString(LOCALES[getLang()])}</button>
          </span>
        )}
        {times && !syncing && (
          <button
            type="button"
            onClick={() => {
              const text = toLrc(times, lyricLines.map((l) => l.text), { title: song.title, artist: song.artist });
              void navigator.clipboard?.writeText(text).then(
                () => setCopied(true),
                () => setCopied(false),
              );
            }}
            className="flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted"
          >
            <Copy size={14} /> {copied ? tt('song.copied') : tt('song.copyLrc')}
          </button>
        )}
        {sync.source === 'manual' && !syncing && (
          <button
            onClick={resetSync}
            className="flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted"
          >
            <RotateCcw size={14} /> {tt('song.resetSync')}
          </button>
        )}
      </div>

      {syncing && (
        <div className="mb-3 rounded-xl border border-primary/40 bg-primary-soft/60 p-3">
          <p className="text-sm font-semibold text-primary">🎧 {tt('song.syncMode')}</p>
          <p className="mt-0.5 text-xs text-muted">
            {tt('song.syncHint', { a: syncTimes.length, b: count })}
          </p>
          <Button full className="mt-2" onClick={tapSync}>
            ▶︎ {tt('song.syncTap', { a: Math.min(syncTimes.length + 1, count), b: count })}
          </Button>
        </div>
      )}

      <ul className="space-y-1">
        {items.map((it, itemIdx) => {
          if (it.section) {
            return (
              <li key={itemIdx} className="px-1 pb-0.5 pt-3 text-[11px] font-bold uppercase tracking-wide text-muted/70">
                {it.text}
              </li>
            );
          }
          const li = lyricIndexOf[itemIdx];
          return (
            <LyricRow
              key={itemIdx}
              ref={(el) => (rowRefs.current[itemIdx] = el)}
              text={it.text}
              lineNo={li + 1}
              isActive={li === active}
              glossary={songGlossary}
              favorites={favorites}
              songLevel={song.level}
              onWord={setGloss}
              onAddWord={(de) => {
                const key = normalizeSongWord(de);
                const tr = songGlossary[key] ?? songGlossary[de.toLowerCase()];
                if (!tr) return;
                saveWord({ id: safeVocabularyId(song.level, song.id, de), de, tr, source: `Şarkı: ${song.title}`, level: song.level });
              }}
              micOk={micOk}
              translation={showTranslations ? translations[li] : undefined}
              onSeek={() => {
                const [start] = lyricBounds(li, count, state.duration, times);
                controls.seek(start);
                controls.play();
              }}
            />
          );
        })}
      </ul>

      <p className="mt-4 rounded-xl bg-surface-2 p-3 text-xs text-muted">
        💡 {tt('song.hint1')}{' '}
        {micOk && <>{tt('song.hintMic')} </>}
        {tt('song.hint2')}
      </p>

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
              <p className="text-[11px] text-muted/80">{tt('song.glossHint')}</p>
            </div>
            <button onClick={() => setGloss(null)} aria-label={tt('player.close')} className="p-1 text-muted">
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

const LyricRow = forwardRef<
  HTMLLIElement,
  {
    text: string;
    lineNo: number;
    isActive: boolean;
    glossary: Record<string, string>;
    favorites: string[];
    songLevel: string;
    onWord: (g: { de: string; tr: string }) => void;
    onAddWord: (de: string) => void;
    micOk: boolean;
    translation?: string;
    onSeek: () => void;
  }
>(function LyricRow({ text, lineNo, isActive, glossary, favorites, songLevel, onWord, onAddWord, micOk, onSeek, translation }, ref) {
  const [score, setScore] = useState<number | null>(null);
  const [listening, setListening] = useState(false);

  function practice() {
    if (listening) return;
    setScore(null);
    setListening(true);
    listenOnce(
      (said) => {
        setScore(pronScore(said, text));
        setListening(false);
      },
      () => setListening(false),
    );
  }

  return (
    <li
      ref={ref}
      className={cn(
        'rounded-xl border p-2.5 transition-colors',
        isActive ? 'border-primary/40 bg-primary-soft/60' : 'border-transparent hover:bg-surface-2',
      )}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          aria-label={tt('song.goLine')}
          onClick={onSeek}
          className={cn(
            'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold',
            isActive ? 'bg-primary text-primary-fg' : 'bg-surface-2 text-muted',
          )}
        >
          {lineNo}
        </button>
        <p className="learning-no-select min-w-0 flex-1 font-semibold leading-snug">
          <TappableLine line={text} glossary={glossary} favorites={favorites} songLevel={songLevel} onWord={onWord} onAddWord={onAddWord} />
        </p>
        {micOk && (
          <button
            type="button"
            aria-label={tt('song.sayScore')}
            onClick={practice}
            className={cn('mt-0.5 p-1', listening ? 'animate-pulse text-danger' : 'text-muted hover:text-primary')}
          >
            <Mic size={16} />
          </button>
        )}
        <SpeakButton text={text} className="mt-0.5" />
      </div>
      {translation && (
        <p className="ml-8 mt-1 text-sm leading-snug text-muted">{translation}</p>
      )}
      {score !== null && (
        <div
          className={cn(
            'ml-8 mt-1 inline-block rounded-lg px-2 py-0.5 text-xs font-bold',
            score >= 80 ? 'bg-success/15 text-success' : score >= 50 ? 'bg-warn/15 text-warn' : 'bg-danger/15 text-danger',
          )}
        >
          {score >= 80 ? '😍' : score >= 50 ? '🙂' : '🔁'} {tt('song.pron', { p: formatPct(score, getLang()) })}
        </div>
      )}
    </li>
  );
});

function TappableLine({
  line,
  glossary,
  favorites,
  songLevel,
  onWord,
  onAddWord,
}: {
  line: string;
  glossary: Record<string, string>;
  favorites: string[];
  songLevel: string;
  onWord: (g: { de: string; tr: string }) => void;
  onAddWord: (de: string) => void;
}) {
  const tokens = line.split(/(\s+)/);
  const phrases = useMemo(() => buildSongGlossaryPhrases(glossary), [glossary]);
  const [menuWord, setMenuWord] = useState<WordActionMenuState | null>(null);
  const longPressTimer = useRef<number>();
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const cancelLongPress = () => {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = undefined;
    pointerStart.current = null;
  };
  useEffect(() => cancelLongPress, []);
  function tokenPointerDown(e: PointerEvent<HTMLButtonElement>, onLongPress: () => void) {
    if (e.pointerType === 'mouse') {
      if (e.button === 0) e.preventDefault();
      return;
    }
    cancelLongPress();
    pointerStart.current = { x: e.clientX, y: e.clientY };
    longPressTimer.current = window.setTimeout(onLongPress, 450);
  }
  function tokenPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const start = pointerStart.current;
    if (!start) return;
    if (Math.abs(e.clientX - start.x) > 8 || Math.abs(e.clientY - start.y) > 8) cancelLongPress();
  }
  const nodes = [];
  for (let i = 0; i < tokens.length;) {
    const phraseMatch = matchSongGlossaryPhrase(tokens, i, phrases);
    if (phraseMatch) {
      const label = tokens.slice(i, phraseMatch.end).join('');
      const { phrase } = phraseMatch;
      const saved = favorites.some((f) => normalizeSongWord(f) === normalizeSongWord(phrase.de));
      nodes.push(
        <button
          key={i}
          type="button"
          onClick={() => onWord({ de: phrase.de, tr: phrase.tr })}
          onDoubleClick={() => onAddWord(phrase.de)}
          onContextMenu={(e) => {
            e.preventDefault();
            cancelLongPress();
            setMenuWord({ de: phrase.de, tr: phrase.tr, source: 'Şarkı', level: songLevel, isFavorite: saved, position: { x: e.clientX, y: e.clientY } });
            onWord({ de: phrase.de, tr: phrase.tr });
          }}
          onPointerDown={(e) => tokenPointerDown(e, () => {
            setMenuWord({ de: phrase.de, tr: phrase.tr, source: 'Şarkı', level: songLevel, isFavorite: saved });
            onWord({ de: phrase.de, tr: phrase.tr });
          })}
          onPointerMove={tokenPointerMove}
          onPointerUp={cancelLongPress}
          onPointerCancel={cancelLongPress}
          onPointerLeave={cancelLongPress}
          title={tt('song.glossTitle')}
          className={cn(
            'learning-no-select rounded underline decoration-primary/40 decoration-dotted underline-offset-4 hover:bg-primary-soft hover:decoration-primary',
            saved && 'bg-success/10 text-success decoration-success/60',
          )}
        >
          {label}
        </button>,
      );
      i = phraseMatch.end;
      continue;
    }

    const tok = tokens[i];
    const key = normalizeSongWord(tok);
    const tr = key && glossary[key];
    const de = tok.replace(/^[^\wäöüßÄÖÜ]+|[^\wäöüßÄÖÜ]+$/g, '');
    const saved = favorites.some((f) => normalizeSongWord(f) === key);
    if (!tr) {
      nodes.push(<span key={i}>{tok}</span>);
      i++;
      continue;
    }
    nodes.push(
      <button
        key={i}
        type="button"
        onClick={() => onWord({ de, tr })}
        onDoubleClick={() => onAddWord(de || key)}
        onContextMenu={(e) => {
          e.preventDefault();
          cancelLongPress();
          setMenuWord({ de: de || key, tr, source: 'Şarkı', level: songLevel, isFavorite: saved, position: { x: e.clientX, y: e.clientY } });
          onWord({ de: de || key, tr });
        }}
        onPointerDown={(e) => tokenPointerDown(e, () => {
          setMenuWord({ de: de || key, tr, source: 'Şarkı', level: songLevel, isFavorite: saved });
          onWord({ de: de || key, tr });
        })}
        onPointerMove={tokenPointerMove}
        onPointerUp={cancelLongPress}
        onPointerCancel={cancelLongPress}
        onPointerLeave={cancelLongPress}
        title={tt('song.glossTitle')}
        className={cn(
          'learning-no-select rounded underline decoration-primary/40 decoration-dotted underline-offset-4 hover:bg-primary-soft hover:decoration-primary',
          saved && 'bg-success/10 text-success decoration-success/60',
        )}
      >
        {tok}
      </button>,
    );
    i++;
  }
  return (
    <>
      {nodes}
      <WordActionMenu
        word={menuWord}
        onClose={() => setMenuWord(null)}
        onAdd={(word) => {
          onAddWord(word.de);
          setMenuWord(null);
        }}
      />
    </>
  );
}

// ── Kelimeler sekmesi ─────────────────────────────────────────────────
function VocabTab({ song }: { song: Song }) {
  const favorites = useStore((s) => s.settings.favorites);
  const saveToVocabulary = useStore((s) => s.saveWord);
  const removeWord = useStore((s) => s.removeWord);
  const addXp = useStore((s) => s.addXp);
  const [added, setAdded] = useState(false);
  const songWords = useMemo(() => {
    const byKey = new Map(song.vocab.map((v) => [normalizeSongWord(v.de.replace(/^(der|die|das)\s+/i, '')), v]));
    for (const [de, tr] of Object.entries(getSongGlossary(song))) {
      const key = normalizeSongWord(de);
      if (!byKey.has(key)) byKey.set(key, { de, tr });
    }
    return Array.from(byKey.values()).sort((a, b) => a.de.localeCompare(b.de, 'de'));
  }, [song]);

  function addToDeck() {
    const cards = songWords.map((v) =>
      newCard({
        id: safeVocabularyId(song.level, song.id, v.de),
        front: v.tr,
        back: v.de,
        pron: v.pron,
        moduleId: `song:${song.id}`,
      }),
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
        {added ? (
          <><Check size={16} /> {tt('song.deckAdded')}</>
        ) : (
          <><Plus size={16} /> {tt('song.deckAdd')}</>
        )}
      </button>

      <ul className="space-y-2">
        {songWords.map((v) => {
          const matchedFav = favorites.find((f) => normalizeSongWord(f) === normalizeSongWord(v.de));
          const fav = !!matchedFav;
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
                aria-label={fav ? tt('song.favRemove') : tt('song.favAdd')}
                onClick={() => fav && matchedFav ? removeWord(matchedFav) : saveToVocabulary({ id: safeVocabularyId(song.level, song.id, v.de), de: v.de, tr: v.tr, pron: v.pron, article: v.article, source: `Şarkı: ${song.title}`, level: song.level, example: v.example })}
                className={cn('-m-1.5 p-2.5', fav ? 'text-warn' : 'text-muted')}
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
        <p className="mb-1 font-bold">{tt('song.about')}</p>
        <MarkdownLite text={song.about} className="text-sm text-muted" />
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

// ── Alıştırma sekmesi (boşluk / eşleştirme / çeviri) ──────────────────
type ExMode = 'cloze' | 'match' | 'translate';

function ExerciseTab({ song, items }: { song: Song; items: LyricItem[] }) {
  const recordExercise = useStore((s) => s.recordExercise);
  const completeSong = useStore((s) => s.completeSong);
  const markActive = useStore((s) => s.markActiveToday);
  const done = useStore((s) => s.progress.songsCompleted.includes(song.id));
  const hasLyrics = items.some((i) => !i.section);
  const [mode, setMode] = useState<ExMode>(hasLyrics ? 'cloze' : 'match');

  useEffect(() => {
    markActive();
  }, [markActive]);

  function finishRound() {
    completeSong(song.id); // idempotent: +25 XP + rozet (ilk kez)
  }

  const MODES: { id: ExMode; label: string }[] = [
    { id: 'cloze', label: tt('song.mode.cloze') },
    { id: 'match', label: tt('song.mode.match') },
    { id: 'translate', label: tt('song.mode.translate') },
  ];

  return (
    <div>
      <div className="mb-3 flex gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              'flex-1 rounded-lg border px-2 py-2 text-xs font-bold',
              mode === m.id ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {done && (
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-success/40 bg-success/10 p-2.5 text-xs font-semibold text-success">
          <Trophy size={15} /> {tt('song.done')}
        </div>
      )}

      {mode === 'cloze' && <ClozeMode song={song} items={items} onRecord={recordExercise} onDone={finishRound} />}
      {mode === 'match' && <MatchMode song={song} onRecord={recordExercise} onDone={finishRound} />}
      {mode === 'translate' && <TranslateMode song={song} onRecord={recordExercise} onDone={finishRound} />}
    </div>
  );
}

// Hata Defteri: şarkı alıştırmasındaki yanlışlar standart alıştırma olarak saklanır.
function clozeExercise(line: string, answer: string): Exercise {
  const idx = line.indexOf(answer);
  const promptMd = idx >= 0 ? `${line.slice(0, idx)}___${line.slice(idx + answer.length)}` : `${line} ___`;
  return { kind: 'fill', promptMd, blanks: [{ answer }], audioText: line };
}

function translateExercise(tr: string, de: string): Exercise {
  const bare = de.replace(/^(der|die|das)\s/, '');
  return { kind: 'translate', direction: 'tr-de', prompt: tr, answer: de, alts: bare !== de ? [bare] : undefined };
}

function recordSongMistake(song: Song, item: Exercise) {
  recordMistake({ source: 'song', ref: song.slug, label: song.title, item });
}

function ClozeMode({
  song,
  items,
  onRecord,
  onDone,
}: {
  song: Song;
  items: LyricItem[];
  onRecord: (c: boolean) => void;
  onDone: () => void;
}) {
  const cloze = useMemo(() => buildCloze(items, song.glossary), [items, song]);
  const [okCount, setOkCount] = useState(0);

  useEffect(() => {
    if (cloze.length && okCount >= cloze.length) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [okCount, cloze.length]);

  if (!cloze.length) {
    return (
      <EmptyState
        icon="✍️"
        title={tt('song.noCloze')}
        desc={tt('song.noClozeDesc')}
      />
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">{tt('song.clozeIntro', { a: okCount, b: cloze.length })}</p>
      {cloze.map((c, i) => (
        <ClozeItem
          key={i}
          line={c.line}
          answer={c.answer}
          onResult={(correct) => {
            onRecord(correct);
            if (correct) setOkCount((n) => n + 1);
            else recordSongMistake(song, clozeExercise(c.line, c.answer));
          }}
        />
      ))}
    </div>
  );
}

function ClozeItem({ line, answer, onResult }: { line: string; answer: string; onResult: (c: boolean) => void }) {
  const [val, setVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'no'>('idle');

  const idx = line.indexOf(answer);
  const before = idx >= 0 ? line.slice(0, idx) : line + ' ';
  const after = idx >= 0 ? line.slice(idx + answer.length) : '';

  function check() {
    if (status === 'ok') return;
    const correct = checkAnswer(val, answer);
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
          aria-label={tt('song.missing')}
          className="w-28 rounded-lg border border-border bg-surface-2 px-2 py-1 text-center focus:border-primary focus:outline-none"
        />
        <span>{after}</span>
        <SpeakButton text={line} />
      </div>
      <div className="mt-1.5 flex items-center justify-end gap-2">
        {status === 'ok' ? (
          <span className="flex items-center gap-1 text-xs font-bold text-success"><Check size={14} /> {tt('song.correct')}</span>
        ) : status === 'no' ? (
          <button onClick={check} className="flex items-center gap-1 text-xs font-bold text-danger"><X size={14} /> {tt('quiz.retry')}</button>
        ) : (
          <Button size="sm" onClick={check}>{tt('ex.check')}</Button>
        )}
      </div>
      {status === 'no' && (
        <p className="mt-1 text-xs text-muted">{tt('song.hint', { n: answer.length, c: answer[0] })}</p>
      )}
    </Card>
  );
}

function MatchMode({ song, onRecord, onDone }: { song: Song; onRecord: (c: boolean) => void; onDone: () => void }) {
  const pairs = useMemo(() => buildPairs(song.glossary, 6), [song]);
  const des = useMemo(() => shuffle(pairs.map((p) => p.de)), [pairs]);
  const trs = useMemo(() => shuffle(pairs.map((p) => p.tr)), [pairs]);
  const trOf = useMemo(() => new Map(pairs.map((p) => [p.de, p.tr])), [pairs]);

  const [selDe, setSelDe] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);

  useEffect(() => {
    if (pairs.length && matched.size >= pairs.length) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matched, pairs.length]);

  function pickTr(tr: string) {
    if (!selDe) return;
    if (trOf.get(selDe) === tr) {
      setMatched((m) => new Set(m).add(selDe));
      setSelDe(null);
      onRecord(true);
    } else {
      setWrong(tr);
      onRecord(false);
      setTimeout(() => setWrong(null), 500);
    }
  }

  if (!pairs.length) return <EmptyState icon="🔗" title={tt('song.noMatch')} desc={tt('song.noMatchDesc')} />;

  return (
    <div>
      <p className="mb-3 text-sm text-muted">{tt('song.matchIntro', { a: matched.size, b: pairs.length })}</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          {des.map((de) => {
            const isMatched = matched.has(de);
            return (
              <button
                key={de}
                disabled={isMatched}
                onClick={() => setSelDe(de)}
                className={cn(
                  'w-full rounded-xl border p-2.5 text-sm font-semibold',
                  isMatched
                    ? 'border-success/40 bg-success/10 text-success line-through opacity-60'
                    : selDe === de
                      ? 'border-primary bg-primary-soft text-primary'
                      : 'border-border bg-surface',
                )}
              >
                {de}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {trs.map((tr) => {
            const isMatched = [...matched].some((de) => trOf.get(de) === tr);
            return (
              <button
                key={tr}
                disabled={isMatched}
                onClick={() => pickTr(tr)}
                className={cn(
                  'w-full rounded-xl border p-2.5 text-sm font-semibold',
                  isMatched
                    ? 'border-success/40 bg-success/10 text-success line-through opacity-60'
                    : wrong === tr
                      ? 'animate-shake border-danger bg-danger/10 text-danger'
                      : 'border-border bg-surface',
                )}
              >
                {tr}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TranslateMode({ song, onRecord, onDone }: { song: Song; onRecord: (c: boolean) => void; onDone: () => void }) {
  const picks = useMemo(() => shuffle(song.vocab).slice(0, Math.min(5, song.vocab.length)), [song]);
  const [okCount, setOkCount] = useState(0);

  useEffect(() => {
    if (picks.length && okCount >= picks.length) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [okCount, picks.length]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">{tt('song.trIntro', { a: okCount, b: picks.length })}</p>
      {picks.map((v, i) => (
        <TranslateItem
          key={i}
          tr={v.tr}
          de={v.de}
          onResult={(correct) => {
            onRecord(correct);
            if (correct) setOkCount((n) => n + 1);
            else recordSongMistake(song, translateExercise(v.tr, v.de));
          }}
        />
      ))}
    </div>
  );
}

function TranslateItem({ tr, de, onResult }: { tr: string; de: string; onResult: (c: boolean) => void }) {
  const [val, setVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'no'>('idle');
  const bare = de.replace(/^(der|die|das)\s/, '');

  function check() {
    if (status === 'ok') return;
    const correct = checkAnswer(val, de, [bare]);
    setStatus(correct ? 'ok' : 'no');
    onResult(correct);
  }

  return (
    <Card className={cn('p-3', status === 'ok' && 'border-success/50', status === 'no' && 'border-danger/50')}>
      <p className="text-sm text-muted">{tr}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && check()}
          disabled={status === 'ok'}
          placeholder={tt('song.dePh')}
          aria-label={tt('song.deAria')}
          className="input flex-1 py-2"
        />
        {status === 'ok' ? (
          <span className="flex items-center gap-1 text-xs font-bold text-success"><Check size={14} /></span>
        ) : (
          <Button size="sm" onClick={check}>{tt('song.peek')}</Button>
        )}
      </div>
      {status === 'ok' && <p className="mt-1 text-xs font-semibold text-success">{de}</p>}
      {status === 'no' && <p className="mt-1 text-xs text-danger">{tt('song.retryHint', { n: bare.length })}</p>}
    </Card>
  );
}

// ── Alttaki kalıcı oynatıcı ───────────────────────────────────────────
function PlayerBar({
  state,
  controls,
  repeatIndex,
  onToggleRepeat,
  onExpand,
  onPrev,
  onNext,
}: {
  state: ReturnType<typeof useAudioPlayer>['state'];
  controls: ReturnType<typeof useAudioPlayer>['controls'];
  repeatIndex: number | null;
  onToggleRepeat: () => void;
  onExpand: () => void;
  onPrev: () => void;
  onNext?: () => void;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-surface/95 px-4 pb-3 pt-2 backdrop-blur safe-bottom sm:max-w-lg">
      <div className="flex items-center gap-2 text-[10px] font-semibold tabular-nums text-muted">
        {state.playing && (
          <span className="eq-bars flex h-3 items-end gap-[2px]" aria-hidden>
            {[0.6, 1, 0.45, 0.8].map((h, i) => (
              <span key={i} className="w-[2px] rounded-full bg-primary" style={{ height: `${h * 100}%`, animationDelay: `${i * 120}ms` }} />
            ))}
          </span>
        )}
        <span>{fmtTime(state.currentTime)}</span>
        <input
          type="range"
          min={0}
          max={state.duration || 0}
          step={0.1}
          value={Math.min(state.currentTime, state.duration || 0)}
          onChange={(e) => controls.seek(Number(e.target.value))}
          aria-label={tt('player.seek')}
          className="player-range h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-surface-2 accent-primary"
        />
        <span>{fmtTime(state.duration)}</span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => controls.setRate(RATES[(RATES.indexOf(state.rate) + 1) % RATES.length] ?? 1)}
          aria-label={tt('player.rate', { r: state.rate })}
          className={cn('h-9 min-w-[48px] rounded-full px-2 text-[12px] font-bold', state.rate !== 1 ? 'rate-active bg-primary text-primary-fg' : 'bg-surface-2 text-muted')}
        >
          {state.rate}×
        </button>
        <button type="button" onClick={onPrev} aria-label={tt('player.prev')} className="grid h-10 w-10 place-items-center">
          <SkipBack size={22} fill="currentColor" aria-hidden />
        </button>
        <button
          onClick={controls.toggle}
          aria-label={state.playing ? tt('player.pause') : tt('player.play')}
          className="player-play grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-fg shadow-soft active:scale-95"
        >
          {state.playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-0.5" />}
        </button>
        <button type="button" onClick={onNext} disabled={!onNext} aria-label={tt('player.next')} className="grid h-10 w-10 place-items-center disabled:opacity-40">
          <SkipForward size={22} fill="currentColor" aria-hidden />
        </button>
        <button
          onClick={onToggleRepeat}
          aria-pressed={repeatIndex !== null}
          aria-label={tt('player.repeat')}
          className={cn(
            'flex h-9 items-center gap-1 rounded-full px-2 text-[11px] font-bold',
            repeatIndex !== null ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted',
          )}
        >
          {repeatIndex !== null ? <Repeat1 size={16} /> : <Repeat size={16} />}
          {repeatIndex !== null ? `S.${repeatIndex + 1}` : ''}
        </button>
        <button
          type="button"
          onClick={onExpand}
          aria-label={tt('song.openNp')}
          className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-muted"
        >
          <ChevronUp size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
