import { useLiveQuery } from 'dexie-react-hooks';
import { loadJourney } from '@/lib/db';
import { useStore } from '@/store/useStore';
import type { JourneyProfile } from '@/types/journey';

/** Aktif profilin yolculuğu (kayıt yoksa türetilmiş, needsSetup: true); yüklenirken undefined. */
export function useJourney(): JourneyProfile | undefined {
  const profileId = useStore((s) => s.settings.activeProfileId);
  return useLiveQuery(() => loadJourney(profileId), [profileId]);
}
