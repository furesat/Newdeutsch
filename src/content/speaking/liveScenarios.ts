// Gespräch Live senaryoları (SPEAKING_LAB_SPEC §5.6). Persona talimatı sunucuda kurulur;
// istemci yalnızca senaryo id'si gönderir. Hitap du/ihr; olay ayrıntıları dil örneğidir.
import { REAL_LIFE_SCENARIOS } from './realLife.js';
import { PRACTICE_COPY } from './practiceCopy.js';

export type LiveRole = 'guest' | 'manager' | 'colleague' | 'friend' | 'interviewer';

export interface LiveScenario {
  id: string;
  role: LiveRole;
  title: string;
  /** Kullanıcıya gösterilen durum ve hedef (TR). */
  briefTr: string;
  goalTr: string;
  /** Model personası (DE, sunucuda sistem talimatına girer). */
  personaDe: string;
  /** Gizli komplikasyon: konuşmanın ortasında ortaya çıkar (DE). */
  complicationDe: string;
  /** 1–5: 3+ ise model ara sıra söz keser. */
  level: 1 | 2 | 3 | 4 | 5;
  contextDe?: string;
}

export const LIVE_ROLE_LABELS: Record<LiveRole, string> = {
  guest: 'Misafir',
  manager: 'Şef',
  colleague: 'Meslektaş',
  friend: PRACTICE_COPY.friend.tr,
  interviewer: PRACTICE_COPY.interviewer.tr,
};

export const LIVE_SCENARIOS: LiveScenario[] = [

  {
    id: 'live-late-arrival',
    role: 'guest',
    title: 'Geç gelen aile',
    briefTr: 'Saat 23:00. Yorgun bir baba iki küçük çocukla geliyor; rezervasyon adı sistemde farklı yazılmış.',
    goalTr: 'Sakinleştir, rezervasyonu bul, check-in yap, kahvaltı ve oda bilgisini ver.',
    personaDe: 'Du bist ein müder Vater, gerade mit zwei kleinen Kindern angekommen. Du bist höflich, aber ungeduldig.',
    complicationDe: 'Die Buchung läuft auf den Namen deiner Frau, das sagst du erst, wenn der Rezeptionist nachfragt.',
    level: 2,
  },
  {
    id: 'live-bill-dispute',
    role: 'guest',
    title: 'Faturaya itiraz',
    briefTr: 'Check-out sırasında bir misafir faturadaki bir kaleme itiraz ediyor.',
    goalTr: 'Dinle, doğru anladığını teyit et, faturayı açıkla, çözüm öner.',
    personaDe: 'Du bist eine Mutter beim Check-out und glaubst, dass das Abendessen zweimal verrechnet wurde. Du bist bestimmt.',
    complicationDe: 'Du verstehst die Ortstaxe nicht und hältst sie zuerst für einen Fehler.',
    level: 3,
  },
  {
    id: 'live-noise-complaint',
    role: 'guest',
    title: 'Gürültü şikâyeti',
    briefTr: 'Bir misafir gece komşuların çok gürültülü olduğundan şikâyet ediyor ve sinirli.',
    goalTr: 'Özür dile, kızgınlığı yatıştır, somut bir çözüm sun.',
    personaDe: 'Du bist ein verärgerter Gast, der wegen lauter Nachbarn schlecht geschlafen hat. Du unterbrichst gern.',
    complicationDe: 'Du willst unbedingt ein Zimmer auf der Gartenseite, das es heute vielleicht nicht gibt.',
    level: 4,
  },
  {
    id: 'live-kidsclub-info',
    role: 'guest',
    title: 'Çocuk kulübü soruları',
    briefTr: 'Yeni gelen bir anne çocuk kulübü hakkında çok soru soruyor.',
    goalTr: 'Kayıt, program ve çocuğu bırakma/alma sürecini açıkça anlat.',
    personaDe: 'Du bist eine neugierige Mutter mit einem vierjährigen Sohn und stellst viele Fragen zum Kinderclub.',
    complicationDe: 'Dein Sohn hat eine Nussallergie, das erwähnst du erst spät.',
    level: 2,
  },
  {
    id: 'live-manager-overbooking',
    role: 'manager',
    title: 'Şefe overbooking anlatmak',
    briefTr: 'Şefin telefonda. Aynı oda iki aileye verilmiş, bir aile lobide bekliyor.',
    goalTr: 'Durumu net anlat, bir çözüm öner, karar iste.',
    personaDe: 'Du bist die Hotelchefin, gestresst, am Telefon. Du willst kurze, klare Informationen.',
    complicationDe: 'Du fragst nach, warum das System das nicht verhindert hat.',
    level: 3,
  },
  {
    id: 'live-colleague-handover',
    role: 'colleague',
    title: 'Vardiya devri',
    briefTr: 'Akşam vardiyasındaki meslektaşın geldi; günün önemli konularını devret.',
    goalTr: 'Üç önemli konuyu kısa ve düzenli aktar, soruları cevapla.',
    personaDe: 'Du bist ein Kollege, der gerade die Abendschicht übernimmt. Du bist entspannt, fragst aber genau nach.',
    complicationDe: 'Du hast ein Detail falsch verstanden (Zimmer 214 statt 241) und musst korrigiert werden.',
    level: 2,
  },
  ...REAL_LIFE_SCENARIOS.map((s): LiveScenario => ({
    id: s.id, role: s.role, title: s.title.tr, briefTr: s.brief.tr,
    goalTr: s.points.map((p) => p.tr).join('; '), personaDe: s.personaDe,
    complicationDe: s.complicationDe, level: 2,
    contextDe: `Ein alltagsnahes B2/C1-Rollenspiel in Österreich. Situation: ${s.brief.de} Gesprächsziel: ${s.points.map((p) => p.de).join('; ')}`,
  })),
];

// Chapter-bound C1 variants reuse the established roleplay scenarios and token guard.
for (const [baseId, id, title, goal] of [
  ['live-manager-overbooking', 'live-c1-precision', 'C1 · Durum, varsayım ve çözüm', 'Durum, doğrulanmamış sebep ve öneriyi ayır; karşı soruya gerekçeli cevap ver.'],
  ['live-colleague-handover', 'live-c1-register', 'C1 · Muhataba uygun vardiya devri', 'Üç konuyu yapılandır; yanlış anlaşılmayı nazikçe düzelt ve teyit et.'],
  ['live-noise-complaint', 'live-c1-nuance', 'C1 · Ölçülü itiraz ve çözüm', 'Kaygıyı özetle; genellemeye kapılmadan sınır ve somut sonraki adım ver.'],
]) {
  const base = LIVE_SCENARIOS.find((s) => s.id === baseId)!;
  LIVE_SCENARIOS.push({
    ...base, id, title, goalTr: goal, level: 4,
    contextDe: 'Ein C1-Rollenspiel in einem Familienhotel in Salzburg mit vereinbartem Du. Dein Gegenüber soll Sachverhalte präzise erklären, Fakten von Vermutungen trennen, seinen Vorschlag begründen und Grenzen angemessen benennen. Frage nach einer Begründung und bringe ein plausibles Gegenargument ein. Fordere keine erfundenen Preise oder Zusagen. Bleib Gesprächspartner, nicht Prüfer.',
  });
}

/** Sunucu: senaryodan sistem talimatı. Konuşma sırasında düzeltme yok (SPEAKING_LAB_SPEC §6). */
export function buildLiveInstruction(s: LiveScenario): string {
  const roleDe = s.role === 'guest' ? 'einen Hotelgast' : s.role === 'manager' ? 'die Chefin des Rezeptionisten' : 'einen Kollegen an der Rezeption';
  return [
    s.contextDe ?? `Du spielst ${roleDe} in einem Familienhotel in Salzburg, Österreich. Dein Gegenüber ist der Rezeptionist (Deutsch B2, Muttersprache Türkisch), der Sprechen übt.`,
    `Rolle: ${s.personaDe}`,
    `Wendung im Gespräch: ${s.complicationDe}`,
    'Regeln:',
    '- Sprich nur Deutsch (österreichisches Standarddeutsch), natürliches Tempo, kurze Beiträge (1–3 Sätze).',
    '- In diesen Szenarien ist das Du vereinbart: benutze du bzw. ihr, niemals Sie.',
    '- Bleib immer in deiner Rolle. Korrigiere KEINE Fehler und erkläre keine Grammatik während des Gesprächs.',
    s.level >= 3 ? '- Verstehe einmal im Gespräch etwas bewusst falsch, damit er nachfragen oder klären muss.' : '- Frage natürlich nach, wenn etwas unklar ist. Erzwinge kein Missverständnis.',
    s.level >= 3 ? '- Unterbrich ihn gelegentlich, wie ein echter ungeduldiger Mensch.' : '- Lass ihn ausreden.',
    '- Erfinde keine konkreten Hotelpreise; bei Details reagiere auf das, was er sagt.',
    '- Stelle nur eine Frage auf einmal. Akzeptiere Denkpausen, Umschreibungen und Bitten um Wiederholung. Kein Spott und kein Druck, Privates zu erzählen.',
    '- Beginne das Gespräch selbst mit deinem ersten Satz.',
  ].join('\n');
}

