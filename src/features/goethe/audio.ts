import { playSpeech } from '@/lib/speechPlayer';

export { waitAudio } from '@/lib/speechPlayer';

/** Goethe listening: German voice at normal speed, via the shared speech player. */
export function playGoethe(
  text: string,
  useAzure: boolean,
  signal: AbortSignal,
  onStart: () => void = () => {},
) {
  return playSpeech(text, { voice: 'de-DE-KatjaNeural', lang: 'de-DE', rate: 1, useAzure }, signal, onStart);
}
