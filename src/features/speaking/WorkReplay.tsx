// Work Replay (SPEAKING_LAB_SPEC §5.7): "Bugün takıldım" → Gemini önerisi →
// kullanıcı kalıpları onaylar/düzenler → yarın vadesi gelen konuşma kartları + mini rol oyunu.
// Onaysız hiçbir şey eklenmez (AGENTS: içerik gözden geçirilmeden eklenmez).
import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Mic, Square } from 'lucide-react';
import { FUNCTION_LABELS } from '@/content/speaking';
import { loadReplayStore, saveReplayStore, upsertCards, type ReplayStore } from '@/lib/db';
import { aiDisabledText, aiErrorText, getAccessStatus, requestReplay, type AccessStatus, type AiError } from '@/lib/labAi';
import type { ReplayChunk, ReplaySuggestion } from '@/lib/labReplay';
import { REGISTER_LABELS, replayCard } from '@/lib/speaking';
import { triggerSync } from '@/lib/sync';
import { Button, Card, Chip, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { useTimedRecording, type TimedResult } from './useTimedRecording';
import { getLang, translate, type MessageKey } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export const REPLAY_RECORD_SECONDS = 60;

type Stage = 'input' | 'loading' | 'review' | 'saved' | 'error';

interface Draft extends ReplayChunk {
  keep: boolean;
}

export function WorkReplay({ header }: { header: React.ReactNode }) {
  const cam = useCamUI();
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [status, setStatus] = useState<AccessStatus | null | undefined>(undefined);
  const [stage, setStage] = useState<Stage>('input');
  const [text, setText] = useState('');
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null);
  const [suggestion, setSuggestion] = useState<ReplaySuggestion | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [error, setError] = useState<AiError | null>(null);
  const [store, setStore] = useState<ReplayStore | null>(null);
  const [showReply, setShowReply] = useState<Record<string, boolean>>({});
  const rec = useTimedRecording();
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    let alive = true;
    void getAccessStatus().then((s) => alive && setStatus(s));
    void loadReplayStore()
      .then((s) => alive && setStore(s))
      .catch(() => alive && setStore({ meta: {}, roleplays: [] }));
    return () => {
      alive = false;
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  function onRecorded(r: TimedResult) {
    if (!r.blob) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(r.blob);
    urlRef.current = url;
    setAudio({ blob: r.blob, url });
  }

  async function send() {
    setStage('loading');
    setError(null);
    const r = await requestReplay({ text, blob: audio?.blob ?? null });
    if (typeof r === 'string') {
      setError(r);
      setStage('error');
      return;
    }
    setSuggestion(r);
    setDrafts(r.chunks.map((c) => ({ ...c, keep: true })));
    setStage('review');
  }

  function edit(i: number, patch: Partial<Draft>) {
    setDrafts((d) => d.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  }

  async function save() {
    if (!suggestion) return;
    const now = Date.now();
    const kept = drafts.filter((d) => d.keep && d.de.trim() && d.tr.trim() && d.situation.trim());
    const cards = kept.map((d) => replayCard(d.situation, d.de, now));
    const base = store ?? (await loadReplayStore());
    const next: ReplayStore = {
      meta: { ...base.meta },
      roleplays: suggestion.roleplay
        ? [{ id: `rpl-${now}`, createdAt: now, summaryTr: suggestion.summaryTr, ...suggestion.roleplay }, ...base.roleplays]
        : base.roleplays,
    };
    kept.forEach((d, i) => {
      next.meta[cards[i].id] = { tr: d.tr.trim(), ...(d.focus ? { focus: d.focus } : {}) };
    });
    await upsertCards(cards);
    await saveReplayStore(next);
    triggerSync();
    markActive();
    addXp(5 + cards.length * 2);
    setStore(next);
    setStage('saved');
  }

  function reset() {
    setText('');
    setAudio(null);
    setSuggestion(null);
    setDrafts([]);
    setStage('input');
  }

  if (status === undefined) return <div className="px-4 pt-2">{header}</div>;
  if (!status || !status.configured || !status.aiConfigured || !status.authorized) {
    return (
      <div className="px-4 pt-2">
        {header}
        <EmptyState
          icon="🔑"
          title={tt('rep.needAi')}
          desc={
            !status
              ? aiErrorText('offline')
              : status.disabled
                ? aiDisabledText()
                : !status.configured || !status.aiConfigured
                  ? aiErrorText('not-configured')
                  : aiErrorText('unauthorized')
          }
        />
      </div>
    );
  }

  const recording = rec.status === 'recording';

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      {header}

      {(stage === 'input' || stage === 'error') && (
        <Card className="space-y-3 overflow-hidden">
          {cam && <SceneImage src={PORTRAITS.terrassePasta} className="photo-tile-static -mx-4 -mt-4 h-48" imgClassName={PORTRAIT_BANNER_FOCUS.terrassePasta} />}
          <p className="text-sm text-muted">
            {tt('rep.intro')}
          </p>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold">{tt('rep.write')}</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              maxLength={2000}
              className="w-full rounded-xl border border-border bg-surface p-2"
              placeholder={tt('rep.ph')}
            />
          </label>
          <div className="space-y-2">
            <p className="text-sm font-semibold">{tt('rep.orTell', { n: REPLAY_RECORD_SECONDS })}</p>
            {rec.status === 'idle' && (
              <Button variant="secondary" full onClick={() => void rec.start(REPLAY_RECORD_SECONDS, onRecorded)}>
                <Mic size={16} className="mr-2" /> {audio ? tt('rep.rerecord') : tt('rep.record')}
              </Button>
            )}
            {rec.status === 'calibrating' && (
              <Button variant="secondary" full disabled>
                {tt('rfx.ready')}
              </Button>
            )}
            {recording && (
              <Button variant="secondary" full onClick={() => void rec.stop().then(onRecorded)}>
                <Square size={14} className="mr-2" /> {tt('rfx.doneBtn')}
              </Button>
            )}
            {rec.micError && <p className="text-xs text-muted">{tt('rep.micErr')}</p>}
            {audio && !recording && <audio controls src={audio.url} className="w-full" />}
          </div>
          {stage === 'error' && error && (
            <p className="flex items-start gap-2 text-sm text-danger" role="alert">
              <AlertCircle size={16} className="mt-0.5 shrink-0" /> {aiErrorText(error)}
            </p>
          )}
          <Button full size="lg" disabled={recording || (!text.trim() && !audio)} onClick={() => void send()}>
            {tt('rep.ask')}
          </Button>
          <p className="text-[11px] text-muted">{tt('rep.privacy')}</p>
        </Card>
      )}

      {stage === 'loading' && <p className="text-sm text-muted" aria-live="polite">{tt('rep.thinking')}</p>}

      {stage === 'review' && suggestion && (
        <>
          <Card className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('rep.event')}</p>
            <p className="text-sm">{suggestion.summaryTr}</p>
          </Card>
          <p className="text-sm font-semibold">{tt('rep.check')}</p>
          <ul className="space-y-2">
            {drafts.map((d, i) => (
              <li key={i}>
                <Card className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <input type="checkbox" checked={d.keep} onChange={(e) => edit(i, { keep: e.target.checked })} />
                    {tt('rep.add')}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {d.fn && <Chip>{FUNCTION_LABELS[d.fn].de}</Chip>}
                    <Chip>{REGISTER_LABELS[d.register]}</Chip>
                  </div>
                  <label className="block text-xs">
                    <span className="text-muted">{tt('rep.sit')}</span>
                    <input value={d.situation} onChange={(e) => edit(i, { situation: e.target.value })} className="mt-0.5 w-full rounded-lg border border-border bg-surface p-1.5 text-sm" />
                  </label>
                  <label className="block text-xs">
                    <span className="text-muted">{tt('rep.de')}</span>
                    <div className="flex items-center gap-1">
                      <input
                        lang="de"
                        value={d.de}
                        onChange={(e) => edit(i, { de: e.target.value })}
                        className="mt-0.5 w-full rounded-lg border border-border bg-surface p-1.5 text-sm font-semibold"
                      />
                      <SpeakButton text={d.de} size={18} />
                    </div>
                  </label>
                  <label className="block text-xs">
                    <span className="text-muted">{tt('rep.tr')}</span>
                    <input value={d.tr} onChange={(e) => edit(i, { tr: e.target.value })} className="mt-0.5 w-full rounded-lg border border-border bg-surface p-1.5 text-sm" />
                  </label>
                  {d.focus && <p className="text-xs text-muted">{tt('rep.note', { s: d.focus })}</p>}
                </Card>
              </li>
            ))}
          </ul>
          {suggestion.roleplay && (
            <Card className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('rep.roleplay')}</p>
              <p className="text-sm">{suggestion.roleplay.goalTr}</p>
            </Card>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={reset}>
              {tt('priv.cancel')}
            </Button>
            <Button onClick={() => void save()}>{tt('rep.confirm')}</Button>
          </div>
        </>
      )}

      {stage === 'saved' && (
        <Card className="space-y-2 text-center">
          <p className="text-lg font-bold">{tt('rep.saved')}</p>
          <p className="text-sm text-muted">{tt('rep.savedDesc')}</p>
          <Button full onClick={reset}>
            {tt('exp.newTask')}
          </Button>
        </Card>
      )}

      {store && store.roleplays.length > 0 && (stage === 'input' || stage === 'saved' || stage === 'error') && (
        <section className="space-y-2" aria-labelledby="replay-roleplays">
          <h2 id="replay-roleplays" className="text-sm font-bold uppercase tracking-wide text-muted">
            {tt('rep.roleplays')}
          </h2>
          {store.roleplays.slice(0, 5).map((r) => (
            <Card key={r.id} className="space-y-2">
              <p className="text-xs text-muted">{r.summaryTr}</p>
              <p className="text-sm">{r.goalTr}</p>
              <div className="flex items-start gap-2">
                <p className="flex-1 font-semibold" lang="de">
                  Gast: „{r.guestLineDe}"
                </p>
                <SpeakButton text={r.guestLineDe} size={20} />
              </div>
              <p className="text-xs text-muted">{r.guestLineTr}</p>
              {showReply[r.id] ? (
                <div className="rounded-lg bg-primary-soft p-2">
                  <div className="flex items-start gap-2">
                    <p className="flex-1 text-sm font-bold" lang="de">
                      {r.modelReplyDe}
                    </p>
                    <SpeakButton text={r.modelReplyDe} size={18} />
                  </div>
                  <p className="text-xs text-muted">{r.modelReplyTr}</p>
                </div>
              ) : (
                <Button variant="secondary" full onClick={() => setShowReply((m) => ({ ...m, [r.id]: true }))}>
                  {tt('rep.replyFirst')}
                </Button>
              )}
            </Card>
          ))}
        </section>
      )}
    </div>
  );
}
