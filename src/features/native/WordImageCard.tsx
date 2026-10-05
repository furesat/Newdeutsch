// Günün resimli kelimesi: büyük akşam görseli + kelime, anlam, örnek; hazneye eklenebilir.
import { Star } from 'lucide-react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { SceneImage } from '@/components/ui/SceneImage';
import { wordImageOfDay } from '@/content/wordImages';
import { safeVocabularyId } from '@/lib/vocabulary';
import { useStore } from '@/store/useStore';
import { useT } from '@/i18n';
import { cn } from '@/lib/utils';

export function WordImageCard() {
  const { t } = useT();
  const w = wordImageOfDay();
  const saveWord = useStore((s) => s.saveWord);
  const saved = useStore((s) => s.settings.savedWords.some((x) => x.de.trim().toLowerCase() === w.de.toLowerCase()));
  const noun = w.de.replace(/^(der|die|das)\s/, '');
  return (
    <section className="glass overflow-hidden rounded-[26px]" aria-label={t('home.wordImage')}>
      <SceneImage src={w.img} className="photo-tile-static aspect-[3/2] max-h-[26rem] w-full" alt="">
        <span className="relative flex h-full flex-col justify-end p-4 text-white">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/75">{t('home.wordImage')}</span>
        </span>
      </SceneImage>
      <div className="flex flex-wrap items-start gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p lang="de" className="text-[20px] font-bold leading-tight">
            <span className="text-[#F2789A]">{w.article}</span> {noun}
          </p>
          <p className="text-[14px] text-muted">{w.tr}</p>
          <p lang="de" className="mt-2 text-[14px] italic">{w.example.de}</p>
          <p className="text-[13px] text-muted">{w.example.tr}</p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <SpeakButton text={`${w.de}. ${w.example.de}`} size={20} className="dusk-cta h-11 w-11 text-white hover:bg-transparent" />
          <button
            type="button"
            disabled={saved}
            onClick={() =>
              saveWord({ id: safeVocabularyId('B1', 'wort-im-bild', w.de), de: w.de, tr: w.tr, article: w.article, level: 'B1', source: t('home.wordImage'), example: w.example })
            }
            aria-label={saved ? t('home.saved') : t('home.saveWord')}
            className={cn('grid h-10 w-10 place-items-center rounded-full', saved ? 'text-warn' : 'text-muted')}
          >
            <Star size={20} fill={saved ? 'currentColor' : 'none'} aria-hidden />
          </button>
        </div>
        <PronunciationPractice
          text={w.example.de || w.de}
          className="contents"
          buttonClassName="h-11 w-11"
          feedbackClassName="basis-full"
          size={20}
        />
      </div>
    </section>
  );
}
