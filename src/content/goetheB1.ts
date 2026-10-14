import { B1_CASES } from './goetheB1Cases';

export type B1Module = 'reading' | 'hearing' | 'writing' | 'speaking';
export const B1_MODULES: B1Module[] = [
  'reading',
  'hearing',
  'writing',
  'speaking',
];
export interface B1Question {
  id: string;
  number: number;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}
export interface B1Block {
  id: string;
  text?: string;
  audio?: string;
  plays?: number;
  document?: 'article' | 'email' | 'ads' | 'board';
  photo?: { cell: number; alt: string };
  questions: B1Question[];
}
export interface B1Part {
  module: 'reading' | 'hearing';
  part: number;
  title: string;
  instruction: string;
  blocks: B1Block[];
}
export interface B1Writing {
  part: number;
  title: string;
  situation: string;
  points: string[];
  words: number;
  model: string;
}
export interface B1Test {
  id: string;
  number: number;
  title: string;
  parts: B1Part[];
  writing: B1Writing[];
  speaking: {
    plan: string;
    points: string[];
    topics: [string, string];
    partner: string;
    followUp: string;
    model: string;
    alternativeModel: string;
  };
}
const tf = ['Richtig', 'Falsch'];
export function b1Questions(t: B1Test, module?: B1Module) {
  return t.parts
    .filter((p) => !module || p.module === module)
    .flatMap((p) => p.blocks.flatMap((b) => b.questions));
}

const ADS: [string, string][] = [
  [
    'Digitale Arbeit organisieren\nAbendseminar für Berufstätige: Arbeitszeit, Pausen und technische Grundlagen. Eigener Laptop erforderlich. Keine Kinderbetreuung und keine Einführung ins Programmieren.',
    'Sie arbeiten zu Hause, besitzen einen Laptop und möchten lernen, Ihre Arbeitszeit besser einzuteilen. Sie können nur abends teilnehmen.',
  ],
  [
    'Sicher durch die Stadt\nRadtraining für Erwachsene am Sonntag. Verkehrssituationen werden gemeinsam geübt. Helm nötig; Leihräder können vorher reserviert werden. Kein Mountainbike-Kurs.',
    'Sie sind erwachsen, fahren in der Stadt noch unsicher und haben kein eigenes Fahrrad. Sonntags haben Sie Zeit.',
  ],
  [
    'Werkzeuge ausleihen\nBohrmaschine, Leiter und kleine Gartengeräte für Mitglieder. Ausleihe bis zu vier Tage; Geräte müssen sauber zurückkommen. Kein Verkauf und keine Reparaturwerkstatt.',
    'Sie brauchen für ein Wochenende eine Leiter, möchten sie aber nicht kaufen. Zurückgeben können Sie sie am Montag.',
  ],
  [
    'Deutsch für Pendler\nOnline-Gruppe mit kurzen Hörübungen und einem wöchentlichen Gespräch am Abend. Geeignet ab A2. Internet nötig, keine Prüfungsvorbereitung für Anfänger.',
    'Sie lernen bereits auf A2-Niveau, sind viel unterwegs und möchten trotzdem einmal pro Woche mit anderen sprechen.',
  ],
  [
    'Reparieren lernen\nSamstags helfen Freiwillige bei kleinen elektrischen Geräten. Prüfung kostenlos, Ersatzteile kosten extra. Waschmaschinen und Kühlschränke werden nicht angenommen.',
    'Ihr Wasserkocher ist kaputt. Sie möchten bei der Reparatur mithelfen und können samstags kommen.',
  ],
  [
    'Gemeinsam den Fluss schützen\nMüllsammeln am Samstagvormittag. Material wird gestellt. Kinder können in Begleitung mitkommen. Keine Arbeiten im Wasser.',
    'Sie möchten mit Ihrer zehnjährigen Tochter ehrenamtlich Müll sammeln. Eigene Ausrüstung haben Sie nicht.',
  ],
  [
    'Lebensmittel ohne Einwegverpackung\nBeratung und Rundgang im Laden am Mittwochabend. Leihbehälter vorhanden. Reis, Nudeln und Gemüse; keine Fleischprodukte.',
    'Sie möchten am Mittwochabend ausprobieren, ohne Einwegverpackung einzukaufen, haben aber noch keine eigenen Behälter.',
  ],
  [
    'Computerhilfe in kleiner Gruppe\nGrundlagen für Menschen ab sechzig. Mit eigenem Gerät, Dienstag am Vormittag. Online-Formulare und sichere Nachrichten. Kein Reparaturservice.',
    'Ihr Vater ist siebzig, besitzt ein Tablet und möchte dienstags vormittags den Umgang mit Online-Formularen üben.',
  ],
  [
    'Gemüse auf wenig Platz\nSonntagskurs für Balkone. Wir beraten zu Licht, Gewicht und Bewässerung. Für Anfänger, eigene Fotos des Balkons erwünscht.',
    'Sie haben nur einen kleinen Balkon und möchten am Sonntag lernen, welche Gemüsepflanzen dort geeignet sind.',
  ],
  [
    'Museum nach Feierabend\nDonnerstags bis 21 Uhr. Führung um 19 Uhr, anschließend freier Rundgang. Gruppen müssen reservieren. Kein Kinderprogramm am Abend.',
    'Sie möchten mit vier erwachsenen Kollegen nach der Arbeit an einer Museumsführung teilnehmen und danach allein weitersehen.',
  ],
  [
    'Neu im Viertel\nKostenloses Frühstück für neue Nachbarn am Sonntag. Kinder willkommen. Anmeldung bis Freitag; keine Wohnungsvermittlung.',
    'Sie sind gerade umgezogen und möchten am Sonntag beim Frühstück Nachbarn kennenlernen. Sie suchen keine neue Wohnung.',
  ],
  [
    'Vegetarisch für viele kochen\nWorkshop für Vereins- und Kantinenküchen. Einkauf, Kosten und Rezepte für große Gruppen. Berufserfahrung in einer Küche vorausgesetzt.',
    'Sie arbeiten in einer Kantine und möchten vegetarische Gerichte für viele Menschen wirtschaftlich zubereiten.',
  ],
  [
    'Erste Hilfe auffrischen\nAbendkurs für Erwachsene. Praktische Übungen und Notruftraining. Eine alte Bescheinigung ist nicht notwendig. Kein Führerscheinkurs.',
    'Sie möchten Ihre Erste-Hilfe-Kenntnisse abends wiederholen und finden Ihre frühere Kursbescheinigung nicht.',
  ],
  [
    'Studienbücher tauschen\nSamstag auf dem Campus. Aktuelle Auflagen kaufen, verkaufen oder ausleihen. Teilnahme kostenlos. Keine Romane und keine Schulbücher.',
    'Sie studieren und suchen für ein Semester ein aktuelles Lehrbuch zur Ausleihe. Am Samstag können Sie zum Campus kommen.',
  ],
  [
    'Gruppenräume in der Bibliothek\nKostenlose Buchung mit Leserausweis. Für Lerngruppen bis sechs Personen. Gespräche im Raum erlaubt; Veranstaltungen mit Eintritt sind ausgeschlossen.',
    'Sie besitzen einen Leserausweis und brauchen für fünf Personen einen Raum, in dem Sie gemeinsam lernen und sprechen dürfen.',
  ],
  [
    'Mehrsprachig vorlesen\nFamiliennachmittag am Freitag. Bilderbücher in zwei Sprachen. Für Kinder bis sechs, Eltern bleiben dabei. Keine Betreuung ohne Eltern.',
    'Sie möchten mit Ihrem fünfjährigen Kind zweisprachige Geschichten hören und am Freitag gemeinsam teilnehmen.',
  ],
  [
    'Offener Chor\nJeden zweiten Donnerstag, 19 Uhr. Keine Notenkenntnisse und kein Vorsingen nötig. Auftritte sind freiwillig. Kein Einzelunterricht.',
    'Sie singen gern, lesen keine Noten und möchten ohne Vorsingen in einer Gruppe mitmachen. Donnerstags sind Sie frei.',
  ],
  [
    'Dienstpläne gemeinsam gestalten\nOnline-Abendgespräch für Teams mit Schichtarbeit. Wünsche sammeln und fair tauschen. Nur für Gruppen, keine private Rechtsberatung.',
    'Ihr Team arbeitet in wechselnden Schichten und möchte gemeinsam abends online lernen, freie Tage fair zu verteilen.',
  ],
  [
    'Hilfe im Tierheim\nEinführung für Erwachsene am Samstag. Danach regelmäßige Spaziergänge nach Absprache. Eigene Tiere können nicht mitgebracht werden.',
    'Sie können keinen eigenen Hund halten, möchten aber regelmäßig samstags Hunde ausführen und sind bereit, zuerst eine Einführung zu besuchen.',
  ],
  [
    'Leichte Bergwanderung\nSonntag, vier Stunden einschließlich Pausen. Für Erwachsene mit wenig Erfahrung. Feste Schuhe und eigenes Wasser nötig. Bei Gewitter verschoben.',
    'Sie sind erwachsen, haben wenig Wandererfahrung und möchten am Sonntag eine leichte Tour mit Pausen machen.',
  ],
  [
    'Kochen für Familien\nSamstagmittag, Eltern und Kinder ab acht kochen zusammen. Zutaten enthalten. Keine professionelle Großküchenausbildung.',
    'Sie möchten mit Ihrem neunjährigen Kind samstags zusammen kochen lernen; berufliche Küchenerfahrung haben Sie nicht.',
  ],
  [
    'Fotografieren ohne teure Kamera\nWochenendkurs für Erwachsene mit Smartphone. Licht und Bildaufbau, keine Bildbearbeitung am Computer. Treffpunkt im Park.',
    'Sie haben nur ein Smartphone und möchten am Wochenende bessere Fotos aufnehmen, ohne einen Computerkurs zu besuchen.',
  ],
  [
    'Sprach-Tandem im Café\nMittwoch, 18 Uhr. Erwachsene tauschen Deutsch und Italienisch. Gute Grundkenntnisse nötig. Kein Unterricht für Kinder.',
    'Sie sprechen Italienisch und etwas Deutsch und möchten mittwochs abends mit einem erwachsenen Lernpartner üben.',
  ],
  [
    'Umzugshilfe am Wochenende\nHelfer tragen Kartons und Möbel. Kein Transportfahrzeug, vorher buchen. Arbeit nur samstags oder sonntags.',
    'Sie haben für Ihren Umzug am Samstag bereits ein Fahrzeug, benötigen aber Hilfe beim Tragen schwerer Möbel.',
  ],
];

function makeB1(s: (typeof B1_CASES)[number], index: number): B1Test {
  const id = `b1-${index + 1}`;
  let seed = (index + 1) * 7919;
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed;
  };
  const question = (
    module: 'reading' | 'hearing',
    number: number,
    prompt: string,
    options: string[],
    answer: number,
    explanation: string,
  ): B1Question => ({
    id: `${id}-${module === 'reading' ? 'l' : 'h'}${number}`,
    number,
    prompt,
    options,
    answer,
    explanation,
  });
  const mc = (
    module: 'reading' | 'hearing',
    n: number,
    prompt: string,
    correct: string,
    wrong1: string,
    wrong2: string,
  ) => {
    const options = [correct, wrong1, wrong2];
    const answer = next() % 3;
    while (options.indexOf(correct) !== answer) options.push(options.shift()!);
    return question(module, n, prompt, options, answer, correct);
  };
  const bool = (
    module: 'reading' | 'hearing',
    n: number,
    pair: [string, string],
    k: number,
    options = tf,
  ) => {
    const yes = (index * 13 + k * 7 + Math.floor(index / 3)) % 11 < 6;
    return question(
      module,
      n,
      yes ? pair[0] : pair[1],
      options,
      yes ? 0 : 1,
      pair[0],
    );
  };
  const part = (
    module: 'reading' | 'hearing',
    n: number,
    title: string,
    instruction: string,
    blocks: B1Block[],
  ): B1Part => ({ module, part: n, title, instruction, blocks });
  const fee = 15 + index * 2,
    day = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'][
      index % 5
    ],
    room = 101 + index;
  const blog = `${s.topic} – mein Erfahrungsbericht\n\n${s.person} aus ${s.city} schreibt in unserem Stadtteilblog:\n\n„${s.intro}“\n\nUnsere Redaktion hat nach dem Gespräch die wichtigsten Entwicklungen notiert: ${s.facts.map((f) => f[0]).join(' ')}\n\nZum Schluss betont ${s.person}, dass am Anfang nicht alles sofort funktioniert hat. Einige Entscheidungen mussten später geändert werden. Trotzdem war der Versuch hilfreich, weil dabei nicht nur eine praktische Lösung entstanden ist. Es gab auch Gespräche mit Menschen, die vorher kaum miteinander zu tun hatten. Wer selbst etwas Ähnliches plant, sollte deshalb genügend Zeit einplanen und nicht erwarten, dass alle sofort dieselbe Meinung haben.`;
  const articleA = `Ein neues Angebot in ${s.city}\n\nIm Stadtteilzentrum wird ein neuer Workshop zum Thema „${s.topic}“ vorbereitet. Die Leitung möchte vor allem praktische Erfahrungen sammeln, statt nur allgemeine Informationen zu verteilen. ${s.pro} Nach einem kurzen Einstieg arbeiten die Teilnehmer in kleinen Gruppen. Sie sollen eigene Beispiele mitbringen und überlegen, welche Lösung in ihrem Alltag funktionieren könnte.\n\nDer Kurs ist für Erwachsene ab achtzehn vorgesehen. Wer jünger ist, kann am späteren Familiennachmittag teilnehmen, für den aber eine eigene Anmeldung nötig ist. Besondere Vorkenntnisse werden nicht verlangt. Die Teilnahme am Workshop kostet ${fee} Euro einschließlich der Materialien. Wer nur die anschließende Ausstellung besuchen möchte, bezahlt nichts. Anmeldungen werden bis ${day} per E-Mail angenommen. Wegen der begrenzten Plätze ist eine Anmeldung vor Ort am Kurstag nicht möglich.`;
  const articleB = `Nicht jede gute Idee passt überall\n\nEine Gruppe aus ${s.city} hat mehrere Monate lang Erfahrungen zum Thema „${s.topic}“ gesammelt. Die Teilnehmer fanden manche Ergebnisse überraschend, weil ihre ersten Erwartungen nicht immer mit dem Alltag übereinstimmten. Als wichtigstes Problem nennen sie: ${s.con} Deshalb empfehlen sie, zunächst einen kleinen Versuch zu machen und erst danach über eine Ausweitung zu entscheiden.\n\nDie Leiterin möchte die Rückmeldungen veröffentlichen, sobald alle Beteiligten der Verwendung ihrer Aussagen zugestimmt haben. Persönliche Namen sollen dabei nicht erscheinen. Das Projekt wurde durch Spenden finanziert; für die Teilnahme musste niemand zahlen. Einen weiteren Versuch wollen die Organisatoren im Herbst anbieten, jedoch nur dann, wenn zusätzliche Helfer gefunden werden. Die Entscheidung ist deshalb noch offen. Eine Werbeagentur ist weder an der Planung noch an der Auswertung beteiligt.`;
  const selectedAds = Array.from(
    { length: 10 },
    (_, k) => ADS[(index * 7 + k) % ADS.length],
  );
  let match = 0;
  const matching = [0, 2, 3, 5, 7, 9];
  const matchQuestions = Array.from({ length: 7 }, (_, k) => {
    const none = k === index % 7,
      a = none ? -1 : matching[match++];
    return question(
      'reading',
      k + 13,
      none
        ? `Sie suchen eine kostenlose tierärztliche Behandlung für Ihr krankes Haustier am ${day}abend.`
        : selectedAds[a][1],
      [...'abcdefghij', '0'],
      none ? 10 : a,
      none
        ? 'Keine Anzeige bietet eine tierärztliche Behandlung an.'
        : `${String.fromCharCode(97 + a)}) ${selectedAds[a][0]}`,
    );
  });
  const opinions = [
    `${s.pro} Deshalb bin ich dafür, dass unser Viertel mehr Angebote zu diesem Thema macht.`,
    `${s.con} Solange dieses Problem nicht gelöst ist, bin ich gegen eine Ausweitung.`,
    `Ich sehe die Schwierigkeiten, finde aber den Nutzen wichtiger. ${s.pro} Ein kleiner Anfang wäre besser, als gar nichts zu versuchen.`,
    `Andere haben damit gute Erfahrungen gemacht. Für mich reicht das nicht. ${s.con} Deshalb sollte die Stadt kein zusätzliches Geld dafür ausgeben.`,
    `Man muss niemanden zur Teilnahme zwingen. Wer Interesse hat, sollte eine Möglichkeit bekommen. Ich unterstütze solche Angebote, weil sie Menschen zusammenbringen können.`,
    `${s.con} Ich würde die wenigen Mittel lieber für andere Aufgaben verwenden und lehne weitere Angebote vorerst ab.`,
    `Auch wenn nicht alle mitmachen, kann ein Angebot sinnvoll sein. ${s.pro} Ich bin daher für einen weiteren Versuch mit freiwilliger Teilnahme.`,
  ];
  const names = ['Anna', 'Jonas', 'Meryem', 'Felix', 'Lena', 'Oskar', 'Daria'];
  const supports = [true, false, true, false, true, false, true];
  const order = Array.from({ length: 7 }, (_, k) => (index * 3 + k * 2) % 7);
  const orderedOpinions = order.map((k) => opinions[k]);
  const orderedSupports = order.map((k) => supports[k]);
  const rules = `Hausordnung des Projektzentrums in ${s.city}\n\nReservierungen für Gruppen sind grundsätzlich bis ${day} erforderlich. Eine Nachricht am Veranstaltungstag reicht nicht aus. Nach der Bestätigung darf der Raum benutzt werden; ohne Bestätigung bleibt die Buchung unverbindlich.\n\nEssen ist nur im Aufenthaltsbereich erlaubt. Verschlossene Wasserflaschen dürfen dagegen in die Arbeitsräume mitgenommen werden. Andere Getränke müssen im Aufenthaltsbereich bleiben.\n\nSchließfächer können gegen eine Kaution von ${fee} Euro benutzt werden. Die Kaution wird vollständig zurückgezahlt, wenn der Schlüssel zurückgegeben und das Fach leer hinterlassen wird. Der Betrag ist keine Gebühr für die Raumnutzung.\n\nFotos von Teilnehmern dürfen nur mit deren Zustimmung gemacht werden. Für eine Veröffentlichung wird außerdem eine ausdrückliche Erlaubnis benötigt. Die Zustimmung zur Aufnahme allein genügt dafür nicht. Diese Regeln gelten auch, wenn die Bilder ausschließlich innerhalb einer privaten Gruppe geteilt werden.`;
  const parts: B1Part[] = [
    part(
      'reading',
      1,
      'Lesen Teil 1 · Blog',
      'Lesen Sie den Blogbeitrag. Sind die Aussagen 1–6 richtig oder falsch?',
      [
        {
          id: `${id}-blog`,
          text: blog,
          document: 'article',
          photo: { cell: index, alt: s.topic },
          questions: s.facts.map((f, k) => bool('reading', k + 1, f, k)),
        },
      ],
    ),
    part(
      'reading',
      2,
      'Lesen Teil 2 · Zeitungsartikel',
      'Lesen Sie die beiden Artikel. Wählen Sie für 7–12 a, b oder c.',
      [
        {
          id: `${id}-article-a`,
          text: articleA,
          document: 'article',
          questions: [
            mc(
              'reading',
              7,
              `Welcher Vorteil wird beim Thema „${s.topic}“ genannt?`,
              s.pro,
              'Das Angebot soll private Geschäfte ersetzen.',
              'Alle Teilnehmer erhalten kostenlos neue Geräte.',
            ),
            mc(
              'reading',
              8,
              'Wer kann am Workshop teilnehmen?',
              'Erwachsene ohne besondere Vorkenntnisse.',
              'Nur Kinder mit ihren Eltern.',
              'Nur bereits ausgebildete Fachkräfte.',
            ),
            mc(
              'reading',
              9,
              'Was kostet die Teilnahme am Workshop?',
              `${fee} Euro einschließlich Material.`,
              'Nur das Material kostet extra.',
              'Die gesamte Veranstaltung ist kostenlos.',
            ),
          ],
        },
        {
          id: `${id}-article-b`,
          text: articleB,
          document: 'article',
          questions: [
            mc(
              'reading',
              10,
              `Welches Problem nennt die Gruppe beim Thema „${s.topic}“?`,
              s.con,
              'Es gibt keine interessierten Teilnehmer.',
              'Das Zentrum darf keine Rückmeldungen sammeln.',
            ),
            mc(
              'reading',
              11,
              'Wie wurden die Kosten bezahlt?',
              'Durch Spenden.',
              'Durch Teilnahmegebühren.',
              'Durch eine Werbeagentur.',
            ),
            mc(
              'reading',
              12,
              'Ein weiterer Versuch …',
              'hängt von zusätzlichen Helfern ab.',
              'ist bereits sicher beschlossen.',
              'wird unabhängig vom Personal stattfinden.',
            ),
          ],
        },
      ],
    ),
    part(
      'reading',
      3,
      'Lesen Teil 3 · Anzeigen',
      'Welche Anzeige a–j passt zu 13–19? Jede Anzeige passt höchstens einmal. Für eine Situation passt keine Anzeige: Wählen Sie 0.',
      [
        {
          id: `${id}-ads`,
          text: selectedAds
            .map(([a], k) => `${String.fromCharCode(97 + k)}) ${a}`)
            .join('\n\n'),
          document: 'ads',
          questions: matchQuestions,
        },
      ],
    ),
    part(
      'reading',
      4,
      'Lesen Teil 4 · Meinungen',
      `Sie lesen Meinungen zum Thema „${s.topic}“. Ist die jeweilige Person für weitere Angebote? Wählen Sie Ja oder Nein.`,
      [
        {
          id: `${id}-opinions`,
          text: orderedOpinions
            .map((op, k) => `${names[k]}: ${op}`)
            .join('\n\n'),
          document: 'email',
          questions: orderedOpinions.map((_, k) =>
            question(
              'reading',
              k + 20,
              `${names[k]} unterstützt weitere Angebote.`,
              ['Ja', 'Nein'],
              orderedSupports[k] ? 0 : 1,
              orderedOpinions[k],
            ),
          ),
        },
      ],
    ),
    part(
      'reading',
      5,
      'Lesen Teil 5 · Hausordnung',
      'Lesen Sie die Hausordnung. Wählen Sie für 27–30 a, b oder c.',
      [
        {
          id: `${id}-rules`,
          text: rules,
          document: 'email',
          questions: [
            mc(
              'reading',
              27,
              'Eine Gruppe darf den Raum benutzen, wenn …',
              'die Buchung bestätigt wurde.',
              'sie am Kurstag eine Nachricht schreibt.',
              'sie einfach vor der Tür wartet.',
            ),
            mc(
              'reading',
              28,
              'In Arbeitsräumen darf man …',
              'eine verschlossene Wasserflasche mitnehmen.',
              'alle Speisen essen.',
              'jedes beliebige Getränk trinken.',
            ),
            mc(
              'reading',
              29,
              'Das Geld für ein Schließfach …',
              'bekommt man bei richtiger Rückgabe zurück.',
              'bezahlt man zusätzlich für jeden Raum.',
              'wird niemals zurückgezahlt.',
            ),
            mc(
              'reading',
              30,
              'Für das Veröffentlichen eines Teilnehmerfotos braucht man …',
              'eine ausdrückliche Erlaubnis zur Veröffentlichung.',
              'nur die Zustimmung zur Aufnahme.',
              'keine Zustimmung in privaten Gruppen.',
            ),
          ],
        },
      ],
    ),
  ];
  const short: [string, [string, string], string, string, string, string][] = [
    [
      `Guten Tag, hier ist das Projektzentrum ${s.city}. Ihr Termin zum Thema „${s.topic}“ wurde verschoben, weil unsere Kursleiterin kurzfristig verhindert ist. Er findet jetzt am ${day} statt. Bitte bestätigen Sie bis morgen telefonisch, ob Sie kommen können. Eine erneute Anmeldung oder Vorauszahlung ist nicht erforderlich. Ihre bisherigen Unterlagen behalten Sie bitte.`,
      [
        'Der Termin findet nicht wie ursprünglich geplant statt.',
        'Der Termin findet unverändert statt.',
      ],
      'Die Person soll …',
      'telefonisch bestätigen.',
      'sofort neu bezahlen.',
      'eine neue Anmeldung ausfüllen.',
    ],
    [
      `Liebe Besucher, wegen einer Reparatur bleibt der Haupteingang unseres Zentrums in ${s.city} heute geschlossen. Die Veranstaltungen zum Thema „${s.topic}“ finden trotzdem statt. Benutzen Sie bitte den Seiteneingang am Innenhof. Der Hintereingang gehört zu einem anderen Gebäude. Mitarbeitende zeigen Ihnen danach den Weg zu Ihrem Raum.`,
      [
        'Die Veranstaltungen finden trotz der Reparatur statt.',
        'Das Zentrum ist heute vollständig geschlossen.',
      ],
      'Welchen Eingang sollen Besucher benutzen?',
      'Den Seiteneingang am Innenhof.',
      'Den Haupteingang.',
      'Den Hintereingang des Nachbarhauses.',
    ],
    [
      `Hier eine Information für die Gruppe aus ${s.city}. Der Bus für unseren Besuch zum Thema „${s.topic}“ fährt wegen Bauarbeiten nicht von der üblichen Haltestelle ab. Treffpunkt ist heute der Parkplatz vor der Bibliothek. Bitte kommen Sie zehn Minuten früher. Am Bahnhof wird niemand abgeholt. Der Preis der Fahrt bleibt unverändert.`,
      [
        'Die Abfahrtsstelle wurde geändert.',
        'Der Preis der Fahrt wurde erhöht.',
      ],
      'Wo trifft sich die Gruppe?',
      'Vor der Bibliothek.',
      'Am Bahnhof.',
      'An der bisherigen Haltestelle.',
    ],
    [
      `Hallo, hier ist ${s.person} aus ${s.city}. Ich habe die Unterlagen für „${s.topic}“ vorbereitet. Leider kann ich sie nicht persönlich vorbeibringen. Ich schicke sie dir heute als Datei. Du musst nichts ausdrucken; auf dem Handy kannst du alles lesen. Wenn die Datei nicht ankommt, schreib mir bitte eine Nachricht.`,
      [
        'Die Unterlagen kommen als Datei.',
        'Die Unterlagen müssen persönlich abgeholt werden.',
      ],
      'Was ist bei fehlender Datei nötig?',
      'Eine Nachricht schreiben.',
      'Sofort zum Zentrum gehen.',
      'Einen Drucker kaufen.',
    ],
    [
      `Die Veranstaltung „${s.topic}“ in ${s.city} findet am Wochenende teilweise im Freien statt. Bei leichtem Regen bleibt es beim Plan; bitte bringen Sie eine Jacke mit. Nur bei einer amtlichen Gewitterwarnung wird der Außenteil abgesagt. Über eine Absage informieren wir angemeldete Teilnehmer per E-Mail. Wer keine Nachricht bekommt, kommt wie vereinbart.`,
      [
        'Nur eine Gewitterwarnung führt zur Absage des Außenteils.',
        'Schon leichter Regen führt zur Absage des Außenteils.',
      ],
      'Wie werden angemeldete Teilnehmer über eine Absage informiert?',
      'Per E-Mail.',
      'Nur durch ein Plakat.',
      'Durch einen Brief nach dem Termin.',
    ],
  ];
  parts.push(
    part(
      'hearing',
      1,
      'Hören Teil 1 · Mitteilungen',
      'Sie hören fünf Texte zweimal. Zu jedem Text gehören zwei Aufgaben: Richtig/Falsch und a/b/c.',
      short.map(([audio, pair, prompt, correct, w1, w2], k) => ({
        id: `${id}-clip-${k}`,
        audio,
        plays: 2,
        questions: [
          bool('hearing', k * 2 + 1, pair, k),
          mc('hearing', k * 2 + 2, prompt, correct, w1, w2),
        ],
      })),
    ),
  );
  const guide = `Herzlich willkommen im Projektzentrum ${s.city}. Heute geht es um „${s.topic}“. Ich erkläre Ihnen kurz, wie unser gemeinsamer Tag abläuft. Zuerst treffen wir uns alle in Raum ${room}; das Café ist erst später geöffnet. Bitte stellen Sie Ihre Taschen in die Schließfächer. Danach arbeiten wir in kleinen Gruppen. Sie brauchen keine eigenen Materialien, weil alles bereitliegt. Die erste Pause beginnt nach neunzig Minuten. In dieser Pause können Sie sich im Café etwas kaufen, aber Essen ist nicht im Teilnahmebeitrag enthalten. Am Nachmittag zeigen wir die Ergebnisse in einer Ausstellung. Angehörige dürfen diese kostenlos besuchen, obwohl der Workshop selbst ${fee} Euro kostet. Wenn Sie nach Hause gehen, geben Sie bitte den Schlüssel für Ihr Schließfach am Empfang ab. Ein Mitarbeiter prüft dann das Fach und Sie bekommen Ihre Kaution zurück. Haben Sie Fragen? Wir helfen Ihnen gern, damit Sie den Tag entspannt beginnen können.`;
  parts.push(
    part(
      'hearing',
      2,
      'Hören Teil 2 · Führung',
      'Sie hören eine Führung einmal. Wählen Sie für 11–15 a, b oder c.',
      [
        {
          id: `${id}-guide`,
          audio: guide,
          plays: 1,
          questions: [
            mc(
              'hearing',
              11,
              'Wo beginnt der gemeinsame Tag?',
              `In Raum ${room}.`,
              'Im Café.',
              'In der Ausstellung.',
            ),
            mc(
              'hearing',
              12,
              'Die Materialien …',
              'werden bereitgestellt.',
              'müssen selbst gekauft werden.',
              'können nur geliehen werden.',
            ),
            mc(
              'hearing',
              13,
              'Wann ist die erste Pause?',
              'Nach neunzig Minuten.',
              'Nach dreißig Minuten.',
              'Erst am Ende des Tages.',
            ),
            mc(
              'hearing',
              14,
              'Angehörige …',
              'dürfen die Ausstellung kostenlos besuchen.',
              'müssen für die Ausstellung den Workshoppreis zahlen.',
              'dürfen die Ausstellung nicht besuchen.',
            ),
            mc(
              'hearing',
              15,
              'Am Ende soll man …',
              'den Schließfachschlüssel am Empfang abgeben.',
              'den Schlüssel mit nach Hause nehmen.',
              'den Schlüssel ins Café bringen.',
            ),
          ],
        },
      ],
    ),
  );
  const other = B1_CASES[(index + 7) % B1_CASES.length];
  const chatPairs: [string, string][] = [
    [
      'Robin nahm an einem freiwilligen Projekt teil.',
      'Robin nahm an einem verpflichtenden Arbeitskurs teil.',
    ],
    [
      'Beim Projekt ging es um ein praktisches Alltagsthema.',
      'Beim Projekt ging es ausschließlich um eine Prüfung.',
    ],
    [
      'Die Gruppe war kleiner als erwartet.',
      'Die Gruppe war viel größer als erwartet.',
    ],
    [
      'Ein Teil des Materials musste kurzfristig ersetzt werden.',
      'Das ganze Material war von Anfang an unverändert verfügbar.',
    ],
    [
      'Die Teilnehmer fanden gemeinsam eine Lösung.',
      'Die Gruppe brach das Projekt wegen des Problems ab.',
    ],
    [
      'Für den nächsten Termin wird ein anderer Raum gesucht.',
      'Der nächste Termin findet sicher im bisherigen Raum statt.',
    ],
    [
      'Robin möchte beim nächsten Mal eine weitere Person mitbringen.',
      'Robin möchte nicht noch einmal teilnehmen.',
    ],
  ];
  const dialogue = `Alex: Du siehst zufrieden aus. Wie war dein Treffen in ${other.city}? Robin: Es war interessant. Wir haben freiwillig an einem Projekt zum Thema „${other.topic}“ teilgenommen. Ich wollte etwas Praktisches ausprobieren, nicht für eine Prüfung lernen. Alex: Waren viele Menschen da? Robin: Nicht so viele, wie ich gedacht hatte. Es kamen acht Personen, obwohl zwölf angemeldet waren. Dadurch konnten wir mehr miteinander sprechen. Alex: Ging denn alles nach Plan? Robin: Am Anfang nicht. Ein Teil des Materials war beschädigt und musste ersetzt werden. Zum Glück hatten zwei Teilnehmer eine gute Idee. Wir fanden gemeinsam eine Lösung und konnten weitermachen. Alex: Dann bleibt der nächste Termin bestimmt im selben Raum. Robin: Eben nicht. Der Raum wird renoviert, deshalb suchen wir einen anderen. Eine Adresse steht noch nicht fest. Alex: Würdest du trotzdem wieder hingehen? Robin: Auf jeden Fall. Beim nächsten Mal möchte ich meine Nachbarin mitbringen. Sie interessiert sich auch dafür. Ich schreibe ihr, sobald ich den Ort weiß.`;
  parts.push(
    part(
      'hearing',
      3,
      'Hören Teil 3 · Gespräch',
      'Sie hören ein Gespräch einmal. Sind die Aussagen 16–22 richtig oder falsch?',
      [
        {
          id: `${id}-chat`,
          audio: dialogue,
          plays: 1,
          questions: chatPairs.map((pair, k) =>
            bool('hearing', k + 16, pair, k),
          ),
        },
      ],
    ),
  );
  const discussionLines: [number, string][] = [
    [
      0,
      `Heute diskutieren wir über „${s.topic}“. Die Frage betrifft viele Menschen in unserem Alltag.`,
    ],
    [1, s.pro],
    [2, s.con],
    [
      1,
      'Man sollte deshalb zuerst mit einer kleinen Gruppe beginnen und Erfahrungen sammeln.',
    ],
    [
      2,
      'Ich finde, dass die vorhandenen Mittel im Moment für dringendere Aufgaben gebraucht werden.',
    ],
    [
      0,
      'Die Rückmeldungen aus der Bevölkerung sind unterschiedlich; eine gemeinsame Entscheidung steht noch aus.',
    ],
    [
      1,
      'Freiwillige Teilnahme ist wichtig. Niemand soll mitmachen müssen, nur weil andere es tun.',
    ],
    [
      2,
      'Vor einem weiteren Versuch brauchen wir klare Regeln dafür, wer für mögliche Schäden verantwortlich ist.',
    ],
  ];
  const speakers = ['Moderator', 'Anna', 'Ben'];
  const orderedDiscussion = Array.from(
    { length: 8 },
    (_, k) => discussionLines[(index + k) % 8],
  );
  parts.push(
    part(
      'hearing',
      4,
      'Hören Teil 4 · Diskussion',
      'Sie hören eine Diskussion zweimal. Wer sagt was? Wählen Sie für 23–30 a, b oder c.',
      [
        {
          id: `${id}-debate`,
          audio:
            `Moderator: Willkommen zur Diskussion zum Thema „${s.topic}“. ` +
            orderedDiscussion
              .map(([who, line]) => `${speakers[who]}: ${line}`)
              .join(' ') +
            ' Moderator: Danke für Ihre unterschiedlichen Sichtweisen. Wir sammeln die offenen Fragen und sprechen nach dem nächsten Versuch erneut darüber.',
          plays: 2,
          questions: orderedDiscussion.map(([who, line], k) =>
            question(
              'hearing',
              k + 23,
              line,
              speakers,
              who,
              `${speakers[who]} sagt: ${line}`,
            ),
          ),
        },
      ],
    ),
  );
  return {
    id,
    number: index + 1,
    title: s.topic,
    parts,
    writing: [
      {
        part: 1,
        title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
        situation: `Sie haben an einem Projekt zum Thema „${s.topic}“ teilgenommen. Kim konnte nicht dabei sein. Schreiben Sie Kim eine E-Mail.`,
        points: [
          'Beschreiben Sie das Projekt und Ihren Eindruck.',
          'Begründen Sie, was Ihnen besonders gefallen hat.',
          'Schlagen Sie ein gemeinsames Treffen vor.',
        ],
        words: 80,
        model: `Liebe Kim, schade, dass du bei unserem Projekt zum Thema „${s.topic}“ nicht dabei sein konntest. Wir haben zuerst unsere Erfahrungen gesammelt und danach in kleinen Gruppen gearbeitet. Besonders gut hat mir gefallen, dass auch neue Teilnehmer eigene Ideen einbringen konnten. Ich habe dabei einiges gelernt, obwohl nicht alles sofort funktioniert hat. Beim nächsten Treffen möchte ich dir gern die Ergebnisse zeigen. Hast du am Samstag Zeit für einen Kaffee? Dann können wir in Ruhe darüber sprechen. Schreib mir bitte, wann es dir passt. Liebe Grüße`,
      },
      {
        part: 2,
        title: 'Schreiben Aufgabe 2 · Diskussionsbeitrag',
        situation: `Im Onlineforum zum Thema „${s.topic}“ steht: „${s.con} Deshalb sollten wir auf weitere Angebote verzichten.“ Schreiben Sie Ihre Meinung und begründen Sie sie.`,
        points: [
          'Reagieren Sie auf die Meinung.',
          'Begründen Sie Ihre eigene Position.',
          'Geben Sie ein Beispiel aus dem Alltag.',
        ],
        words: 80,
        model: `Ich kann verstehen, dass es bei diesem Thema Schwierigkeiten gibt. ${s.con} Trotzdem finde ich, dass wir nicht sofort auf alle Angebote verzichten sollten. ${s.pro} Aus meiner Erfahrung ist ein kleiner Versuch oft hilfreicher als eine lange Diskussion ohne Ergebnis. In unserer Nachbarschaft konnten wir zum Beispiel zuerst in einer kleinen Gruppe ausprobieren, was funktioniert. Danach haben wir den Plan verändert. Wichtig sind klare Regeln, freiwillige Teilnahme und die Bereitschaft, auch kritische Rückmeldungen ernst zu nehmen.`,
      },
      {
        part: 3,
        title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
        situation: `Die Leitung des Projektzentrums in ${s.city} hat Sie zu einer Besprechung eingeladen. Wegen eines wichtigen Termins können Sie nicht kommen. Entschuldigen Sie sich höflich und erklären Sie den Grund.`,
        points: [
          'Entschuldigen Sie sich höflich.',
          'Erklären Sie, warum Sie nicht kommen können.',
        ],
        words: 40,
        model: `Sehr geehrte Frau Berger, vielen Dank für die Einladung zu unserer Besprechung. Leider kann ich nicht kommen, weil ich zur gleichen Zeit einen wichtigen Termin bei meinem Arbeitgeber habe. Bitte entschuldigen Sie meine Absage. Mit freundlichen Grüßen`,
      },
    ],
    speaking: {
      plan: `Sie möchten zusammen ${s.plan}. Machen Sie Vorschläge, reagieren Sie aufeinander und treffen Sie gemeinsame Entscheidungen.`,
      points: [
        'Wann und wo?',
        'Wer nimmt teil und wie wird eingeladen?',
        'Was wird gebraucht und wer organisiert es?',
        'Kosten und Aufgabenverteilung',
        'Was tun bei einem Problem?',
      ],
      topics: [s.topic, s.alternative],
      partner: `Ich halte das Thema „${s.alternative}“ für wichtig. Zuerst möchte ich eine Erfahrung aus meinem Alltag nennen. In meiner Familie haben wir darüber schon gesprochen, weil unsere Möglichkeiten und Wünsche unterschiedlich sind. In meinem Heimatland gibt es sowohl öffentliche Angebote als auch private Lösungen. Ein Vorteil ist, dass man gemeinsam Ideen finden kann. Andererseits braucht jede Lösung Zeit und Geld. Meiner Meinung nach sollte man zuerst die Bedürfnisse der betroffenen Menschen berücksichtigen. Ich danke euch fürs Zuhören.`,
      followUp: `Geben Sie der anderen Person eine Rückmeldung zur Präsentation. Stellen Sie eine konkrete Frage. Antworten Sie anschließend auf diese Frage zu Ihrer eigenen Präsentation: „Welche Schwierigkeit halten Sie für besonders wichtig und wie könnte man sie lösen?“`,
      model: `Ich stelle heute das Thema „${s.topic}“ vor. Zuerst berichte ich von einer persönlichen Erfahrung, danach von der Situation in meinem Heimatland. Anschließend nenne ich Vor- und Nachteile und erkläre meine Meinung. ${s.pro} Andererseits gilt: ${s.con} Deshalb würde ich zuerst einen kleinen Versuch mit klaren Regeln vorschlagen. Vielen Dank fürs Zuhören.`,
      alternativeModel: `Ich spreche heute über die Frage „${s.alternative}“. Zuerst möchte ich erklären, warum sie im Alltag wichtig ist. Danach berichte ich von einer eigenen Erfahrung und beschreibe die Situation in meinem Heimatland. Anschließend stelle ich unterschiedliche Möglichkeiten mit ihren Vor- und Nachteilen vor. Meiner Meinung nach gibt es keine Lösung, die für alle Menschen gleich gut passt. Deshalb sollte man die persönlichen Bedürfnisse und die vorhandenen Möglichkeiten berücksichtigen. Zum Schluss möchte ich zusammenfassen: Eine Entscheidung ist besser, wenn wir zuerst gute Informationen sammeln und dann bewusst wählen. Vielen Dank fürs Zuhören.`,
    },
  };
}

export const GOETHE_B1_TESTS: B1Test[] = B1_CASES.map(makeB1);
export const goetheB1Test = (id: string) =>
  GOETHE_B1_TESTS.find((t) => t.id === id);
