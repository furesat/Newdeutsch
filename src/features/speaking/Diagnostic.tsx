// Speaking Diagnostic ekranı: sıradaki parçayı tanıtır, SessionPlayer ile çalıştırır,
// bitince parçayı işaretler. Sonuç = ana ekrandaki 8 beceri profili (tek CEFR etiketi yok).
import { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { loadLabModel, saveLabModel } from '@/lib/db';
import { DIAGNOSTIC_PARTS, diagnosticMinutes } from '@/lib/labDiagnostic';
import { markDiagnosticPart } from '@/lib/labModel';
import { Button, Card } from '@/components/ui/primitives';
import { SessionPlayer } from './SessionPlayer';
import { SubHeader } from './drills';
import { useT, type MessageKey } from '@/i18n';

export function DiagnosticSession({ part, onExit }: { part: number; onExit: () => void }) {
  const { t } = useT();
  const [running, setRunning] = useState(false);
  const pi = Math.min(part, DIAGNOSTIC_PARTS.length - 1);
  const p = DIAGNOSTIC_PARTS[pi];
  const title = t(`lab.diag.${pi}` as MessageKey);

  if (running) {
    return (
      <SessionPlayer
        plan={p.plan}
        title={title}
        onExit={onExit}
        onComplete={async () => {
          const m = await loadLabModel();
          await saveLabModel(markDiagnosticPart(m, part));
        }}
      />
    );
  }

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      <SubHeader title={t('lab.diag')} subtitle={`${Math.min(part, 2) + 1} / ${DIAGNOSTIC_PARTS.length} · ~${t('lab.min', { n: diagnosticMinutes(p) })}`} onBack={onExit} />
      <Card className="space-y-2">
        <p className="flex items-center gap-2 text-lg font-bold">
          <ClipboardCheck size={20} className="text-primary" /> {title}
        </p>
        <p className="text-sm text-muted">{t(`diag.desc.${pi}` as MessageKey)}</p>
        <p className="text-xs text-muted">{t('diag.measured', { list: p.skills.map((s) => t(`skill.${s}` as MessageKey)).join(' · ') })}</p>
      </Card>
      <Card className="space-y-1 text-xs text-muted">
        <p>{t('diag.notExam')}</p>
        <p>{t('diag.quiet')}</p>
      </Card>
      <Button full size="lg" onClick={() => setRunning(true)}>
        {t('lab.start')}
      </Button>
    </div>
  );
}
