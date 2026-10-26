// Teacher review (audit §10.3 item 5): course notes must not state changing fees, legal
// deadlines or exam rules as fixed facts. They name the place to check instead.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { TYPED_COURSES } from '@/content/course';

const text = JSON.stringify(TYPED_COURSES) + readFileSync('public/c1/modules.md', 'utf8');

describe('course fact claims', () => {
  it.each([
    ['a fixed Meldezettel deadline', /3 iş günü|üç gün içinde ikamet/],
    ['a promise about exam scoring', /puan kaybettirmez/],
    ['the outdated Vienna 365-euro ticket', /365-Euro/],
    ['a fixed university fee', /Studienbeitrag\*\* \(~?€/],
    ['an "ÖIF A1" exam for residence/citizenship', /ÖIF A1/],
  ])('has no %s', (_name, pattern) => {
    expect(text).not.toMatch(pattern);
  });

  it('A1 notes point to official pages for registration, fees and the ÖIF exam', () => {
    const notes = (id: string) => JSON.stringify(TYPED_COURSES[0].modules.find((m) => m.id === id));
    expect(notes('m02')).toContain('oesterreich.gv.at → Meldezettel');
    expect(notes('m07')).toContain('oesterreich.gv.at → Meldezettel');
    expect(notes('m10')).toContain('üniversitenin resmî sayfasını kontrol et');
    expect(notes('m14')).toContain('ÖIF sayfasını ve dosyana bakan kurumu kontrol et');
  });
});
