// Kısa seviye kontrolü (audit P1-03): isteğe bağlı, ~5 dk, kolaydan zora. Sonuç bir tahmindir;
// öğrenci uygulayabilir ya da mevcut seviyesinde kalabilir. Konuşma/yazma bu kontrolde ölçülmez.
import { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { estimatePlacement, nextPlacementStep, placementBlock, type PlacementAnswer, type PlacementResult, type SkillEstimate } from '@/lib/placement';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { useT, type MessageKey } from '@/i18n';

export function Placement({ onApply, onClose, onResult }: { onApply: (r: PlacementResult) => void; onClose: () => void; onResult?: (r: PlacementResult) => void }) {
  const { t } = useT();
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<PlacementAnswer[]>([]);
  const step = useMemo(() => nextPlacementStep(answers), [answers]);
  const result = useMemo(() => (step.kind === 'done' ? estimatePlacement(answers) : null), [step, answers]);
  const [reported, setReported] = useState(false);
  if (result && !reported) {
    setReported(true);
    onResult?.(result);
  }

  if (!started)
    return (
      <Card className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Compass size={20} aria-hidden /> {t('pl.title')}
        </h2>
        <p className="text-sm">{t('pl.lead')}</p>
        <p className="text-xs text-muted">{t('pl.honest')}</p>
        <div className="flex gap-2">
          <Button onClick={() => setStarted(true)}>{t('pl.start')}</Button>
          <Button variant="secondary" onClick={onClose}>{t('pl.skip')}</Button>
        </div>
      </Card>
    );

  if (result) return <PlacementResultCard result={result} onApply={onApply} onClose={onClose} />;

  const level = step.kind === 'block' ? step.level : 'A1';
  const items = placementBlock(level);
  const inBlock = answers.filter((a) => a.level === level).length;
  const current = items[inBlock];
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>{t('pl.block', { l: level })}</span>
        <span>{t('pl.qn', { a: inBlock + 1, b: items.length })}</span>
      </div>
      <ProgressBar value={(inBlock / items.length) * 100} />
      <EvidenceSourceProvider value={{ source: 'placement', ref: 'placement', level }}>
        <ExerciseItemView
          key={current.id}
          item={current.item}
          onDone={(correct) => setAnswers((a) => [...a, { id: current.id, level: current.level, skill: current.skill, correct }])}
        />
      </EvidenceSourceProvider>
      <button type="button" onClick={onClose} className="text-xs font-semibold text-muted underline underline-offset-4">
        {t('pl.stop')}
      </button>
    </Card>
  );
}

const SKILL_KEYS: Record<keyof PlacementResult['bySkill'], MessageKey> = {
  grammar: 'pl.skill.grammar',
  reading: 'pl.skill.reading',
  listening: 'pl.skill.listening',
  speaking: 'pl.skill.speaking',
  writing: 'pl.skill.writing',
};

export function PlacementResultCard({ result, onApply, onClose }: { result: PlacementResult; onApply: (r: PlacementResult) => void; onClose: () => void }) {
  const { t } = useT();
  const label = (v: SkillEstimate) => (v === 'not-assessed' ? t('pl.notAssessed') : v === 'below-A1' ? t('pl.belowA1') : v);
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold">{t('pl.result', { l: result.overall === 'A0' ? t('pl.beginner') : result.overall })}</h2>
      <ul className="space-y-1 text-sm">
        {(Object.keys(SKILL_KEYS) as (keyof PlacementResult['bySkill'])[]).map((k) => (
          <li key={k}>
            {t(SKILL_KEYS[k])}: <strong>{label(result.bySkill[k])}</strong>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">{t('pl.honest')}</p>
      <div className="grid gap-2">
        <Button onClick={() => onApply(result)}>{t('pl.apply', { l: result.course })}</Button>
        <Button variant="secondary" onClick={onClose}>{t('pl.keep')}</Button>
      </div>
    </Card>
  );
}
