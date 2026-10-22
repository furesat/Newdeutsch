import type { B1Test } from './goetheB1Build';
import { B1_TEST_01 } from './goetheB1Test01';
import { B1_TEST_02 } from './goetheB1Test02';
import { B1_TEST_03 } from './goetheB1Test03';
import { B1_TEST_04 } from './goetheB1Test04';
import { B1_TEST_05 } from './goetheB1Test05';
import { B1_TEST_06 } from './goetheB1Test06';
import { B1_TEST_07 } from './goetheB1Test07';
import { B1_TEST_08 } from './goetheB1Test08';
import { B1_TEST_09 } from './goetheB1Test09';
import { B1_TEST_10 } from './goetheB1Test10';
import { B1_TEST_11 } from './goetheB1Test11';
import { B1_TEST_12 } from './goetheB1Test12';
import { B1_TEST_13 } from './goetheB1Test13';
import { B1_TEST_14 } from './goetheB1Test14';
import { B1_TEST_15 } from './goetheB1Test15';
import { B1_TEST_16 } from './goetheB1Test16';
import { B1_TEST_17 } from './goetheB1Test17';
import { B1_TEST_18 } from './goetheB1Test18';
import { B1_TEST_19 } from './goetheB1Test19';
import { B1_TEST_20 } from './goetheB1Test20';

export * from './goetheB1Build';

export const GOETHE_B1_TESTS: B1Test[] = [B1_TEST_01, B1_TEST_02, B1_TEST_03, B1_TEST_04, B1_TEST_05, B1_TEST_06, B1_TEST_07, B1_TEST_08, B1_TEST_09, B1_TEST_10, B1_TEST_11, B1_TEST_12, B1_TEST_13, B1_TEST_14, B1_TEST_15, B1_TEST_16, B1_TEST_17, B1_TEST_18, B1_TEST_19, B1_TEST_20];
export const goetheB1Test = (id: string) => GOETHE_B1_TESTS.find((t) => t.id === id);
