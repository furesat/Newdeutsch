import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Pencil } from 'lucide-react';
import { useT } from '@/i18n';
import { PageHeader } from '@/components/Layout';
import { Button } from '@/components/ui/primitives';
import { loadPlacement, saveJourney, savePlacement } from '@/lib/db';
import { Placement } from '@/features/journey/Placement';
import type { PlacementResult } from '@/lib/placement';
import { Card } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { JourneySetup } from '@/features/journey/JourneySetup';
import { DeinWeg } from '@/features/journey/DeinWeg';
import { Appointments } from '@/features/journey/Appointments';
import { useJourney } from '@/features/journey/useJourney';

// /path — "Dein Weg": yolculuk özeti; kurulmamışsa ya da ?edit=1 ise kurulum adımları. noindex.
export default function Path() {
  const { t } = useT();
  const journey = useJourney();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [params, setParams] = useSearchParams();
  const [saving, setSaving] = useState(false);
  const editing = params.get('edit') === '1' || !!journey?.needsSetup;
  const checking = params.get('check') === '1';
  const setSettings = useStore((s) => s.setSettings);
  const [lastCheck, setLastCheck] = useState<PlacementResult | null>(null);
  useEffect(() => {
    let alive = true;
    void loadPlacement(profileId).then((r) => alive && setLastCheck(r)).catch(() => {});
    return () => {
      alive = false;
    };
  }, [profileId, checking]);

  async function applyPlacement(r: PlacementResult) {
    if (journey) await saveJourney({ ...journey, currentLevel: r.overall, levelUnsure: undefined }, profileId);
    setSettings({ level: r.course });
    setParams({}, { replace: true });
  }

  return (
    <div className="space-y-4">
      <PageHeader title={t('jr.title')} />
      {!journey ? null : checking ? (
        <Placement
          onResult={(r) => {
            setLastCheck(r);
            void savePlacement(r, profileId).catch(() => {});
          }}
          onApply={(r) => void applyPlacement(r)}
          onClose={() => setParams({}, { replace: true })}
        />
      ) : editing ? (
        <JourneySetup
          key={`${profileId}-${journey.updatedAt}`}
          initial={journey}
          onDone={async (j) => {
            if (saving) return;
            setSaving(true);
            await saveJourney(j, profileId);
            setSaving(false);
            setParams({}, { replace: true });
          }}
        />
      ) : (
        <>
          <DeinWeg journey={journey} />
          <Appointments journey={journey} profileId={profileId} />
          <Card className="space-y-2">
            <h2 className="flex items-center gap-2 font-bold">
              <Compass size={18} aria-hidden /> {t('pl.cardTitle')}
            </h2>
            <p className="text-sm text-muted">{t('pl.cardText')}</p>
            {lastCheck && <p className="text-xs text-muted">{t('pl.last', { l: lastCheck.overall === 'A0' ? t('pl.beginner') : lastCheck.overall })}</p>}
            <Button variant={journey.levelUnsure ? 'primary' : 'secondary'} full onClick={() => setParams({ check: '1' })}>
              {t('pl.cardOpen')}
            </Button>
          </Card>
          <Button variant="secondary" full onClick={() => setParams({ edit: '1' })}>
            <Pencil size={16} aria-hidden /> {t('jr.edit')}
          </Button>
        </>
      )}
    </div>
  );
}
