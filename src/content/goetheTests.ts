/** All original Goethe A1 mock tests (same format, different content). */
import { listenTrack, TEST_01, type GoetheTest } from './goetheA1';
import { TEST_02 } from './goetheA1Test02';

export const GOETHE_TESTS: GoetheTest[] = [TEST_01, TEST_02];

/** Unknown / missing id (older drafts) → test 1. */
export function goetheTest(id?: string): GoetheTest {
  return GOETHE_TESTS.find((t) => t.id === id) ?? TEST_01;
}

const tracks = new Map<string, ReturnType<typeof listenTrack>>();
export function goetheTrack(test: GoetheTest) {
  let track = tracks.get(test.id);
  if (!track) tracks.set(test.id, (track = listenTrack(test.hearing)));
  return track;
}
