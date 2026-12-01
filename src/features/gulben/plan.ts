import type { VocabItem } from '@/types/content';
import words from './words.json';

// A1 dersleri mevcut kurstan gelir; sıra ve haftalık görevler bu plana özeldir.
export const WEEKS = [
  { title: 'Tanışma ve ilk cümleler', focus: 'Alfabe, selamlaşma, soru sözcükleri, sein / haben ve kişi zamirleri.', modules: ['m00', 'm01', 'm02'], video: ['Sein ve haben', 'German with Begi Begi', 'YFXBI1-aDsE'], task: 'Kendini, nereli olduğunu ve nerede yaşadığını 5 cümleyle anlat.' },
  { title: 'Aile, artikeller ve iyelik', focus: 'der / die / das, çoğul, mein / dein ve basit olumsuzluk.', modules: ['m03'], video: ['Artikel nedir?', 'German with Begi Begi', 'prCfES7w7wQ'], task: 'Aileni ve bir arkadaşını 5 basit cümleyle tanıt.' },
  { title: 'Günlük hayat ve saat', focus: 'Şimdiki zaman, fiil çekimi, saatler, kelime sırası ve ayrılabilen fiiller.', modules: ['m04'], video: ['Saatler', 'Hadi Almanca', 'IMD9fB6zdws'], task: 'Bir gününü saatleriyle anlat: Ich stehe um sieben Uhr auf.' },
  { title: 'Yemek ve alışveriş', focus: 'Akkusativ, möchten, fiyat sorma ve sipariş verme.', modules: ['m05', 'm06'], video: ['Akkusativ nedir?', 'İleri Eğitim', 'YG7gcM6fSrY'], task: 'Bir alışveriş listesi yaz ve üç ürün için fiyat sor.' },
  { title: 'Ev, şehir ve ulaşım', focus: 'Wo / wohin, basit yönler ve sık kullanılan Dativ edatları.', modules: ['m07', 'm08'], video: ['Dativ nedir?', 'German with Begi Begi', '0v9FefGFG4w'], task: 'Evini anlat ve istasyona nasıl gideceğini sor.' },
  { title: 'Boş zaman, iş ve planlar', focus: 'können, müssen, wollen; modal fiil ve mastarın yeri.', modules: ['m09', 'm10'], video: ['Modal fiiller ve cümle yapısı', "Almanca'nın Kodları", 'yXbvqYCK7vc'], task: 'Neler yapabildiğini, yapmak istediğini ve yapman gerektiğini söyle.' },
  { title: 'Sağlık, hava ve günlük ihtiyaçlar', focus: 'Doktor, vücut, hava, kıyafet ve basit rica cümleleri.', modules: ['m11', 'm12'], video: ['A1 genel tekrar: sorular ve olumsuzluk', 'Master Of Language Hacking | Türkçe', 'Kb1dvpef8H8'], task: 'Randevu iste, bir şikâyetini ve bugünkü havayı anlat.' },
  { title: 'Geçmişe giriş ve tekrar', focus: 'Perfekt: haben / sein ile basit geçmiş; tüm A1 konularını karıştırarak tekrar ve sınav provası.', modules: ['m13', 'm14'], video: ['Perfekt: geçmiş zamana giriş', 'Master Of Language Hacking | Türkçe', 'BWcyN6zxMyo'], task: 'Dün ne yaptığını 5 cümleyle anlat; zorlandığın derslere dön.' },
] as const;

// Fixed selection from the existing structured A1 vocabulary, with essential pronouns and questions.
export function planWords(): Pick<VocabItem, 'de' | 'tr' | 'example'>[][] {
  return words;
}

export const EXTRA_VIDEOS: Record<number, { title: string; channel: string; url: string }> = {
  1: { title: 'İyelik: mein / dein', channel: 'Frau Genç ile Almanca', url: 'https://www.youtube.com/watch?v=V0mDky2F0k4' },
  2: { title: 'Ayrılabilen fiiller', channel: "Almanca'nın Kodları", url: 'https://www.youtube.com/watch?v=pVitXxlaSHQ' },
  4: { title: 'Dativ alan edatlar', channel: 'Almanca öğretiyoruz', url: 'https://www.youtube.com/watch?v=14NPBQn0IsE' },
};

/** A "step" is one small, tickable piece of weekly work on top of the module lessons. */
export type Step = { to: string; label: string; min: number };
const g = (id: string, label: string, min = 10): Step => ({ to: `/grammar?topic=${id}`, label, min });
const REVIEW: Step = { to: '/review', label: 'Tekrar kartları: bugünün kartlarını bitir', min: 10 };
const SPEAK: Step = { to: '/sprechen', label: 'Konuşma laboratuvarı: sesli söyle, tekrar et', min: 10 };
const LISTEN: Step = { to: '/unterwegs', label: 'Dinleme: yürürken / yolda bir bölüm', min: 10 };
const ARTICLES: Step = { to: '/artikel', label: 'Artikel antrenörü: der / die / das refleksi', min: 10 };

/** Extra weekly work. Index = week. Lessons, the video, the words and the speaking task are listed separately. */
export const WEEK_STEPS: Step[][] = [
  [g('3.2', 'Fiil çekimi: kök + kişi eki'), g('3.3', 'sein ve haben'), REVIEW, SPEAK],
  [g('3.5', 'İsim = artikel + sözcük'), g('3.6', 'Çoğul biçimleri'), g('3.14', 'mein / dein / kein'), ARTICLES, ARTICLES, REVIEW],
  [g('3.9', 'Cümlede fiil ikinci sırada'), g('3.12', 'Ayrılabilen fiiller'), g('3.21', 'um / am / im: saat, gün, ay'), LISTEN, REVIEW],
  [g('3.7', 'Akkusativ: wen / was?'), g('3.8', 'kein ve nicht'), ARTICLES, SPEAK, REVIEW],
  [g('3.10', 'Soru sözcükleri: wo / wohin / woher'), g('3.16', 'Edat + hâl'), g('3.22', 'Dativ: dem / der / den'), LISTEN, REVIEW],
  [g('3.11', 'Modal fiil + mastar'), LISTEN, SPEAK, REVIEW],
  [g('3.13', 'Emir kipi: du / ihr / Sie'), g('3.18', 'sein + sıfat, gern'), SPEAK, REVIEW],
  [g('3.17', 'Perfekt: haben / sein + Partizip II'), { to: '/exam?mode=goethe-a1', label: 'Goethe A1 deneme sınavı (süresiz pratik): 1 bölüm', min: 30 }, SPEAK, REVIEW],
];

export type BridgeCheck = { q: string; options: string[]; answer: string; why: string };
export type Bridge = {
  title: string;
  why: string;
  rules: string[];
  examples: [string, string][];
  checks: BridgeCheck[];
  grammar: string[];
  a2: string;
};

/**
 * One short "bridge to A2" per week (about 15 minutes). A1 never goes deep on these, but A2 module 1–6
 * assumes them, so Gülben meets each idea once, calmly, before the course expects it.
 */
export const BRIDGES: Bridge[] = [
  {
    title: 'war / hatte: dünü anlatmanın en kısa yolu',
    why: 'A2’nin ilk haftasında herkes “eskiden / dün” anlatır. sein ve haben için Almanlar konuşmada Perfekt değil, kısa biçimi kullanır.',
    rules: ['sein → war: ich war · du warst · er/sie/es war · wir waren · ihr wart · sie/Sie waren.', 'haben → hatte: ich hatte · du hattest · er hatte · wir hatten · ihr hattet · sie/Sie hatten.', 'ich ve er/sie/es biçimleri aynıdır: ich war, er war.'],
    examples: [['Gestern war ich zu Hause.', 'Dün evdeydim.'], ['Wo warst du am Wochenende?', 'Hafta sonu neredeydin?'], ['Ich hatte keine Zeit.', 'Zamanım yoktu.'], ['Wir waren im Kino.', 'Sinemadaydık.'], ['Hattest du Hunger?', 'Acıkmış mıydın?']],
    checks: [
      { q: 'Gestern ___ wir in Wien.', options: ['war', 'waren', 'wart'], answer: 'waren', why: 'wir ile sein: waren.' },
      { q: 'Ich ___ gestern Kopfschmerzen.', options: ['hatte', 'hattest', 'hat'], answer: 'hatte', why: 'ich ile haben: hatte.' },
      { q: '“Dün evdeydin.”', options: ['Du bist gestern zu Hause.', 'Du warst gestern zu Hause.', 'Du war gestern zu Hause.'], answer: 'Du warst gestern zu Hause.', why: 'du ile sein: warst.' },
    ],
    grammar: ['3.25', 'praeteritum'],
    a2: 'A2 Modül 1 · Geçmişimi Anlatıyorum',
  },
  {
    title: 'Akkusativ: yalnızca eril değişir',
    why: 'A2 boyunca “ein / mein / kein” hep Akkusativ’de karşına çıkar. Kural küçük: sadece der-sözcükleri (eril) değişir.',
    rules: ['der → den · ein → einen · mein → meinen · kein → keinen.', 'die, das ve çoğul aynı kalır: eine Tasche, ein Buch, meine Eltern.', 'Akkusativ isteyen sık fiiller: haben, brauchen, suchen, kaufen, sehen, mögen.'],
    examples: [['Ich habe einen Bruder.', 'Bir erkek kardeşim var.'], ['Ich habe eine Schwester.', 'Bir kız kardeşim var.'], ['Siehst du meinen Schlüssel?', 'Anahtarımı görüyor musun?'], ['Wir haben keinen Hund.', 'Köpeğimiz yok.'], ['Ich suche mein Handy.', 'Telefonumu arıyorum.']],
    checks: [
      { q: 'Ich brauche ___ Stift. (der Stift)', options: ['ein', 'einen', 'einem'], answer: 'einen', why: 'der Stift eril; Akkusativ’de ein → einen.' },
      { q: 'Sie hat ___ Tasche. (die Tasche, “yok”)', options: ['kein', 'keine', 'keinen'], answer: 'keine', why: 'Dişil değişmez: keine Tasche.' },
      { q: 'Ich sehe ___ Vater. (“babamı”)', options: ['mein', 'meinen', 'meinem'], answer: 'meinen', why: 'der Vater eril; Akkusativ: meinen Vater.' },
    ],
    grammar: ['3.7', '3.14'],
    a2: 'A2 Modül 2 ve 4 · her yerde',
  },
  {
    title: 'seit / vor / nach: zamanı doğru anlat',
    why: 'A2 geçmişi anlatır. “Üç yıldır”, “bir hafta önce”, “işten sonra” demek için bu üç sözcük yeter.',
    rules: ['seit + Dativ: hâlâ süren süre (seit zwei Jahren = iki yıldır).', 'vor + Dativ: geride kalmış an (vor einer Woche = bir hafta önce).', 'nach + Dativ: sonra (nach der Arbeit). Üçü de Dativ ister; sıkça kalıp olarak öğren.'],
    examples: [['Ich lerne seit einem Monat Deutsch.', 'Bir aydır Almanca öğreniyorum.'], ['Ich wohne seit 2020 in Wien.', '2020’den beri Viyana’da yaşıyorum.'], ['Vor einer Woche war ich krank.', 'Bir hafta önce hastaydım.'], ['Nach der Arbeit gehe ich einkaufen.', 'İşten sonra alışverişe giderim.'], ['Um acht Uhr, am Montag, im Dezember.', 'Saat sekizde, pazartesi günü, Aralık’ta.']],
    checks: [
      { q: 'Ich wohne ___ drei Jahren hier. (hâlâ burada)', options: ['seit', 'vor', 'nach'], answer: 'seit', why: 'Süre devam ediyor: seit.' },
      { q: '“Üç gün önce”', options: ['seit drei Tagen', 'vor drei Tagen', 'nach drei Tagen'], answer: 'vor drei Tagen', why: 'Geride kalmış zaman: vor.' },
      { q: '___ dem Essen trinke ich Tee.', options: ['Nach', 'Seit', 'Um'], answer: 'Nach', why: 'Yemekten sonra: nach.' },
    ],
    grammar: ['zeitpraepositionen', '3.21'],
    a2: 'A2 Modül 1 · Geçmişimi Anlatıyorum',
  },
  {
    title: 'mir / dir / ihm: “hoşuma gidiyor” nasıl kurulur',
    why: 'A2’nin ikinci modülü Dativ ile başlar. Önce küçük bir kapı: Das schmeckt mir. Çevirirken değil, kalıp olarak öğren.',
    rules: ['ich → mir · du → dir · er → ihm · sie → ihr · wir → uns · ihr → euch · sie → ihnen · Sie → Ihnen.', 'Dativ isteyen sık fiiller: schmecken, gefallen, helfen, gehören, passen, danken.', 'Das schmeckt mir: yemek özne, sen “kime?” kısmısın.'],
    examples: [['Die Suppe schmeckt mir.', 'Çorba hoşuma gidiyor.'], ['Wie schmeckt dir der Kaffee?', 'Kahveyi nasıl buldun?'], ['Das Hemd gefällt mir, aber es passt mir nicht.', 'Gömlek hoşuma gidiyor ama bana olmuyor.'], ['Können Sie mir helfen?', 'Bana yardım edebilir misiniz?'], ['Ich gebe dir das Rezept.', 'Sana tarifi veriyorum.']],
    checks: [
      { q: 'Das Essen schmeckt ___ gut. (bana)', options: ['mich', 'mir', 'ich'], answer: 'mir', why: 'schmecken Dativ ister: mir.' },
      { q: 'Können Sie ___ helfen? (bana)', options: ['mir', 'mich', 'mein'], answer: 'mir', why: 'helfen Dativ ister.' },
      { q: 'Wir danken ___. (size, resmî)', options: ['Sie', 'Ihnen', 'Ihr'], answer: 'Ihnen', why: 'Resmî Sie’nin Dativ’i Ihnen (büyük harfle).' },
    ],
    grammar: ['3.24', 'dativ-akkusativ-objekte'],
    a2: 'A2 Modül 2 · Aile, İlişkiler ve Kutlamalar',
  },
  {
    title: 'wo? → Dativ · wohin? → Akkusativ',
    why: 'A2 Modül 3’ün ana konusu bu. Şimdi sadece fikri tanı: durma yeri mi soruyorsun, gidilen yer mi?',
    rules: ['in, an, auf, unter, über, vor, hinter, neben, zwischen: iki hâlli edatlar.', 'Wo? (nerede duruyor) → Dativ: auf dem Tisch, in der Küche.', 'Wohin? (nereye koyuyor/gidiyor) → Akkusativ: auf den Tisch, in die Küche. Yalnızca der ve das değişir; die → der/die.'],
    examples: [['Das Buch liegt auf dem Tisch.', 'Kitap masanın üstünde duruyor.'], ['Ich lege das Buch auf den Tisch.', 'Kitabı masanın üstüne koyuyorum.'], ['Die Lampe steht neben dem Sofa.', 'Lamba kanepenin yanında duruyor.'], ['Wir gehen in die Stadt.', 'Şehre gidiyoruz.'], ['Wir sind in der Stadt.', 'Şehirdeyiz.']],
    checks: [
      { q: 'Die Katze sitzt auf ___ Stuhl. (wo?)', options: ['dem', 'den', 'der'], answer: 'dem', why: 'Wo? → Dativ; der Stuhl → dem Stuhl.' },
      { q: 'Ich gehe in ___ Park. (wohin?)', options: ['dem', 'den', 'die'], answer: 'den', why: 'Wohin? → Akkusativ; der Park → den Park.' },
      { q: 'Das Bild hängt an ___ Wand. (wo?)', options: ['der', 'die', 'den'], answer: 'der', why: 'Wo? → Dativ; die Wand → der Wand.' },
    ],
    grammar: ['3.23', 'wechselpraepositionen'],
    a2: 'A2 Modül 3 · Ev, Taşınma ve Komşular',
  },
  {
    title: 'weil: fiil cümlenin sonuna gider',
    why: 'Bu, A2’de en çok şaşırtan şeydir: sebep söyleyince fiil sona kaçar. Denn’de kaçmaz; farkı bir kez gör.',
    rules: ['denn + ana cümle: fiil ikinci sırada kalır (…, denn ich bin müde).', 'weil + yan cümle: çekimli fiil en sona gider (…, weil ich müde bin).', 'Modal ya da Perfekt varsa en sonda ikisi yan yana durur: …, weil ich arbeiten muss. / …, weil ich gearbeitet habe.'],
    examples: [['Ich bleibe zu Hause, denn ich bin müde.', 'Evde kalıyorum çünkü yorgunum.'], ['Ich bleibe zu Hause, weil ich müde bin.', 'Evde kalıyorum çünkü yorgunum.'], ['Ich komme nicht, weil ich arbeiten muss.', 'Gelmiyorum çünkü çalışmam gerek.'], ['Er ist müde, weil er spät ins Bett gegangen ist.', 'Yorgun, çünkü geç yattı.'], ['Wir lernen Deutsch, weil wir in Österreich leben.', 'Almanca öğreniyoruz çünkü Avusturya’da yaşıyoruz.']],
    checks: [
      { q: 'Ich komme nicht, denn ___.', options: ['ich bin krank', 'bin ich krank', 'ich krank bin'], answer: 'ich bin krank', why: 'denn’den sonra normal ana cümle: fiil ikinci sırada.' },
      { q: 'Ich bleibe hier, weil ___.', options: ['ich muss arbeiten', 'ich arbeiten muss', 'muss ich arbeiten'], answer: 'ich arbeiten muss', why: 'weil’den sonra çekimli modal en sona gider.' },
      { q: 'Er ist müde, weil er gestern spät nach Hause ___ ist.', options: ['gegangen', 'gehen', 'ging'], answer: 'gegangen', why: 'Perfekt: gegangen ist, ikisi de en sonda.' },
    ],
    grammar: ['3.20', 'weil-dass-wenn'],
    a2: 'A2 Modül 6 · İş ve Meslek Hayatı',
  },
  {
    title: 'sollen, sich fühlen, wehtun: sağlık konuşması',
    why: 'Doktorda ve eczanede işine yarayacak üç küçük kalıp. A2 Modül 5’te aynıları genişletilir.',
    rules: ['sollen = tavsiye / talimat: Du sollst viel trinken. Yumuşak: Du solltest dich ausruhen.', 'Dönüşlü fiil: mich, dich, sich, uns, euch, sich. Ich fühle mich schlecht.', 'Ağrı: Mir tut der Kopf weh. (Dativ: mir, dir, ihm…)'],
    examples: [['Der Arzt sagt: Du sollst viel trinken.', 'Doktor “çok su iç” diyor.'], ['Du solltest dich ausruhen.', 'Dinlenmelisin.'], ['Ich fühle mich nicht gut.', 'Kendimi iyi hissetmiyorum.'], ['Mir tut der Kopf weh.', 'Başım ağrıyor.'], ['Nehmen Sie die Tabletten dreimal am Tag.', 'İlaçları günde üç kez alın.']],
    checks: [
      { q: 'Ich fühle ___ müde.', options: ['mich', 'mir', 'sich'], answer: 'mich', why: 'ich ile dönüşlü zamir: mich.' },
      { q: 'Du ___ mehr schlafen. (tavsiye)', options: ['sollst', 'solle', 'sollen'], answer: 'sollst', why: 'du ile sollen: sollst.' },
      { q: 'Mir ___ der Rücken weh.', options: ['tut', 'tue', 'tun'], answer: 'tut', why: 'Özne der Rücken (tekil): tut.' },
    ],
    grammar: ['reflexive-verben', '3.13'],
    a2: 'A2 Modül 5 · Sağlık, Vücut ve Spor',
  },
  {
    title: 'A2’nin ilk dersi: Perfekt ve “eskiden”',
    why: 'Şubat’ta ilk açacağın konu bu. Şimdi bir kez önizle ve sonra A2 dersinde “zaten biliyorum” de.',
    rules: ['Partizip: machen → gemacht · gehen → gegangen · aufstehen → aufgestanden · anrufen → angerufen · telefonieren → telefoniert (ge- yok).', 'Hareket / durum değişimi → sein: Ich bin gefahren. Çoğu fiil → haben: Ich habe gemacht.', 'Eskiden: ich konnte, ich musste, ich wollte, ich durfte (modalın kısa geçmişi).'],
    examples: [['Ich habe gestern Pizza gemacht.', 'Dün pizza yaptım.'], ['Wir sind nach Graz gefahren.', 'Graz’a gittik.'], ['Er ist um sieben aufgestanden.', 'Saat yedide kalktı.'], ['Ich habe meine Mutter angerufen.', 'Annemi aradım.'], ['Früher konnte ich nicht schwimmen.', 'Eskiden yüzemezdim.']],
    checks: [
      { q: 'Ich ___ gestern nach Hause gegangen.', options: ['bin', 'habe', 'ist'], answer: 'bin', why: 'Hareket: gehen → sein; ich bin.' },
      { q: 'Er hat mich gestern ___.', options: ['anrufen', 'angerufen', 'geanrufen'], answer: 'angerufen', why: 'Ayrılabilen fiil: an + ge + rufen → angerufen.' },
      { q: 'Früher ___ ich nicht schwimmen.', options: ['kann', 'konnte', 'gekonnt'], answer: 'konnte', why: '“Eskiden” için modal: konnte.' },
    ],
    grammar: ['partizip-ii', '3.17'],
    a2: 'A2 Modül 1 · bu hafta önizleyebilirsin',
  },
];

/** A2 doors: lessons Gülben can open for a first look at the real A2 course. */
export const A2_PREVIEW: { to: string; label: string }[] = [
  { to: '/lesson/a2-m01-l1', label: 'A2 Ders 1 · Hafta Sonu: Perfekt Pekiştirme' },
  { to: '/lesson/a2-m01-l2', label: 'A2 Ders 2 · Eskiden: war, hatte, konnte, musste' },
];

/** “Can do” gate for the first A2 day. Order follows the bridges above. */
export const GATE: string[] = [
  'Dün nerede olduğumu ve neyim olmadığını war / hatte ile söyleyebiliyorum.',
  'Eril isimde den / einen / meinen farkını duyuyorum.',
  'seit, vor, nach ile zamanı belirtebiliyorum.',
  'Das schmeckt mir / Können Sie mir helfen? gibi kalıpları kurabiliyorum.',
  'Bir şeyin nerede durduğunu (Dativ) ve nereye konduğunu (Akkusativ) ayırabiliyorum.',
  'weil cümlesinde fiili sona koyabiliyorum.',
  'Doktorda “Ich fühle mich nicht gut. Mir tut der Kopf weh.” diyebiliyorum.',
  'Perfekt ile geçen hafta sonunu 5 cümleyle anlatabiliyorum.',
];
