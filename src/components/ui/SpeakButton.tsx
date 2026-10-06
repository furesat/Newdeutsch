import { Volume2 } from 'lucide-react';
import { speak, ttsSupported } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import type { SpeakerGender } from '@/lib/azureSpeech';

export function SpeakButton({
  text,
  className,
  label,
  size = 18,
  voice,
  gender,
}: {
  text: string;
  /** Diyalog konuşmacısının Azure sesi. */
  voice?: string;
  /** Konuşanın cinsiyeti (aynı bloktaki tüm cümleler aynı kişiden). */
  gender?: SpeakerGender;
  className?: string;
  label?: string;
  size?: number;
}) {
  const settings = useStore((s) => s.settings);
  if (!ttsSupported()) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(text, { rate: settings.ttsRate, accent: settings.ttsAccent, voice, gender, vary: settings.ttsVariety !== false });
      }}
      aria-label={label ?? `Dinle: ${text}`}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full p-1.5 text-primary transition-colors hover:bg-primary-soft active:scale-90',
        className,
      )}
    >
      <Volume2 size={size} />
    </button>
  );
}
