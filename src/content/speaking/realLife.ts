// Authored B2/C1 situations shared by offline rehearsal and live roleplay.
// These are practice briefs, not facts about the learner or any real employer.
export type LocalText = { tr: string; de: string; en: string };
export const localText = (tr: string, de: string, en: string): LocalText => ({ tr, de, en });
const t = localText;

export interface RealLifeScenario {
  id: string;
  title: LocalText;
  brief: LocalText;
  points: LocalText[];
  frames: string[];
  transfer: LocalText;
  role: 'colleague' | 'friend' | 'interviewer';
  personaDe: string;
  complicationDe: string;
}

export const REAL_LIFE_SCENARIOS: RealLifeScenario[] = [
  {
    id: 'real-it-interview',
    title: t('IT görüşmesi: deneyimini anlat', 'IT-Gespräch: Erfahrung erklären', 'IT interview: explain your experience'),
    brief: t('Görüşmeci du hitabını teklif etti. Otel deneyiminin IT desteğinde nasıl işe yarayacağını somut bir örnekle anlat. Deneyim uydurma.', 'Die interviewende Person bietet dir das Du an. Erkläre anhand eines echten Beispiels, wie deine Hotelerfahrung im IT-Support hilft. Erfinde keine Erfahrung.', 'The interviewer has offered to use du. Explain with a real example how your hotel experience helps in IT support. Do not invent experience.'),
    points: [t('Durum ve senin sorumluluğun', 'Situation und deine Verantwortung', 'Situation and your responsibility'), t('Attığın adım ve sonucu', 'Dein Vorgehen und das Ergebnis', 'Your action and its result'), t('Henüz bilmediğin şey ve nasıl öğreneceğin', 'Was du noch lernen möchtest und wie', 'What you still need to learn and how')],
    frames: ['fn-give-reason-05', 'fn-hedge-uncertainty-06', 'fn-summarize-04'],
    transfer: t('Bir sonraki uygun iş konuşmasında bir örneği durum → yaptığım → sonuç sırasıyla anlat.', 'Erzähle beim nächsten passenden beruflichen Gespräch ein Beispiel als Situation → Handlung → Ergebnis.', 'In your next suitable work conversation, explain one example as situation → action → result.'),
    role: 'interviewer',
    personaDe: 'Du führst ein freundliches Bewerbungsgespräch für IT-Support und hast ausdrücklich das Du angeboten. Frage nach einem konkreten Beispiel, ohne Kenntnisse vorauszusetzen.',
    complicationDe: 'Frage nach einer Technik, die die Person noch nicht kennt. Akzeptiere eine ehrliche Antwort und frage nach ihrem Lernplan.',
  },
  {
    id: 'real-wifi',
    title: t('Teknik sorunu sade anlat', 'Ein technisches Problem einfach erklären', 'Explain a technical problem simply'),
    brief: t('Bir meslektaşının bilgisayarı Wi-Fi ağına bağlanmıyor. Nedeni henüz belli değil. Teknik jargon kullanmadan nasıl ilerleyeceğini anlat.', 'Der Computer eines Kollegen verbindet sich nicht mit dem WLAN. Die Ursache ist noch unklar. Erkläre dein Vorgehen ohne Fachjargon.', 'A colleague’s computer cannot connect to Wi-Fi. The cause is still unclear. Explain your next steps without jargon.'),
    points: [t('Önce bir açıklayıcı soru sor', 'Stelle zuerst eine klärende Frage', 'Ask a clarifying question first'), t('İki kontrol adımını sırayla anlat', 'Erkläre zwei Prüfschritte der Reihe nach', 'Explain two checks in order'), t('Belirsizliği ve sonraki adımı belirt', 'Benenne die Unsicherheit und den nächsten Schritt', 'State the uncertainty and next step')],
    frames: ['rc-explain-01', 'fn-hedge-uncertainty-05', 'fn-ask-repeat-05'],
    transfer: t('Bir sonraki teknik soruda çözüm söylemeden önce tek bir netleştirme sorusu sor.', 'Stelle beim nächsten technischen Problem eine klärende Frage, bevor du eine Lösung vorschlägst.', 'At the next technical question, ask one clarifying question before proposing a fix.'),
    role: 'colleague',
    personaDe: 'Du bist ein Kollege ohne IT-Fachwissen. Dein Laptop verbindet sich nicht mit dem WLAN. Du möchtest verständliche einzelne Schritte.',
    complicationDe: 'Du hast WLAN mit Internet verwechselt. Bitte um eine einfachere Erklärung, wenn Fachwörter fallen.',
  },
  {
    id: 'real-priorities',
    title: t('Yoğunlukta sınır koy ve öncelik sor', 'Bei viel Arbeit Prioritäten klären', 'Clarify priorities under workload'),
    brief: t('Vardiyan dolu, bir meslektaşın ek bir iş istiyor. Saygılı biçimde kapasiteni açıkla ve birlikte öncelik belirle.', 'Deine Schicht ist voll, ein Kollege bittet um eine weitere Aufgabe. Erkläre deine Kapazität respektvoll und klärt die Priorität.', 'Your shift is busy and a colleague asks for another task. Explain your capacity respectfully and agree on a priority.'),
    points: [t('Şu an yaptığın işi kısaca belirt', 'Nenne kurz deine aktuelle Aufgabe', 'Briefly name your current task'), t('Yapabileceğin gerçekçi bir alternatif sun', 'Biete eine realistische Alternative an', 'Offer a realistic alternative'), t('Hangisinin önce yapılacağını teyit et', 'Kläre, was zuerst erledigt werden soll', 'Confirm what should come first')],
    frames: ['fn-decline-politely-05', 'fn-offer-solution-05', 'fn-confirm-understanding-05'],
    transfer: t('Uygun bir anda fazla iş geldiğinde bir alternatif sunup önceliği sor.', 'Biete bei der nächsten passenden zusätzlichen Aufgabe eine Alternative an und frage nach der Priorität.', 'When a suitable extra task arises, offer an alternative and ask about priority.'),
    role: 'colleague',
    personaDe: 'Du bist ein Kollege und brauchst Hilfe bei einer zusätzlichen Aufgabe. Du darfst enttäuscht sein, bleibst aber respektvoll.',
    complicationDe: 'Es stellt sich heraus, dass nur ein kleiner Teil wirklich dringend ist. Klärt gemeinsam diesen Teil.',
  },
  {
    id: 'real-housing',
    title: t('Ev seçeneklerini karşılaştır', 'Wohnmöglichkeiten vergleichen', 'Compare housing options'),
    brief: t('Bir arkadaşınla iki kurgusal evi karşılaştır: biri işe yakın ama pahalı, diğeri ucuz ama uzakta. Kendi önceliğini açıkla.', 'Vergleiche mit einem Freund zwei fiktive Wohnungen: eine teure nahe der Arbeit und eine günstigere weiter weg. Erkläre deine Priorität.', 'Compare two fictional homes with a friend: an expensive one near work and a cheaper one farther away. Explain your priority.'),
    points: [t('İki seçeneğin birer avantajını söyle', 'Nenne je einen Vorteil beider Möglichkeiten', 'Name one advantage of each option'), t('Bütçe ve yol süresi arasında gerekçe kur', 'Wäge Kosten und Arbeitsweg begründet ab', 'Weigh cost against commute with a reason'), t('Karar için hangi bilginin eksik olduğunu sor', 'Frage nach einer Information, die zur Entscheidung fehlt', 'Ask for information still needed to decide')],
    frames: ['fn-contrast-04', 'fn-give-reason-02', 'fn-explain-problem-05'],
    transfer: t('Bir sonraki gündelik kararda iki seçeneği karşılaştırıp nedenini Almanca söyle.', 'Vergleiche bei der nächsten Alltagsentscheidung zwei Möglichkeiten und begründe deine Wahl auf Deutsch.', 'In your next everyday decision, compare two options and explain your reason in German.'),
    role: 'friend',
    personaDe: 'Du bist ein Freund und besprichst zwei fiktive Wohnungen. Frage nach den Prioritäten; erfinde keine verfügbaren Angebote oder Mietpreise.',
    complicationDe: 'Frage, ob die günstigere Wohnung auch ohne Auto praktikabel wäre.',
  },
  {
    id: 'real-train',
    title: t('Plan değişince alternatif bul', 'Bei einer Planänderung eine Alternative finden', 'Find an alternative when plans change'),
    brief: t('Bir arkadaşınla buluşacaksın ama trenin iptal oldu. Gerçek sefer saati uydurmadan durumu, belirsizliği ve alternatifini anlat.', 'Du willst einen Freund treffen, aber dein Zug fällt aus. Erkläre die Lage, die Unsicherheit und eine Alternative, ohne echte Fahrzeiten zu erfinden.', 'You are meeting a friend, but your train is cancelled. Explain the situation, uncertainty and an alternative without inventing real schedules.'),
    points: [t('Ne değiştiğini açıkla', 'Erkläre, was sich geändert hat', 'Explain what changed'), t('Teyit edilmiş bilgiyle tahmini ayır', 'Trenne bestätigte Information von Vermutungen', 'Separate confirmed information from guesses'), t('Bir alternatif ve haberleşme zamanı öner', 'Schlage eine Alternative und einen Zeitpunkt für ein Update vor', 'Suggest an alternative and when to update each other')],
    frames: ['fn-explain-problem-05', 'fn-offer-solution-05', 'fn-confirm-understanding-05'],
    transfer: t('Bir plan değiştiğinde bildiğin bilgiyi ve henüz bilmediğini ayrı cümlelerle söyle.', 'Trenne bei einer Planänderung in zwei Sätzen, was du weißt und was noch offen ist.', 'When a plan changes, say what you know and what remains unknown in separate sentences.'),
    role: 'friend',
    personaDe: 'Du bist ein Freund, der auf die Person wartet. Du möchtest wissen, wie ihr den Plan anpassen könnt.',
    complicationDe: 'Du hast später einen weiteren Termin. Sucht gemeinsam eine realistische Alternative.',
  },
  {
    id: 'real-nature',
    title: t('Doğa yürüyüşünü canlı anlat', 'Von einer Wanderung lebendig erzählen', 'Tell a vivid story about a nature walk'),
    brief: t('Bir arkadaşına gerçek ya da hayali bir doğa yürüyüşünü anlat. Bir gözlem, bir duygu ve bir soru yeterli; özel anı paylaşmak zorunda değilsin.', 'Erzähle einem Freund von einer echten oder erfundenen Wanderung. Eine Beobachtung, ein Gefühl und eine Frage genügen. Persönliche Erinnerungen sind freiwillig.', 'Tell a friend about a real or fictional nature walk. One observation, one feeling and one question are enough. Sharing personal memories is optional.'),
    points: [t('Olayı zaman sırasıyla anlat', 'Erzähle in zeitlicher Reihenfolge', 'Tell the events in order'), t('Bir ayrıntının sende bıraktığı etkiyi açıkla', 'Erkläre, wie ein Detail auf dich gewirkt hat', 'Explain how one detail affected you'), t('Karşındakine açık uçlu soru sor', 'Stelle deinem Gegenüber eine offene Frage', 'Ask the other person an open question')],
    frames: ['fn-small-talk-05', 'fn-give-reason-02', 'fn-small-talk-06'],
    transfer: t('Bir sonraki sohbetinde küçük bir gözlemini anlat ve karşı tarafa bir soru sor.', 'Erzähle im nächsten Gespräch von einer kleinen Beobachtung und stelle eine Frage.', 'In your next chat, share a small observation and ask a question.'),
    role: 'friend',
    personaDe: 'Du bist ein neugieriger Freund. Frage nach einer Beobachtung während einer Wanderung. Dränge nicht auf private Erlebnisse.',
    complicationDe: 'Du verstehst ein beschriebenes Geräusch nicht. Bitte um eine Umschreibung statt um ein bestimmtes Wort.',
  },
  {
    id: 'real-ai',
    title: t('C1: Otelde yapay zekâyı tartış', 'C1: KI im Hotel abwägen', 'C1: weigh the use of AI in hotels'),
    brief: t('Bir meslektaşın bütün misafir iletişimini yapay zekâya bırakmak istiyor. Bir yarar, bir sınır ve uygulanabilir bir orta yol sun.', 'Ein Kollege möchte die gesamte Gästekommunikation an KI abgeben. Nenne einen Nutzen, eine Grenze und einen praktikablen Mittelweg.', 'A colleague wants AI to handle all guest communication. Give one benefit, one limit and a practical middle ground.'),
    points: [t('Görüşünü ve bir örneği belirt', 'Nenne deinen Standpunkt und ein Beispiel', 'State your view and an example'), t('Karşı görüşün güçlü tarafını kabul et', 'Erkenne einen guten Punkt der Gegenposition an', 'Acknowledge a strong point in the opposing view'), t('Koşullu bir öneriyle sonuca bağla', 'Schließe mit einem Vorschlag unter einer Bedingung', 'Conclude with a conditional recommendation')],
    frames: ['fn-contrast-05', 'fn-offer-solution-06', 'fn-summarize-04'],
    transfer: t('Bir fikir ayrılığında önce karşı tarafın bir noktasını kabul et, sonra kendi gerekçeni ekle.', 'Erkenne bei einer Meinungsverschiedenheit zuerst einen Punkt an und ergänze dann deine Begründung.', 'In a disagreement, acknowledge one point first, then add your own reasoning.'),
    role: 'colleague',
    personaDe: 'Du bist ein KI-begeisterter Hotelkollege. Diskutiere sachlich, ohne die andere Person zu bewerten.',
    complicationDe: 'Frage nach einem konkreten Fall, in dem doch ein Mensch übernehmen sollte. Akzeptiere begründete Gegenargumente.',
  },
  {
    id: 'real-repair',
    title: t('Anlamadığında konuşmayı sürdür', 'Bei Unklarheit im Gespräch bleiben', 'Keep the conversation going when unclear'),
    brief: t('Meslektaşın hızlıca bir görev anlattı; oda numarası ve öncelik net değil. Tahmin etmek yerine konuşmayı netleştir.', 'Ein Kollege erklärt dir schnell eine Aufgabe. Zimmernummer und Priorität sind unklar. Kläre das Gespräch, statt zu raten.', 'A colleague explains a task quickly. The room number and priority are unclear. Clarify instead of guessing.'),
    points: [t('Tam olarak hangi bilgiyi kaçırdığını söyle', 'Sage genau, welche Information fehlt', 'Say exactly which information you missed'), t('Belirli bir kısmın tekrarını iste', 'Bitte gezielt um die Wiederholung eines Teils', 'Ask for one specific part to be repeated'), t('Anladığını kendi cümlenle teyit et', 'Bestätige dein Verständnis mit eigenen Worten', 'Confirm your understanding in your own words')],
    frames: ['fn-ask-repeat-05', 'fn-explain-problem-05', 'fn-confirm-understanding-05'],
    transfer: t('Bir sonraki belirsiz konuşmada bir bilgiyi tahmin etmek yerine sorup teyit et.', 'Frage bei der nächsten unklaren Information gezielt nach und bestätige dein Verständnis.', 'The next time information is unclear, ask specifically and confirm your understanding.'),
    role: 'colleague',
    personaDe: 'Du bist ein Kollege bei einer Übergabe. Gib zunächst eine unvollständige Information und beantworte Rückfragen geduldig.',
    complicationDe: 'Nenne zunächst keine Zimmernummer. Wenn danach gefragt wird, gib eine fiktive Nummer und lass sie bestätigen.',
  },
];
