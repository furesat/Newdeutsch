import type { VocabItem } from '@/types/content';
import words from './words.json';

// A1 dersleri mevcut kurstan gelir; sıra ve haftalık görevler bu plana özeldir.
export const WEEKS = [
  { title: 'Tanışma ve ilk cümleler', focus: 'Alfabe, selamlaşma, soru sözcükleri, sein / haben ve kişi zamirleri.', modules: ['m00', 'm01'], video: ['Sein ve haben', 'German with Begi Begi', 'YFXBI1-aDsE'], task: 'Kendini, nereli olduğunu ve nerede yaşadığını 5 cümleyle anlat.' },
  { title: 'Sayılar, aile ve artikeller', focus: 'Sayılar, yaş, meslek ve iletişim bilgileri; der / die / das, çoğul, mein / dein ve basit olumsuzluk.', modules: ['m02', 'm03'], video: ['Artikel nedir?', 'German with Begi Begi', 'prCfES7w7wQ'], task: 'Aileni ve bir arkadaşını 5 basit cümleyle tanıt.' },
  { title: 'Günlük hayat ve saat', focus: 'Şimdiki zaman, fiil çekimi, saatler, kelime sırası ve ayrılabilen fiiller.', modules: ['m04'], video: ['Saatler', 'Hadi Almanca', 'IMD9fB6zdws'], task: 'Bir gününü saatleriyle anlat: Ich stehe um sieben Uhr auf.' },
  { title: 'Yemek ve alışveriş', focus: 'Akkusativ, möchten, fiyat sorma ve sipariş verme.', modules: ['m05', 'm06'], video: ['Akkusativ nedir?', 'İleri Eğitim', 'YG7gcM6fSrY'], task: 'Bir alışveriş listesi yaz ve üç ürün için fiyat sor.' },
  { title: 'Ev, şehir ve ulaşım', focus: 'Wo / wohin, basit yönler ve sık kullanılan Dativ edatları.', modules: ['m07', 'm08'], video: ['Dativ nedir?', 'German with Begi Begi', '0v9FefGFG4w'], task: 'Evini anlat ve istasyona nasıl gideceğini sor.' },
  { title: 'Boş zaman, iş ve planlar', focus: 'können, müssen, wollen; modal fiil ve mastarın yeri.', modules: ['m09', 'm10'], video: ['Modal fiiller ve cümle yapısı', "Almanca'nın Kodları", 'yXbvqYCK7vc'], task: 'Neler yapabildiğini, yapmak istediğini ve yapman gerektiğini söyle.' },
  { title: 'Sağlık, hava ve günlük ihtiyaçlar', focus: 'Doktor, vücut, hava, kıyafet ve basit rica cümleleri.', modules: ['m11', 'm12'], video: ['Körperteile und Gesundheit: vücut bölümleri ve hastalıklar', 'Türkçe anlatım', 'mTfIm5i7YUI'], task: 'Randevu iste, bir şikâyetini ve bugünkü havayı anlat.' },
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
  [g('3.5', 'İsim = artikel + sözcük'), g('3.6', 'Çoğul biçimleri'), g('3.14', 'mein / dein / kein'), { ...ARTICLES, label: 'Artikel antrenörü (1. tur): der / die / das' }, { ...ARTICLES, label: 'Artikel antrenörü (2. tur, başka bir gün)' }, REVIEW],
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
export type Video = { title: string; id: string };
export type Bridge = {
  /** Extra explanations on YouTube (titles as listed; quality not curated). */
  videos?: Video[];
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
    visual: { kind: 'table', caption: 'Bir hücreye dokun: sesli okunur. Vurgulu hücreler ich ve er için aynıdır.', head: ['Kişi', 'sein → war', 'haben → hatte'], rows: [['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']], hot: [[0, 1], [2, 1], [0, 2], [2, 2]], speak: [1, 2] },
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
    videos: [{ title: 'A1 Ders 76: Zamansal edatlar (in, vor, nach, für)', id: 'I0AWXIIZ5p0' }],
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
    visual: { kind: 'table', caption: 'Vurgulu hücreler Akkusativ’den farklı olanlar. wir ve ihr aynı kalır.', head: ['Kişi', 'Akkusativ (kimi?)', 'Dativ (kime?)'], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie (tek)', 'sie', 'ihr'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie (çoğul)', 'sie', 'ihnen'], ['Sie (resmî)', 'Sie', 'Ihnen']], hot: [[0, 2], [1, 2], [2, 2], [3, 2], [6, 2], [7, 2]], speak: [2] },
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
    rules: ['in, an, auf, unter, über, vor, hinter, neben, zwischen: iki hâlli edatlar.', 'Wo? (nerede duruyor) → Dativ: auf dem Tisch, in der Küche.', 'Wohin? (nereye koyuyor/gidiyor) → Akkusativ: auf den Tisch, in die Küche. Wo?’da der / das → dem, die → der olur; Wohin?’de yalnızca der → den değişir, die ve das aynı kalır.'],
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
    videos: [{ title: 'Almanca A2 Ders 16: weil, çünkü, dığı için bağlacı', id: '9v_9kmysQNs' }, { title: 'A2 Ders 1: Nebensätze Kausal - weil / da', id: 'lqxzNtW4lDw' }, { title: 'Almanca Adası 39: A2 dass, wenn, weil yan cümle bağlaçları', id: 'j_bfhCpNUro' }],
    story: 'Türkçede yan cümlede fiil zaten sondadır: “çünkü ben yorgun-um”. Almanca weil’de aynısını yapar: weil ich müde bin. Yani bu, Türkçe konuşan biri için yabancı değil, tanıdık bir düzen! Zorluk, denn ile karıştırmaktır; denn’de fiil yerinde kalır.',
    visual: { kind: 'swap', caption: 'Üç düğmeyi sırayla seç: fiilin (vurgulu) nasıl kaydığını izle.', states: [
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
    visual: { kind: 'swap', caption: 'Şimdiki zamandan Perfekt’e geç: yardımcı fiil öne gelir, Partizip (vurgulu) sona uçar.', states: [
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

/** Optional second bridge for a week (index = week). Adjective endings fit week 7 (clothes, weather). */
export const BONUS: Record<number, Bridge> = {
  6: {
    title: 'Sıfat çekimi: ein roter Mantel',
    story: 'ein / eine / ein bir ismin cinsiyetini her zaman göstermez: “ein Mantel” de “ein Hemd” de aynı görünür. Bu yüzden Almanca, eksik ipucunu sıfatın sonuna koyar: ein rot-er Mantel (eril), ein rot-es Hemd (nötr). Dişilde zaten eine var, sıfat sadece -e alır.',
    visual: { kind: 'case', caption: 'Düğmeyle hâli değiştir: yalnızca eril satır değişir (er → en). Ek, cinsiyet ipucudur.', rows: [['ein roter Mantel', 'einen roten Mantel'], ['eine rote Jacke', 'eine rote Jacke'], ['ein rotes Hemd', 'ein rotes Hemd'], ['rote Schuhe', 'rote Schuhe']], notes: ['Nominativ (özne): Ein roter Mantel ist teuer.', 'Akkusativ (nesne): Ich brauche einen roten Mantel.'] },
    mistakes: ['✗ ein rot Mantel → ✓ ein roter Mantel (isimden önce sıfat ek alır).', '✗ Ich brauche ein roter Mantel → ✓ einen roten Mantel (nesne: eril değişir).', '✗ Der Mantel ist roter → ✓ Der Mantel ist rot (sein’dan sonra ek yok).'],
    why: 'A2 Modül 4’te (alışveriş, giysi) her cümlede sıfat çekimi gelir. Şimdilik yalnızca ein-ile olan bu küçük tablo yeter.',
    rules: ['Sıfat isimden önceyse ek alır: ein roter Mantel. sein’dan sonraysa ek almaz: Der Mantel ist rot.', 'ein ile: eril -er (Nominativ) / -en (Akkusativ) · dişil -e · nötr -es · çoğul -e.', 'Artikelsiz çoğulda da -e: rote Schuhe, neue Jeans.'],
    examples: [['Ich brauche eine warme Jacke.', 'Sıcak bir ceket lazım.'], ['Er trägt einen blauen Pullover.', 'Mavi bir kazak giyiyor.'], ['Das ist ein schönes Kleid.', 'Bu güzel bir elbise.'], ['Ich suche neue Schuhe.', 'Yeni ayakkabılar arıyorum.'], ['Meine Schwester hat eine rote Tasche.', 'Kız kardeşimin kırmızı bir çantası var.']],
    checks: [
      { q: 'Das ist ein ___ Hemd. (das Hemd, neu)', options: ['neu', 'neuer', 'neues'], answer: 'neues', why: 'Nötr ve ein ile: -es.' },
      { q: 'Ich brauche einen ___ Mantel. (rot)', options: ['rote', 'roten', 'rotes'], answer: 'roten', why: 'Eril Akkusativ: -en.' },
      { q: 'Der Mantel ist ___. (rot)', options: ['rot', 'roter', 'roten'], answer: 'rot', why: 'sein’dan sonra sıfat ek almaz.' },
    ],
    grammar: ['adjektivdeklination'],
    a2: 'A2 Modül 4 · Alışveriş, Giysi ve Şikâyet',
  },
};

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

export { PLAN_START, planDay, type PlanDay } from './schedule';

/** Sentence frames for each week's speaking task, so the first attempt is never a blank page. */
export const STARTERS: [string, string][][] = [
  [['Ich heiße …', 'Adım …'], ['Ich komme aus …', '… ’lıyım / … ’dan geliyorum'], ['Ich wohne in …', '… ’da yaşıyorum'], ['Ich bin … Jahre alt.', '… yaşındayım.'], ['Ich spreche Türkisch und ein bisschen Deutsch.', 'Türkçe ve biraz Almanca konuşuyorum.']],
  [['Das ist meine Schwester.', 'Bu benim kız kardeşim.'], ['Mein Bruder heißt …', 'Erkek kardeşimin adı …'], ['Meine Mutter ist freundlich.', 'Annem cana yakın.'], ['Ich habe zwei Kinder.', 'İki çocuğum var.'], ['Wir haben keinen Hund.', 'Köpeğimiz yok.']],
  [['Ich stehe um sieben Uhr auf.', 'Saat yedide kalkıyorum.'], ['Dann frühstücke ich.', 'Sonra kahvaltı yapıyorum.'], ['Um neun Uhr gehe ich zur Arbeit.', 'Saat dokuzda işe gidiyorum.'], ['Am Abend koche ich.', 'Akşam yemek pişiriyorum.'], ['Ich gehe um elf Uhr ins Bett.', 'Saat on birde yatıyorum.']],
  [['Ich möchte einen Kaffee, bitte.', 'Bir kahve istiyorum, lütfen.'], ['Was kostet das?', 'Bu ne kadar?'], ['Ich nehme das.', 'Bunu alıyorum.'], ['Haben Sie Milch?', 'Sütünüz var mı?'], ['Die Rechnung, bitte.', 'Hesap, lütfen.']],
  [['Ich wohne in einer Wohnung.', 'Bir dairede oturuyorum.'], ['Die Küche ist neben dem Bad.', 'Mutfak banyonun yanında.'], ['Wie komme ich zum Bahnhof?', 'İstasyona nasıl giderim?'], ['Gehen Sie geradeaus.', 'Dümdüz gidin.'], ['Dann links, dann rechts.', 'Sonra sola, sonra sağa.']],
  [['Ich kann gut kochen.', 'İyi yemek yapabiliyorum.'], ['Ich möchte besser Deutsch sprechen.', 'Daha iyi Almanca konuşmak istiyorum.'], ['Am Samstag muss ich arbeiten.', 'Cumartesi çalışmam gerek.'], ['Wollen wir ins Kino gehen?', 'Sinemaya gidelim mi?'], ['Ich habe keine Zeit, weil ich arbeiten muss.', 'Zamanım yok çünkü çalışmam gerek.']],
  [['Ich habe Kopfschmerzen.', 'Başım ağrıyor.'], ['Ich möchte einen Termin, bitte.', 'Randevu istiyorum, lütfen.'], ['Mir tut der Rücken weh.', 'Sırtım ağrıyor.'], ['Heute ist es kalt und windig.', 'Bugün hava soğuk ve rüzgârlı.'], ['Ich brauche eine Jacke.', 'Bir cekete ihtiyacım var.']],
  [['Gestern habe ich Pizza gemacht.', 'Dün pizza yaptım.'], ['Am Samstag bin ich nach Graz gefahren.', 'Cumartesi Graz’a gittim.'], ['Dann habe ich einen Freund getroffen.', 'Sonra bir arkadaşla buluştum.'], ['Früher war ich oft müde.', 'Eskiden sık sık yorgundum.'], ['Ich habe viel gelernt.', 'Çok şey öğrendim.']],
];

/**
 * "Foundation stones": the very first ideas (who is speaking, sein = am/is/are, haben, verb endings, verb in
 * second place). Same card shape as the A2 bridges; read in the first two days before week 1 lessons.
 */
export const INTRO: Bridge[] = [
  {
    title: '1 · ich, du, er…: kimden söz ediyoruz?',
    videos: [{ title: '25. Ders (A1) Personalpronomen (kişi zamirleri)', id: 'UwVsxDl_6fQ' }, { title: 'Almanca - Türkçe A1 “Kişi zamirleri / die Personalpronomen”', id: 'N50wb2xL3DQ' }],
    story: 'Türkçede “geliyorum” tek kelimedir; “ben” demen gerekmez. Almancada fiilin sonu yetmez: kimin yaptığını ayrıca söylersin, Ich komme. Bu yüzden önce küçük bir kadro tanı: dokuz kişi, altı fiil biçimi.',
    visual: { kind: 'table', caption: 'Bir satıra dokun, sesli okunsun. Vurgulu satır: resmî “siz”; büyük S ile yazılır.', head: ['Almanca', 'Türkçesi', 'Ne zaman?'], rows: [['ich', 'ben', 'kendin hakkında'], ['du', 'sen', 'arkadaş, aile, çocuk'], ['er', 'o (erkek)', 'bir erkek'], ['sie', 'o (kadın)', 'bir kadın'], ['es', 'o (nesne)', 'şey, hava, çocuk'], ['wir', 'biz', 'sen + başkaları'], ['ihr', 'siz (samimi)', 'birkaç arkadaşına'], ['sie', 'onlar', 'birkaç kişi'], ['Sie', 'siz (resmî)', 'yabancı, öğretmen, doktor']], hot: [[8, 0], [8, 1], [8, 2]], speak: [0] },
    mistakes: ['✗ Bin müde. → ✓ Ich bin müde. (zamiri atlama)', '✗ Frau Berger, woher kommst du? → ✓ woher kommen Sie? (yabancıya Sie)', '✗ sie ve Sie’yi karıştırmak: cümle başında bile resmî Sie hep büyük S.'],
    why: 'Her Almanca cümlenin başı kimin konuştuğunu söyler. Bu dokuz sözcük sonraki her şeyin temeli.',
    rules: ['Kendin için ich, karşındaki samimi tek kişi için du, yabancı ya da saygı gereken kişi için Sie.', 'er / sie / es üçü de “o”dur; cinsiyet kişinin değil kelimenin cinsiyetine bakar: das Kind = es.', 'sie (küçük s) hem “o (kadın)” hem “onlar” demek olabilir; fiil hangisi olduğunu söyler.'],
    examples: [['Ich heiße Gülben.', 'Adım Gülben.'], ['Wie heißt du?', 'Senin adın ne?'], ['Wie heißen Sie?', 'Sizin adınız ne? (resmî)'], ['Er kommt aus Wien.', 'O Viyana’lı.'], ['Wir wohnen hier.', 'Biz burada yaşıyoruz.']],
    checks: [
      { q: 'Doktora soruyorsun: Woher ___?', options: ['kommst du', 'kommen Sie', 'kommt ihr'], answer: 'kommen Sie', why: 'Doktor yabancı biri: resmî Sie.' },
      { q: 'Arkadaşına: “Sen yorgunsun.”', options: ['Sie sind müde.', 'Du bist müde.', 'Ich bist müde.'], answer: 'Du bist müde.', why: 'Samimi tek kişi: du.' },
      { q: 'Das Kind → hangi zamir?', options: ['er', 'sie', 'es'], answer: 'es', why: 'das Kind nötr: es.' },
    ],
    grammar: ['3.1'],
    a2: 'Giriş',
  },
  {
    title: '2 · sein: Almancanın am / is / are’ı',
    videos: [{ title: 'Sıfırdan Almanca A1 Ders 16: haben/sein çekimi ve kullanımı', id: 'nG-8rDKOxfk' }, { title: '8. DERS - Almanca Yardımcı Fiiller Sein ve Haben', id: 'st9Z57G1ONw' }, { title: '29. Ders (A1) Sein & Haben (kullanım alanları ve farkları)', id: 'JOTKJyB94Nk' }],
    story: 'İngilizcede I am, you are, he is dersin; Almancada aynı iş sein ile yapılır. Türkçede “öğrenciyim” sondaki -im ekiyle söylenir; Almancada ek yok, ayrı bir kelime var: Ich bin Studentin. Bu fiil düzensizdir: ezberlemekten başka yol yok, ama sadece altı biçimi var.',
    visual: { kind: 'table', caption: 'Dokun ve dinle. İngilizce karşılığı yanında: bin = am, ist = is, sind = are.', head: ['Kişi', 'sein', 'İngilizce', 'Örnek'], rows: [['ich', 'bin', 'am', 'Ich bin müde.'], ['du', 'bist', 'are', 'Du bist nett.'], ['er / sie / es', 'ist', 'is', 'Er ist Lehrer.'], ['wir', 'sind', 'are', 'Wir sind hier.'], ['ihr', 'seid', 'are', 'Ihr seid müde.'], ['sie / Sie', 'sind', 'are', 'Sie sind Ärztin.']], hot: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], speak: [1, 3] },
    mistakes: ['✗ Ich bist / Er sind → ✓ Ich bin / Er ist (kişiyle fiil uyuşmalı).', '✗ Ich habe 25 Jahre. → ✓ Ich bin 25 Jahre alt. (yaş için sein)', '✗ Ich Gülben. → ✓ Ich bin Gülben. (Türkçedeki gibi fiilsiz bırakma)'],
    why: 'Kim olduğunu, nerede olduğunu ve nasıl olduğunu sein ile söylersin: kimlik, yer, durum.',
    rules: ['Kimlik: Ich bin Gülben. Meslek: Er ist Lehrer. (meslekte artikel yok)', 'Yer ve köken: Wir sind in Wien. Ich bin aus der Türkei.', 'Durum ve duygu: Ich bin müde. Das ist gut. Yaş: Ich bin 30 Jahre alt.'],
    examples: [['Ich bin Gülben.', 'Ben Gülben’im.'], ['Du bist müde.', 'Sen yorgunsun.'], ['Er ist Lehrer.', 'O öğretmen.'], ['Wir sind in Wien.', 'Biz Viyana’dayız.'], ['Sind Sie Frau Berger?', 'Siz Bayan Berger misiniz?']],
    checks: [
      { q: 'Wir ___ aus der Türkei.', options: ['bin', 'sind', 'seid'], answer: 'sind', why: 'wir ile sein: sind.' },
      { q: 'Er ___ 25 Jahre alt.', options: ['ist', 'hat', 'bist'], answer: 'ist', why: 'Yaş sein ile söylenir; er ile: ist.' },
      { q: 'Arkadaşlarına: “Siz hazırsınız.”', options: ['Ihr seid bereit.', 'Ihr sind bereit.', 'Ihr bist bereit.'], answer: 'Ihr seid bereit.', why: 'ihr ile sein: seid.' },
    ],
    grammar: ['3.3'],
    a2: 'Giriş',
  },
  {
    title: '3 · haben: sahip olmak ve “var”',
    videos: [{ title: 'Almanca HABEN Çekimi Kolay Anlatım (A1)', id: 'yeR1SCxcGqQ' }, { title: 'Haben & sein fiillerinin şimdiki ve geçmiş zaman çekimleri (A1 Ders 12)', id: 'klJuoNXDw0E' }],
    story: 'Türkçede “bende bir kitap var” dersin; Almanca “ben bir kitaba sahibim” der: Ich habe ein Buch. Duygular da böyle: açlık sana “sahip olunan” bir şeydir, bu yüzden Ich habe Hunger (Ich bin Hunger değil!). Altı biçimi vardır ve du / er için küçük bir değişiklik içerir.',
    visual: { kind: 'table', caption: 'Dokun ve dinle. Vurgulu hücreler düzensiz: b düşer (hast, hat). ihr habt düzenlidir.', head: ['Kişi', 'haben', 'Örnek'], rows: [['ich', 'habe', 'Ich habe Hunger.'], ['du', 'hast', 'Du hast Zeit.'], ['er / sie / es', 'hat', 'Sie hat einen Bruder.'], ['wir', 'haben', 'Wir haben ein Auto.'], ['ihr', 'habt', 'Ihr habt Glück.'], ['sie / Sie', 'haben', 'Sie haben Recht.']], hot: [[1, 1], [2, 1]], speak: [1, 2] },
    mistakes: ['✗ Ich bin Hunger. → ✓ Ich habe Hunger. (açlık, susuzluk, korku: haben)', '✗ du habst / er habt → ✓ du hast / er hat.', '✗ Ich habe 25 Jahre. → ✓ Ich bin 25 Jahre alt.'],
    why: 'sahip olmak, ailen, zamanın, dertlerin için haben; ayrıca çoğu geçmiş zaman cümlesinin yardımcı fiili.',
    rules: ['Sahiplik: Ich habe ein Handy. Aile: Sie hat zwei Kinder.', 'Duyguların çoğu: Hunger, Durst, Angst, Zeit, Kopfschmerzen haben.', 'Olumsuz: kein / keine ile: Ich habe keine Zeit. (sonraki haftada ayrıntısı)'],
    examples: [['Ich habe Hunger.', 'Acıktım.'], ['Hast du Zeit?', 'Vaktin var mı?'], ['Er hat zwei Kinder.', 'İki çocuğu var.'], ['Wir haben ein Auto.', 'Bir arabamız var.'], ['Habt ihr Durst?', 'Susadınız mı?']],
    checks: [
      { q: 'Du ___ Zeit.', options: ['habst', 'hast', 'hat'], answer: 'hast', why: 'du ile haben: hast.' },
      { q: 'Er ___ einen Bruder.', options: ['hat', 'habe', 'habt'], answer: 'hat', why: 'er ile haben: hat.' },
      { q: '“Acıktım.”', options: ['Ich bin Hunger.', 'Ich habe Hunger.', 'Ich hat Hunger.'], answer: 'Ich habe Hunger.', why: 'Açlık haben ile söylenir.' },
    ],
    grammar: ['3.3'],
    a2: 'Giriş',
  },
  {
    title: '4 · Fiil = kök + kişi eki',
    videos: [{ title: 'Sıfırdan Almanca A1 Ders 14: Düzenli fiil nedir? ve çekimi', id: '_N78ZjrWWf8' }, { title: 'Almanca A1 - Bölüm 8: Düzenli fiil çekimi', id: 'vH-LM7-81CA' }, { title: '1- Almanca fiil çekimi (düzenli fiil)', id: 'MIvPogx_FUw' }],
    story: 'Türkçede gel-iyor-um, gel-iyor-sun, gel-iyor: kök sabit, ek değişir. Almancada da öyle. Mastarın sonundaki -en ekini at: kommen → komm. Kalan kök sabittir; kişiye göre ek takarsın: komm-e, komm-st, komm-t. Düzenli fiillerin hepsi aynı kalıbı izler.',
    visual: { kind: 'table', caption: 'Üç fiile de aynı ekler gelir. Vurgulu sütun: ekler.', head: ['Kişi', 'ek', 'kommen', 'wohnen', 'lernen'], rows: [['ich', '-e', 'komme', 'wohne', 'lerne'], ['du', '-st', 'kommst', 'wohnst', 'lernst'], ['er / sie / es', '-t', 'kommt', 'wohnt', 'lernt'], ['wir', '-en', 'kommen', 'wohnen', 'lernen'], ['ihr', '-t', 'kommt', 'wohnt', 'lernt'], ['sie / Sie', '-en', 'kommen', 'wohnen', 'lernen']], hot: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], speak: [2, 3, 4] },
    mistakes: ['✗ Ich kommst / Du komme → ✓ Ich komme / Du kommst (ek kişiye uymalı).', '✗ Wir kommt → ✓ Wir kommen (wir ve sie ile mastar biçimi).', '✗ Ich komm aus … → ✓ Ich komme aus … (ich’te -e düşmez).'],
    why: 'Almancadaki fiillerin büyük çoğunluğu düzenlidir: bir kez öğren, yüzlerce fiile uygula.',
    rules: ['Mastar: kommen → kök komm-. Mastar her zaman -en (ya da -n) ile biter.', 'Ekler: ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en.', 'Kök d/t ile bitiyorsa araya e girer: arbeiten → du arbeitest, er arbeitet.'],
    examples: [['Ich komme aus der Türkei.', 'Türkiye’denim.'], ['Wo wohnst du?', 'Nerede yaşıyorsun?'], ['Wir lernen Deutsch.', 'Almanca öğreniyoruz.'], ['Er arbeitet in Wien.', 'Viyana’da çalışıyor.'], ['Was machen Sie?', 'Ne yapıyorsunuz?']],
    checks: [
      { q: 'Du ___ Deutsch. (lernen)', options: ['lerne', 'lernst', 'lernt'], answer: 'lernst', why: 'du → -st.' },
      { q: 'Wir ___ in Wien. (wohnen)', options: ['wohnt', 'wohne', 'wohnen'], answer: 'wohnen', why: 'wir → -en.' },
      { q: 'Er ___ heute. (arbeiten)', options: ['arbeitet', 'arbeit', 'arbeitt'], answer: 'arbeitet', why: 'Kök t ile bitiyor: araya e girer.' },
    ],
    grammar: ['3.2'],
    a2: 'Giriş',
  },
  {
    title: '5 · Fiil ikinci sırada: cümle ve soru',
    videos: [{ title: 'Almanca A1 Ders 16: W - Soruları (W - Fragen)', id: 'Nm41UHSXmFI' }, { title: 'Sıfırdan Almanca A1 Ders 31: W-Fragen', id: '5wl7tNFLPRo' }, { title: '11. DERS: Satzbau - Cümle yapımı (A1)', id: '9ISeYR6a34s' }, { title: 'A1 Gramer: W-Fragen ve Ja/Nein Fragesätze (5N1K soruları)', id: 'RfF1VQyl2Mg' }],
    story: 'Türkçede fiil sonda: “Ben Türkiye’denim”. Almancada fiil ikinci sırada duran bir menteşedir: Ich komme aus der Türkei. Soru kelimesi (W-Frage) varsa fiil yine ikinci sırada kalır, yalnızca ilk sıraya soru kelimesi gelir. “Evet / hayır” sorusunda ise fiil en başa fırlar.',
    visual: { kind: 'swap', caption: 'Üç düğmeyi sırayla seç: vurgulu fiilin yerini takip et.', states: [
      { label: 'Cümle', note: 'Cümle: fiil 2. sırada.', chips: [{ id: 'w', text: 'Ich' }, { id: 'v', text: 'komme', hot: true }, { id: 'p', text: 'aus der Türkei.' }] },
      { label: 'Soru kelimeli', note: 'W-soru: soru kelimesi 1., fiil yine 2.', chips: [{ id: 'q', text: 'Woher' }, { id: 'v', text: 'kommst', hot: true }, { id: 'w', text: 'du?' }] },
      { label: 'Evet / hayır', note: 'Evet/hayır sorusu: fiil 1. sıraya çıkar.', chips: [{ id: 'v', text: 'Kommst', hot: true }, { id: 'w', text: 'du' }, { id: 'p', text: 'aus der Türkei?' }] },
    ] },
    mistakes: ['✗ Ich aus der Türkei komme. → ✓ Ich komme aus der Türkei. (fiil 2.)', '✗ Woher du kommst? → ✓ Woher kommst du? (soru kelimesinden sonra fiil)', '✗ Du kommst aus Wien? (sohbette olur ama doğru soru) → ✓ Kommst du aus Wien?'],
    why: 'Fiilin yeri doğru olursa kelime sırası geri kalanı affeder. Tek bir kural: ikinci sıra.',
    rules: ['Bildirme: ilk öge + fiil + geri kalan. Heute lerne ich Deutsch. (önce Heute gelince özne fiilden sonra gelir)', 'Soru kelimeleri: wer (kim) · was (ne) · wo (nerede) · woher (nereden) · wohin (nereye) · wie (nasıl) · wann (ne zaman) · warum (neden).', 'Evet/hayır sorusu: fiil + özne + …? Kommst du?'],
    examples: [['Wie heißt du?', 'Adın ne?'], ['Wo wohnst du?', 'Nerede yaşıyorsun?'], ['Was machst du heute?', 'Bugün ne yapıyorsun?'], ['Heute lerne ich Deutsch.', 'Bugün Almanca öğreniyorum.'], ['Bist du müde?', 'Yorgun musun?']],
    checks: [
      { q: 'Woher ___ du?', options: ['kommst', 'du kommst', 'komme'], answer: 'kommst', why: 'Soru kelimesinden hemen sonra fiil.' },
      { q: 'Heute ___ ich Deutsch.', options: ['lerne', 'ich lerne', 'lernen'], answer: 'lerne', why: 'Heute ilk öge; fiil 2., özne ondan sonra.' },
      { q: '“Yorgun musun?” (evet/hayır)', options: ['Du bist müde?', 'Bist du müde?', 'Müde bist du?'], answer: 'Bist du müde?', why: 'Evet/hayır sorusunda fiil başa.' },
    ],
    grammar: ['3.9', '3.10'],
    a2: 'Giriş',
  },
];

/** Extra videos per week (index = week). Alphabet and pronunciation for week 1, where they are needed first. */
export const WEEK_VIDEOS: Record<number, Video[]> = {
  2: [
    { title: 'A1 Intensiv Ders 3: Die Uhrzeit, saat sorma ve söyleme', id: '1Hai9GeHMyk' },
    { title: 'Sıfırdan Almanca A1 Ders 34: Saatler nasıl söylenir? (offizielle Zeit)', id: 'J4VsyRggSUA' },
    { title: 'Ders 29: Almanca saatler, çeyrek, geçiyor, yarım kalıpları', id: 'Ts9emcyTZpY' },
  ],
  3: [
    { title: 'A1 Ders 18: Akkusativ, “kein” ile olumsuz cümle', id: '3V1btRG0YKo' },
    { title: 'A1 Ders 11: nicht ve keine, aralarındaki farklar', id: 'cHXTvZUlz9k' },
    { title: 'Temel A1/A2 Ders 15: Akkusativ, Was / Wen soruları', id: 'Y3a1SfoJI7g' },
  ],
  4: [
    { title: 'A1-A2 Präpositionen mit Dativ: Dativ alan edatlar', id: '9KovMMFCz5U' },
  ],
  6: [
    { title: 'Temel A1/A2 Ders 33: Almanca vücudumuz, hastalıklarımızı söyleme', id: 'v3h9HC-gzbQ' },
    { title: '28. Ders: Almanca hastalık', id: 'RYysT0SSeIo' },
  ],
  1: [
    { title: 'Artikelleri aklımda tutamıyorum diyenlere: 4 etkili yöntem', id: 'tquU9AjWu-0' },
    { title: '21. Ders (A1) Artikel bulma yöntemleri: DAS', id: '93V4II90WcE' },
    { title: 'Almanca Artikeller: der, die, das (quiz ve örnekli anlatım)', id: '5lU899_HKc4' },
  ],
  5: [
    { title: 'A1 Intensiv Ders 5: Modalverben “können”', id: 'ZcfDOPi_Ruc' },
    { title: 'A1 Intensiv Ders 6: Modalverben “müssen”', id: 'hTQHIlRQQ68' },
    { title: 'A1 Intensiv Ders 7: Modalverben “dürfen”', id: 'CCo1Xy4KcPs' },
    { title: '20. Ders A1: Modalverben möchten / sollen / wollen', id: 'jKcVbnvVDH0' },
  ],
  7: [
    { title: 'A1 genel tekrar: sorular ve olumsuzluk (Master Of Language Hacking)', id: 'Kb1dvpef8H8' },
    { title: 'Temel A1/A2 Ders 25 (1): Perfekt, haben ve sein', id: '48QFoo37Nd4' },
    { title: 'Temel A1/A2 Ders 25 (2): Perfekt, haben ve sein', id: '91GCuF1Tv4s' },
    { title: 'A1 Ders 30: Perfekt, düzensiz fiiller (Starke Verben)', id: '5HeTmOzFp0k' },
    { title: 'Almanca geçmiş zaman Perfekt: haben ve sein', id: '7rSlnRv7ZA8' },
  ],
  0: [
    { title: '1. Ders (A1) Alman Alfabesi / Deutsches Alphabet', id: 'xTiopL8ALNg' },
    { title: 'Almanca Alfabe', id: 'AljMoTqTxFU' },
    { title: 'Almanca Harf Birleşimleri (A1): ch, sch, ei, ie, eu', id: '5lC5S6SItRY' },
  ],
};
