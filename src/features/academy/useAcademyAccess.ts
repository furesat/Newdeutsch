import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { checkAccess, type AcademyAccess } from '@/academy/access';

/** null = still checking. Only signed-in accounts are asked; guests and local mode never see the academy. */
export function useAcademyAccess(): AcademyAccess | null {
  const auth = useAuth();
  const uid = auth.status === 'signedIn' ? auth.userId : undefined;
  const [access, setAccess] = useState<AcademyAccess | null>(null);
  useEffect(() => {
    if (!uid) {
      setAccess(auth.status === 'loading' ? null : { member: false, aiConfigured: false });
      return;
    }
    let alive = true;
    setAccess(null);
    void checkAccess(uid).then((a) => alive && setAccess(a));
    return () => {
      alive = false;
    };
  }, [uid, auth.status]);
  return access;
}
