// ── Müzik ile Almanca: şarkı içeriği ──────────────────────────────────
// Her şarkı; ses dosyası + öğrenme amaçlı söz alıntıları (Almanca + Türkçe),
// dokunarak çeviri sözlüğü, tematik kelime hazinesi, dil bilgisi notları ve
// sözlerden üretilmiş boşluk-doldurma alıştırmalarından oluşur.
//
// Yeni şarkı eklemek: mp3'ü `public/songs/` altına koy ve aşağıdaki SONGS
// dizisine bu tipe uygun bir nesne ekle — uygulamanın geri kalanı otomatik
// olarak yeni şarkıyı listeler.
import type { Article } from '@/types/content';

export interface SongLyricLine {
  de: string;
  tr: string;
  /** Karaoke senkronu için başlangıç saniyesi (opsiyonel — şimdilik tahmini mod kullanılır). */
  t?: number;
}

export interface SongVocab {
  de: string;
  tr: string;
  article?: Article;
  pron?: string;
  example?: { de: string; tr: string };
}

export interface SongGrammarNote {
  title: string;
  bodyMd: string; // MarkdownLite (TR)
}

/** Sözlerden üretilen boşluk-doldurma alıştırması. */
export interface SongCloze {
  lineIndex: number; // lyrics içindeki satır
  answer: string; // o satırdan gizlenen kelime
  alts?: string[];
}

export interface Song {
  id: string;
  slug: string;
  title: string;
  artist: string;
  audio: string; // /songs/<slug>.mp3
  emoji: string;
  gradient: string; // kapak arka planı (tailwind)
  level: 'A1' | 'A2' | 'B1';
  themes: string[]; // TR tema etiketleri
  about: string; // TR tanıtım (MarkdownLite)
  lyrics: SongLyricLine[];
  /** Dokununca çeviri gösteren kelime sözlüğü (anahtar: küçük harf, noktalamasız). */
  glossary: Record<string, string>;
  vocab: SongVocab[];
  grammar: SongGrammarNote[];
  cloze: SongCloze[];
}

export const SONGS: Song[] = [
  // ── 1) Die Toten Hosen — Tage wie diese ─────────────────────────────
  {
    id: 'tage-wie-diese',
    slug: 'tage-wie-diese',
    title: 'Tage wie diese',
    artist: 'Die Toten Hosen',
    audio: '/songs/tage-wie-diese.mp3',
    emoji: '🎉',
    gradient: 'from-amber-500/30 to-rose-500/20',
    level: 'A2',
    themes: ['Arkadaşlık', 'Kutlama', 'Anın tadını çıkarmak'],
    about:
      "Almanya'nın efsanevi punk-rock grubu Die Toten Hosen'ın stadyum marşı (2012). Arkadaşlık, kutlama ve **anın tadını çıkarma** temalı. Net telaffuzu ve sürekli tekrar eden nakaratıyla başlangıç için ideal — nakaratı bir kez öğrenince hiç unutmazsın.",
    lyrics: [
      { de: "Ich wart' seit Wochen auf diesen Tag", tr: 'Haftalardır bu günü bekliyorum' },
      { de: "und tanz' vor Freude über den Asphalt", tr: 've sevinçten asfaltın üstünde dans ediyorum' },
      { de: 'An Tagen wie diesen wünscht man sich Unendlichkeit', tr: 'Böyle günlerde insan sonsuzluk diler' },
      { de: 'An Tagen wie diesen haben wir noch ewig Zeit', tr: 'Böyle günlerde daha önümüzde sonsuz zaman var' },
      { de: "Wünsch' ich mir Unendlichkeit", tr: 'Sonsuzluk dilerim' },
      { de: 'In diesem Augenblick', tr: 'Tam bu anda' },
    ],
    glossary: {
      ich: 'ben',
      wart: 'beklemek (warten)',
      seit: '-den beri',
      wochen: 'haftalar (die Woche)',
      auf: 'üzerine / -e',
      diesen: 'bu',
      tag: 'gün (der Tag)',
      und: 've',
      tanz: 'dans etmek (tanzen)',
      vor: '-den dolayı / önünde',
      freude: 'sevinç, neşe (die Freude)',
      über: 'üzerinden / hakkında',
      den: 'belirli artikel (Akkusativ)',
      asphalt: 'asfalt',
      an: '-de / -da',
      tagen: 'günler (Dativ çoğul)',
      wie: 'gibi / nasıl',
      wünscht: 'diler (wünschen)',
      man: 'genel özne: insan / biri',
      sich: 'kendine',
      unendlichkeit: 'sonsuzluk',
      haben: 'sahip olmak / yardımcı fiil',
      wir: 'biz',
      noch: 'hâlâ / daha',
      ewig: 'sonsuz, ebedi',
      zeit: 'zaman (die Zeit)',
      wünsch: 'dilerim (wünschen)',
      mir: 'bana / kendime',
      in: 'içinde',
      diesem: 'bu (Dativ)',
      augenblick: 'an, lahza (der Augenblick)',
    },
    vocab: [
      { de: 'warten', tr: 'beklemek', pron: 'varten', example: { de: 'Ich warte auf den Bus.', tr: 'Otobüsü bekliyorum.' } },
      { de: 'die Woche', tr: 'hafta', article: 'die', pron: 'vohe', example: { de: 'Diese Woche habe ich frei.', tr: 'Bu hafta iznim var.' } },
      { de: 'der Tag', tr: 'gün', article: 'der', pron: 'taak', example: { de: 'Schönen Tag noch!', tr: 'İyi günler!' } },
      { de: 'tanzen', tr: 'dans etmek', pron: 'tantsen', example: { de: 'Wir tanzen die ganze Nacht.', tr: 'Bütün gece dans ediyoruz.' } },
      { de: 'die Freude', tr: 'sevinç, neşe', article: 'die', pron: 'froyde', example: { de: 'Was für eine Freude!', tr: 'Ne büyük sevinç!' } },
      { de: 'wünschen', tr: 'dilemek', pron: 'vünşen', example: { de: 'Ich wünsche dir alles Gute.', tr: 'Sana her şeyin en güzelini dilerim.' } },
      { de: 'die Unendlichkeit', tr: 'sonsuzluk', article: 'die', pron: 'unendlihkayt' },
      { de: 'ewig', tr: 'sonsuz, ebedi', pron: 'eevih', example: { de: 'für immer und ewig', tr: 'sonsuza dek' } },
      { de: 'die Zeit', tr: 'zaman', article: 'die', pron: 'tsayt', example: { de: 'Ich habe keine Zeit.', tr: 'Vaktim yok.' } },
      { de: 'der Augenblick', tr: 'an, lahza', article: 'der', pron: 'augenblik', example: { de: 'Einen Augenblick, bitte!', tr: 'Bir saniye, lütfen!' } },
    ],
    grammar: [
      {
        title: 'seit + zaman → Almancada ŞİMDİKİ zaman',
        bodyMd:
          "**seit Wochen** = 'haftalardır'. Türkçede geçmişten gelen sürekli eylem için geçmiş zaman düşünürüz, ama Almanca burada **şimdiki zamanı** kullanır: *Ich warte **seit** Wochen* (Haftalardır bekliyorum). `seit` her zaman **Dativ** ister: *seit ein**em** Jahr*, *seit zwei Wochen*.",
      },
      {
        title: 'man — genel özne',
        bodyMd:
          "*An Tagen wie diesen wünscht **man** sich…* Buradaki **man**, Türkçedeki 'insan / biri / -ılır' gibi genel özneyi anlatır. Fiil her zaman **3. tekil** çekilir: *Man sagt…* (Derler ki…), *Hier darf man nicht rauchen* (Burada sigara içilmez).",
      },
      {
        title: 'Çoğul Dativ’de -n eki',
        bodyMd:
          '*an Tag**en*** = "günlerde". Çoğul isimler **Dativ**’te genelde sona **-n** alır (zaten -n / -s ile bitmiyorsa): *die Tage → an den Tag**en***, *die Kinder → mit den Kinder**n***.',
      },
    ],
    cloze: [
      { lineIndex: 0, answer: 'Wochen' },
      { lineIndex: 1, answer: 'Freude' },
      { lineIndex: 2, answer: 'Unendlichkeit' },
      { lineIndex: 3, answer: 'ewig' },
    ],
  },

  // ── 2) Sido — Mit Dir ────────────────────────────────────────────────
  {
    id: 'mit-dir',
    slug: 'mit-dir',
    title: 'Mit Dir',
    artist: 'Sido',
    audio: '/songs/mit-dir.mp3',
    emoji: '💞',
    gradient: 'from-rose-500/30 to-purple-500/20',
    level: 'A2',
    themes: ['Aşk', 'İlişki', 'Duygular'],
    about:
      "Sido'nun sevdiği kişiye yazdığı sıcak ve sade bir aşk şarkısı. Günlük, samimi bir dil; **mit dir** (seninle), **für immer** (sonsuza dek) gibi ilişki kalıplarıyla dolu. `mit + Dativ` ve `wollen` modal fiili için birebir örnek.",
    lyrics: [
      { de: 'Mit dir an meiner Seite', tr: 'Sen yanımdayken (yanımda seninle)' },
      { de: 'will ich für immer bleiben', tr: 'sonsuza dek kalmak istiyorum' },
      { de: 'Du bist mein Zuhause', tr: 'Sen benim yuvamsın' },
      { de: 'Ich will mit dir alt werden', tr: 'Seninle yaşlanmak istiyorum' },
    ],
    glossary: {
      mit: 'ile',
      dir: 'sana / seninle (du-Dativ)',
      an: '-de / yanında',
      meiner: 'benim (Dativ, dişil)',
      seite: 'taraf, yan (die Seite)',
      will: 'istiyorum (wollen)',
      ich: 'ben',
      für: 'için',
      immer: 'her zaman, daima',
      bleiben: 'kalmak',
      du: 'sen',
      bist: '-sın (sein)',
      mein: 'benim',
      zuhause: 'ev, yuva',
      alt: 'yaşlı, eski',
      werden: 'olmak',
    },
    vocab: [
      { de: 'die Liebe', tr: 'aşk, sevgi', article: 'die', pron: 'liibe', example: { de: 'Liebe ist alles.', tr: 'Sevgi her şeydir.' } },
      { de: 'das Herz', tr: 'kalp', article: 'das', pron: 'herts', example: { de: 'Mein Herz schlägt für dich.', tr: 'Kalbim senin için atıyor.' } },
      { de: 'für immer', tr: 'sonsuza dek', pron: 'für imer', example: { de: 'Ich bleibe für immer bei dir.', tr: 'Sonsuza dek yanında kalacağım.' } },
      { de: 'bleiben', tr: 'kalmak', pron: 'blayben', example: { de: 'Bleib bei mir.', tr: 'Yanımda kal.' } },
      { de: 'das Zuhause', tr: 'ev, yuva', article: 'das', pron: 'tsuhauze', example: { de: 'Du bist mein Zuhause.', tr: 'Sen benim yuvamsın.' } },
      { de: 'die Seite', tr: 'taraf, yan', article: 'die', pron: 'zayte', example: { de: 'Ich bin an deiner Seite.', tr: 'Yanındayım.' } },
      { de: 'alt werden', tr: 'yaşlanmak', pron: 'alt verden', example: { de: 'Wir werden zusammen alt.', tr: 'Birlikte yaşlanıyoruz.' } },
      { de: 'zusammen', tr: 'birlikte', pron: 'tsuzamen', example: { de: 'Wir sind gern zusammen.', tr: 'Birlikte olmayı seviyoruz.' } },
      { de: 'vermissen', tr: 'özlemek', pron: 'fermisen', example: { de: 'Ich vermisse dich.', tr: 'Seni özlüyorum.' } },
      { de: 'küssen', tr: 'öpmek', pron: 'küsen', example: { de: 'Er küsst sie.', tr: 'Onu öpüyor.' } },
    ],
    grammar: [
      {
        title: 'mit + Dativ — kişi zamirleri',
        bodyMd:
          '`mit` her zaman **Dativ** ister. Kişi zamirleri Dativ’te değişir: ich→**mir**, du→**dir**, er→**ihm**, sie→**ihr**, wir→**uns**, ihr→**euch**, sie→**ihnen**. Yani *mit **dir*** = "seninle", *mit **mir*** = "benimle".',
      },
      {
        title: 'wollen + mastar (fiil cümle sonunda)',
        bodyMd:
          '*Ich **will** mit dir alt **werden***. Modal fiil **wollen** (istemek) çekilir, asıl fiil (werden / bleiben) **mastar** hâlinde **cümlenin sonuna** gider. Çekim: ich **will**, du **willst**, er **will**, wir **wollen**.',
      },
      {
        title: 'İyelik: mein / dein (Dativ)',
        bodyMd:
          '*an **meiner** Seite* (yanımda), *an **deiner** Seite* (yanında). "mein/dein" iyelik sıfatları ismin cinsine ve haline göre ek alır: dişil Dativ → **-er** (*meiner Seite*).',
      },
    ],
    cloze: [
      { lineIndex: 0, answer: 'dir' },
      { lineIndex: 1, answer: 'immer' },
      { lineIndex: 2, answer: 'Zuhause' },
      { lineIndex: 3, answer: 'alt' },
    ],
  },

  // ── 3) Sido — Liebst Du Mich ─────────────────────────────────────────
  {
    id: 'liebst-du-mich',
    slug: 'liebst-du-mich',
    title: 'Liebst Du Mich',
    artist: 'Sido',
    audio: '/songs/liebst-du-mich.mp3',
    emoji: '❤️',
    gradient: 'from-pink-500/30 to-red-500/20',
    level: 'A1',
    themes: ['Aşk', 'Sorular', 'Güven'],
    about:
      'Başlığı bir soru olan şarkı: *Liebst du mich?* (Beni seviyor musun?). İlişkide güven, şüphe ve sevgi temaları. **Evet/hayır soruları** (fiil başta) ve `mich / dich` (Akkusativ) için mükemmel, A1 seviyesinde bir örnek.',
    lyrics: [
      { de: 'Liebst du mich?', tr: 'Beni seviyor musun?' },
      { de: 'Liebst du mich so wie ich dich?', tr: 'Beni, benim seni sevdiğim gibi seviyor musun?' },
      { de: 'Sag mir die Wahrheit', tr: 'Bana gerçeği söyle' },
      { de: 'Ich liebe dich', tr: 'Seni seviyorum' },
    ],
    glossary: {
      liebst: 'seviyor musun (lieben)',
      du: 'sen',
      mich: 'beni',
      so: 'öyle, bu kadar',
      wie: 'gibi',
      ich: 'ben',
      dich: 'seni',
      sag: 'söyle (sagen — emir)',
      mir: 'bana',
      die: 'belirli artikel',
      wahrheit: 'gerçek (die Wahrheit)',
      liebe: 'seviyorum (lieben)',
    },
    vocab: [
      { de: 'lieben', tr: 'sevmek', pron: 'liiben', example: { de: 'Ich liebe dich.', tr: 'Seni seviyorum.' } },
      { de: 'die Wahrheit', tr: 'gerçek, hakikat', article: 'die', pron: 'vaarhayt', example: { de: 'Sag die Wahrheit!', tr: 'Gerçeği söyle!' } },
      { de: 'die Lüge', tr: 'yalan', article: 'die', pron: 'lüge', example: { de: 'Das ist eine Lüge.', tr: 'Bu bir yalan.' } },
      { de: 'vertrauen', tr: 'güvenmek', pron: 'fertrauen', example: { de: 'Ich vertraue dir.', tr: 'Sana güveniyorum.' } },
      { de: 'fragen', tr: 'sormak', pron: 'fraagen', example: { de: 'Darf ich dich etwas fragen?', tr: 'Sana bir şey sorabilir miyim?' } },
      { de: 'die Frage', tr: 'soru', article: 'die', pron: 'fraage', example: { de: 'Ich habe eine Frage.', tr: 'Bir sorum var.' } },
      { de: 'antworten', tr: 'cevaplamak', pron: 'antvorten', example: { de: 'Bitte antworte mir.', tr: 'Lütfen bana cevap ver.' } },
      { de: 'ehrlich', tr: 'dürüst', pron: 'eerlih', example: { de: 'Sei ehrlich zu mir.', tr: 'Bana karşı dürüst ol.' } },
    ],
    grammar: [
      {
        title: 'Evet/Hayır soruları — fiil başta',
        bodyMd:
          "Türkçedeki '-mı/-mi' ekinin Almancadaki karşılığı **fiili cümlenin başına almaktır**: *Du liebst mich.* (Beni seviyorsun) → ***Liebst** du mich?* (Beni seviyor musun?). Düz cümlede fiil 2. sırada; soru cümlesinde **1. sırada**.",
      },
      {
        title: 'mich / dich — Akkusativ zamirleri',
        bodyMd:
          '*Ich liebe **dich***, *Liebst du **mich**?* Doğrudan nesne **Akkusativ**’tedir: ich→**mich**, du→**dich**, er→**ihn**, sie→**sie**, wir→**uns**. `lieben` fiili Akkusativ ister.',
      },
      {
        title: 'lieben çekimi (düzenli fiil)',
        bodyMd:
          'ich lieb**e**, du lieb**st**, er/sie lieb**t**, wir lieb**en**, ihr lieb**t**, sie lieb**en**. *Liebst du?* = du + lieb**st** (fiil başa alındı).',
      },
    ],
    cloze: [
      { lineIndex: 0, answer: 'Liebst' },
      { lineIndex: 1, answer: 'wie' },
      { lineIndex: 2, answer: 'Wahrheit' },
      { lineIndex: 3, answer: 'dich' },
    ],
  },

  // ── 4) FiNCH x TREAM — Liebe auf der Rückbank ───────────────────────
  {
    id: 'liebe-auf-der-rueckbank',
    slug: 'liebe-auf-der-rueckbank',
    title: 'Liebe auf der Rückbank',
    artist: 'FiNCH x TREAM',
    audio: '/songs/liebe-auf-der-rueckbank.mp3',
    emoji: '🚗',
    gradient: 'from-sky-500/30 to-indigo-500/20',
    level: 'A2',
    themes: ['Gençlik', 'Aşk', 'Yaz'],
    about:
      "FiNCH ve TREAM'in enerjik pop-rap düeti. Başlık **'arka koltukta aşk'** demek — gençlik, özgürlük ve yaz nostaljisi. Modern günlük dile iyi bir giriş; yer/yön edatları (**auf**, **durch**) için güzel örnek.",
    lyrics: [
      { de: 'Liebe auf der Rückbank', tr: 'Arka koltukta aşk' },
      { de: 'Wir fahren durch die Nacht', tr: 'Gecenin içinden geçip gidiyoruz' },
      { de: 'Nur du und ich', tr: 'Sadece sen ve ben' },
      { de: 'Für immer jung', tr: 'Sonsuza dek genç' },
    ],
    glossary: {
      liebe: 'aşk, sevgi (die Liebe)',
      auf: 'üstünde / -de',
      der: 'belirli artikel',
      rückbank: 'arka koltuk (die Rückbank)',
      wir: 'biz',
      fahren: '(araçla) gitmek, sürmek',
      durch: 'içinden, boyunca',
      die: 'belirli artikel',
      nacht: 'gece (die Nacht)',
      nur: 'sadece',
      du: 'sen',
      und: 've',
      ich: 'ben',
      für: 'için',
      immer: 'her zaman, daima',
      jung: 'genç',
    },
    vocab: [
      { de: 'die Liebe', tr: 'aşk, sevgi', article: 'die', pron: 'liibe', example: { de: 'Das ist wahre Liebe.', tr: 'Bu gerçek aşk.' } },
      { de: 'fahren', tr: '(araçla) gitmek, sürmek', pron: 'faaren', example: { de: 'Wir fahren nach Wien.', tr: "Viyana'ya gidiyoruz." } },
      { de: 'die Nacht', tr: 'gece', article: 'die', pron: 'naht', example: { de: 'Gute Nacht!', tr: 'İyi geceler!' } },
      { de: 'jung', tr: 'genç', pron: 'yung', example: { de: 'Wir sind noch jung.', tr: 'Hâlâ genciz.' } },
      { de: 'frei', tr: 'özgür, serbest', pron: 'fray', example: { de: 'Ich fühle mich frei.', tr: 'Kendimi özgür hissediyorum.' } },
      { de: 'das Auto', tr: 'araba', article: 'das', pron: 'auto', example: { de: 'Das Auto ist neu.', tr: 'Araba yeni.' } },
      { de: 'die Rückbank', tr: 'arka koltuk', article: 'die', pron: 'rükbank' },
      { de: 'der Sommer', tr: 'yaz', article: 'der', pron: 'zomer', example: { de: 'Im Sommer ist es warm.', tr: 'Yazın hava sıcak.' } },
      { de: 'träumen', tr: 'hayal kurmak, rüya görmek', pron: 'troymen', example: { de: 'Ich träume von dir.', tr: 'Seni rüyamda görüyorum.' } },
      { de: 'zusammen', tr: 'birlikte', pron: 'tsuzamen', example: { de: 'Wir lachen zusammen.', tr: 'Birlikte gülüyoruz.' } },
    ],
    grammar: [
      {
        title: 'auf — Dativ mı Akkusativ mi? (Wechselpräposition)',
        bodyMd:
          '`auf` iki hâl alabilen edatlardandır. **Konum** (nerede?) → Dativ: *auf de**r** Rückbank* (arka koltuk**ta**). **Yön** (nereye?) → Akkusativ: *auf di**e** Bank* (koltuğ**a**). Şarkıda hareket değil konum var → **Dativ**.',
      },
      {
        title: 'durch + Akkusativ',
        bodyMd:
          '`durch` (içinden / boyunca) her zaman **Akkusativ** ister: *durch di**e** Nacht* (gecenin içinden), *durch de**n** Park*. Sabit Akkusativ edatları: **durch, für, gegen, ohne, um**.',
      },
      {
        title: 'fahren — sesli harf değişimi (a→ä)',
        bodyMd:
          '*Wir **fahren*** = "gidiyoruz / sürüyoruz". Çekimde **du** ve **er/sie** biçimlerinde a→ä olur: ich fahre, du **fährst**, er **fährt**, wir fahren. Not: *gehen* yürüyerek, *fahren* araçla gitmektir.',
      },
    ],
    cloze: [
      { lineIndex: 0, answer: 'Rückbank' },
      { lineIndex: 1, answer: 'Nacht' },
      { lineIndex: 2, answer: 'ich' },
      { lineIndex: 3, answer: 'jung' },
    ],
  },
];

export function getSong(idOrSlug: string): Song | undefined {
  return SONGS.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}

/** Toplam dokunulabilir kelime + söz satırı sayısı (liste kartlarında gösterilir). */
export function songLineCount(song: Song): number {
  return song.lyrics.length;
}
