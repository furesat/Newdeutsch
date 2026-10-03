import { useEffect, useRef, useState } from 'react';
import { REAL_LIFE_SCENARIOS } from '@/content/speaking/realLife';
import { PRACTICE_COPY as copy } from '@/content/speaking/practiceCopy';
import { loadLabModel, saveLabTransfer } from '@/lib/db';
import type { LearnerModel } from '@/lib/labModel';
import { useStore } from '@/store/useStore';
import { Button, Card } from '@/components/ui/primitives';
import { useT } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { useCamUI } from '@/lib/camUI';
import { realLifeImage } from '@/lib/scenes';

export function TransferMission({ taskId }: { taskId?: string }) {
  const profileId = useStore((s) => s.settings.activeProfileId);
  const { lang } = useT();
  const cam = useCamUI();
  const activeProfile = useRef(profileId);
  activeProfile.current = profileId;
  const [loaded, setLoaded] = useState<{ profileId: string; mission: LearnerModel['transfer'] } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    setLoaded(null);
    setError(false);
    setSaving(false);
    void loadLabModel(profileId).then((m) => {
      if (alive) setLoaded({ profileId, mission: m.transfer });
    }).catch(() => { if (alive) setError(true); });
    return () => { alive = false; };
  }, [profileId]);

  const mission = loaded?.profileId === profileId ? loaded.mission : undefined;
  const scenario = REAL_LIFE_SCENARIOS.find((s) => s.id === (taskId ?? mission?.taskId));
  if (!scenario) return null;
  const selected = mission?.taskId === scenario.id;

  async function save(next: LearnerModel['transfer']) {
    if (saving) return;
    setSaving(true);
    setError(false);
    try {
      await saveLabTransfer(next, profileId);
      if (activeProfile.current === profileId) setLoaded({ profileId, mission: next });
    } catch { if (activeProfile.current === profileId) setError(true); }
    finally { if (activeProfile.current === profileId) setSaving(false); }
  }

  const img = cam ? realLifeImage(scenario.id, 'card') : undefined;
  return <Card className="space-y-3 overflow-hidden border-teal/40 text-left">
    {img && <SceneImage src={img} className="-mx-4 -mt-4 aspect-[2/1]" />}
    <h2 className="font-bold">{copy.plan[lang]}</h2>
    <p className="text-sm">{scenario.transfer.tr}</p>
    {selected ? <>
      <p className="text-sm text-muted" role="status">
        {mission?.outcome === 'used' ? copy.success[lang] : mission?.outcome === 'difficult' ? copy.retryMessage[lang] : copy.saved[lang]}
      </p>
      {!mission?.outcome && <div className="flex flex-wrap gap-2">
        <Button disabled={saving} onClick={() => void save({ ...mission!, outcome: 'used' })}>{copy.used[lang]}</Button>
        <Button variant="secondary" disabled={saving} onClick={() => void save({ ...mission!, outcome: 'difficult' })}>{copy.difficult[lang]}</Button>
      </div>}
      <Button variant="ghost" disabled={saving} onClick={() => void save(undefined)}>{copy.later[lang]}</Button>
    </> : <Button full disabled={saving} onClick={() => void save({ taskId: scenario.id, plannedAt: Date.now() })}>{copy.save[lang]}</Button>}
    {error && <p role="alert" className="text-sm text-danger">{copy.saveError[lang]}</p>}
  </Card>;
}
