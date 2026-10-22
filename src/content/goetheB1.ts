import type { B1Test } from './goetheB1Build';
import { B1_TEST_01 } from './goetheB1Test01';
import { B1_TEST_02 } from './goetheB1Test02';
import { B1_TEST_03 } from './goetheB1Test03';
import { B1_TEST_04 } from './goetheB1Test04';

export * from './goetheB1Build';

export const GOETHE_B1_TESTS: B1Test[] = [B1_TEST_01, B1_TEST_02, B1_TEST_03, B1_TEST_04];
export const goetheB1Test = (id: string) => GOETHE_B1_TESTS.find((t) => t.id === id);
