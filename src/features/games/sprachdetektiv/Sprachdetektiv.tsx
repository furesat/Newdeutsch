import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Clock3,
  FileText,
  Fingerprint,
  KeyRound,
  Mail,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  TrainFront,
  Volume2,
  VolumeX,
  Coffee,
  RotateCcw,
} from 'lucide-react';
import { useLang } from '@/i18n';
import { useStore } from '@/store/useStore';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { stopSpeaking as stop } from '@/lib/tts';
import { GameBackLink, useGameMusicButton } from '../GameShell';
import { NOIR_JAZZ } from '../sounds/tracks';
import { useGameSound } from '../sound';
import { saveBest } from '../wordBank';
import { CASES, type CaseFile } from './content';
import { COPY } from './copy';
import {
  dailyCase,
  finishCase,
  normalizeNotebook,
  phraseMatches,
  shuffled,
  stars,
  type Notebook,
} from './logic';
import { clueSound, rethinkSound, solvedSound } from './sounds';
import './style.css';

const ICONS = {
  key: KeyRound,
  train: TrainFront,
  bag: ShoppingBag,
  letter: Mail,
  cup: Coffee,
  clock: Clock3,
};
const storageKey = (id: string) => `deutschweg:sprachdetektiv:v1:${id}`;
function readBook(id: string): Notebook {
  try {
    return normalizeNotebook(
      JSON.parse(localStorage.getItem(storageKey(id)) ?? '{}'),
    );
  } catch {
    return {};
  }
}
function CaseArt({
  icon,
  compact = false,
}: {
  icon: CaseFile['icon'];
  compact?: boolean;
}) {
  const Icon = ICONS[icon];
  return (
    <div
      className={`sd-art ${compact ? 'sd-art-small' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern
            id={`sd-grid-${icon}-${compact}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M28 0H0V28"
              fill="none"
              stroke="currentColor"
              strokeWidth=".5"
            />
          </pattern>
        </defs>
        <rect
          width="400"
          height="200"
          fill={`url(#sd-grid-${icon}-${compact})`}
        />
        <path className="sd-trail" d="M-10 157H65L116 105H192L244 54H410" />
        <circle cx="116" cy="105" r="5" />
        <circle cx="244" cy="54" r="5" />
        <path
          d="M315 195V112H359V195M22 78V22H83V78M160 54V20H208V54"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity=".22"
        />
      </svg>
      <div className="sd-art-orbit">
        <Icon size={compact ? 28 : 48} strokeWidth={1.4} />
      </div>
      <span className="sd-art-coordinate">47° N / 13° E</span>
    </div>
  );
}
function Rating({ score }: { score: number }) {
  return (
    <span className="sd-stars" aria-label={`${stars(score)} / 3`}>
      {[1, 2, 3].map((n) => (
        <Star
          key={n}
          size={16}
          fill={n <= stars(score) ? 'currentColor' : 'none'}
          opacity={n <= stars(score) ? 1 : 0.3}
        />
      ))}
    </span>
  );
}

export default function Sprachdetektiv() {
  const profileId = useStore((s) => s.settings.activeProfileId);
  return <Detective key={profileId} profileId={profileId} />;
}
function Detective({ profileId }: { profileId: string }) {
  const lang = useLang();
  const c = (key: keyof typeof COPY) => COPY[key][lang];
  const [sound, setSound] = useGameSound();
  const musicButton = useGameMusicButton(NOIR_JAZZ, sound, 'sd-icon-button');
  const [book, setBook] = useState<Notebook>(() => readBook(profileId));
  const [unsaved, setUnsaved] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState('all');
  const [step, setStep] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [rejected, setRejected] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [meaning, setMeaning] = useState(false);
  const [tiles, setTiles] = useState<number[]>([]);
  const [review, setReview] = useState<string[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const acted = useRef(false);
  const today = dailyCase();
  useEffect(() => {
    title.current?.focus();
    return () => {
      stop();
    };
  }, [active, step, review?.[0]]);
  const open = (n: number) => {
    stop();
    acted.current = false;
    setActive(n);
    setStep(0);
    setMistakes(0);
    setFeedback(null);
    setRejected([]);
    setMeaning(false);
    setTiles([]);
    setReview(null);
  };
  const home = () => {
    stop();
    setActive(null);
    setReview(null);
  };
  const next = () => {
    acted.current = false;
    setStep((s) => s + 1);
    setFeedback(null);
    setRejected([]);
    setMeaning(false);
    setTiles([]);
  };
  const file = active === null ? null : CASES[active];
  const evidence = file && step < 3 ? file.evidence[step] : null;
  const answer = evidence?.answer ?? file?.answer ?? 0;
  const choices = evidence?.options ?? file?.options ?? [];
  const choose = (n: number) => {
    if (acted.current || rejected.includes(n)) return;
    if (n === answer) {
      acted.current = true;
      setFeedback('correct');
      clueSound();
    } else {
      setRejected((v) => [...v, n]);
      setMistakes((v) => v + 1);
      setFeedback('wrong');
      rethinkSound();
    }
  };
  const checkPhrase = () => {
    if (!file || acted.current) return;
    if (phraseMatches(file.phrase, tiles)) {
      acted.current = true;
      setFeedback('correct');
      clueSound();
    } else {
      setMistakes((v) => v + 1);
      setFeedback('wrong');
      rethinkSound();
    }
  };
  const finish = () => {
    if (!file || step !== 4 || feedback !== 'correct') return;
    const updated = finishCase(book, file.id, mistakes);
    setBook(updated);
    try {
      localStorage.setItem(storageKey(profileId), JSON.stringify(updated));
      setUnsaved(false);
    } catch {
      setUnsaved(true);
    }
    saveBest(
      profileId,
      'sprachdetektiv',
      Object.values(updated).reduce((sum, r) => sum + r.score, 0),
    );
    solvedSound();
    next();
  };
  const explanation = evidence?.lesson[lang] ?? file?.explanation[lang];
  const reviewCase = review?.length
    ? CASES.find((f) => f.id === review[0])
    : null;
  const advanceReview = (again: boolean) => {
    stop();
    setRevealed(false);
    setReview((queue) =>
      queue && (queue.length > 1 || again)
        ? [...queue.slice(1), ...(again ? [queue[0]] : [])]
        : null,
    );
  };
  return (
    <div className="sd-game">
      <div className="sd-top">
        <GameBackLink light />
        <span style={{ marginLeft: 'auto', marginRight: 8 }}>{musicButton}</span>
        <button
          className="sd-icon-button"
          type="button"
          aria-label={
            sound
              ? lang === 'tr'
                ? 'Oyun sesini kapat'
                : lang === 'de'
                  ? 'Spielton ausschalten'
                  : 'Mute game sound'
              : lang === 'tr'
                ? 'Oyun sesini aç'
                : lang === 'de'
                  ? 'Spielton einschalten'
                  : 'Enable game sound'
          }
          onClick={() => setSound(!sound)}
        >
          {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
        </button>
      </div>
      {unsaved && (
        <p className="sd-warning" role="status">
          {c('unsaved')}
        </p>
      )}
      {reviewCase ? (
        <section className="sd-review sd-paper">
          <span className="sd-kicker">{c('review')}</span>
          <h1 ref={title} tabIndex={-1}>
            {reviewCase.title[lang]}
          </h1>
          <p>{c('reviewInfo')}</p>
          <div className="sd-recall-cue">{reviewCase.cue[lang]}</div>
          {!revealed ? (
            <button className="sd-primary" onClick={() => setRevealed(true)}>
              {c('reveal')}
            </button>
          ) : (
            <>
              <p className="sd-review-phrase" lang="de">
                {reviewCase.phrase}{' '}
                <SpeakButton text={reviewCase.phrase} label={c('listen')} />
              </p>
              <p>{reviewCase.rule[lang]}</p>
              <div className="sd-actions">
                <button
                  className="sd-primary"
                  onClick={() => advanceReview(false)}
                >
                  {c('remembered')}
                </button>
                <button
                  className="sd-secondary"
                  onClick={() => advanceReview(true)}
                >
                  {c('again')}
                </button>
              </div>
            </>
          )}
          <button className="sd-text-button" onClick={home}>
            {c('menu')}
          </button>
        </section>
      ) : !file ? (
        <>
          <header className="sd-hero">
            <div>
              <p className="sd-kicker">{c('eyebrow')}</p>
              <h1 ref={title} tabIndex={-1}>
                {c('title')}
                <span className="sd-title-dot">.</span>
              </h1>
              <p className="sd-tagline">{c('subtitle')}</p>
              <p className="sd-intro">{c('intro')}</p>
              <div className="sd-hero-meta">
                <span>
                  <Fingerprint size={18} /> {Object.keys(book).length}/6{' '}
                  {c('solved')}
                </span>
                <span>
                  <Clock3 size={16} /> {c('minutes')}
                </span>
              </div>
            </div>
            <div className="sd-hero-emblem" aria-hidden="true">
              <Search size={80} strokeWidth={1} />
              <span>
                DEUTSCH
                <br />
                DETEKTIV
              </span>
            </div>
          </header>
          <button className="sd-daily" onClick={() => open(today)}>
            <span className="sd-daily-icon">
              <Sparkles size={23} />
            </span>
            <span>
              <small>
                {c('today')} · {CASES[today].level}
              </small>
              <strong>{CASES[today].title[lang]}</strong>
            </span>
            <ArrowRight size={21} />
          </button>
          <div className="sd-section-heading">
            <h2>{c('cases')}</h2>
            <div className="sd-filters" aria-label={c('cases')}>
              {['all', 'A1', 'A2', 'B1'].map((level) => (
                <button
                  key={level}
                  aria-pressed={filter === level}
                  onClick={() => setFilter(level)}
                >
                  {level === 'all' ? c('all') : level}
                </button>
              ))}
            </div>
          </div>
          <div className="sd-case-grid">
            {CASES.map(
              (f, index) =>
                (filter === 'all' || filter === f.level) && (
                  <button
                    className="sd-case"
                    key={f.id}
                    onClick={() => open(index)}
                  >
                    <div className="sd-case-image">
                      <CaseArt icon={f.icon} />
                      <span className="sd-case-number">
                        AKTE / 0{index + 1}
                      </span>
                      <span className="sd-level">{f.level}</span>
                      {book[f.id] && (
                        <span className="sd-case-seal">
                          <Check size={15} /> {c('solved')}
                        </span>
                      )}
                    </div>
                    <div className="sd-case-body">
                      <h3>{f.title[lang]}</h3>
                      <p>{f.brief[lang]}</p>
                      <div className="sd-case-bottom">
                        {book[f.id] ? (
                          <Rating score={book[f.id].score} />
                        ) : (
                          <span>
                            <Clock3 size={13} /> {c('minutes')}
                          </span>
                        )}
                        <span>
                          {c('open')} <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </button>
                ),
            )}
          </div>
          {Object.keys(book).length > 0 && (
            <button
              className="sd-review-entry"
              onClick={() => {
                setRevealed(false);
                setReview(
                  CASES.filter((f) => book[f.id])
                    .sort((a, b) => book[a.id].score - book[b.id].score)
                    .map((f) => f.id),
                );
              }}
            >
              <RotateCcw size={20} />
              <span>
                <strong>{c('review')}</strong>
                <small>{c('reviewInfo')}</small>
              </span>
              <ArrowRight size={18} />
            </button>
          )}
          <footer className="sd-footer">
            <p>{c('plan')}</p>
            <p>{c('scoring')}</p>
            <p>{c('saved')}</p>
          </footer>
        </>
      ) : step === 5 ? (
        <section className="sd-result sd-paper">
          <div className="sd-result-seal">
            <Fingerprint size={48} strokeWidth={1.4} />
          </div>
          <span className="sd-kicker">{c('complete')}</span>
          <h1 ref={title} tabIndex={-1}>
            {file.title[lang]}
          </h1>
          <Rating score={Math.max(0, 100 - mistakes * 10)} />
          <div className="sd-result-score">
            {Math.max(0, 100 - mistakes * 10)}
            <small>/100 · {c('score')}</small>
          </div>
          <div className="sd-takeaway">
            <span className="sd-kicker">{c('takeaway')}</span>
            <p lang="de">
              {file.phrase}{' '}
              <SpeakButton text={file.phrase} label={c('listen')} />
            </p>
            <p>{file.rule[lang]}</p>
          </div>
          <p>{c('scoring')}</p>
          <div className="sd-actions">
            <button
              className="sd-primary"
              onClick={() => open(((active ?? 0) + 1) % CASES.length)}
            >
              {c('next')} <ArrowRight size={18} />
            </button>
            <button className="sd-secondary" onClick={home}>
              {c('menu')}
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="sd-case-header">
            <button className="sd-text-button" onClick={home}>
              <ChevronLeft size={16} /> {c('board')}
            </button>
            <span>
              {file.level} · AKTE / 0{(active ?? 0) + 1}
            </span>
          </div>
          <h1 className="sd-active-title" ref={title} tabIndex={-1}>
            {file.title[lang]}
          </h1>
          <ol className="sd-progress" aria-label={c('plan')}>
            {[0, 1, 2, 3, 4].map((n) => (
              <li
                key={n}
                aria-current={step === n ? 'step' : undefined}
                className={
                  n < step ? 'sd-done' : n === step ? 'sd-current' : ''
                }
              >
                <span>{n < step ? <Check size={16} /> : n + 1}</span>
                <small>
                  {n < 3
                    ? `${c('clue')} ${n + 1}`
                    : n === 3
                      ? c('deduction')
                      : c('recall')}
                </small>
              </li>
            ))}
          </ol>
          <div className="sd-investigation">
            <section className="sd-paper sd-question" key={step}>
              <div className="sd-document-top">
                <span>
                  <FileText size={15} />{' '}
                  {step < 3
                    ? `${c('clue')} / 0${step + 1}`
                    : step === 3
                      ? c('deduction')
                      : c('recall')}
                </span>
                <Fingerprint size={22} />
              </div>
              {evidence ? (
                <>
                  <div className="sd-witness">
                    <div className="sd-avatar" aria-hidden="true">
                      {evidence.person.slice(0, 1)}
                    </div>
                    <div>
                      <strong>{evidence.person}</strong>
                      <small lang="de">
                        <MapPin size={12} /> {evidence.place}
                      </small>
                    </div>
                    <SpeakButton
                      text={evidence.line}
                      label={c('listen')}
                      size={22}
                    />
                  </div>
                  <blockquote lang="de">„{evidence.line}“</blockquote>
                  <p className="sd-audio-hint">{c('audioHint')}</p>
                  <button
                    className="sd-text-button"
                    aria-expanded={meaning}
                    onClick={() => setMeaning((v) => !v)}
                  >
                    {meaning ? c('hide') : c('meaning')}
                  </button>
                  {meaning && (
                    <p className="sd-meaning">{evidence.meaning[lang]}</p>
                  )}
                </>
              ) : step === 3 ? (
                <div className="sd-deduction-intro">
                  <Search size={40} />
                  <p>{file.brief[lang]}</p>
                </div>
              ) : (
                <>
                  <p>{c('construct')}</p>
                  <div className="sd-recall-cue">{file.cue[lang]}</div>
                </>
              )}
              {step < 4 ? (
                <>
                  <h2 lang="de">{evidence?.question ?? file.question}</h2>
                  <div className="sd-choices">
                    {shuffled(
                      choices.map((text, index) => ({ text, index })),
                      (active ?? 0) * 17 + step * 7 + 3,
                    ).map(({ text, index }, i) => (
                      <button
                        key={index}
                        lang="de"
                        disabled={
                          rejected.includes(index) || feedback === 'correct'
                        }
                        className={`${rejected.includes(index) ? 'sd-rejected' : ''} ${feedback === 'correct' && index === answer ? 'sd-right' : ''}`}
                        onClick={() => choose(index)}
                      >
                        <span className="sd-choice-letter">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span>{text}</span>
                        {feedback === 'correct' && index === answer && (
                          <Check size={18} />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="sd-sentence"
                    lang="de"
                    aria-live="polite"
                    aria-label={c('recall')}
                  >
                    {tiles.length ? (
                      tiles.map((n) => (
                        <span key={n}>{file.phrase.split(' ')[n]}</span>
                      ))
                    ) : (
                      <span className="sd-sentence-placeholder">···</span>
                    )}
                  </div>
                  <div className="sd-tiles">
                    {shuffled(
                      file.phrase.split(' ').map((word, i) => ({ word, i })),
                      (active ?? 0) + 72,
                    ).map(({ word, i }) => (
                      <button
                        key={i}
                        lang="de"
                        disabled={tiles.includes(i) || feedback === 'correct'}
                        onClick={() => {
                          setTiles((v) => [...v, i]);
                          setFeedback(null);
                        }}
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                  <div className="sd-tile-actions">
                    <button
                      className="sd-text-button"
                      disabled={!tiles.length || feedback === 'correct'}
                      onClick={() => {
                        setTiles((v) => v.slice(0, -1));
                        setFeedback(null);
                      }}
                    >
                      {c('undo')}
                    </button>
                    <button
                      className="sd-text-button"
                      disabled={!tiles.length || feedback === 'correct'}
                      onClick={() => {
                        setTiles([]);
                        setFeedback(null);
                      }}
                    >
                      {c('clear')}
                    </button>
                  </div>
                  {feedback !== 'correct' && (
                    <button
                      className="sd-primary"
                      disabled={
                        tiles.length !== file.phrase.split(' ').length ||
                        feedback === 'wrong'
                      }
                      onClick={checkPhrase}
                    >
                      {c('check')}
                    </button>
                  )}
                </>
              )}
              {feedback && (
                <div
                  className={`sd-feedback ${feedback === 'correct' ? 'sd-feedback-good' : ''}`}
                  role="status"
                >
                  <strong>
                    {feedback === 'correct'
                      ? c('correct')
                      : step === 4
                        ? c('sentenceWrong')
                        : c('wrong')}
                  </strong>
                  {feedback === 'correct' && (
                    <p>{step === 4 ? file.rule[lang] : explanation}</p>
                  )}
                  {feedback === 'wrong' && step < 4 && <p>{explanation}</p>}
                </div>
              )}
              {feedback === 'correct' && (
                <button
                  className="sd-primary sd-continue"
                  onClick={step === 4 ? finish : next}
                >
                  {step === 4 ? c('close') : c('continue')}{' '}
                  <ArrowRight size={18} />
                </button>
              )}
            </section>
            <aside className="sd-notebook">
              <span className="sd-kicker">
                <Fingerprint size={17} /> {c('notebook')}
              </span>
              {step === 0 ? (
                <p>{c('empty')}</p>
              ) : (
                file.evidence.slice(0, Math.min(step, 3)).map((e, i) => (
                  <div className="sd-note" key={e.place}>
                    <span>
                      0{i + 1} / {e.place}
                    </span>
                    <p lang="de">{e.line}</p>
                  </div>
                ))
              )}
              <div className="sd-notebook-footer">{c('scoring')}</div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
