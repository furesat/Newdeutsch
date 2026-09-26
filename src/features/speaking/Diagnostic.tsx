// Speaking Diagnostic ekranı: sıradaki parçayı tanıtır, SessionPlayer ile çalıştırır,
// bitince parçayı işaretler. Sonuç = ana ekrandaki 8 beceri profili (tek CEFR etiketi yok).
import { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { loadLabModel, saveLabModel } from '@/lib/db';
import { DIAGNOSTIC_PARTS, diagnosticMinutes } from '@/lib/labDiagnostic';
import { SKILL_LABELS, markDiagnosticPart } from '@/lib/labModel';
import { Button, Card } from '@/components/ui/primitives';
import { SessionPlayer } from './SessionPlayer';
import { SubHeader } from './drills';

export function DiagnosticSession({ part, onExit }: { part: number; onExit: () => void }) {
  const [running, setRunning] = useState(false);
  const p = DIAGNOSTIC_PARTS[Math.min(part, DIAGNOSTIC_PARTS.length - 1)];

  if (running) {
    return (
      <SessionPlayer
        plan={p.plan}
        title={p.title}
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
      <SubHeader title="Başlangıç ölçümü" subtitle={`${Math.min(part, 2) + 1} / ${DIAGNOSTIC_PARTS.length} · ~${diagnosticMinutes(p)} dk`} onBack={onExit} />
      <Card className="space-y-2">
        <p className="flex items-center gap-2 text-lg font-bold">
          <ClipboardCheck size={20} className="text-primary" /> {p.title}
        </p>
        <p className="text-sm text-muted">{p.descTr}</p>
        <p className="text-xs text-muted">Ölçülen: {p.skills.map((s) => SKILL_LABELS[s]).join(' · ')}</p>
      </Card>
      <Card className="space-y-1 text-xs text-muted">
        <p>Bu bir sınav değil: sonuç tek bir "B2/C1" etiketi değil, 8 becerilik kişisel profil. Oturumlar en zayıf becerine göre seçilir.</p>
        <p>Sessiz bir yerde yap; Parça 2 için kulaklık daha iyi.</p>
      </Card>
      <Button full size="lg" onClick={() => setRunning(true)}>
        Başla
      </Button>
    </div>
  );
}
