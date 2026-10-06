import { playSpeech } from '@/lib/speechPlayer';
import { textGender } from '@/content/speakerGenders';

export { waitAudio } from '@/lib/speechPlayer';

/** Goethe listening: German voice at normal speed, via the shared speech player. */
export function playGoethe(
  text: string,
  useAzure: boolean,
  signal: AbortSignal,
  onStart: () => void = () => {},
) {
  // Kendini erkek olarak tanıtan metinler ("hier ist Paul", "Ich bin Koch") erkek sesle.
  const voice = textGender(text) === 'm' ? 'de-DE-ConradNeural' : 'de-DE-KatjaNeural';
  return playSpeech(text, { voice, lang: 'de-DE', rate: 1, useAzure }, signal, onStart);
}
