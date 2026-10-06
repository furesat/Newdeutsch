import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { useT } from '@/i18n';
import { PageHeader } from '@/components/Layout';
import { Button } from '@/components/ui/primitives';
import { saveJourney } from '@/lib/db';
import { useStore } from '@/store/useStore';
import { JourneySetup } from '@/features/journey/JourneySetup';
import { DeinWeg } from '@/features/journey/DeinWeg';
import { useJourney } from '@/features/journey/useJourney';

// /path — "Dein Weg": yolculuk özeti; kurulmamışsa ya da ?edit=1 ise kurulum adımları. noindex.
export default function Path() {
  const { t } = useT();
  const journey = useJourney();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [params, setParams] = useSearchParams();
  const [saving, setSaving] = useState(false);
  const editing = params.get('edit') === '1' || !!journey?.needsSetup;

  return (
    <div className="space-y-4">
      <PageHeader title={t('jr.title')} />
      {!journey ? null : editing ? (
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
          <Button variant="secondary" full onClick={() => setParams({ edit: '1' })}>
            <Pencil size={16} aria-hidden /> {t('jr.edit')}
          </Button>
        </>
      )}
    </div>
  );
}
