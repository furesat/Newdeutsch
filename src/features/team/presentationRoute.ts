/** The presentation is informational only; it must never change staff access or membership. */
export function showEderPresentation({
  pathname, search, hasInvite, hasAccess, hasMembership, pendingJoin, signedIn,
}: {
  pathname: string; search: string; hasInvite: boolean; hasAccess: boolean;
  hasMembership: boolean; pendingJoin: boolean; signedIn: boolean;
}): boolean {
  if (pathname.replace(/\/$/, '') !== '/eder' || hasInvite) return false;
  const query = new URLSearchParams(search);
  if (query.get('learn') === '1') return false;
  if (query.get('info') === '1') return true;
  // Signed-in accounts may still need AccountProfileGate to restore their membership.
  return !signedIn && !hasAccess && !hasMembership && !pendingJoin;
}
