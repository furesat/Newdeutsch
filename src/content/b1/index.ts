import type { Course } from '@/types/content';
import { b1m01 } from './m01';
import { b1m02 } from './m02';
import { b1m03 } from './m03';
import { b1m04 } from './m04';
import { b1m05 } from './m05';
import { b1m06 } from './m06';
import { b1m07 } from './m07';
import { b1m08 } from './m08';
import { b1m09 } from './m09';
import { b1m10 } from './m10';
import { b1m11 } from './m11';
import { b1m12 } from './m12';
import { b1m13 } from './m13';

// B1 kursu (13 modül tamam): modül planı docs/B1_COURSE_PLAN.md. Modül/ders id'leri b1- önekli (A1/A2 ile çakışmaz).
export const COURSE_B1: Course = {
  id: 'b1',
  level: 'B1',
  title: 'Deutsch da! B1',
  modules: [b1m01, b1m02, b1m03, b1m04, b1m05, b1m06, b1m07, b1m08, b1m09, b1m10, b1m11, b1m12, b1m13],
};
