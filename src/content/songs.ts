// ── Müzik ile Almanca: şarkı meta verisi + öğretici katman ────────────
// Sözlerin TAM metni kaynak koda gömülmez; kullanıcının yüklediği
// `public/songs/lyrics.txt` dosyasından çalışma zamanında okunur
// (bkz. src/features/music/lyrics.ts). Burada her şarkının ses dosyası,
// kapak/tema bilgisi, dokununca çeviri sözlüğü (glossary), tematik kelime
// hazinesi ve dil bilgisi notları tutulur. Alıştırmalar ve karaoke bu
// katmandan + yüklenen sözlerden çalışma zamanında üretilir.
//
// Yeni şarkı eklemek: mp3'ü `public/songs/` altına koy, tam sözleri
// `lyrics.txt` içine `[Songtext zu „BAŞLIK"]` başlığıyla ekle ve aşağıdaki
// SONGS dizisine `lyricsTitle` o başlıkla eşleşecek bir kayıt ekle.
import type { Article, VocabItem } from '@/types/content';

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

export interface Song {
  id: string;
  slug: string;
  title: string;
  artist: string;
  audio: string; // /songs/<slug>.mp3
  /** lyrics.txt içindeki „...“ başlığıyla eşleşir. */
  lyricsTitle: string;
  emoji: string;
  coverImage?: string; // küçük kapak görseli (public yolu)
  gradient: string; // kapak arka planı (tailwind)
  level: 'A1' | 'A2' | 'B1';
  themes: string[]; // TR tema etiketleri
  about: string; // TR tanıtım (MarkdownLite)
  /** Dokununca çeviri gösteren kelime sözlüğü (anahtar: küçük harf, noktalamasız). */
  glossary: Record<string, string>;
  vocab: SongVocab[];
  grammar: SongGrammarNote[];
}

export const SONGS: Song[] = [
  // ── 1) Die Toten Hosen — Tage wie diese ─────────────────────────────
  {
    id: 'tage-wie-diese',
    slug: 'tage-wie-diese',
    title: 'Tage wie diese',
    artist: 'Die Toten Hosen',
    audio: '/songs/tage-wie-diese.mp3',
    lyricsTitle: 'Tage wie diese',
    emoji: '🎉',
    gradient: 'from-amber-500/30 to-rose-500/20',
    level: 'A2',
    themes: ['Arkadaşlık', 'Kutlama', 'Anın tadını çıkarmak'],
    about:
      "Almanya'nın efsanevi punk-rock grubu Die Toten Hosen'ın stadyum marşı (2012). Arkadaşlık, kutlama ve **anın tadını çıkarma** temalı. Net telaffuzu ve sürekli tekrar eden nakaratıyla başlangıç için ideal.",
    glossary: {
      ich: 'ben',
      wart: 'beklemek (warten)',
      warte: 'bekliyorum (warten)',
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
      mir: 'bana / kendime',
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
          "**seit Wochen** = 'haftalardır'. Türkçede geçmişten gelen sürekli eylem için geçmiş zaman düşünürüz, ama Almanca burada **şimdiki zamanı** kullanır: *Ich warte **seit** Wochen*. `seit` her zaman **Dativ** ister.",
      },
      {
        title: 'man — genel özne',
        bodyMd:
          "*…wünscht **man** sich…* Buradaki **man**, Türkçedeki 'insan / biri / -ılır' gibi genel özneyi anlatır. Fiil her zaman **3. tekil** çekilir: *Man sagt…* (Derler ki…).",
      },
      {
        title: 'Çoğul Dativ’de -n eki',
        bodyMd:
          '*an Tag**en*** = "günlerde". Çoğul isimler **Dativ**’te genelde sona **-n** alır: *die Tage → an den Tag**en***.',
      },
    ],
  },

  // ── 2) Sido — Mit Dir ────────────────────────────────────────────────
  {
    id: 'mit-dir',
    slug: 'mit-dir',
    title: 'Mit Dir',
    artist: 'Sido',
    audio: '/songs/mit-dir.mp3',
    lyricsTitle: 'Mit Dir',
    emoji: '💞',
    gradient: 'from-rose-500/30 to-purple-500/20',
    level: 'A2',
    themes: ['Aşk', 'İlişki', 'Duygular'],
    about:
      "Sido'nun sevdiği kişiye yazdığı sıcak ve sade bir aşk şarkısı. Günlük, samimi bir dil; **mit dir** (seninle) gibi ilişki kalıplarıyla dolu. `mit + Dativ` ve `wollen` modal fiili için birebir örnek.",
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
      liebe: 'aşk, sevgi',
      herz: 'kalp (das Herz)',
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
          '`mit` her zaman **Dativ** ister. Zamirler değişir: ich→**mir**, du→**dir**, er→**ihm**, sie→**ihr**, wir→**uns**. *mit **dir*** = "seninle".',
      },
      {
        title: 'wollen + mastar (fiil cümle sonunda)',
        bodyMd:
          '*Ich **will** mit dir alt **werden***. Modal fiil **wollen** çekilir, asıl fiil **mastar** hâlinde **sona** gider. Çekim: ich **will**, du **willst**, er **will**.',
      },
      {
        title: 'İyelik: mein / dein (Dativ)',
        bodyMd: '*an **meiner** Seite* (yanımda). İyelik sıfatları cinse/hâle göre ek alır: dişil Dativ → **-er**.',
      },
    ],
  },

  // ── 3) Sido — Liebst Du Mich ─────────────────────────────────────────
  {
    id: 'liebst-du-mich',
    slug: 'liebst-du-mich',
    title: 'Liebst Du Mich',
    artist: 'Sido',
    audio: '/songs/liebst-du-mich.mp3',
    lyricsTitle: 'Liebst du mich',
    emoji: '❤️',
    gradient: 'from-pink-500/30 to-red-500/20',
    level: 'A1',
    themes: ['Aşk', 'Sorular', 'Güven'],
    about:
      'Başlığı bir soru olan şarkı: *Liebst du mich?* (Beni seviyor musun?). **Evet/hayır soruları** (fiil başta) ve `mich / dich` (Akkusativ) için A1 seviyesinde mükemmel bir örnek.',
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
      wahrheit: 'gerçek (die Wahrheit)',
      liebe: 'seviyorum (lieben)',
      vertrau: 'güven (vertrauen)',
      herz: 'kalp (das Herz)',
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
          "Türkçedeki '-mı/-mi' ekinin karşılığı **fiili başa almaktır**: *Du liebst mich.* → ***Liebst** du mich?* Düz cümlede fiil 2. sırada; soruda **1. sırada**.",
      },
      {
        title: 'mich / dich — Akkusativ zamirleri',
        bodyMd: '*Ich liebe **dich***, *Liebst du **mich**?* Nesne **Akkusativ**’tedir: ich→**mich**, du→**dich**, er→**ihn**.',
      },
      {
        title: 'lieben çekimi (düzenli fiil)',
        bodyMd: 'ich lieb**e**, du lieb**st**, er/sie lieb**t**, wir lieb**en**. *Liebst du?* = du + lieb**st**.',
      },
    ],
  },

  // ── 4) FiNCH x TREAM — Liebe auf der Rückbank ───────────────────────
  {
    id: 'liebe-auf-der-rueckbank',
    slug: 'liebe-auf-der-rueckbank',
    title: 'Liebe auf der Rückbank',
    artist: 'FiNCH x TREAM',
    audio: '/songs/liebe-auf-der-rueckbank.mp3',
    lyricsTitle: 'LiEBE AUF DER RÜCKBANK',
    emoji: '🚗',
    coverImage: '/images/songs/liebe-auf-der-rueckbank-focus-2022.svg',
    gradient: 'from-sky-500/30 to-indigo-500/20',
    level: 'A2',
    themes: ['Gençlik', 'Aşk', 'Yaz'],
    about:
      "FiNCH ve TREAM'in enerjik pop-rap düeti. Başlık **'arka koltukta aşk'** demek — gençlik, özgürlük ve yaz nostaljisi. Yer/yön edatları (**auf**, **durch**) için güzel örnek.",
    glossary: {
      liebe: 'aşk, sevgi (die Liebe)',
      auf: 'üstünde / -de',
      rückbank: 'arka koltuk (die Rückbank)',
      wir: 'biz',
      fahren: '(araçla) gitmek, sürmek',
      durch: 'içinden, boyunca',
      nacht: 'gece (die Nacht)',
      nur: 'sadece',
      du: 'sen',
      und: 've',
      ich: 'ben',
      für: 'için',
      immer: 'her zaman, daima',
      jung: 'genç',
      sommer: 'yaz (der Sommer)',
      frei: 'özgür',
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
          '`auf` iki hâl alabilir. **Konum** (nerede?) → Dativ: *auf de**r** Rückbank*. **Yön** (nereye?) → Akkusativ: *auf di**e** Bank*. Şarkıda konum var → **Dativ**.',
      },
      {
        title: 'durch + Akkusativ',
        bodyMd: '`durch` (içinden) her zaman **Akkusativ** ister: *durch di**e** Nacht*. Sabit Akkusativ edatları: **durch, für, gegen, ohne, um**.',
      },
      {
        title: 'fahren — sesli harf değişimi (a→ä)',
        bodyMd: 'ich fahre, du **fährst**, er **fährt**, wir fahren. Not: *gehen* yürüyerek, *fahren* araçla gitmektir.',
      },
    ],
  },

  // ── 5) AYLIVA x Apache 207 — Wunder ─────────────────────────────────
  {
    id: 'wunder',
    slug: 'wunder',
    title: 'Wunder',
    artist: 'AYLIVA x Apache 207',
    audio: '/songs/wunder.mp3',
    lyricsTitle: 'Wunder',
    emoji: '✨',
    gradient: 'from-fuchsia-500/30 to-rose-500/20',
    level: 'B1',
    themes: ['Aşk', 'Kıskançlık', 'Özlem'],
    about:
      "AYLIVA ve Apache 207'nin duygusal Almanca pop düeti. Bir ilişkinin ardından gelen kıskançlık, özlem ve 'beni unutamazsın' duygusu. **Yan cümleler** (`dass`, `weil`, `wenn`) ve dolaylı sorular için zengin bir örnek.",
    glossary: {
      hoffentlich: 'umarım',
      sieht: 'görünüyor (aussehen)',
      aus: '(aussehen ön eki) -mış gibi görünmek',
      mag: 'hoşlanıyor (mögen)',
      redet: 'konuşuyor (reden)',
      weiß: 'biliyor (wissen)',
      dass: '-dığını / ki',
      denkst: 'düşünüyorsun (denken)',
      glaubt: 'sanıyor, inanıyor (glauben)',
      kennt: 'tanıyor (kennen)',
      fremd: 'yabancı',
      bleibt: 'kalıyor (bleiben)',
      verliebt: 'âşık',
      liebst: 'seviyorsun (lieben)',
      lügst: 'yalan söylüyorsun (lügen)',
      wissen: 'bilmek',
      vergessen: 'unutmak',
      allein: 'yalnız',
      egal: 'fark etmez',
      immer: 'her zaman',
      wann: 'ne zaman',
      wort: 'kelime (das Wort)',
      kämpft: 'mücadele ediyor (kämpfen)',
      mich: 'beni',
      dich: 'seni',
      nicht: 'değil',
    },
    vocab: [
      { de: 'aussehen', tr: 'görünmek', pron: 'aus-zeen', example: { de: 'Du siehst müde aus.', tr: 'Yorgun görünüyorsun.' } },
      { de: 'fremd', tr: 'yabancı', pron: 'fremt', example: { de: 'Die Stadt ist mir fremd.', tr: 'Şehir bana yabancı.' } },
      { de: 'vergessen', tr: 'unutmak', pron: 'fergesen', example: { de: 'Ich kann dich nicht vergessen.', tr: 'Seni unutamıyorum.' } },
      { de: 'lügen', tr: 'yalan söylemek', pron: 'lügen', example: { de: 'Du lügst!', tr: 'Yalan söylüyorsun!' } },
      { de: 'denken', tr: 'düşünmek', pron: 'denken', example: { de: 'Ich denke an dich.', tr: 'Seni düşünüyorum.' } },
      { de: 'glauben', tr: 'inanmak, sanmak', pron: 'glauben', example: { de: 'Ich glaube dir.', tr: 'Sana inanıyorum.' } },
      { de: 'fehlen', tr: 'eksik olmak; özlenmek', pron: 'feelen', example: { de: 'Du fehlst mir.', tr: 'Seni özlüyorum.' } },
      { de: 'das Wort', tr: 'kelime, söz', article: 'das', pron: 'vort', example: { de: 'Kein Wort mehr!', tr: 'Tek kelime daha yok!' } },
      { de: 'kämpfen', tr: 'mücadele etmek, savaşmak', pron: 'kempfen', example: { de: 'Ich kämpfe um dich.', tr: 'Senin için mücadele ediyorum.' } },
      { de: 'verliebt', tr: 'âşık', pron: 'ferlipt', example: { de: 'Ich bin verliebt.', tr: 'Âşığım.' } },
      { de: 'allein', tr: 'yalnız', pron: 'alayn', example: { de: 'Ich bin allein.', tr: 'Yalnızım.' } },
    ],
    grammar: [
      {
        title: 'dass ile yan cümle — fiil sonda',
        bodyMd:
          '*Weiß sie, **dass** du an mich **denkst**?* `dass` (-dığını / ki) ile kurulan yan cümlede çekimli fiil **en sona** gider: *Ich glaube, **dass** er recht **hat***.',
      },
      {
        title: "fehlen — 'özlemek' Almancada terstir",
        bodyMd:
          '*Du **fehlst mir*** = "Seni özlüyorum" (kelimesi kelimesine: sen bana eksiksin). Özleyen kişi **Dativ** (mir), özlenen kişi **özne** olur.',
      },
      {
        title: 'weil / wenn — sebep ve şart',
        bodyMd:
          '*…**weil** du immer **lügst*** (çünkü hep yalan söylüyorsun), *…**wenn** du sie nicht **liebst*** (eğer onu sevmiyorsan). Bu bağlaçlar da fiili **sona** atar.',
      },
    ],
  },

  // ── 6) CRO — Whatever ────────────────────────────────────────────────
  {
    id: 'whatever',
    slug: 'whatever',
    title: 'Whatever',
    artist: 'CRO',
    audio: '/songs/whatever.mp3',
    lyricsTitle: 'Whatever',
    emoji: '🎈',
    gradient: 'from-sky-500/30 to-emerald-500/20',
    level: 'B1',
    themes: ['Umursamazlık', 'Özgürlük', 'Parti'],
    about:
      "CRO'nun maskeli pop-rap tarzında, 'her şey berbat ama umurumda değil' havasında bir parti şarkısı. Günlük konuşma dili, **ayrılabilen fiiller** ve modal fiiller için iyi bir alıştırma.",
    glossary: {
      schlimmste: 'en kötü (schlimm)',
      woche: 'hafta (die Woche)',
      leben: 'hayat / yaşamak',
      aufstehen: 'kalkmak',
      plan: 'plan (der Plan)',
      frei: 'özgür',
      heim: 'eve',
      morgen: 'yarın / sabah',
      glas: 'bardak (das Glas)',
      spiegel: 'ayna (der Spiegel)',
      allein: 'yalnız',
      nacht: 'gece (die Nacht)',
      sonne: 'güneş (die Sonne)',
      scheint: 'parlıyor (scheinen)',
      feiern: 'kutlamak, parti yapmak',
      frau: 'kadın / eş (die Frau)',
      betrogen: 'aldattı (betrügen)',
      geld: 'para (das Geld)',
      wach: 'uyanık',
      bezahl: 'öde (bezahlen)',
      welt: 'dünya (die Welt)',
      schluck: 'yudum (der Schluck)',
      wein: 'şarap (der Wein)',
      egal: 'fark etmez',
      will: 'istiyorum (wollen)',
      soll: '-meli (sollen)',
      nicht: 'değil',
    },
    vocab: [
      { de: 'die Woche', tr: 'hafta', article: 'die', pron: 'vohe', example: { de: 'Diese Woche war schlimm.', tr: 'Bu hafta berbattı.' } },
      { de: 'aufstehen', tr: 'kalkmak, ayağa kalkmak', pron: 'auf-şteen', example: { de: 'Ich stehe um sieben auf.', tr: "Yedide kalkıyorum." } },
      { de: 'frei', tr: 'özgür', pron: 'fray', example: { de: 'Ich fühl mich frei.', tr: 'Kendimi özgür hissediyorum.' } },
      { de: 'feiern', tr: 'kutlamak, parti yapmak', pron: 'fayern', example: { de: 'Wir feiern die ganze Nacht.', tr: 'Bütün gece parti yapıyoruz.' } },
      { de: 'das Glas', tr: 'bardak; cam', article: 'das', pron: 'glaas', example: { de: 'Ich heb mein Glas.', tr: 'Bardağımı kaldırıyorum.' } },
      { de: 'die Sonne', tr: 'güneş', article: 'die', pron: 'zone', example: { de: 'Die Sonne scheint.', tr: 'Güneş parlıyor.' } },
      { de: 'das Geld', tr: 'para', article: 'das', pron: 'gelt', example: { de: 'Mein Geld ist weg.', tr: 'Param gitti.' } },
      { de: 'betrügen', tr: 'aldatmak', pron: 'betrügen', example: { de: 'Sie hat mich betrogen.', tr: 'Beni aldattı.' } },
      { de: 'egal', tr: 'fark etmez, önemli değil', pron: 'egaal', example: { de: 'Mir ist alles egal.', tr: 'Bana her şey vız gelir.' } },
      { de: 'bezahlen', tr: 'ödemek', pron: 'betsaalen', example: { de: 'Ich bezahle die Runde.', tr: 'Bu turu ben ödüyorum.' } },
    ],
    grammar: [
      {
        title: 'Ayrılabilen fiiller (trennbare Verben)',
        bodyMd:
          '*Ich **stehe** wieder **auf*** (aufstehen). Ayrılabilen fiillerde ön ek (auf-, mit-, an-) cümlenin **sonuna** gider: *Ich **steh**e morgen früh **auf***.',
      },
      {
        title: 'wollen / sollen — modal fiiller',
        bodyMd:
          '*Ich **will** nicht mehr heim* (artık eve gitmek istemiyorum), *…ob ich aufstehen **soll*** (kalkmalı mıyım). Modal çekilir, asıl fiil **mastar** olarak sonda.',
      },
      {
        title: "denn vs. weil — 'çünkü'",
        bodyMd:
          '*…**denn** mir ist egal…* `denn` "çünkü" demektir ama `weil`’in aksine **fiil sırasını bozmaz** (düz cümle): *Ich bleibe, **denn** ich **bin** müde*.',
      },
    ],
  },

  // ── 7) Nena — Irgendwie, irgendwo, irgendwann ───────────────────────
  {
    id: 'irgendwie-irgendwo-irgendwann',
    slug: 'irgendwie-irgendwo-irgendwann',
    title: 'Irgendwie, irgendwo, irgendwann',
    artist: 'Nena',
    audio: '/songs/irgendwie-irgendwo-irgendwann.mp3',
    lyricsTitle: 'Irgendwie, irgendwo, irgendwann',
    emoji: '🌠',
    gradient: 'from-indigo-500/30 to-cyan-500/20',
    level: 'A2',
    themes: ['Aşk', 'Umut', '80ler klasiği'],
    about:
      "Nena'nın 1984 Neue-Deutsche-Welle klasiği. Net, yavaş ve şiirsel sözleriyle Almanca öğrenmenin en sevilen şarkılarından. **irgendwie / irgendwo / irgendwann** belirsiz zarfları ve gelecek vurgusu için harika.",
    glossary: {
      sturz: 'düşüş (der Sturz)',
      raum: 'uzay, mekân (der Raum)',
      zeit: 'zaman (die Zeit)',
      unendlichkeit: 'sonsuzluk',
      fliegen: 'uçmak',
      motten: 'güveler (die Motte)',
      licht: 'ışık (das Licht)',
      genau: 'tam olarak',
      irgendwie: 'bir şekilde',
      irgendwo: 'bir yerde',
      irgendwann: 'bir gün, bir zaman',
      fängt: 'başlar (anfangen)',
      zukunft: 'gelecek (die Zukunft)',
      warte: 'bekliyorum (warten)',
      liebe: 'aşk, sevgi',
      mut: 'cesaret (der Mut)',
      denk: 'düşün (denken)',
      fahren: 'gitmek, sürmek',
      nacht: 'gece (die Nacht)',
      gib: 'ver (geben)',
      hand: 'el (die Hand)',
      schloss: 'şato; kilit (das Schloss)',
      sand: 'kum (der Sand)',
      reif: 'olgun, hazır',
      zärtlichkeit: 'şefkat',
      traum: 'rüya, hayal (der Traum)',
      erwacht: 'uyanır (erwachen)',
      augenblick: 'an, lahza',
      zurück: 'geri',
    },
    vocab: [
      { de: 'die Zeit', tr: 'zaman', article: 'die', pron: 'tsayt', example: { de: 'Die Zeit ist reif.', tr: 'Vakit geldi (zaman olgun).' } },
      { de: 'die Zukunft', tr: 'gelecek', article: 'die', pron: 'tsukunft', example: { de: 'Ich denke an die Zukunft.', tr: 'Geleceği düşünüyorum.' } },
      { de: 'der Mut', tr: 'cesaret', article: 'der', pron: 'muut', example: { de: 'Hab Mut!', tr: 'Cesur ol!' } },
      { de: 'die Hand', tr: 'el', article: 'die', pron: 'hant', example: { de: 'Gib mir die Hand.', tr: 'Elini ver.' } },
      { de: 'der Traum', tr: 'rüya, hayal', article: 'der', pron: 'traum', example: { de: 'ein schöner Traum', tr: 'güzel bir rüya' } },
      { de: 'fliegen', tr: 'uçmak', pron: 'fliigen', example: { de: 'Die Vögel fliegen.', tr: 'Kuşlar uçuyor.' } },
      { de: 'das Licht', tr: 'ışık', article: 'das', pron: 'liht', example: { de: 'Mach das Licht an.', tr: 'Işığı aç.' } },
      { de: 'warten', tr: 'beklemek', pron: 'varten', example: { de: 'Ich warte nicht mehr lang.', tr: 'Artık fazla beklemiyorum.' } },
      { de: 'die Nacht', tr: 'gece', article: 'die', pron: 'naht', example: { de: 'durch die Nacht', tr: 'gecenin içinden' } },
      { de: 'erwachen', tr: 'uyanmak', pron: 'ervahen', example: { de: 'aus einem Traum erwachen', tr: 'bir rüyadan uyanmak' } },
    ],
    grammar: [
      {
        title: 'irgendwie / irgendwo / irgendwann',
        bodyMd:
          '"irgend-" ön eki belirsizlik katar: **irgendwie** (bir şekilde), **irgendwo** (bir yerde), **irgendwann** (bir gün), **irgendwer** (biri), **irgendwas** (bir şey).',
      },
      {
        title: 'Cümle başında zarf, fiil hâlâ 2. sırada',
        bodyMd:
          '*Irgendwie **fängt** … die Zukunft an*. Almancada cümle bir zarfla başlasa bile çekimli fiil **ikinci** kalır; özne fiilden sonra gelir.',
      },
      {
        title: 'anfangen — ayrılabilen fiil (a→ä)',
        bodyMd:
          '*…**fängt** … **an*** (anfangen = başlamak). Ön ek "an" sona gider; ayrıca sesli değişir: ich fange an, du fängst an, es **fängt an**.',
      },
    ],
  },

  // ── 8) Sido feat. Mark Forster — Einer dieser Steine ────────────────
  {
    id: 'einer-dieser-steine',
    slug: 'einer-dieser-steine',
    title: 'Einer dieser Steine',
    artist: 'Sido feat. Mark Forster',
    audio: '/songs/einer-dieser-steine.mp3',
    lyricsTitle: 'Einer dieser Steine',
    emoji: '🪨',
    gradient: 'from-stone-500/30 to-amber-500/20',
    level: 'B1',
    themes: ['Umut', 'Dönüşüm', 'Şükran'],
    about:
      "Sido ve Mark Forster'ın güçlü bir metaforla kurduğu şarkı: anlatıcı, biri tarafından fark edilip kurtarılan 'taşlardan biri'dir. **Geçmiş zaman** (Perfekt / Präteritum) ve mecazlı, duygusal bir dil için güzel — ileri başlangıç için.",
    glossary: {
      leben: 'hayat / yaşamak (das Leben)',
      gezeichnet: 'damgalanmış (zeichnen)',
      umgeben: 'çevrili',
      gitter: 'parmaklık (das Gitter)',
      ewig: 'sonsuza dek',
      gleiche: 'aynı (das Gleiche)',
      schritte: 'adımlar (der Schritt)',
      probleme: 'sorunlar (das Problem)',
      nachts: 'geceleri',
      versunken: 'batmış (versinken)',
      ertrunken: 'boğulmuş (ertrinken)',
      see: 'göl (der See)',
      keiner: 'hiç kimse',
      fehlte: 'eksikti (fehlen)',
      reife: 'olgunluk (die Reife)',
      steine: 'taşlar (der Stein)',
      schleifen: 'yontmak, parlatmak',
      kompass: 'pusula (der Kompass)',
      besonders: 'özel, özellikle',
      meer: 'deniz (das Meer)',
      versenkt: 'batırdı (versenken)',
      platz: 'yer (der Platz)',
      herz: 'kalp (das Herz)',
      geschenkt: 'hediye etti (schenken)',
      ort: 'yer, mekân (der Ort)',
      gewartet: 'bekledi (warten)',
      seite: 'taraf, yan',
      kalt: 'soğuk',
      heimat: 'memleket, yuva (die Heimat)',
      alleine: 'yalnız',
      kamst: 'geldin (kommen)',
    },
    vocab: [
      { de: 'der Stein', tr: 'taş', article: 'der', pron: 'ştayn', example: { de: 'einer dieser Steine', tr: 'bu taşlardan biri' } },
      { de: 'das Herz', tr: 'kalp', article: 'das', pron: 'herts', example: { de: 'in deinem Herz', tr: 'senin kalbinde' } },
      { de: 'der Ort', tr: 'yer, mekân', article: 'der', pron: 'ort', example: { de: 'Kennst du den Ort?', tr: 'Burayı tanıyor musun?' } },
      { de: 'die Heimat', tr: 'memleket, yuva', article: 'die', pron: 'haymat', example: { de: 'ohne Heimat', tr: 'yurtsuz' } },
      { de: 'das Meer', tr: 'deniz', article: 'das', pron: 'meer', example: { de: 'im Meer', tr: 'denizde' } },
      { de: 'der See', tr: 'göl', article: 'der', pron: 'zee', example: { de: 'ein tiefer See', tr: 'derin bir göl' } },
      { de: 'warten', tr: 'beklemek', pron: 'varten', example: { de: 'Ich hab auf dich gewartet.', tr: 'Seni bekledim.' } },
      { de: 'besonders', tr: 'özel; özellikle', pron: 'bezonders', example: { de: 'Du bist besonders.', tr: 'Sen özelsin.' } },
      { de: 'allein', tr: 'yalnız', pron: 'alayn', example: { de: 'Ich war allein.', tr: 'Yalnızdım.' } },
      { de: 'schenken', tr: 'hediye etmek', pron: 'şenken', example: { de: 'Er schenkt ihr ein Lächeln.', tr: 'Ona bir gülümseme armağan ediyor.' } },
    ],
    grammar: [
      {
        title: 'Perfekt — günlük geçmiş zaman (haben/sein + Partizip II)',
        bodyMd:
          '*Du **hast** ihn **mitgenommen***, *Du **bist** vorbeigekommen*. Yardımcı fiil (haben/sein) + 2. ortaç (ge-…-t / ge-…-en) **sonda**.',
      },
      {
        title: 'Präteritum — yazı/şarkı geçmişi',
        bodyMd:
          '*ich **war** allein*, *ich **lag** da*, *bevor du **kamst***. sein→**war**, liegen→**lag**, kommen→**kam**. Şarkı ve hikâyelerde sık görülür.',
      },
      {
        title: 'man muss + mastar — gereklilik',
        bodyMd:
          '*manche Steine **muss man** … **schleifen*** (bazı taşları yontmak gerekir). `man muss …` = "…meli / gerekir".',
      },
    ],
  },
];


const SONG_FUNCTION_WORDS: Record<string, string> = {
  a: 'bir / bir tür',
  ab: '-den itibaren / kapalı',
  ach: 'ah',
  all: 'bütün, tüm',
  alle: 'herkes / tüm',
  allem: 'her şeye',
  allen: 'herkese / tümüne',
  alles: 'her şey',
  als: '-den daha / olarak',
  am: '-de/-da (an dem)',
  an: '-de/-da / yanında',
  auch: 'de/da, ayrıca',
  auf: 'üzerinde / -e',
  aus: '-den, dışarı',
  bei: 'yanında / -de',
  bin: '-im (sein)',
  bis: '-e kadar',
  bist: '-sin (sein)',
  da: 'orada / o zaman',
  dann: 'sonra',
  das: 'bu/o; das artikel',
  dass: '-diğini / ki',
  dein: 'senin',
  deine: 'senin',
  deinem: 'senin (Dativ)',
  deinen: 'senin (Akkusativ)',
  der: 'der artikeli / o',
  dich: 'seni',
  die: 'die artikeli / onlar',
  dir: 'sana / seninle',
  doch: 'ama / yine de / pekiştirme',
  du: 'sen',
  ein: 'bir',
  eine: 'bir',
  einem: 'birine / bir şeyde',
  einen: 'bir (Akkusativ)',
  einer: 'birinin / bir',
  es: 'o / onu',
  für: 'için',
  ganz: 'tamamen / bütün',
  gar: 'hiç / tamamen',
  hab: 'sahibim / yaptım (haben)',
  habe: 'sahibim / yaptım (haben)',
  haben: 'sahip olmak / yardımcı fiil',
  hat: 'sahip / yaptı (haben)',
  heute: 'bugün',
  hier: 'burada',
  ich: 'ben',
  im: 'içinde / -de (in dem)',
  immer: 'her zaman',
  in: 'içinde / -de',
  ist: '-dır / var (sein)',
  ja: 'evet / pekiştirme',
  kein: 'hiçbir / değil',
  keine: 'hiçbir / değil',
  man: 'insan / biri / genel özne',
  mehr: 'daha fazla / artık',
  mein: 'benim',
  meine: 'benim',
  meinem: 'benim (Dativ)',
  meinen: 'benim (Akkusativ)',
  mich: 'beni',
  mir: 'bana',
  mit: 'ile',
  nach: 'sonra / -e doğru',
  nicht: 'değil',
  nie: 'asla',
  noch: 'hâlâ / daha',
  nur: 'sadece',
  ohne: '-siz / olmadan',
  schon: 'çoktan / bile',
  sehr: 'çok',
  sein: 'olmak / onun',
  seit: '-den beri',
  sich: 'kendini / kendine',
  sie: 'o (dişil) / onlar',
  so: 'öyle / bu kadar',
  um: 'etrafında / saat ...de',
  und: 've',
  uns: 'bizi / bize',
  unser: 'bizim',
  vom: '-den (von dem)',
  von: '-den / tarafından',
  vor: 'önce / önünde',
  war: 'idi (sein)',
  was: 'ne',
  weg: 'uzak / gitmiş',
  weil: 'çünkü',
  wenn: 'eğer / ne zaman',
  wer: 'kim',
  wie: 'nasıl / gibi',
  wieder: 'tekrar',
  wir: 'biz',
  wo: 'nerede',
  zu: '-e / çok',
  zum: '-e (zu dem)',
  zurück: 'geri',
};

export function normalizeSongWord(value: string): string {
  return value.toLowerCase().replace(/^[^a-zäöüß]+|[^a-zäöüß]+$/gi, '');
}

export function getSongGlossary(song: Song): Record<string, string> {
  const glossary: Record<string, string> = { ...SONG_FUNCTION_WORDS, ...song.glossary };
  for (const item of song.vocab) {
    const base = normalizeSongWord(item.de.replace(/^(der|die|das)\s+/i, ''));
    if (base && !glossary[base]) glossary[base] = item.tr;
  }
  return glossary;
}

export function getSongDictionaryItems(): VocabItem[] {
  const seen = new Set<string>();
  const out: VocabItem[] = [];
  for (const song of SONGS) {
    for (const item of song.vocab) {
      const key = item.de.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    for (const [de, tr] of Object.entries(getSongGlossary(song))) {
      if (seen.has(de)) continue;
      seen.add(de);
      out.push({ de, tr });
    }
  }
  return out;
}

export function getSong(idOrSlug: string): Song | undefined {
  return SONGS.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}
