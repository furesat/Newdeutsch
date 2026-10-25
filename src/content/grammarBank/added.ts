import { topicFromRow, type LessonRow } from './types';
import type { GrammarTable } from '@/types/content';

// Phase 3: topics that were missing from the bank. Same row format as the level files;
// each topic also has an entry in extrasAdded.ts (practice set, examples, links).
const rows: LessonRow[] = [
  ['zahlen', 'A1', 'modifiers', 'Zahlen · Sayılar, ters okunan onlar ve sıra sayıları',
    '1–12 ezberlenir (eins, zwei … zwölf). 13–19 **birler + zehn**: dreizehn, vierzehn; dikkat: **sechzehn, siebzehn** (s ve en düşer). 21–99 arasında Almanca **önce birleri, sonra onları** söyler ve **und** ile bağlar: **einundzwanzig** = bir-ve-yirmi = 21. Yazarken tek kelimedir.\n\nSıra sayıları (birinci, ikinci …) **1–19 için -t-**, **20’den itibaren -st-** alır ve sıfat gibi çekimlenir: der erste, der zweite, der dritte, der siebte, der zwanzigste. Tarihte **am + sıra sayısı + -en**: am ersten Mai. Yazıda rakamdan sonraki nokta “-inci” demektir: am 1. Mai.',
    '21–99: birler + und + onlar · sıra: 1–19 -t-, 20+ -st-', '47 → sieben + und + vierzig → siebenundvierzig.|3. → dritte; 7. → siebte; 20. → zwanzigste.|Tarih: am + sıra sayısı + -en → am dritten März.',
    'Bir telefon numarası ya da fiyat duyduğunu düşün: Almanca konuşan kişi 65 için önce “fünf” der, sonra “sechzig”. Kulağın ilk duyduğu rakamı hemen yazmak yerine sayının sonunu beklemeyi alışkanlık yap. Eski analog saatlerde olduğu gibi, birler önce gelir.',
    [['Die Wohnung kostet achthundertfünfzig Euro.', 'Daire sekiz yüz elli avro.'], ['Mein Geburtstag ist am einundzwanzigsten Juni.', 'Doğum günüm yirmi bir haziranda.']],
    ['sechzehn ve siebzehn: sechszehn/siebenzehn yazma.', 'eins sayı sayarken; ein Kaffee, eine Tasse isimle birlikte.'],
    '34 Almanca nasıl söylenir?', ['vierunddreißig', 'dreißigundvier', 'dreiundvierzig'], 'vierunddreißig', 'Önce birler (vier), sonra und, sonra onlar (dreißig): vierunddreißig.'],
  ['welch-was-fuer', 'A2', 'nouns', 'welcher? / was für ein? · Hangisi, ne tür?',
    '**welch-** belli bir gruptan seçim sorar ve **der/die/das gibi çekimlenir**: Welcher Bus fährt zum Bahnhof? Welche Jacke nimmst du? Welches Zimmer ist frei? Akkusativ erilde **welchen**: Welchen Film siehst du?\n\n**was für ein-** türü/niteliği sorar ve **ein gibi çekimlenir**; für burada hâl belirlemez: Was für ein Auto hast du? – Ein kleines. Çoğulda ve sayılamayanlarda ein düşer: Was für Bücher liest du? Cevapta da benzer belirleyici kullanılır: welcher → der/dieser; was für ein → ein/einen.',
    'welch- + der-eki · was für + ein-eki', 'Seçim mi (bu mu, şu mu)? → welch-.|Tür mü (nasıl bir)? → was für ein.|Eki ismin hâline göre koy: welchen / was für einen.',
    'Bir mağazada üç ceket gösteriliyorsa “Welche Jacke gefällt dir?” diye sorarsın: seçenekler belli. Arkadaşın yeni bir ceket aldığını söylerse “Was für eine Jacke?” dersin: rengini, türünü merak ediyorsun. Biri hazır listeden seçtirir, öbürü tarif ister.',
    [['Welchen Zug nimmst du? – Den um acht.', 'Hangi trene biniyorsun? – Saat sekizdekine.'], ['Was für ein Mensch ist dein Chef?', 'Şefin nasıl bir insan?']],
    ['was für einen: für Akkusativ istemez; hâli fiil belirler (Was für ein Auto ist das? → Nominativ).', 'welch- cevabında ein değil der/dieser kullanılır.'],
    '___ Zimmer möchten Sie? – Das mit Balkon.', ['Welches', 'Welcher', 'Was für'], 'Welches', 'Belli odalar arasından seçim, das Zimmer nötr: welches.'],
  ['possessivpronomen', 'A2', 'nouns', 'Possessivpronomen · meiner, deins, ihre (isimsiz iyelik)',
    'İsmi tekrar etmeden iyelik söylerken iyelik sözcüğü **kendi başına** durur ve **der/die/das ekini** taşır: Ist das dein Schlüssel? – Ja, das ist **meiner**. Ist das deine Tasche? – Ja, **meine**. Ist das dein Handy? – Ja, **meins** (yazıda meines).\n\nHâl de değişir: Ich habe meinen Schirm vergessen. Kannst du mir **deinen** leihen? Dativ: Mit **meinem** fahren wir. Aynı mantık **keiner, keine, keins** ve **einer, eine, eins** için de geçerlidir: Hast du einen Stift? – Ja, ich habe **einen**.',
    'mein- + der/die/das eki (isim olmadan)', 'İsmi bul ve cinsiyetini belirle: der Schlüssel.|İsimsiz iyelik: mein + er → meiner.|Hâl değişirse eki değiştir: Akkusativ meinen.',
    'Kafede iki şemsiye kapıda duruyor. “Das ist mein Schirm” yerine kısaca “Das ist meiner” dersin. İsim söylenmediği için cinsiyet bilgisi ekle taşınır; dinleyen kişi -er’den erkil bir ismi kastettiğini anlar.',
    [['Das ist nicht mein Platz, das ist Ihrer.', 'Bu benim yerim değil, sizin.'], ['Mein Handy ist leer. Kann ich deins benutzen?', 'Telefonumun şarjı bitti. Seninkini (telefonunu) kullanabilir miyim?']],
    ['İsim yokken mein değil meiner/meins: “Das ist mein” eksik kalır.', 'Nötrde konuşmada meins, yazıda meines.'],
    'Ist das dein Kuli? – Ja, das ist ___.', ['meiner', 'mein', 'meine'], 'meiner', 'der Kuli eril, isim tekrarlanmıyor: meiner.'],
  ['pronominaladverbien', 'B1', 'sentence', 'da- / wo-Wörter · darauf, worauf, damit',
    'Edat isteyen fiillerde (warten auf, denken an, sich freuen über) bir **şey** yerine zamir kullanırken **da + edat** gelir: Ich warte auf den Bus → Ich warte **darauf**. Edat sesli harfle başlıyorsa araya **-r-** girer: dar-auf, dar-über, dar-an. Soru için **wo(r) + edat**: **Worauf** wartest du?\n\n**Kişiler** için bu biçim kullanılmaz; edat + zamir gelir: Ich warte **auf ihn**. **Auf wen** wartest du? da-Wort bir yan cümleyi veya mastarı da önceden işaret edebilir: Ich freue mich **darauf, dass** du kommst / dich **zu sehen**.',
    'Şey: da(r) + edat · soru: wo(r) + edat · kişi: edat + zamir', 'Fiilin edatını bul: denken an.|Şey mi kişi mi? Şey → daran / woran.|Kişi → an ihn / an wen.',
    'Bir arkadaşın “Ich denke an den Urlaub” dedi. Sen “Ben de onu düşünüyorum” derken tatil kelimesini tekrar etmeden “Ich denke auch daran” dersin. Ama düşündüğün kişi bir insansa, “an ihn” dersin; da-Wörter canlıları değil, şeyleri ve fikirleri işaret eder.',
    [['Worüber sprecht ihr? – Über die Prüfung. Wir sprechen schon lange darüber.', 'Ne hakkında konuşuyorsunuz? – Sınav hakkında. Çoktandır onun hakkında konuşuyoruz.'], ['Ich freue mich darauf, dich zu sehen.', 'Seni görmeyi dört gözle bekliyorum.']],
    ['Kişiler için daran/darauf değil: an ihn, auf sie.', 'Sesli harfle başlayan edatta -r- unutma: darauf (daauf değil).'],
    'Interessierst du dich für Politik? – Ja, ich interessiere mich ___.', ['dafür', 'für sie', 'wofür'], 'dafür', 'Politik bir şey (kişi değil) ve cevap cümlesi: da + für → dafür.'],
  ['lassen', 'B1', 'verbs', 'lassen · Yaptırmak, izin vermek, bırakmak',
    '**lassen** üç ana anlam taşır ve mastarla kurulduğunda mastar **sona** gider: (1) **yaptırmak**: Ich lasse mein Auto reparieren (başkası tamir eder). (2) **izin vermek**: Lass mich das machen! Die Eltern lassen das Kind spielen. (3) **bırakmak/unutmak**: Ich habe den Schirm im Bus gelassen.\n\nÇekimde a → ä: du lässt, er lässt. Mastarla Perfekt’te **çift mastar** gelir: Ich habe das Auto reparieren **lassen** (gelassen değil). Kendine yaptırmak: sich + Dativ: Ich lasse **mir** die Haare schneiden. sich lassen ayrıca “-ebilir” anlamı verir: Das lässt sich ändern.',
    'lassen (çekimli) + … + mastar · Perfekt: haben … mastar + lassen', 'Kim yapıyor? Başkası → yaptırmak.|lassen’i özneye göre çek: er lässt.|Mastarı sona koy; Perfekt’te lassen mastar kalır.',
    'Saçını kendin kesmiyorsun, kuaföre kestiriyorsun: Almanca bunu “Ich lasse mir die Haare schneiden” diye anlatır. Türkçedeki “-tir/-dir” ettirgen ekinin işini lassen üstlenir; yapan kişi cümlede çoğu zaman görünmez.',
    [['Wir lassen die Küche renovieren.', 'Mutfağı yeniletiyoruz.'], ['Lass mich bitte ausreden!', 'Lütfen sözümü bitirmeme izin ver!']],
    ['Perfekt + mastar: habe … reparieren lassen, gelassen değil.', 'er lässt (ä); lasst yalnızca ihr biçimidir.'],
    'Ich ___ meine Zeugnisse übersetzen. (yaptırıyorum)', ['lasse', 'lässt', 'lassen'], 'lasse', 'ich → lasse; asıl eylem (übersetzen) mastar olarak sonda.'],
  ['hin-her', 'B1', 'modifiers', 'hin / her · Konuşana doğru mu, ondan uzağa mı?',
    '**her** konuşana **doğru**, **hin** konuşandan **uzağa** olan hareketi gösterir: Komm **her**! (bana gel) – Geh **hin**! (oraya git). Soru sözcükleriyle: **Woher** kommst du? (nereden) – **Wohin** gehst du? (nereye).\n\nYön zarflarında edatla birleşir: **herein** (içeri, bana doğru), **hinaus** (dışarı, benden uzağa), **herunter/hinunter**, **herauf/hinauf**. Konuşmada çoğu zaman kısalır ve ayrım kaybolur: **rein, raus, runter, rauf**. Ayrılabilen fiillerde ön ek gibi davranır: Kommen Sie herein! Er geht hinaus.',
    'her = konuşana doğru · hin = konuşandan uzağa', 'Konuşan nerede duruyor?|Hareket ona mı geliyor (her), ondan mı gidiyor (hin)?|Edatla birleştir: herein / hinaus.',
    'Sen odadasın ve kapı çalınıyor: “Herein!” dersin, misafir sana doğru giriyor. Çocuğu bahçeye gönderirken “Geh hinaus!” dersin, senden uzaklaşıyor. Aynı kapı, aynı hareket; değişen tek şey konuşanın bakış noktasıdır.',
    [['Woher kommst du? – Aus Linz. Und wohin fährst du? – Nach Graz.', 'Nereden geliyorsun? – Linz’den. Nereye gidiyorsun? – Graz’a.'], ['Kannst du bitte herunterkommen?', 'Aşağı iner misin lütfen? (ben aşağıdayım)']],
    ['Konuşmada rein/raus her iki yön için kullanılır; yazıda herein/hinein ayrımı korunur.', 'woher = nereden, wohin = nereye; wo = nerede (hareket yok).'],
    'Kapı çalındı, sen içeridesin: „___!“', ['Herein', 'Hinein', 'Hinaus'], 'Herein', 'Gelen kişi konuşana doğru (içeri) hareket ediyor: herein.'],
  ['wortbildung', 'B2', 'style', 'Wortbildung · Birleşik isimler ve cinsiyet gösteren ekler',
    '**Birleşik isimlerde** (Komposita) son parça ana isimdir ve **artikeli belirler**: der Bahnhof + die Uhr → **die** Bahnhofsuhr. Önceki parçalar niteler: Haustür = evin kapısı. Bazen araya bağlantı sesi girer: Arbeit**s**platz, Liebe**s**brief, Tag**es**zeit.\n\nBazı ekler cinsiyeti güvenilir biçimde gösterir: **-ung, -heit, -keit, -schaft, -ion, -tät → die** (die Wohnung, die Freiheit, die Möglichkeit, die Freundschaft, die Nation, die Universität); **-chen, -lein, -ment, -um → das** (das Mädchen, das Dokument, das Zentrum); **-er (yapan kişi), -ismus, -ling → der** (der Lehrer, der Tourismus, der Frühling). Olumsuz anlam için **un-**: unmöglich, die Unordnung.',
    'Son parça = artikel · ek → cinsiyet (-ung/-heit/-keit → die)', 'Birleşik ismi parçalara ayır: Kinder + Garten.|Son parçanın artikelini al: der Garten → der Kindergarten.|Ek varsa cinsiyeti ekten oku: -keit → die.',
    'Uzun bir Almanca ismi bir tren gibi düşün: lokomotif en sondadır ve bütün treni o çeker. Donaudampfschifffahrt ne kadar uzun olursa olsun, die Fahrt sonda olduğu için dişildir. Okurken sondan başa doğru çözersen anlam da kendiliğinden açılır.',
    [['die Haustür = das Haus + die Tür', 'ev kapısı (son parça die Tür → die)'], ['Die Freundlichkeit des Personals hat mir gefallen.', 'Personelin nezaketi hoşuma gitti.']],
    ['Birleşik ismin artikeli ilk parçadan değil son parçadan gelir.', 'Ek kuralları kesin değil eğilimdir; -er ekli das Fenster gibi istisnalar vardır.'],
    'das Kind + der Garten → ___ Kindergarten', ['der', 'das', 'die'], 'der', 'Artikeli son parça belirler: der Garten → der Kindergarten.'],
  ['es-korrelat', 'B2', 'sentence', '„es“ · Yer tutucu, gönderme ve kişisiz yapılar',
    '**es** her zaman “o (nötr şey)” demek değildir. (1) **Kişisiz fiiller**: Es regnet. Es gibt … Es geht mir gut. (2) **Yer tutucu (Platzhalter)**: ön alanı doldurur, asıl özne sonra gelir ve öge başka yere geçince es düşer: **Es** kamen viele Gäste → Viele Gäste kamen.\n\n(3) **Korrelat**: dass-cümlesi veya mastar grubunu önceden haber verir: Ich finde **es** gut, **dass** du kommst. Es freut mich, dich zu sehen. Yan cümle ön alana geçerse es çoğunlukla düşer: Dass du kommst, freut mich. (4) **Kişisiz edilgen**: **Es** wird hier nicht geraucht → Hier wird nicht geraucht.',
    'es: kişisiz özne · ön alan tutucu · yan cümleyi önceden haber verme', 'Fiil kişisiz mi (regnen, geben)? → es zorunlu.|es yalnızca ön alanı mı dolduruyor? → başka öge başa gelince düşer.|dass/zu yapısını mı işaret ediyor? → korelat.',
    'Bir sahnede perde açılmadan önce sunucu “Es kommt jetzt …” der: asıl oyuncu daha sonra sahneye çıkar. es bazen sadece sahneyi açan sunucudur, asıl rolü cümlenin başka bir parçası oynar. Oyuncu başa geçince sunucuya gerek kalmaz.',
    [['Es freut mich, dass ihr gekommen seid.', 'Gelmenize sevindim.'], ['Gestern wurde bis Mitternacht getanzt.', 'Dün gece yarısına kadar dans edildi.']],
    ['Platzhalter es ön alan dışında kullanılmaz: Viele Gäste kamen (es yok).', 'Es gibt’teki es her zaman kalır: Hier gibt es …'],
    'Hangi cümlede es düşmelidir?', ['Heute es kamen viele Gäste.', 'Es regnet heute.', 'Heute gibt es Fisch.'], 'Heute es kamen viele Gäste.', 'Ön alan Heute ile doluysa yer tutucu es gerekmez: Heute kamen viele Gäste.'],
];

export const ADDED_BANK = rows.map(topicFromRow);

export const ADDED_TABLES: Record<string, GrammarTable[]> = {
  zahlen: [{ headers: ['Sayı', 'Almanca', 'Sıra (der …)'], rows: [
    ['1', 'eins', 'erste'], ['2', 'zwei', 'zweite'], ['3', 'drei', 'dritte'], ['7', 'sieben', 'siebte'], ['8', 'acht', 'achte'],
    ['16', 'sechzehn', 'sechzehnte'], ['17', 'siebzehn', 'siebzehnte'], ['20', 'zwanzig', 'zwanzigste'], ['21', 'einundzwanzig', 'einundzwanzigste'],
    ['30', 'dreißig', 'dreißigste'], ['100', 'hundert', 'hundertste'], ['1000', 'tausend', 'tausendste'],
  ] }],
  possessivpronomen: [{ headers: ['Hâl', 'Eril', 'Dişil', 'Nötr', 'Çoğul'], rows: [
    ['Nominativ', 'meiner', 'meine', 'meins / meines', 'meine'], ['Akkusativ', 'meinen', 'meine', 'meins / meines', 'meine'], ['Dativ', 'meinem', 'meiner', 'meinem', 'meinen'],
  ] }],
  pronominaladverbien: [{ headers: ['Edat', 'Şey', 'Soru', 'Kişi'], rows: [
    ['auf', 'darauf', 'worauf?', 'auf ihn / auf wen?'], ['an', 'daran', 'woran?', 'an sie / an wen?'], ['über', 'darüber', 'worüber?', 'über ihn / über wen?'],
    ['mit', 'damit', 'womit?', 'mit ihr / mit wem?'], ['für', 'dafür', 'wofür?', 'für ihn / für wen?'], ['von', 'davon', 'wovon?', 'von ihm / von wem?'],
  ] }],
  wortbildung: [{ headers: ['Ek', 'Cinsiyet', 'Örnek'], rows: [
    ['-ung', 'die', 'die Wohnung'], ['-heit / -keit', 'die', 'die Freiheit, die Möglichkeit'], ['-schaft', 'die', 'die Freundschaft'], ['-ion / -tät', 'die', 'die Nation, die Universität'],
    ['-chen / -lein', 'das', 'das Mädchen, das Fräulein'], ['-ment / -um', 'das', 'das Dokument, das Zentrum'], ['-ismus / -ling', 'der', 'der Tourismus, der Frühling'],
  ] }],
};
