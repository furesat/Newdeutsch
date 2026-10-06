// AI geri bildirimi (SPEAKING_LAB_SPEC §6): görev bittikten sonra, tek ana hata.
// Sıra: hatalı parça + ipucu → önce sen yeniden kur (prompt) → doğru biçim (recast) →
// daha doğal ifade → bir kez sesli söyle → düzeltme tekrar kartına girer.
import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Sparkles } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { deleteCard, hasCard, loadLabModel, saveLabModel, upsertCards } from '@/lib/db';
import { forgetErrors, recordErrors } from '@/lib/labModel';
import { aiErrorText, errorTagLabel, getAccessStatus, requestFeedback, requestTranscriptFeedback, type AccessStatus, type AiError } from '@/lib/labAi';
import { type ErrorTag, type FeedbackTask, type LabFeedback } from '@/lib/labFeedback';
import { fixCard } from '@/lib/speaking';
import { triggerSync } from '@/lib/sync';
import { Button, Card, Chip } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PRACTICE_COPY as copy } from '@/content/speaking/practiceCopy';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

type Stage = 'idle' | 'loading' | 'prompt' | 'reveal' | 'none' | 'error' | 'rejected';

export function AiFeedback({
  blob,
  transcript,
  task,
  onCovered,
  onTranscript,
}: {
  /** Ses kaydı ya da (canlı konuşma için) metin dökümü. */
  blob?: Blob;
  transcript?: string;
  task: FeedbackTask;
  /** AI'nin kapsandı dediği noktalar (öz değerlendirmeye öneri). */
  onCovered?: (indexes: number[]) => void;
  onTranscript?: (text: string) => void;
}) {
  const profileId = useStore((s) => s.settings.activeProfileId);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const [status, setStatus] = useState<AccessStatus | null | undefined>(undefined);
  const [stage, setStage] = useState<Stage>('idle');
  const [fb, setFb] = useState<LabFeedback | null>(null);
  const [error, setError] = useState<AiError | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  // "Bu düzeltme yanlış" geri alımı için: modele yazılan etiketler ve bu geri bildirimle yeni eklenen kart.
  const [recorded, setRecorded] = useState<ErrorTag[]>([]);
  const [addedCardId, setAddedCardId] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    void getAccessStatus().then((s) => alive && setStatus(s));
    return () => {
      alive = false;
    };
  }, []);

  // Sunucuya ulaşılamıyorsa ya da AI ayarlı değilse bileşen görünmez (yerel egzersiz bozulmaz).
  if (!status || !status.configured || !status.aiConfigured) return null;

  async function ask() {
    setStage('loading');
    setError(null);
    const r = blob ? await requestFeedback(blob, task) : await requestTranscriptFeedback(transcript ?? '', task);
    if (!alive.current || useStore.getState().settings.activeProfileId !== profileId) return;
    if (typeof r === 'string') {
      setError(r);
      setStage('error');
      return;
    }
    setFb(r);
    if (r.transcript) onTranscript?.(r.transcript);
    // Hata etiketleri kişisel profile işlenir (sık hatalara göre kalıp seçimi için).
    const tags = [...(r.mainError ? [r.mainError.tag] : []), ...r.secondary.map((x) => x.tag)];
    if (tags.length && r.confident) {
      setRecorded(tags);
      void loadLabModel(profileId)
        .then((m) => saveLabModel(recordErrors(m, tags), profileId))
        .catch(() => {});
    }
    if (r.coveredPoints.length) onCovered?.(r.coveredPoints);
    setStage(r.mainError ? 'prompt' : 'none');
  }

  function reveal() {
    setStage('reveal');
    if (fb?.mainError) {
      const card = { ...fixCard(fb.mainError.excerpt, fb.mainError.correction), profileId };
      void hasCard(card.id)
        .then(async (existed) => {
          if (!alive.current || useStore.getState().settings.activeProfileId !== profileId) return;
          await upsertCards([card]);
          if (!existed) setAddedCardId(card.id);
          triggerSync();
        })
        .catch(() => {});
    }
  }

  /** AI yanlış düzelttiyse: hata sayımı geri alınır, bu geri bildirimin eklediği kart silinir. */
  function reject() {
    setStage('rejected');
    const tags = recorded;
    const cardId = addedCardId;
    setRecorded([]);
    setAddedCardId(null);
    void (async () => {
      if (tags.length) await saveLabModel(forgetErrors(await loadLabModel(profileId), tags), profileId);
      if (cardId && useStore.getState().settings.activeProfileId === profileId) await deleteCard(cardId);
      triggerSync();
    })().catch(() => {});
  }

  if (!status.authorized) {
    return <p className="text-xs text-muted">{aiErrorText('unauthorized')}</p>;
  }

  return (
    <div className="space-y-2">
      {stage === 'idle' && (
        <Button variant="secondary" full onClick={() => void ask()}>
          <Sparkles size={16} className="mr-2" /> {tt('fb.ask')}
        </Button>
      )}
      {stage === 'idle' && (
        <p className="text-[11px] text-muted">{blob ? tt('fb.sendRec') : tt('fb.sendTr')}</p>
      )}
      {stage === 'loading' && <p className="text-sm text-muted" aria-live="polite">{tt('fb.listening')}</p>}
      {stage === 'error' && error && (
        <p className="flex items-start gap-2 text-sm text-danger" role="alert">
          <AlertCircle size={16} className="mt-0.5 shrink-0" /> {aiErrorText(error)}
        </p>
      )}

      {stage === 'rejected' && (
        <p className="text-sm text-muted" role="status">
          {tt('fb.rejected')}
        </p>
      )}

      {fb && (stage === 'prompt' || stage === 'reveal' || stage === 'none') && (
        <Card className="space-y-2 border-info/40">
          {!fb.confident && <p className="text-xs text-muted">{tt('fb.unsure')}</p>}
          {stage === 'none' && <p className="text-sm font-semibold text-teal">{fb.confident ? copy.aiNoError[getLang()] : copy.aiUncertain[getLang()]}</p>}
          {fb.mainError && (
            <>
              <div className="flex flex-wrap gap-1.5">
                <Chip>{errorTagLabel(fb.mainError.tag)}</Chip>
                {fb.mainError.severity === 'critical' && <Chip className="bg-danger/15 text-danger">{tt('fb.critical')}</Chip>}
              </div>
              <p className="text-sm">
                <span className="text-muted">{tt('fb.said')}</span>
                <span className="font-semibold" lang="de">„{fb.mainError.excerpt}"</span>
              </p>
              <p className="text-sm font-bold" lang="de">
                {fb.mainError.promptDe}
              </p>
              <p className="text-xs text-muted">{fb.mainError.hintTr}</p>
            </>
          )}
          {stage === 'prompt' && (
            <Button full onClick={reveal}>
              {tt('fb.reveal')}
            </Button>
          )}
          {stage === 'reveal' && fb.mainError && (
            <div className="space-y-1 rounded-lg bg-primary-soft p-2">
              <div className="flex items-start gap-2">
                <p className="flex-1 font-bold" lang="de">
                  {fb.mainError.correction}
                </p>
                <SpeakButton text={fb.mainError.correction} size={20} />
              </div>
              <p className="text-xs text-muted">{tt('fb.sayOnce')}</p>
            </div>
          )}
          {(stage === 'reveal' || stage === 'none') && (
            <>
              {fb.naturalAlternative && (
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-muted">{tt('fb.natural')}</p>
                  <div className="flex items-start gap-2">
                    <p className="flex-1 text-sm font-semibold" lang="de">
                      {fb.naturalAlternative.de}
                    </p>
                    <SpeakButton text={fb.naturalAlternative.de} size={18} />
                  </div>
                  <p className="text-xs text-muted">{fb.naturalAlternative.tr}</p>
                </div>
              )}
              {fb.secondary.length > 0 && (
                <ul className="space-y-0.5 text-xs">
                  {fb.secondary.map((s) => (
                    <li key={s.excerpt}>
                      <span lang="de">„{s.excerpt}"</span> → <span lang="de" className="font-semibold">„{s.correction}"</span>{' '}
                      <span className="text-muted">({errorTagLabel(s.tag)})</span>
                    </li>
                  ))}
                </ul>
              )}
              <button type="button" className="text-xs font-semibold text-primary" onClick={() => setShowTranscript((v) => !v)} aria-expanded={showTranscript}>
                {showTranscript ? tt('fb.hideTr') : tt('fb.showTr')}
              </button>
              {showTranscript && (
                <p className="rounded-lg bg-surface-2 p-2 text-xs" lang="de">
                  {fb.transcript}
                </p>
              )}
            </>
          )}
          {fb.mainError && (stage === 'prompt' || stage === 'reveal') && (
            <button type="button" className="block text-xs font-semibold text-muted underline" onClick={reject}>
              {tt('fb.wrong')}
            </button>
          )}
        </Card>
      )}
    </div>
  );
}

