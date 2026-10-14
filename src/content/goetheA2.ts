/**
 * Original adult A2 practice material in the Goethe-Zertifikat A2 format.
 * Format (sections, item counts, task types, word counts, 25 points per section, pass rule)
 * follows the public Modellsatz; every text, question and dialogue here is our own.
 */
import { TEST_A2_02 } from './goetheA2Test02';
import { TEST_A2_03 } from './goetheA2Test03';
import { GOETHE_A2_EXTRA_TESTS } from './goetheA2Expansion';

export type A2Section = 'reading' | 'hearing';

export interface A2Question {
  id: string;
  section: A2Section;
  part: 1 | 2 | 3 | 4;
  number: number;
  prompt: string;
  options: string[];
  answer: number;
  /** Hören Teil 1/3: the clip for this question. Teil 2/4 use the part's shared clip. */
  audio?: string;
  explanation: string;
}

export interface A2Part {
  section: A2Section;
  part: 1 | 2 | 3 | 4;
  title: string;
  instruction: string;
  /** Lesen: the text(s) to read. */
  text?: string;
  /** Original newspaper/mail/signage layout; old tests keep their plain-text view. */
  document?: 'article' | 'board' | 'email' | 'ads';
  /** One 3×3 photographic answer board, labelled a–i in row order. */
  pictures?: { src: string; labels: string[] };
  /** Hören Teil 2/4: one longer clip for all five questions. */
  audio?: string;
  /** How often the clip may be played in the real exam (shown as info). */
  plays: number;
}

export interface A2WritingTask {
  part: 1 | 2;
  situation: string;
  points: string[];
  words: [number, number];
  register: 'du' | 'Sie';
  model: string;
}

export interface A2SpeakingTask {
  part: 1 | 2 | 3;
  title: string;
  instruction: string;
  card: string[];
  model: string;
  /** Self-assessment weight in raw points (sum 25). Estimate — not the official examiner split. */
  weight: number;
}

export interface A2Test {
  id: string;
  number: number;
  parts: A2Part[];
  questions: A2Question[];
  writing: A2WritingTask[];
  speaking: A2SpeakingTask[];
}

const abc = (a: string, b: string, c: string) => [a, b, c];
const tf = ['Richtig', 'Falsch'];

const ADS = [
  'a) Deutschkurs am Abend, Volkshochschule, 2× pro Woche',
  'b) Fahrradwerkstatt – Reparatur in 24 Stunden',
  'c) Babysitterin sucht Familie, Wochenende',
  'd) Wohnung zu vermieten, 2 Zimmer, Balkon, ab 1. März',
  'e) Second-Hand-Markt: Kindersachen, Sonntag 10–16 Uhr',
  'f) Yoga im Park, kostenlos, jeden Samstag 9 Uhr',
];

const SCHEDULE = [
  'a) Erdgeschoss: Information, Kasse',
  'b) 1. Stock: Kinderbücher, Spielecke',
  'c) 2. Stock: Romane, Zeitschriften',
  'd) 3. Stock: Computer, Kopierer, Sprachkurse',
  'e) Untergeschoss: Café, Toiletten',
];

const PEOPLE = ['a) Fahrrad fahren', 'b) Kochen', 'c) Schwimmen', 'd) Einkaufen', 'e) Museum', 'f) Kino', 'g) Freunde besuchen', 'h) Arbeiten', 'i) Lernen'];

export const TEST_A2_01: A2Test = {
  id: 'a2-1',
  number: 1,
  parts: [
    {
      section: 'reading',
      part: 1,
      title: 'Lesen Teil 1 · Zeitungsartikel',
      instruction: 'Lesen Sie den Zeitungsartikel. Welche Lösung passt zu den Aufgaben 1–5: a, b oder c?',
      text:
        'Vom Hotel in die eigene Bäckerei\n\nAylin Kaya ist 34 Jahre alt und hat eine kleine Bäckerei in Linz. Früher hat sie zehn Jahre an der Rezeption eines großen Hotels gearbeitet. „Ich mochte die Gäste, aber die Nachtschichten waren sehr anstrengend“, sagt sie. Backen war immer ihr Hobby: Schon als Kind hat sie mit ihrer Großmutter Brot und Simit gebacken.\n\nVor drei Jahren hat sie dann einen Kurs für Bäcker gemacht – am Abend, nach der Arbeit. Danach hat sie ein altes Geschäft in der Altstadt gemietet. Am Anfang kamen nur Nachbarn, heute stehen am Samstag die Leute bis auf die Straße.\n\nIhr Geheimnis? „Ich backe jeden Tag nur so viel, wie ich verkaufen kann. Was am Abend übrig bleibt, bekommt ein Sozialmarkt.“ Ein zweites Geschäft möchte sie nicht eröffnen: „Dann hätte ich keine Zeit mehr zum Backen.“',
      plays: 0,
    },
    {
      section: 'reading',
      part: 2,
      title: 'Lesen Teil 2 · Informationstafel',
      instruction: 'Sie sind in der Stadtbibliothek und lesen die Tafel am Eingang. Welche Lösung passt zu den Aufgaben 6–10: a, b oder c?',
      text: SCHEDULE.join('\n'),
      plays: 0,
    },
    {
      section: 'reading',
      part: 3,
      title: 'Lesen Teil 3 · E-Mail',
      instruction: 'Lesen Sie die E-Mail. Welche Lösung passt zu den Aufgaben 11–15: a, b oder c?',
      text:
        'Liebe Sevgi,\n\nwie geht es dir? Ich bin jetzt schon zwei Wochen in Graz und habe endlich eine Wohnung gefunden! Sie ist nicht groß, nur ein Zimmer mit Küche, aber sie liegt sehr zentral. Zur Arbeit brauche ich mit dem Rad nur zehn Minuten.\n\nMeine Kolleginnen im Krankenhaus sind sehr nett. Am Anfang habe ich wenig verstanden, weil viele hier Dialekt sprechen. Jetzt geht es schon besser. Am Donnerstag beginnt mein Deutschkurs für Pflegekräfte.\n\nAm 12. Mai habe ich Geburtstag. Ich möchte eine kleine Feier machen, aber in meiner Wohnung ist kein Platz. Deshalb treffen wir uns im Garten von meiner Nachbarin – sie hat es mir angeboten! Kannst du kommen? Du kannst bei mir schlafen, ich habe ein Gästebett.\n\nSchreib mir bald!\nDeine Elif',
      plays: 0,
    },
    {
      section: 'reading',
      part: 4,
      title: 'Lesen Teil 4 · Anzeigen',
      instruction: 'Fünf Personen suchen etwas. Welche Anzeige (a–f) passt zu welcher Person (16–20)? Für eine Person passt keine Anzeige – dann wählen Sie x.',
      text: ADS.join('\n'),
      plays: 0,
    },
    {
      section: 'hearing',
      part: 1,
      title: 'Hören Teil 1 · Ansagen und Nachrichten',
      instruction: 'Fünf kurze Texte (je zweimal). Welche Lösung passt zu den Aufgaben 1–5: a, b oder c?',
      plays: 2,
    },
    {
      section: 'hearing',
      part: 2,
      title: 'Hören Teil 2 · Ein Gespräch',
      instruction: 'Ein Gespräch (einmal). Was macht Jonas an welchem Tag? Wählen Sie für 6–10 eine Lösung a–i.',
      audio:
        'Jonas, was machst du eigentlich nächste Woche? Wir wollten doch mal zusammen etwas unternehmen. – Ach, nächste Woche ist schwierig. Am Montag muss ich lange arbeiten, wir haben ein großes Projekt. – Und am Dienstag? – Am Dienstag gehe ich wie immer schwimmen, das ist mein Sporttag. Am Mittwoch kommt meine Schwester, wir kochen zusammen, sie will ein türkisches Rezept probieren. – Lecker! Und Donnerstag? – Donnerstagabend ist mein Deutschkurs, da lerne ich. Aber am Freitag habe ich Zeit. Gehen wir ins Kino? – Gern! Und Samstag? – Samstag fahre ich mit dem Fahrrad an den See, wenn das Wetter gut ist. Komm doch mit!',
      plays: 1,
    },
    {
      section: 'hearing',
      part: 3,
      title: 'Hören Teil 3 · Kurze Gespräche',
      instruction: 'Fünf kurze Gespräche (je einmal). Welche Lösung passt zu den Aufgaben 11–15: a, b oder c?',
      plays: 1,
    },
    {
      section: 'hearing',
      part: 4,
      title: 'Hören Teil 4 · Radiointerview',
      instruction: 'Ein Radiointerview (zweimal). Sind die Aussagen 16–20 richtig oder falsch?',
      audio:
        'Willkommen bei „Neu in der Stadt“. Heute ist Herr Demir bei uns. Herr Demir, Sie wohnen seit einem Jahr in Salzburg. Warum sind Sie gekommen? – Wegen der Arbeit. Ich bin Koch und habe eine Stelle in einem Hotel bekommen. – War der Anfang schwer? – Ja, ehrlich gesagt. Ich konnte nur ein bisschen Deutsch, aus einem Kurs in Istanbul. In der Küche sprechen alle sehr schnell, und am Anfang habe ich oft nur genickt. – Was hat Ihnen geholfen? – Meine Kollegen! Sie haben mir jeden Tag ein neues Wort beigebracht. Und abends habe ich mit einer App gelernt, immer zwanzig Minuten. – Und was machen Sie in Ihrer Freizeit? – Im Sommer gehe ich oft in die Berge wandern. Das kannte ich aus der Türkei nicht so. Im Winter möchte ich Skifahren lernen, aber das ist sehr teuer. – Ihr Tipp für andere Neue? – Nicht nur zu Hause lernen. Geht in einen Verein, sprecht mit Nachbarn. Fehler sind normal!',
      plays: 2,
    },
  ],
  questions: [
    // Lesen Teil 1
    { id: 'a2-1-l1', section: 'reading', part: 1, number: 1, prompt: 'Aylin Kaya …', options: abc('hat früher in einem Hotel gearbeitet.', 'hat schon als Kind in einer Bäckerei gearbeitet.', 'arbeitet nachts in einem Hotel.'), answer: 0, explanation: 'Früher hat sie zehn Jahre an der Rezeption eines großen Hotels gearbeitet.' },
    { id: 'a2-1-l2', section: 'reading', part: 1, number: 2, prompt: 'Das Backen hat sie …', options: abc('in der Schule gelernt.', 'von ihrer Großmutter kennengelernt.', 'im Hotel gelernt.'), answer: 1, explanation: 'Schon als Kind hat sie mit ihrer Großmutter gebacken.' },
    { id: 'a2-1-l3', section: 'reading', part: 1, number: 3, prompt: 'Den Bäckerkurs hat sie …', options: abc('am Wochenende gemacht.', 'statt der Arbeit gemacht.', 'abends nach der Arbeit gemacht.'), answer: 2, explanation: '„am Abend, nach der Arbeit“' },
    { id: 'a2-1-l4', section: 'reading', part: 1, number: 4, prompt: 'Was macht sie mit dem Brot vom Abend?', options: abc('Sie gibt es einem Sozialmarkt.', 'Sie verkauft es am nächsten Tag.', 'Sie isst es mit ihrer Familie.'), answer: 0, explanation: 'Was übrig bleibt, bekommt ein Sozialmarkt.' },
    { id: 'a2-1-l5', section: 'reading', part: 1, number: 5, prompt: 'Ein zweites Geschäft …', options: abc('eröffnet sie bald.', 'möchte sie nicht.', 'hat sie schon in der Altstadt.'), answer: 1, explanation: '„Ein zweites Geschäft möchte sie nicht eröffnen.“' },
    // Lesen Teil 2
    { id: 'a2-1-l6', section: 'reading', part: 2, number: 6, prompt: 'Sie möchten einen Roman ausleihen. Wohin gehen Sie?', options: abc('Erdgeschoss', '2. Stock', '3. Stock'), answer: 1, explanation: '2. Stock: Romane, Zeitschriften.' },
    { id: 'a2-1-l7', section: 'reading', part: 2, number: 7, prompt: 'Sie möchten etwas trinken. Wohin gehen Sie?', options: abc('Untergeschoss', '1. Stock', 'Erdgeschoss'), answer: 0, explanation: 'Das Café ist im Untergeschoss.' },
    { id: 'a2-1-l8', section: 'reading', part: 2, number: 8, prompt: 'Sie müssen einen Brief kopieren. Wohin gehen Sie?', options: abc('2. Stock', '3. Stock', 'Erdgeschoss'), answer: 1, explanation: '3. Stock: Computer, Kopierer.' },
    { id: 'a2-1-l9', section: 'reading', part: 2, number: 9, prompt: 'Ihr Sohn (5) möchte spielen. Wohin gehen Sie?', options: abc('Untergeschoss', '3. Stock', '1. Stock'), answer: 2, explanation: '1. Stock: Kinderbücher, Spielecke.' },
    { id: 'a2-1-l10', section: 'reading', part: 2, number: 10, prompt: 'Sie möchten eine Jahreskarte für die Bibliothek bezahlen. Wohin gehen Sie?', options: abc('Erdgeschoss', '2. Stock', 'Untergeschoss'), answer: 0, explanation: 'Erdgeschoss: Information, Kasse.' },
    // Lesen Teil 3
    { id: 'a2-1-l11', section: 'reading', part: 3, number: 11, prompt: 'Elifs Wohnung …', options: abc('ist sehr groß.', 'liegt im Zentrum.', 'ist weit von der Arbeit.'), answer: 1, explanation: '„sie liegt sehr zentral“' },
    { id: 'a2-1-l12', section: 'reading', part: 3, number: 12, prompt: 'Zur Arbeit fährt Elif …', options: abc('mit dem Bus.', 'mit dem Auto.', 'mit dem Fahrrad.'), answer: 2, explanation: '„mit dem Rad nur zehn Minuten“' },
    { id: 'a2-1-l13', section: 'reading', part: 3, number: 13, prompt: 'Am Anfang war es schwer, weil …', options: abc('viele Kolleginnen Dialekt sprechen.', 'die Kolleginnen nicht nett waren.', 'sie keine Arbeit hatte.'), answer: 0, explanation: '„weil viele hier Dialekt sprechen“' },
    { id: 'a2-1-l14', section: 'reading', part: 3, number: 14, prompt: 'Die Geburtstagsfeier ist …', options: abc('in Elifs Wohnung.', 'im Garten der Nachbarin.', 'im Krankenhaus.'), answer: 1, explanation: '„im Garten von meiner Nachbarin“' },
    { id: 'a2-1-l15', section: 'reading', part: 3, number: 15, prompt: 'Sevgi kann …', options: abc('im Hotel schlafen.', 'bei der Nachbarin schlafen.', 'bei Elif schlafen.'), answer: 2, explanation: '„Du kannst bei mir schlafen, ich habe ein Gästebett.“' },
    // Lesen Teil 4 (options a–f + x)
    { id: 'a2-1-l16', section: 'reading', part: 4, number: 16, prompt: 'Maria möchte am Wochenende Sport machen, aber nicht viel Geld ausgeben.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'x'], answer: 5, explanation: 'f) Yoga im Park, kostenlos, samstags.' },
    { id: 'a2-1-l17', section: 'reading', part: 4, number: 17, prompt: 'Familie Öz sucht günstige Kleidung für ihr Baby.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'x'], answer: 4, explanation: 'e) Second-Hand-Markt: Kindersachen.' },
    { id: 'a2-1-l18', section: 'reading', part: 4, number: 18, prompt: 'Tomás arbeitet tagsüber und möchte besser Deutsch sprechen.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'x'], answer: 0, explanation: 'a) Deutschkurs am Abend.' },
    { id: 'a2-1-l19', section: 'reading', part: 4, number: 19, prompt: 'Lena sucht ein Auto für eine Reise nach Italien.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'x'], answer: 6, explanation: 'Keine Anzeige bietet ein Auto an → x.' },
    { id: 'a2-1-l20', section: 'reading', part: 4, number: 20, prompt: 'Ali braucht sein Rad morgen wieder für die Arbeit, aber es ist kaputt.', options: ['a', 'b', 'c', 'd', 'e', 'f', 'x'], answer: 1, explanation: 'b) Fahrradwerkstatt – Reparatur in 24 Stunden.' },
    // Hören Teil 1
    { id: 'a2-1-h1', section: 'hearing', part: 1, number: 1, prompt: 'Wann ist die Praxis wieder geöffnet?', options: abc('Am Montag', 'Am Dienstag', 'Am Mittwoch'), answer: 1, audio: 'Hier ist die Praxis Dr. Huber. Unsere Praxis ist bis Montag geschlossen. Ab Dienstag, dem vierten, sind wir wieder für Sie da. In dringenden Fällen rufen Sie bitte die Nummer 1450 an.', explanation: 'Bis Montag geschlossen, ab Dienstag wieder offen.' },
    { id: 'a2-1-h2', section: 'hearing', part: 1, number: 2, prompt: 'Was soll Mert mitbringen?', options: abc('Getränke', 'Einen Salat', 'Brot'), answer: 0, audio: 'Hallo Mert, hier ist Rosl. Wegen Samstag: Salat und Brot haben wir schon genug. Kannst du bitte noch etwas zu trinken mitbringen? Wasser oder Saft, kein Bier. Danke und bis Samstag!', explanation: 'Salat und Brot gibt es schon; er soll Getränke mitbringen.' },
    { id: 'a2-1-h3', section: 'hearing', part: 1, number: 3, prompt: 'Von welchem Gleis fährt der Zug nach Graz?', options: abc('Gleis 3', 'Gleis 5', 'Gleis 8'), answer: 2, audio: 'Achtung, eine Gleisänderung: Der Zug nach Graz, Abfahrt 14 Uhr 12, fährt heute nicht von Gleis drei, sondern von Gleis acht.', explanation: 'Nicht Gleis 3, sondern Gleis 8.' },
    { id: 'a2-1-h4', section: 'hearing', part: 1, number: 4, prompt: 'Wie wird das Wetter am Nachmittag?', options: abc('Sonnig', 'Regnerisch', 'Neblig'), answer: 1, audio: 'Und nun das Wetter: Am Vormittag ist es noch sonnig und warm, am Nachmittag kommen Wolken und es regnet im ganzen Land. Am Abend wird es kühl.', explanation: 'Am Nachmittag regnet es.' },
    { id: 'a2-1-h5', section: 'hearing', part: 1, number: 5, prompt: 'Was kostet der Kurs?', options: abc('80 Euro', '120 Euro', '180 Euro'), answer: 1, audio: 'Guten Tag, hier ist die Volkshochschule. Sie haben nach dem Kochkurs gefragt. Der Kurs hat zehn Abende und kostet normalerweise 180 Euro, mit Ihrem Kursausweis zahlen Sie aber nur 120 Euro. Die Lebensmittel kosten 80 Euro extra.', explanation: 'Mit Kursausweis 120 Euro; 180 ist der normale Preis, 80 sind die Lebensmittel.' },
    // Hören Teil 2 (shared clip)
    { id: 'a2-1-h6', section: 'hearing', part: 2, number: 6, prompt: 'Montag', options: PEOPLE, answer: 7, explanation: 'Am Montag muss er lange arbeiten.' },
    { id: 'a2-1-h7', section: 'hearing', part: 2, number: 7, prompt: 'Dienstag', options: PEOPLE, answer: 2, explanation: 'Am Dienstag geht er schwimmen.' },
    { id: 'a2-1-h8', section: 'hearing', part: 2, number: 8, prompt: 'Mittwoch', options: PEOPLE, answer: 1, explanation: 'Am Mittwoch kocht er mit seiner Schwester.' },
    { id: 'a2-1-h9', section: 'hearing', part: 2, number: 9, prompt: 'Donnerstag', options: PEOPLE, answer: 8, explanation: 'Donnerstagabend ist Deutschkurs – er lernt.' },
    { id: 'a2-1-h10', section: 'hearing', part: 2, number: 10, prompt: 'Samstag', options: PEOPLE, answer: 0, explanation: 'Am Samstag fährt er mit dem Fahrrad an den See.' },
    // Hören Teil 3
    { id: 'a2-1-h11', section: 'hearing', part: 3, number: 11, prompt: 'Wo treffen sich die beiden?', options: abc('Vor dem Kino', 'Im Café', 'An der Haltestelle'), answer: 1, audio: 'Treffen wir uns vor dem Kino? – Nein, da ist es so kalt. Lieber im Café daneben, dann können wir noch etwas trinken. – Gute Idee, also um sieben im Café.', explanation: 'Nicht vor dem Kino, sondern im Café.' },
    { id: 'a2-1-h12', section: 'hearing', part: 3, number: 12, prompt: 'Was kauft die Frau?', options: abc('Eine Jacke', 'Einen Pullover', 'Eine Hose'), answer: 0, audio: 'Die Hose passt leider nicht, sie ist zu kurz. – Möchten Sie den Pullover probieren? – Nein danke, ich habe genug Pullover. Aber die blaue Jacke da gefällt mir. Die nehme ich.', explanation: 'Sie nimmt die blaue Jacke.' },
    { id: 'a2-1-h13', section: 'hearing', part: 3, number: 13, prompt: 'Warum kommt der Mann zu spät?', options: abc('Er hat verschlafen.', 'Sein Bus hatte Verspätung.', 'Er hatte einen Arzttermin.'), answer: 1, audio: 'Entschuldigung, dass ich zu spät komme! – Haben Sie verschlafen? – Nein, nein. Der Bus hatte zwanzig Minuten Verspätung, wegen eines Unfalls auf der Brücke.', explanation: 'Der Bus hatte Verspätung.' },
    { id: 'a2-1-h14', section: 'hearing', part: 3, number: 14, prompt: 'Welches Zimmer nimmt der Gast?', options: abc('Ein Einzelzimmer', 'Ein Doppelzimmer', 'Eine Ferienwohnung'), answer: 1, audio: 'Wir haben noch ein Einzelzimmer und ein Doppelzimmer frei. – Meine Frau kommt morgen auch, also brauchen wir das Doppelzimmer. – Gern, für drei Nächte?', explanation: 'Seine Frau kommt mit – Doppelzimmer.' },
    { id: 'a2-1-h15', section: 'hearing', part: 3, number: 15, prompt: 'Was hat die Frau verloren?', options: abc('Ihren Schlüssel', 'Ihr Handy', 'Ihre Geldbörse'), answer: 2, audio: 'Haben Sie vielleicht eine schwarze Geldbörse gefunden? Ich habe sie gestern hier im Bus verloren. Mein Handy und den Schlüssel habe ich zum Glück noch.', explanation: 'Sie hat ihre Geldbörse verloren.' },
    // Hören Teil 4
    { id: 'a2-1-h16', section: 'hearing', part: 4, number: 16, prompt: 'Herr Demir ist wegen der Arbeit nach Salzburg gekommen.', options: tf, answer: 0, explanation: '„Wegen der Arbeit. Ich bin Koch …“' },
    { id: 'a2-1-h17', section: 'hearing', part: 4, number: 17, prompt: 'Er hat vorher noch nie Deutsch gelernt.', options: tf, answer: 1, explanation: 'Er hatte einen Kurs in Istanbul.' },
    { id: 'a2-1-h18', section: 'hearing', part: 4, number: 18, prompt: 'Seine Kollegen haben ihm beim Lernen geholfen.', options: tf, answer: 0, explanation: '„Meine Kollegen! Sie haben mir jeden Tag ein neues Wort beigebracht.“' },
    { id: 'a2-1-h19', section: 'hearing', part: 4, number: 19, prompt: 'Im Winter fährt er schon gut Ski.', options: tf, answer: 1, explanation: 'Er möchte Skifahren erst lernen.' },
    { id: 'a2-1-h20', section: 'hearing', part: 4, number: 20, prompt: 'Er sagt: Man soll keine Angst vor Fehlern haben.', options: tf, answer: 0, explanation: '„Fehler sind normal!“' },
  ],
  writing: [
    {
      part: 1,
      situation: 'Sie können morgen nicht zum Kino-Abend mit Ihrer Freundin Fini kommen. Schreiben Sie Fini eine SMS.',
      points: ['Entschuldigen Sie sich.', 'Erklären Sie, warum Sie nicht kommen können.', 'Machen Sie einen neuen Vorschlag.'],
      words: [20, 30],
      register: 'du',
      model: 'Liebe Fini, es tut mir leid, aber ich kann morgen nicht ins Kino kommen. Ich muss am Abend arbeiten. Hast du am Samstag Zeit? Dann lade ich dich ein! Liebe Grüße',
    },
    {
      part: 2,
      situation: 'Sie haben im Deutschkurs am Freitag einen Test. Sie sind aber krank. Schreiben Sie Ihrer Kursleiterin, Frau Huber, eine E-Mail.',
      points: ['Sagen Sie, warum Sie nicht kommen.', 'Fragen Sie nach einem neuen Termin für den Test.', 'Bitten Sie um die Hausaufgaben.'],
      words: [30, 40],
      register: 'Sie',
      model: 'Sehr geehrte Frau Huber, leider kann ich am Freitag nicht zum Kurs kommen, weil ich krank bin. Kann ich den Test vielleicht nächste Woche schreiben? Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Vielen Dank. Mit freundlichen Grüßen',
    },
  ],
  speaking: [
    {
      part: 1,
      title: 'Sprechen Teil 1 · Fragen zur Person',
      instruction: 'Sie bekommen vier Karten. Stellen Sie Ihrer Partnerin / Ihrem Partner zu jeder Karte eine Frage und beantworten Sie auch ihre / seine Fragen.',
      card: ['Wohnort?', 'Beruf?', 'Sprachen?', 'Wochenende?'],
      model: 'Wo wohnst du? – Ich wohne in Salzburg, in der Nähe vom Bahnhof. / Was bist du von Beruf? – Ich bin Kellnerin in einem Hotel. / Welche Sprachen sprichst du? – Türkisch, Englisch und ein bisschen Deutsch. / Was machst du am Wochenende? – Ich gehe gern wandern.',
      weight: 5,
    },
    {
      part: 2,
      title: 'Sprechen Teil 2 · Über sich erzählen',
      instruction: 'Erzählen Sie etwas über Ihr Leben. Das Thema: „Was essen Sie gern?“ Sprechen Sie etwa eine Minute. Danach stellt die Prüferin / der Prüfer Fragen.',
      card: ['Frühstück?', 'Lieblingsessen?', 'Selbst kochen?', 'Restaurant?'],
      model: 'Zum Frühstück esse ich gern Brot mit Käse und Oliven und trinke Tee. Mein Lieblingsessen ist Mercimek-Suppe, die meine Mutter immer gekocht hat. Ich koche oft selbst, weil es billiger und gesünder ist. Ins Restaurant gehe ich nur am Wochenende, am liebsten in ein kleines Gasthaus.',
      weight: 10,
    },
    {
      part: 3,
      title: 'Sprechen Teil 3 · Gemeinsam etwas planen',
      instruction: 'Sie möchten zusammen mit Ihrer Partnerin / Ihrem Partner am Samstag einer Kollegin beim Umzug helfen. Finden Sie einen Termin. Hier ist Ihr Kalender.',
      card: ['8:00 Frühstück mit Familie', '10:00–12:00 Deutschkurs', '13:00 frei', '15:00 frei', '18:00 Kino mit Jonas'],
      model: 'Wann hast du am Samstag Zeit? – Am Vormittag habe ich leider Deutschkurs. Wie wäre es mit eins? – Um eins kann ich nicht, da esse ich bei meinen Eltern. Passt dir drei Uhr? – Ja, um drei passt es mir gut. Ich bringe Kartons mit. – Super, dann sind wir uns einig!',
      weight: 10,
    },
  ],
};

export const GOETHE_A2_TESTS: A2Test[] = [TEST_A2_01, TEST_A2_02, TEST_A2_03, ...GOETHE_A2_EXTRA_TESTS];

export function goetheA2Test(id?: string): A2Test {
  return GOETHE_A2_TESTS.find((t) => t.id === id) ?? TEST_A2_01;
}

