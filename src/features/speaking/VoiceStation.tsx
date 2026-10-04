// Kayıt istasyonu: iş arkadaşları Konuşmacı kulağı cümlelerini kendi sesleriyle okur (gerçek lehçe).
// Sesler yalnızca bu cihazda kalır (yedeğe/buluta girmez); kaydetmeden önce kişinin izni işaretlenir.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Mic, Play, Square, Trash2 } from 'lucide-react';
import { ACCENTS, ALL_EAR_LINES } from '@/lib/earTrainer';
import { addVoice, deleteAllVoices, deleteVoice, listVoices } from '@/lib/db';
import { Recording, recorderSupported } from '@/lib/recorder';
import type { SpeakerAccent } from '@/lib/speakerPool';
import type { HumanVoice } from '@/types/lab';
import { Button, Card } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { useT, type MessageKey } from '@/i18n';

const MAX_MS = 20_000;

export function VoiceStation({ header }: { header: React.ReactNode }) {
  const { t } = useT();
  const [voices, setVoices] = useState<HumanVoice[] | null>(null);
  const [lineIdx, setLineIdx] = useState(0);
  const [speaker, setSpeaker] = useState('');
  const [accent, setAccent] = useState<SpeakerAccent>('de-AT');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'recording' | 'review' | 'error'>('idle');
  const [take, setTake] = useState<{ blob: Blob; url: string; ms: number } | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);
  const rec = useRef<{ r: Recording; stream: MediaStream; start: number; timer: number } | null>(null);
  const playing = useRef<HTMLAudioElement | null>(null);

  // Henüz kaydı olmayan cümleler önce.
  const lines = useMemo(() => {
    const done = new Set((voices ?? []).map((v) => v.lineId));
    return [...ALL_EAR_LINES].sort((a, b) => Number(done.has(a.id)) - Number(done.has(b.id)));
  }, [voices]);
  const line = lines[lineIdx % lines.length];

  const refresh = () => void listVoices().then(setVoices).catch(() => setVoices([]));
  useEffect(() => {
    refresh();
    return () => {
      stopTracks();
      playing.current?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => {
    if (take) URL.revokeObjectURL(take.url);
  }, [take]);

  function stopTracks() {
    if (rec.current) {
      clearTimeout(rec.current.timer);
      rec.current.stream.getTracks().forEach((tr) => tr.stop());
    }
  }

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const r = new Recording(stream);
      const timer = window.setTimeout(() => void stop(), MAX_MS);
      rec.current = { r, stream, start: Date.now(), timer };
      setState('recording');
    } catch {
      setState('error');
    }
  }

  async function stop() {
    const cur = rec.current;
    if (!cur) return;
    rec.current = null;
    clearTimeout(cur.timer);
    const blob = await cur.r.stop();
    cur.stream.getTracks().forEach((tr) => tr.stop());
    setTake({ blob, url: URL.createObjectURL(blob), ms: Date.now() - cur.start });
    setState('review');
  }

  function play(url: string, revoke = false) {
    playing.current?.pause();
    const a = new Audio(url);
    playing.current = a;
    if (revoke) a.onended = a.onerror = () => URL.revokeObjectURL(url);
    void a.play().catch(() => {});
  }

  async function save() {
    if (!take || !consent || !speaker.trim()) return;
    await addVoice({
      id: `voice-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      lineId: line.id,
      speaker: speaker.trim().slice(0, 40),
      accent,
      consent: true,
      createdAt: Date.now(),
      mimeType: take.blob.type,
      durationMs: take.ms,
      blob: take.blob,
    });
    setTake(null);
    setState('idle');
    setLineIdx(0);
    refresh();
  }

  const canRecord = recorderSupported() && !!speaker.trim() && consent;

  return (
    <div className="space-y-4 px-4 pb-28 pt-2">
      {header}
      <p className="text-sm text-muted">{t('vs.intro')}</p>

      <Card className="space-y-3">
        <label className="block text-sm font-semibold">
          {t('vs.speaker')}
          <input value={speaker} onChange={(e) => setSpeaker(e.target.value)} maxLength={40} placeholder={t('vs.speakerPh')} className="input mt-1" />
        </label>
        <fieldset>
          <legend className="mb-1 text-sm font-semibold">{t('vs.accent')}</legend>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={accent === a}
                onClick={() => setAccent(a)}
                className={cn('min-h-11 rounded-xl border px-3 text-sm font-semibold', accent === a ? 'border-primary bg-primary/10 text-primary' : 'border-border')}
              >
                {t(`accent.${a}` as MessageKey)}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="flex min-h-11 items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>{t('vs.consent')}</span>
        </label>
      </Card>

      {line && (
        <Card className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>{t('vs.readThis')}</span>
            <button type="button" className="min-h-11 px-2 font-semibold text-primary" onClick={() => setLineIdx((i) => i + 1)} disabled={state === 'recording'}>
              {t('vs.otherLine')}
            </button>
          </div>
          <p lang="de" className="text-xl font-bold leading-snug">
            {line.std ?? line.de}
          </p>
          {line.std && (
            <p lang="de" className="text-sm text-muted">
              {t('vs.dialectHint')} {line.de}
            </p>
          )}
          <p className="text-sm text-muted">{line.tr}</p>

          {state === 'error' && (
            <p role="alert" className="text-sm text-danger">
              {t('vs.micError')}
            </p>
          )}
          {!recorderSupported() && <p className="text-sm text-muted">{t('vs.noRecorder')}</p>}

          {state === 'recording' ? (
            <Button full size="lg" onClick={() => void stop()}>
              <Square size={18} className="mr-2" aria-hidden /> {t('vs.stop')}
            </Button>
          ) : state === 'review' && take ? (
            <div className="grid grid-cols-3 gap-2">
              <Button variant="secondary" onClick={() => play(take.url)}>
                <Play size={16} className="mr-1" aria-hidden /> {t('vs.listen')}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setTake(null);
                  setState('idle');
                }}
              >
                {t('vs.redo')}
              </Button>
              <Button onClick={() => void save()} disabled={!consent || !speaker.trim()}>
                {t('vs.save')}
              </Button>
            </div>
          ) : (
            <Button full size="lg" disabled={!canRecord} onClick={() => void start()}>
              <Mic size={18} className="mr-2" aria-hidden /> {t('vs.record')}
            </Button>
          )}
          {!canRecord && state === 'idle' && recorderSupported() && <p className="text-xs text-muted">{t('vs.needNameConsent')}</p>}
        </Card>
      )}

      <section aria-labelledby="vs-list" className="space-y-2">
        <h2 id="vs-list" className="flex items-center justify-between px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">
          <span>{t('vs.saved', { n: voices?.length ?? 0 })}</span>
          {!!voices?.length &&
            (confirmAll ? (
              <button
                type="button"
                className="normal-case tracking-normal text-danger"
                onClick={() => void deleteAllVoices().then(() => {
                  setConfirmAll(false);
                  refresh();
                })}
              >
                {t('vs.deleteAllConfirm')}
              </button>
            ) : (
              <button type="button" className="normal-case tracking-normal" onClick={() => setConfirmAll(true)}>
                {t('vs.deleteAll')}
              </button>
            ))}
        </h2>
        <ul className="space-y-2">
          {(voices ?? []).map((v) => {
            const l = ALL_EAR_LINES.find((x) => x.id === v.lineId);
            return (
              <li key={v.id}>
                <Card className="flex items-center gap-3 p-3">
                  <button type="button" aria-label={t('vs.listen')} className="rounded-full p-2 text-primary" onClick={() => play(URL.createObjectURL(v.blob), true)}>
                    <Play size={18} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold" lang="de">
                      {l?.std ?? l?.de ?? v.lineId}
                    </p>
                    <p className="text-xs text-muted">
                      {v.speaker} · {t(`accent.${v.accent}` as MessageKey)}
                    </p>
                  </div>
                  <button type="button" aria-label={t('vs.delete')} className="rounded-full p-2 text-muted hover:text-danger" onClick={() => void deleteVoice(v.id).then(refresh)}>
                    <Trash2 size={16} />
                  </button>
                </Card>
              </li>
            );
          })}
        </ul>
        <p className="px-1 text-xs text-muted">{t('vs.privacy')}</p>
      </section>
    </div>
  );
}
