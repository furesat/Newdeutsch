import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { showEderPresentation } from '@/features/team/presentationRoute';

const visitor = { pathname: '/eder', search: '', hasInvite: false, hasAccess: false, hasMembership: false, pendingJoin: false, signedIn: false };
describe('Eder project presentation and protected routing', () => {
  it('shows a German overview to new visitors', () => {
    expect(showEderPresentation(visitor)).toBe(true);
    expect(showEderPresentation({ ...visitor, pathname: '/eder/' })).toBe(true);
  });
  it('keeps invitations, explicit entry, pending account setup and returning members in the original flow', () => {
    for (const flags of [{ hasInvite: true }, { search: '?learn=1' }, { pendingJoin: true }, { hasAccess: true }, { hasMembership: true }, { signedIn: true }]) {
      expect(showEderPresentation({ ...visitor, ...flags })).toBe(false);
    }
    expect(showEderPresentation({ ...visitor, search: '?info=1', hasInvite: true })).toBe(false);
    expect(showEderPresentation({ ...visitor, search: '?info=1&learn=1' })).toBe(false);
  });
  it('gives existing staff an explicit information page but never intercepts other staff routes', () => {
    expect(showEderPresentation({ ...visitor, signedIn: true, hasMembership: true, search: '?info=1' })).toBe(true);
    for (const pathname of ['/eder-collection', '/eder/lehrer', '/eder/bilder', '/eder/hoeren', '/eder/ort', '/lesson/de-eder-m00-l1']) {
      expect(showEderPresentation({ ...visitor, pathname, search: '?info=1' })).toBe(false);
    }
  });
  it('includes all fourteen desktop and mobile captures', () => {
    for (const name of ['lernplan','abteilungen','dialekt','lektion','bilder','bild-uebung','ort','oberflaeche','kurssprache','modultest','mobil-lernplan','mobil-lektion','mobil-bilder','mobil-sprachen']) {
      expect(existsSync('public/images/landing/eder/' + name + '.png')).toBe(true);
    }
  });
});
