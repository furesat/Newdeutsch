import { useEffect, useState } from 'react';
import { EVIDENCE_EVENT, loadEvidence } from '@/lib/db';
import { emptyEvidenceStore, type EvidenceStore } from '@/lib/evidence';
import { useStore } from '@/store/useStore';

const EMPTY = emptyEvidenceStore();

/** Aktif profilin öğrenme kanıtları; yeni cevap kaydedilince yeniden okunur. */
export function useEvidenceStore(): EvidenceStore {
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [store, setStore] = useState<EvidenceStore>(EMPTY);
  useEffect(() => {
    let alive = true;
    const load = () =>
      void loadEvidence(profileId)
        .then((s) => alive && setStore(s))
        .catch(() => {});
    load();
    window.addEventListener(EVIDENCE_EVENT, load);
    return () => {
      alive = false;
      window.removeEventListener(EVIDENCE_EVENT, load);
    };
  }, [profileId]);
  return store;
}
