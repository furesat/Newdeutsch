import type { Course } from '@/types/content';
import { a2m01 } from './m01';
import { a2m02 } from './m02';
import { a2m03 } from './m03';
import { a2m04 } from './m04';
import { a2m05 } from './m05';
import { a2m06 } from './m06';
import { a2m07 } from './m07';
import { a2m08 } from './m08';
import { a2m09 } from './m09';
import { a2m10 } from './m10';
import { a2m11 } from './m11';
import { a2m12 } from './m12';
import { a2m13 } from './m13';

// A2 kursu (yapım aşamasında): modül planı docs/A2_COURSE_PLAN.md. Modül/ders id'leri a2- önekli (A1 ile çakışmaz).
export const COURSE_A2: Course = {
  id: 'a2',
  level: 'A2',
  title: 'Deutsch da! A2',
  modules: [a2m01, a2m02, a2m03, a2m04, a2m05, a2m06, a2m07, a2m08, a2m09, a2m10, a2m11, a2m12, a2m13],
};
