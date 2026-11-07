// Mahalle görünümü seçiliyse diyalog, modülün binasının iç mekânında oynar (tembel yüklenir; liste görünümünde hiçbir şey).
import { lazy, Suspense, useState } from 'react';
import type { DialogueBlock } from '@/types/content';
import { readCurriculumView } from '@/lib/curriculumView';
import { BUILDING_SIGN, buildingKind } from '@/lib/brain/district';
import { dialogueSpeakerGender } from '@/content/speakerGenders';
import { useT } from '@/i18n';

const DialogueInterior = lazy(() => import('./DialogueInterior'));

export function InteriorSlot({ moduleId, block, active }: { moduleId?: string; block: DialogueBlock; active?: string }) {
  const { t } = useT();
  const [map] = useState(() => readCurriculumView() === 'map');
  const kind = moduleId ? buildingKind(moduleId) : undefined;
  if (!map || !kind) return null;
  const names = [...new Set(block.lines.map((l) => l.speaker))];
  const speakers = names.map((name) => ({ name, gender: dialogueSpeakerGender(name, block.lines) }));
  const label = t('interior.aria', { place: BUILDING_SIGN[kind], names: names.join(', ') });
  return (
    <Suspense fallback={null}>
      <DialogueInterior kind={kind} speakers={speakers} active={active ?? names[0]} label={label} />
    </Suspense>
  );
}
