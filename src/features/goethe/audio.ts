import { playSpeech, prefetchSpeech } from '@/lib/speechPlayer';
import { dialogueVoices } from '@/lib/azureSpeech';
import { dialogueTurns } from '@/lib/dialogueTurns';
import { speakerGender, textGender } from '@/content/speakerGenders';

export { waitAudio } from '@/lib/speechPlayer';

/** Goethe listening: German voice at normal speed, via the shared speech player. */
export async function playGoethe(
  text: string,
  useAzure: boolean,
  signal: AbortSignal,
  onStart: () => void = () => {},
) {
  // Diyaloglar ("Ad: … Ad: …") konuşmacı başına kendi sesiyle, etiketler okunmadan; hepsi tek dinleme sayılır.
  // Cihaz sesi tek ses olduğu için orada etiket okunur (kim konuşuyor anlaşılsın).
  const turns = dialogueTurns(text);
  if (turns) {
    const genderOf = (sp: string) =>
      speakerGender(sp) ?? textGender(turns.filter((t) => t.speaker === sp).map((t) => t.text).join(' '));
    const voices = dialogueVoices(turns.map((t) => t.speaker), 'de-DE', genderOf);
    let started = false;
    const startOnce = () => {
      if (!started) {
        started = true;
        onStart();
      }
    };
    if (useAzure) for (const t of turns.slice(0, 2)) prefetchSpeech(t.text, voices[t.speaker]);
    for (let i = 0; i < turns.length; i++) {
      const next = turns[i + 2];
      if (useAzure && next) prefetchSpeech(next.text, voices[next.speaker]);
      const t = turns[i];
      await playSpeech(t.text, { voice: voices[t.speaker], lang: 'de-DE', rate: 1, useAzure, deviceText: `${t.speaker}: ${t.text}` }, signal, startOnce);
    }
    return;
  }
  // Kendini erkek olarak tanıtan metinler ("hier ist Paul", "Ich bin Koch") erkek sesle.
  const voice = textGender(text) === 'm' ? 'de-DE-ConradNeural' : 'de-DE-KatjaNeural';
  return playSpeech(text, { voice, lang: 'de-DE', rate: 1, useAzure }, signal, onStart);
}
