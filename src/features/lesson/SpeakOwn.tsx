// Konuşma bloğu: "Şimdi sen" — öğrenci örnekleri tekrar etmenin ötesinde kendi cevabını söyler.
// Kayıt yalnızca bu sayfada (object URL) kalır; hiçbir yere gönderilmez, saklanmaz.
// Mikrofon yoksa ya da istemiyorsa yazarak cevaplar; konuşma becerisi o zaman "ölçülmedi" kalır.
import { useEffect, useId, useState } from 'react';
import { Mic, PencilLine, Square } from 'lucide-react';
import { micSupported } from '@/lib/vad';
import { recorderSupported } from '@/lib/recorder';
import { useTimedRecording } from '@/features/speaking/useTimedRecording';
import { recordSelfReport, useEvidenceSource } from '@/features/exercise/evidenceSource';
import { stopSpeaking } from '@/lib/tts';
import { Button } from '@/components/ui/primitives';
import { useT, type MessageKey } from '@/i18n';

const CHECKS: MessageKey[] = ['so.check.task', 'so.check.noModel', 'so.check.sentences', 'so.check.clear'];
const LIMIT_S = 90;

export function SpeakOwn({ speakKey, prompt }: { speakKey: string; prompt: string }) {
  const { t } = useT();
  const canRecord = micSupported() && recorderSupported();
  const [mode, setMode] = useState<'speak' | 'write'>(canRecord ? 'speak' : 'write');
  return (
    <section className="space-y-2 rounded-xl border border-border bg-surface p-3" aria-label={t('so.title')}>
      <p className="text-sm font-bold">{t('so.title')}</p>
      <p className="text-xs text-muted">{t('so.lead')}</p>
      {canRecord && (
        <div className="flex gap-2" role="group" aria-label={t('so.modeAria')}>
          {(['speak', 'write'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-[40px] flex-1 rounded-xl border px-3 text-sm font-semibold ${mode === m ? 'border-primary bg-primary-soft' : 'border-border'}`}
            >
              {m === 'speak' ? t('so.modeSpeak') : t('so.modeWrite')}
            </button>
          ))}
        </div>
      )}
      {mode === 'speak' ? <SpeakMode speakKey={speakKey} /> : <WriteMode speakKey={speakKey} prompt={prompt} />}
    </section>
  );
}

function SpeakMode({ speakKey }: { speakKey: string }) {
  const { t } = useT();
  const ctx = useEvidenceSource();
  const rec = useTimedRecording();
  const [clip, setClip] = useState<string | null>(null);
  const [checked, setChecked] = useState<number[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => () => {
    rec.release();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => {
    if (clip) URL.revokeObjectURL(clip);
  }, [clip]);

  const keep = (blob: Blob | null) => {
    if (!blob) return;
    setClip(URL.createObjectURL(blob));
    setSaved(false);
    setChecked([]);
  };
  const recording = rec.status !== 'idle';

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          onClick={async () => {
            if (recording) return keep((await rec.stop()).blob);
            stopSpeaking();
            void rec.start(LIMIT_S, (r) => keep(r.blob));
          }}
        >
          {recording ? <Square size={16} aria-hidden /> : <Mic size={16} aria-hidden />}
          {recording ? t('so.stop') : clip ? t('so.again') : t('so.record')}
        </Button>
        {rec.status === 'recording' && <span role="status" className="text-sm font-semibold text-danger">● {t('so.recording')}</span>}
      </div>
      {rec.micError && <p role="alert" className="text-sm text-muted">{t('so.micError')}</p>}
      {clip && !recording && (
        <>
          <audio controls src={clip} className="w-full" aria-label={t('so.myClip')} />
          {saved ? (
            <p className="text-xs text-teal">{t('so.saved')}</p>
          ) : (
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-semibold">{t('so.checkTitle')}</legend>
              {CHECKS.map((k, i) => (
                <label key={k} className="flex min-h-[40px] items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="h-5 w-5 shrink-0"
                    checked={checked.includes(i)}
                    onChange={(e) => setChecked((c) => (e.target.checked ? [...c, i] : c.filter((x) => x !== i)))}
                  />
                  {t(k)}
                </label>
              ))}
              <Button
                full
                onClick={() => {
                  if (ctx) recordSelfReport(ctx, `${speakKey}:spoken`, checked.length / CHECKS.length, 'spoken-production');
                  setSaved(true);
                }}
              >
                {t('so.saveCheck')}
              </Button>
            </fieldset>
          )}
        </>
      )}
      <p className="text-[11px] text-muted">{t('so.privacy')}</p>
    </div>
  );
}

function WriteMode({ speakKey, prompt }: { speakKey: string; prompt: string }) {
  const { t } = useT();
  const ctx = useEvidenceSource();
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  const id = useId();
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted">{t('so.notAssessed')}</p>
      <label htmlFor={id} className="flex items-center gap-1.5 text-xs font-semibold text-muted">
        <PencilLine size={14} aria-hidden /> {t('so.writeLabel')}
      </label>
      <textarea id={id} lang="de" rows={3} value={text} onChange={(e) => { setText(e.target.value); setSaved(false); }} placeholder={prompt} className="w-full rounded-xl border border-border bg-surface p-3 text-base" />
      {saved ? (
        <p className="text-xs text-teal">{t('so.saved')}</p>
      ) : (
        <Button
          full
          variant="secondary"
          disabled={!text.trim()}
          onClick={() => {
            if (ctx) recordSelfReport(ctx, `${speakKey}:written`, 1, 'writing');
            setSaved(true);
          }}
        >
          {t('so.saveWritten')}
        </Button>
      )}
    </div>
  );
}
