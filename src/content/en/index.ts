import type { Course } from '@/types/content';
import { enM00 } from './m00';
import { enM01 } from './m01';
import { enM02 } from './m02';
import { enM03 } from './m03';
import { enM04 } from './m04';
import { enM05 } from './m05';
import { enM06 } from './m06';
import { enM07 } from './m07';
import { enM08 } from './m08';
import { enM09 } from './m09';
import { enM10 } from './m10';
import { enM11 } from './m11';
import { enM12 } from './m12';
import { enM13 } from './m13';
import { enM14 } from './m14';

// English-medium A1 course — written for English speakers, not translated from the Turkish course.
// Module ids en-mNN; `tr` fields carry the English meaning (Course.lang = 'en').
export const COURSE_EN_A1: Course = {
  id: 'a1-en',
  level: 'A1',
  lang: 'en',
  title: 'Deutsch da! A1 (English)',
  modules: [enM00, enM01, enM02, enM03, enM04, enM05, enM06, enM07, enM08, enM09, enM10, enM11, enM12, enM13, enM14],
};
