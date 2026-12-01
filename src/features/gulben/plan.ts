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
export type Chip = { id: string; text: string; hot?: boolean };
export type Visual =
  | { kind: 'table'; caption: string; head: string[]; rows: string[][]; hot?: [number, number][]; speak?: number[] }
  | { kind: 'swap'; caption: string; states: { label: string; chips: Chip[]; note: string }[] }
  | { kind: 'case'; caption: string; rows: [string, string][]; notes: [string, string] }
  | { kind: 'timeline'; caption: string }
  | { kind: 'place'; caption: string };
export type Bridge = {
  title: string;
  /** One calm analogy that explains the idea before any rule. */
  story: string;
  visual: Visual;
  /** Typical mistakes of Turkish speakers, wrong form first. */
  mistakes: string[];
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
    story: 'Dün için iki küçük kısayol var: “…deydim” = war, “…im vardı” = hatte. Perfekt de doğru (ich bin gewesen; Avusturya’da çok duyarsın) ama war / hatte iki hecedir ve sohbette en rahat olanıdır. Bu ikisini cebinde taşı.',
    visual: { kind: 'table', caption: 'Bir hücreye dokun: sesli okunur. Turuncu hücreler ich ve er için aynıdır.', head: ['Kişi', 'sein → war', 'haben → hatte'], rows: [['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']], hot: [[0, 1], [2, 1], [0, 2], [2, 2]], speak: [1, 2] },
    mistakes: ['✗ ich ware, er wart → ✓ ich war, er war (ich ve er aynıdır, ek yok).', '✗ du war → ✓ du warst (du her zaman -st alır).', '✗ Ich habte → ✓ Ich hatte (haben’de b düşer).'],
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
    story: 'Türkçede nesne her zaman bir ek alır: kitabı, masayı. Almancada bu “nesne işareti” yalnızca eril isimde görünür: der → den. Die, das ve çoğul zaten aynı kalır; yani Almancada nesnenin sessiz hâli çoktur, sesli hâli sadece erildedir.',
    visual: { kind: 'case', caption: 'Düğmeyle hâli değiştir: yalnızca eril satırlar kıpırdar.', rows: [['der Stift', 'den Stift'], ['ein Tisch', 'einen Tisch'], ['mein Bruder', 'meinen Bruder'], ['die Tasche', 'die Tasche'], ['das Handy', 'das Handy'], ['meine Eltern', 'meine Eltern']], notes: ['Nominativ: kim / ne? (özne) → Der Stift ist neu.', 'Akkusativ: kimi / neyi? (nesne) → Ich brauche den Stift.'] },
    mistakes: ['✗ Ich habe ein Bruder → ✓ einen Bruder (eril nesne).', '✗ Ich suche meinen Handy → ✓ mein Handy (das nötr, değişmez).', '✗ Wir haben keine Hund → ✓ keinen Hund.'],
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
    story: 'Bir zaman çizgisi düşün ve “şimdi”de dur. seit: geçmişten bugüne uzanan çizgi (hâlâ sürüyor). vor: geçmişte kalmış tek bir nokta (bitti). nach: bir olayın hemen arkasındaki an. Hangisini söyleyeceğini çizginin şekli belirler.',
    visual: { kind: 'timeline', caption: 'Bir sözcük seç ve çizginin nasıl çizildiğini izle.' },
    mistakes: ['✗ seit drei Jahre → ✓ seit drei Jahren (üçü de Dativ; -n ekini kalıpla öğren).', '✗ Ich lerne vor einem Jahr Deutsch → ✓ seit einem Jahr (hâlâ öğreniyorsun).', '✗ nach der Arbeit’ı “iş sonrası” çevirip nach Arbeit yazmak → ✓ nach der Arbeit.'],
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
    story: 'Türkçede “bana güzel geliyor / bana lezzetli” dersin; Almanca da böyledir. Yemek özne, sen “bana” kısmısın: Das Essen schmeckt mir. “Ich schmecke” yemeğin değil, senin tadından söz eder. Kişiyi Dativ’e (mir, dir, ihm…) koy, yeter.',
    visual: { kind: 'table', caption: 'Turuncu hücreler Akkusativ’den farklı olanlar. wir ve ihr aynı kalır.', head: ['Kişi', 'Akkusativ (kimi?)', 'Dativ (kime?)'], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie (tek)', 'sie', 'ihr'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie (çoğul)', 'sie', 'ihnen'], ['Sie (resmî)', 'Sie', 'Ihnen']], hot: [[0, 2], [1, 2], [2, 2], [3, 2], [6, 2], [7, 2]], speak: [2] },
    mistakes: ['✗ Ich gefalle das Bild → ✓ Das Bild gefällt mir.', '✗ Kannst du mich helfen? → ✓ Kannst du mir helfen? (helfen Dativ ister).', '✗ Wir danken sie → ✓ Wir danken Ihnen (resmî Sie, büyük harf).'],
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
    story: 'Fotoğraf mı çekiyorsun, taşınıyor musun? Fotoğraf durağandır: “kitap masanın üstünde” → wo? → Dativ. Taşıma harekettir: “kitabı masaya koyuyorum” → wohin? → Akkusativ. Kural, hareketin yönü değil, cümlenin yeri mi hedefi mi anlattığıdır.',
    visual: { kind: 'place', caption: 'Wo? ve Wohin? düğmesini dene; kitap hareket edince hâl değişir.' },
    mistakes: ['✗ Ich gehe in dem Park (wohin) → ✓ in den Park.', '✗ Das Buch liegt auf den Tisch → ✓ auf dem Tisch (duruyor = wo).', '✗ zum Arzt’ı bu kurala sokmak: zu / nach / mit her zaman Dativ’dir.'],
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
    story: 'Türkçede yan cümlede fiil zaten sondadır: “çünkü ben yorgun-um”. Almanca weil’de aynısını yapar: weil ich müde bin. Yani bu, Türkçe konuşan biri için yabancı değil, tanıdık bir düzen! Zorluk, denn ile karıştırmaktır; denn’de fiil yerinde kalır.',
    visual: { kind: 'swap', caption: 'Üç düğmeyi sırayla seç: fiilin (turuncu) nasıl kaydığını izle.', states: [
      { label: 'denn', note: 'denn ana cümle bağlar: bin ikinci sırada kalır.', chips: [{ id: 'i1', text: 'Ich' }, { id: 'bl', text: 'bleibe' }, { id: 'zh', text: 'zu Hause,' }, { id: 'cj', text: 'denn', hot: true }, { id: 'i2', text: 'ich' }, { id: 'bin', text: 'bin', hot: true }, { id: 'mu', text: 'müde' }] },
      { label: 'weil', note: 'weil yan cümle kurar: bin en sona gider.', chips: [{ id: 'i1', text: 'Ich' }, { id: 'bl', text: 'bleibe' }, { id: 'zh', text: 'zu Hause,' }, { id: 'cj', text: 'weil', hot: true }, { id: 'i2', text: 'ich' }, { id: 'mu', text: 'müde' }, { id: 'bin', text: 'bin', hot: true }] },
      { label: 'weil + modal', note: 'Modal varsa çekimli modal en sonda durur.', chips: [{ id: 'i1', text: 'Ich' }, { id: 'bl', text: 'bleibe' }, { id: 'zh', text: 'zu Hause,' }, { id: 'cj', text: 'weil', hot: true }, { id: 'i2', text: 'ich' }, { id: 'mu', text: 'arbeiten' }, { id: 'bin', text: 'muss', hot: true }] },
    ] },
    mistakes: ['✗ weil ich bin müde → ✓ weil ich müde bin.', '✗ weil ich muss arbeiten → ✓ weil ich arbeiten muss (modal sona).', '✗ virgülü unutmak → ✓ Ich bleibe hier, weil … (weil’den önce virgül).'],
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
    story: 'Doktorda üç şey lazım: ağrını söylemek (“bana … ağrıyor”), kendini anlatmak (“kendimi … hissediyorum”) ve tavsiyeyi anlamak (“… yapmalısın”). Üçü de küçük, sabit kalıplardır; kural gibi değil, cümle parçası gibi öğren.',
    visual: { kind: 'table', caption: 'sich yalnızca er / sie / es ve sie / Sie için kullanılır. Hücreye dokun, cümle okunsun.', head: ['Kişi', 'Zamir', 'Örnek'], rows: [['ich', 'mich', 'Ich fühle mich müde.'], ['du', 'dich', 'Fühlst du dich besser?'], ['er / sie / es', 'sich', 'Er ruht sich aus.'], ['wir', 'uns', 'Wir freuen uns.'], ['ihr', 'euch', 'Ihr beeilt euch.'], ['sie / Sie', 'sich', 'Sie erinnern sich.']], hot: [[2, 1], [5, 1]], speak: [2] },
    mistakes: ['✗ Ich fühle mir schlecht → ✓ Ich fühle mich schlecht (dönüşlü zamir Akkusativ).', '✗ Mein Kopf ist weh → ✓ Mir tut der Kopf weh (ya da Mein Kopf tut weh).', '✗ Du sollst… arkadaşa tavsiye için sert gelir → ✓ Du solltest… daha yumuşak.'],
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
    story: 'Perfekt bir çerçevedir: başta yardımcı fiil (haben ya da sein), en sonda Partizip; aralarına ne istersen koyabilirsin. Türkçedeki “yapmıştım” gibi düşün: işin kendisi sona gider, yardımcı fiil öne gelir.',
    visual: { kind: 'swap', caption: 'Şimdiki zamandan Perfekt’e geç: yardımcı fiil öne gelir, Partizip (turuncu) sona uçar.', states: [
      { label: 'Şimdi', note: 'Präsens: tek fiil, ikinci sırada.', chips: [{ id: 'i', text: 'Ich' }, { id: 'v', text: 'mache' }, { id: 't', text: 'heute' }, { id: 'p', text: 'Pizza' }] },
      { label: 'Perfekt (haben)', note: 'haben + Partizip: ikisi cümleyi çerçeveler.', chips: [{ id: 'i', text: 'Ich' }, { id: 'v', text: 'habe', hot: true }, { id: 't', text: 'gestern' }, { id: 'p', text: 'Pizza' }, { id: 'g', text: 'gemacht', hot: true }] },
      { label: 'Perfekt (sein)', note: 'Hareket varsa sein: bin … gefahren.', chips: [{ id: 'i', text: 'Ich' }, { id: 'v', text: 'bin', hot: true }, { id: 't', text: 'gestern' }, { id: 'p', text: 'nach Graz' }, { id: 'g', text: 'gefahren', hot: true }] },
    ] },
    mistakes: ['✗ Ich habe gegangen → ✓ Ich bin gegangen (hareket → sein).', '✗ Ich habe gemacht Pizza → ✓ Ich habe Pizza gemacht (Partizip en sonda).', '✗ Er hat mich geanrufen → ✓ angerufen (ayrılabilen fiilde ge ortaya girer).'],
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

export const PLAN_START = '2026-12-01';
export type PlanDay = { phase: 'before' | 'active' | 'after'; week: number; day: number };
/**
 * Where "today" falls in the plan. Days 0–4 study (10 words each), day 5 light review, day 6 rest.
 * Before the start the plan shows week 1; after week 8 it points to the A2 gate. Uses local calendar days.
 */
export function planDay(now: Date = new Date()): PlanDay {
  const [y, m, d] = PLAN_START.split('-').map(Number);
  const diff = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 86400000);
  if (diff < 0) return { phase: 'before', week: 0, day: 0 };
  if (diff >= 56) return { phase: 'after', week: 7, day: 6 };
  return { phase: 'active', week: Math.floor(diff / 7), day: diff % 7 };
}

/** Sentence frames for each week's speaking task, so the first attempt is never a blank page. */
export const STARTERS: [string, string][][] = [
  [['Ich heiße …', 'Adım …'], ['Ich komme aus …', '… ’lıyım / … ’dan geliyorum'], ['Ich wohne in …', '… ’da yaşıyorum'], ['Ich bin … Jahre alt.', '… yaşındayım.'], ['Ich spreche Türkisch und ein bisschen Deutsch.', 'Türkçe ve biraz Almanca konuşuyorum.']],
  [['Das ist meine Schwester.', 'Bu benim kız kardeşim.'], ['Mein Bruder heißt …', 'Erkek kardeşimin adı …'], ['Meine Mutter ist freundlich.', 'Annem cana yakın.'], ['Ich habe zwei Kinder.', 'İki çocuğum var.'], ['Wir haben keinen Hund.', 'Köpeğimiz yok.']],
  [['Ich stehe um sieben Uhr auf.', 'Saat yedide kalkıyorum.'], ['Dann frühstücke ich.', 'Sonra kahvaltı yapıyorum.'], ['Um neun Uhr gehe ich zur Arbeit.', 'Saat dokuzda işe gidiyorum.'], ['Am Abend koche ich.', 'Akşam yemek pişiriyorum.'], ['Ich gehe um elf Uhr ins Bett.', 'Saat on birde yatıyorum.']],
  [['Ich möchte einen Kaffee, bitte.', 'Bir kahve istiyorum, lütfen.'], ['Was kostet das?', 'Bu ne kadar?'], ['Ich nehme das.', 'Bunu alıyorum.'], ['Haben Sie Milch?', 'Sütünüz var mı?'], ['Die Rechnung, bitte.', 'Hesap, lütfen.']],
  [['Ich wohne in einer Wohnung.', 'Bir dairede oturuyorum.'], ['Die Küche ist neben dem Bad.', 'Mutfak banyonun yanında.'], ['Wie komme ich zum Bahnhof?', 'İstasyona nasıl giderim?'], ['Gehen Sie geradeaus.', 'Dümdüz gidin.'], ['Dann links, dann rechts.', 'Sonra sola, sonra sağa.']],
  [['Ich kann gut kochen.', 'İyi yemek yapabiliyorum.'], ['Ich möchte besser Deutsch sprechen.', 'Daha iyi Almanca konuşmak istiyorum.'], ['Am Samstag muss ich arbeiten.', 'Cumartesi çalışmam gerek.'], ['Wollen wir ins Kino gehen?', 'Sinemaya gidelim mi?'], ['Ich habe keine Zeit, weil ich arbeiten muss.', 'Zamanım yok çünkü çalışmam gerek.']],
  [['Ich habe Kopfschmerzen.', 'Başım ağrıyor.'], ['Ich möchte einen Termin, bitte.', 'Randevu istiyorum, lütfen.'], ['Mir tut der Rücken weh.', 'Sırtım ağrıyor.'], ['Heute ist es kalt und windig.', 'Bugün hava soğuk ve rüzgârlı.'], ['Ich brauche eine Jacke.', 'Bir ceket ihtiyacım var.']],
  [['Gestern habe ich Pizza gemacht.', 'Dün pizza yaptım.'], ['Am Samstag bin ich nach Graz gefahren.', 'Cumartesi Graz’a gittim.'], ['Dann habe ich einen Freund getroffen.', 'Sonra bir arkadaşla buluştum.'], ['Früher war ich oft müde.', 'Eskiden sık sık yorgundum.'], ['Ich habe viel gelernt.', 'Çok şey öğrendim.']],
];
