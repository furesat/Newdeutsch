/** Original adult A1 practice material. Structure verified against Goethe's 2024 model / 2025 rules. */
export interface GoetheQuestion {
  id: string;
  part: 1 | 2 | 3;
  number: number;
  prompt: string;
  options: string[];
  answer: number;
  audio?: string;
  document?: string;
  image?: string;
  imageText?: string;
  pictures?: ('coffee' | 'tea' | 'water' | 'train' | 'bus' | 'walk')[];
  explanation: string;
}

export interface GoetheForm {
  prompt: string;
  title: string;
  given: string[][];
  fields: { label: string; answers: string[] }[];
}
export interface GoetheLetter {
  prompt: string;
  points: string[];
  instruction: string;
  model: string;
}
export interface SpeakingTask {
  id: string;
  part: 1 | 2 | 3;
  title: string;
  /** Teil 1/2: card text. Teil 3: picture kind (see Documents.Picture). */
  card: string;
  /** Teil 3 only: accessible picture description and short rating label. */
  cardLabel?: string;
  cardShort?: string;
  instruction: string;
  reply?: string;
  partner: string;
  model: string;
}
export interface GoetheTest {
  id: string;
  number: number;
  hearing: GoetheQuestion[];
  reading: GoetheQuestion[];
  form: GoetheForm;
  letter: GoetheLetter;
  speaking: SpeakingTask[];
}

const tf = ['Richtig', 'Falsch'];
export const HEARING: GoetheQuestion[] = [
  {
    id: 'h1',
    part: 1,
    number: 1,
    prompt: 'Was kostet die Jacke?',
    options: ['39 Euro', '49 Euro', '59 Euro'],
    answer: 1,
    audio:
      'Entschuldigung, was kostet diese Jacke? Auf dem Schild steht neunundfünfzig Euro. Ja, aber heute ist sie günstiger. Sie kostet nur neunundvierzig Euro. Gut, dann nehme ich sie.',
    explanation: 'Heute kostet die Jacke 49 Euro; 59 Euro ist der alte Preis.',
  },
  {
    id: 'h2',
    part: 1,
    number: 2,
    prompt: 'Wann beginnt der Film?',
    options: ['18.15 Uhr', '18.30 Uhr', '19.30 Uhr'],
    answer: 1,
    audio:
      'Wann treffen wir uns vor dem Kino? Um Viertel nach sechs? Ja, das ist gut. Der Film beginnt eine Viertelstunde später, um halb sieben. Dann haben wir noch Zeit für die Karten.',
    explanation: 'Treffen: 18.15 Uhr. Film: 18.30 Uhr.',
  },
  {
    id: 'h3',
    part: 1,
    number: 3,
    prompt: 'Was möchte der Mann trinken?',
    options: ['Kaffee', 'Tee', 'Wasser'],
    pictures: ['coffee', 'tea', 'water'],
    answer: 2,
    audio:
      'Möchten Sie einen Kaffee oder einen Tee? Nein, danke. Ich habe schon Kaffee getrunken. Bringen Sie mir bitte ein Glas Wasser. Natürlich. Mit oder ohne Gas? Ohne Gas, bitte.',
    explanation: 'Er bestellt ein Glas Wasser ohne Gas.',
  },
  {
    id: 'h4',
    part: 1,
    number: 4,
    prompt: 'Welche Zimmernummer hat Frau Berger?',
    options: ['213', '231', '312'],
    answer: 1,
    audio:
      'Guten Abend, mein Name ist Berger. Ich habe ein Zimmer reserviert. Willkommen, Frau Berger. Hier ist Ihr Schlüssel. Sie haben Zimmer zweihunderteinunddreißig, im zweiten Stock. Der Aufzug ist dort links.',
    explanation: 'Zimmer zweihunderteinunddreißig = 231.',
  },
  {
    id: 'h5',
    part: 1,
    number: 5,
    prompt: 'Wie fährt die Frau heute zur Arbeit?',
    options: ['Mit dem Zug', 'Mit dem Bus', 'Zu Fuß'],
    pictures: ['train', 'bus', 'walk'],
    answer: 1,
    audio:
      'Fährst du heute mit dem Zug zur Arbeit? Nein, heute fährt kein Zug. Ich nehme den Bus. Die Haltestelle ist direkt vor meinem Haus. Zu Fuß ist es zu weit.',
    explanation: 'Heute nimmt sie den Bus, weil kein Zug fährt.',
  },
  {
    id: 'h6',
    part: 1,
    number: 6,
    prompt: 'Wohin fährt der Mann am Wochenende?',
    options: ['Ans Meer', 'Zu seiner Schwester', 'In die Berge'],
    answer: 1,
    audio:
      'Fährst du am Wochenende wieder in die Berge? Nein, meine Schwester hat Geburtstag. Ich besuche sie in Leipzig. Ans Meer fahren wir erst im Sommer. Dann wünsche ich euch eine schöne Feier!',
    explanation: 'Er besucht seine Schwester zum Geburtstag in Leipzig.',
  },
  {
    id: 'h7',
    part: 2,
    number: 7,
    prompt: 'Der Zug nach Hamburg fährt heute von Gleis 4.',
    options: tf,
    answer: 0,
    audio:
      'Achtung, eine Durchsage für die Reisenden nach Hamburg. Der Zug um neun Uhr zwanzig fährt heute nicht von Gleis zwei, sondern von Gleis vier. Bitte gehen Sie zu Gleis vier.',
    explanation: 'Die Durchsage nennt Gleis 4 statt Gleis 2.',
  },
  {
    id: 'h8',
    part: 2,
    number: 8,
    prompt: 'Alle Kunden können heute bis 21 Uhr einkaufen.',
    options: tf,
    answer: 1,
    audio:
      'Liebe Kundinnen und Kunden, unser Geschäft schließt heute bereits um neunzehn Uhr. Morgen sind wir wieder bis einundzwanzig Uhr für Sie da. Vielen Dank für Ihren Besuch.',
    explanation: 'Heute schließt das Geschäft um 19 Uhr, morgen um 21 Uhr.',
  },
  {
    id: 'h9',
    part: 2,
    number: 9,
    prompt: 'Die Fahrgäste sollen im Bus bleiben.',
    options: tf,
    answer: 1,
    audio:
      'Liebe Fahrgäste, dieser Bus kann leider nicht weiterfahren. Bitte steigen Sie an der nächsten Haltestelle aus. Dort wartet ein anderer Bus auf Sie. Nehmen Sie bitte Ihr Gepäck mit.',
    explanation: 'Die Fahrgäste sollen aussteigen und den anderen Bus nehmen.',
  },
  {
    id: 'h10',
    part: 2,
    number: 10,
    prompt: 'Herr Klein soll zur Information kommen.',
    options: tf,
    answer: 0,
    audio:
      'Herr Klein, bitte kommen Sie zur Information im Erdgeschoss. Ihre Tochter wartet hier auf Sie. Herr Klein, bitte zur Information im Erdgeschoss.',
    explanation: 'Herr Klein wird zur Information gerufen.',
  },
  {
    id: 'h11',
    part: 3,
    number: 11,
    prompt: 'Um wie viel Uhr ist der neue Termin?',
    options: ['10 Uhr', '11 Uhr', '12 Uhr'],
    answer: 2,
    audio:
      'Guten Tag, Frau Roth. Hier ist die Praxis Weber. Ihr Termin morgen um zehn Uhr muss leider später sein. Können Sie um zwölf Uhr kommen? Bitte rufen Sie uns heute bis elf Uhr zurück. Danke.',
    explanation: 'Neuer Termin: 12 Uhr. 11 Uhr ist die Frist für den Rückruf.',
  },
  {
    id: 'h12',
    part: 3,
    number: 12,
    prompt: 'Wo wartet Paul?',
    options: ['Vor dem Bahnhof', 'Im Café', 'An der Bushaltestelle'],
    answer: 1,
    audio:
      'Hallo Emma, hier ist Paul. Es regnet sehr stark. Ich warte deshalb nicht vor dem Bahnhof. Ich bin im Café direkt gegenüber vom Bahnhof. Komm bitte dorthin. Bis gleich!',
    explanation: 'Paul wartet wegen des Regens im Café gegenüber vom Bahnhof.',
  },
  {
    id: 'h13',
    part: 3,
    number: 13,
    prompt: 'Welche Telefonnummer soll Anna wählen?',
    options: ['030 555 0162', '030 555 0126', '030 555 0261'],
    answer: 1,
    audio:
      'Hallo Anna. Mein Handy ist kaputt. Ruf mich bitte zu Hause an. Die Nummer ist null drei null, fünf fünf fünf, null eins zwei sechs. Ich sage die Nummer noch einmal: null drei null, fünf fünf fünf, null eins zwei sechs.',
    explanation: 'Die genannte Nummer endet auf 0126.',
  },
  {
    id: 'h14',
    part: 3,
    number: 14,
    prompt: 'An welchem Tag kommt Maria?',
    options: ['Am Freitag', 'Am Samstag', 'Am Sonntag'],
    answer: 2,
    audio:
      'Hallo Jonas, hier ist Maria. Am Freitag muss ich arbeiten. Samstag besuche ich meine Eltern. Deshalb komme ich erst am Sonntag zu dir. Passt dir Sonntag um drei? Ruf mich bitte an.',
    explanation: 'Freitag: Arbeit. Samstag: Eltern. Sonntag: Besuch bei Jonas.',
  },
  {
    id: 'h15',
    part: 3,
    number: 15,
    prompt: 'Was soll Tim mitbringen?',
    options: ['Brot', 'Saft', 'Salat'],
    answer: 2,
    audio:
      'Hallo Tim, hier ist Lena. Für unser Essen habe ich schon Brot gekauft. Saft haben wir auch genug. Kannst du bitte einen Salat mitbringen? Wir essen um sieben. Danke und bis heute Abend!',
    explanation:
      'Brot und Saft sind vorhanden. Tim soll einen Salat mitbringen.',
  },
];

export const EMAILS = {
  arrival:
    'Hallo Ben,\n\ndein Zug kommt am Freitag um 14.40 Uhr an. Ich bin ab 14.20 Uhr am Bahnhof und warte vor der Bäckerei auf dich. Mein Auto steht neben dem Bahnhof. Wir fahren zusammen zu mir nach Hause.\n\nBis Freitag!\nNora',
  party:
    'Liebe Sara,\n\nam Samstag feiere ich meinen Geburtstag. Die Party beginnt um 19 Uhr bei mir zu Hause. Es kommen ungefähr zehn Freunde. Bring bitte etwas zu trinken mit. Essen habe ich schon gekauft. Wir feiern im Wohnzimmer, denn es ist draußen kalt.\n\nIch freue mich auf dich!\nMilan',
};
const ads = [
  'a · SPRACHHAUS WEST\nDeutsch am Abend\nMontag und Mittwoch · 18–20 Uhr\nKursbeginn: 6. November\nAnmeldung: sprachhaus-west.example\n\nb · SPRACHEN AM PARK\nDeutsch am Morgen\nDienstag und Donnerstag · 9–11 Uhr\nKursbeginn: 7. November\nAnmeldung: sprachen-park.example',
  'a · CAFÉ SONNENPLATZ\nService gesucht\nMontag bis Freitag · 8–14 Uhr\nErfahrung im Service nötig\nKontakt: cafe-sonnenplatz.example\n\nb · BÄCKEREI MORGENROT\nHilfe am Wochenende gesucht\nSamstag und Sonntag · 7–12 Uhr\nKeine Erfahrung nötig\nKontakt: baeckerei-morgenrot.example',
  'a · WOHNEN IN DER STADT\nMöbliertes Zimmer\nAb 1. Dezember · 420 € pro Monat\nKüche und Bad gemeinsam\nTelefon: 030 555 0142\n\nb · FERIENWOHNUNG AM SEE\nZwei Zimmer mit Balkon\nBuchung ab zwei Nächten\n85 € pro Nacht\nTelefon: 030 555 0183',
  'a · STADTBUS 24\nVom Bahnhof zum Flughafen\nTäglich · alle 30 Minuten\nErste Fahrt: 5.30 Uhr\nFahrzeit: 40 Minuten\n\nb · STADTRUNDFAHRT\nBerlin entdecken\nStart am Bahnhof · täglich 10 Uhr\nDauer: zwei Stunden\nTickets: 18 €',
  'a · KINDER IM MUSEUM\nSamstag · 14 Uhr\nMalen und basteln\nFür Kinder ab 6 Jahren\nEintritt: 5 €\n\nb · MUSIK IM PARK\nSonntag · 16 Uhr\nKonzert für die ganze Familie\nEintritt frei\nBei Regen in der Sporthalle',
];
export const READING: GoetheQuestion[] = [
  {
    id: 'l1',
    part: 1,
    number: 1,
    prompt: 'Nora wartet vor der Bäckerei.',
    options: tf,
    answer: 0,
    document: EMAILS.arrival,
    explanation: 'Nora wartet vor der Bäckerei auf Ben.',
  },
  {
    id: 'l2',
    part: 1,
    number: 2,
    prompt: 'Ben fährt vom Bahnhof allein mit dem Bus weiter.',
    options: tf,
    answer: 1,
    document: EMAILS.arrival,
    explanation: 'Ben und Nora fahren zusammen mit Noras Auto.',
  },
  {
    id: 'l3',
    part: 1,
    number: 3,
    prompt: 'Die Party beginnt am Samstag um 19 Uhr.',
    options: tf,
    answer: 0,
    document: EMAILS.party,
    explanation: 'Samstag um 19 Uhr ist der Beginn der Party.',
  },
  {
    id: 'l4',
    part: 1,
    number: 4,
    prompt: 'Sara soll Essen mitbringen.',
    options: tf,
    answer: 1,
    document: EMAILS.party,
    explanation:
      'Sara soll etwas zu trinken mitbringen, Essen ist schon gekauft.',
  },
  {
    id: 'l5',
    part: 1,
    number: 5,
    prompt: 'Milan möchte draußen feiern.',
    options: tf,
    answer: 1,
    document: EMAILS.party,
    explanation: 'Die Feier ist im Wohnzimmer, weil es draußen kalt ist.',
  },
  {
    id: 'l6',
    part: 2,
    number: 6,
    prompt:
      'Sie arbeiten bis 17 Uhr und möchten danach Deutsch lernen. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 0,
    image: 'lesen-06-kurse.webp',
    imageText: ads[0],
    explanation: 'Sprachhaus West bietet Abendkurse von 18 bis 20 Uhr.',
  },
  {
    id: 'l7',
    part: 2,
    number: 7,
    prompt:
      'Sie suchen einen Job am Wochenende und haben keine Erfahrung. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 1,
    image: 'lesen-07-arbeit.webp',
    imageText: ads[1],
    explanation: 'Bäckerei Morgenrot sucht am Wochenende Hilfe ohne Erfahrung.',
  },
  {
    id: 'l8',
    part: 2,
    number: 8,
    prompt:
      'Sie brauchen ab Dezember ein Zimmer für mehrere Monate. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 0,
    image: 'lesen-08-wohnung.webp',
    imageText: ads[2],
    explanation: 'Das möblierte Zimmer wird ab Dezember pro Monat vermietet.',
  },
  {
    id: 'l9',
    part: 2,
    number: 9,
    prompt:
      'Sie möchten morgens um 6 Uhr zum Flughafen fahren. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 0,
    image: 'lesen-09-fahrt.webp',
    imageText: ads[3],
    explanation: 'Bus 24 fährt ab 5.30 Uhr alle 30 Minuten zum Flughafen.',
  },
  {
    id: 'l10',
    part: 2,
    number: 10,
    prompt:
      'Sie möchten am Sonntag mit Ihrer Familie kostenlos Musik hören. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 1,
    image: 'lesen-10-musik.webp',
    imageText: ads[4],
    explanation:
      'Musik im Park: Sonntag, Konzert für die Familie, Eintritt frei.',
  },
  {
    id: 'l11',
    part: 3,
    number: 11,
    prompt: 'Sie können am Montag Bücher ausleihen.',
    options: tf,
    answer: 1,
    document:
      'STADTBIBLIOTHEK\nÖffnungszeiten\nDienstag–Freitag: 10–18 Uhr\nSamstag: 10–13 Uhr\nSonntag und Montag geschlossen',
    explanation: 'Die Bibliothek ist montags geschlossen.',
  },
  {
    id: 'l12',
    part: 3,
    number: 12,
    prompt: 'Sie dürfen hier mit Ihrem Hund hinein.',
    options: tf,
    answer: 1,
    document:
      'CAFÉ IM GARTEN\nHunde bitte draußen lassen.\nAuf der Terrasse sind Hunde willkommen.',
    explanation: 'Hunde dürfen nur auf die Terrasse, nicht ins Café.',
  },
  {
    id: 'l13',
    part: 3,
    number: 13,
    prompt: 'Am Samstag kostet der Eintritt für Kinder unter 12 Jahren nichts.',
    options: tf,
    answer: 0,
    document:
      'SCHWIMMBAD\nSamstags: Eintritt für Kinder unter 12 Jahren frei.\nErwachsene: 7 €\nBitte Badeschuhe mitbringen.',
    explanation: 'Samstags haben Kinder unter 12 Jahren freien Eintritt.',
  },
  {
    id: 'l14',
    part: 3,
    number: 14,
    prompt: 'Nach 22 Uhr dürfen Sie hier laut Musik hören.',
    options: tf,
    answer: 1,
    document:
      'HAUSORDNUNG\nBitte ab 22 Uhr leise sein.\nKeine laute Musik!\nVielen Dank für Ihre Rücksicht.',
    explanation: 'Ab 22 Uhr ist laute Musik verboten.',
  },
  {
    id: 'l15',
    part: 3,
    number: 15,
    prompt: 'Sie müssen Ihr Paket an einem anderen Ort abholen.',
    options: tf,
    answer: 0,
    document:
      'POSTFILIALE\nHeute geschlossen.\nIhre Pakete erhalten Sie in der Filiale Marktstraße 8.\nDort heute geöffnet: 9–18 Uhr.',
    explanation: 'Pakete gibt es heute in der Filiale Marktstraße 8.',
  },
];

export const LISTEN_EXAMPLES: GoetheQuestion[] = [
  {
    id: 'h0-1',
    part: 1,
    number: 0,
    prompt: 'Wann öffnet das Geschäft?',
    options: ['8 Uhr', '9 Uhr', '10 Uhr'],
    answer: 1,
    audio:
      'Entschuldigung, öffnen Sie um acht Uhr? Nein, unser Geschäft öffnet jeden Tag um neun Uhr. Am Sonntag ist es geschlossen.',
    explanation: 'Das Geschäft öffnet um 9 Uhr. Lösung b.',
  },
  {
    id: 'h0-2',
    part: 2,
    number: 0,
    prompt: 'Das Museum schließt heute um 17 Uhr.',
    options: tf,
    answer: 0,
    audio:
      'Liebe Besucher, unser Museum schließt heute um siebzehn Uhr. Bitte gehen Sie jetzt zum Ausgang. Vielen Dank.',
    explanation: 'Die Aussage ist richtig.',
  },
  {
    id: 'h0-3',
    part: 3,
    number: 0,
    prompt: 'Was soll Lea kaufen?',
    options: ['Milch', 'Brot', 'Äpfel'],
    answer: 0,
    audio:
      'Hallo Lea. Brot und Äpfel haben wir noch. Kauf bitte Milch für morgen. Danke!',
    explanation: 'Lea soll Milch kaufen. Lösung a.',
  },
];
export const READING_EXAMPLES: GoetheQuestion[] = [
  {
    id: 'l0-1',
    part: 1,
    number: 0,
    prompt: 'Ben kommt am Freitag an.',
    options: tf,
    answer: 0,
    document: EMAILS.arrival,
    explanation: 'In der E-Mail steht: am Freitag. Richtig.',
  },
  {
    id: 'l0-2',
    part: 2,
    number: 0,
    prompt: 'Sie möchten Obst kaufen. Welcher Text passt?',
    options: [
      'a · Obstladen: Äpfel und Birnen, täglich frisch.',
      'b · Fahrradservice: Reparaturen von Montag bis Freitag.',
    ],
    answer: 0,
    explanation: 'Im Obstladen können Sie Obst kaufen. Lösung a.',
  },
  {
    id: 'l0-3',
    part: 3,
    number: 0,
    prompt: 'Sie dürfen hier rauchen.',
    options: tf,
    answer: 1,
    document: 'RAUCHEN VERBOTEN',
    explanation: 'Rauchen ist hier nicht erlaubt. Falsch.',
  },
];
export const FORM: GoetheForm = {
  title: 'Anmeldung zum Deutschkurs',
  prompt:
    'Ihre Freundin Sofia Costa möchte sich für einen Deutschkurs anmelden. Sofia ist am 12. März 1994 in Porto geboren. Sie wohnt in der Gartenstraße 18 in Berlin. Ihre Postleitzahl ist 10115. Ihre Telefonnummer ist 030 555 0174. Sie möchte den Abendkurs besuchen. Helfen Sie Sofia und ergänzen Sie die fünf Angaben im Formular.',
  given: [
    ['Vorname', 'Sofia'],
    ['Familienname', 'Costa'],
    ['Geburtsort', 'Porto'],
    ['Wohnort', 'Berlin'],
  ],
  fields: [
    {
      label: 'Geburtsdatum',
      answers: [
        '12.03.1994',
        '12.3.1994',
        '12/03/1994',
        '12. März 1994',
        '12 März 1994',
        '1994-03-12',
      ],
    },
    {
      label: 'Straße und Hausnummer',
      answers: ['Gartenstraße 18', 'Gartenstrasse 18', 'Gartenstr. 18'],
    },
    { label: 'Postleitzahl', answers: ['10115'] },
    {
      label: 'Telefonnummer',
      answers: [
        '030 555 0174',
        '0305550174',
        '+49 30 555 0174',
        '0049 30 555 0174',
      ],
    },
    {
      label: 'Kurs: Morgenkurs oder Abendkurs?',
      answers: ['Abendkurs', 'Abend'],
    },
  ],
};
export const LETTER: GoetheLetter = {
  prompt:
    'Sie möchten im November einen Deutschkurs in Berlin besuchen. Schreiben Sie an die Sprachschule.',
  points: [
    'Sagen Sie, wann Sie kommen möchten.',
    'Fragen Sie nach dem Preis für einen Kurs.',
    'Fragen Sie nach einer Unterkunft.',
  ],
  instruction:
    'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
  model:
    'Sehr geehrte Damen und Herren,\n\nich möchte im November einen Deutschkurs in Berlin besuchen. Was kostet der Kurs? Haben Sie Informationen über eine Unterkunft?\n\nVielen Dank!\nMit freundlichen Grüßen\nAlex',
};

export const SPEAKING: SpeakingTask[] = [
  {
    id: 's1',
    part: 1,
    title: 'Sich vorstellen',
    card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
    instruction:
      'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Nachnamen und nennen Sie eine Telefonnummer (eine erfundene Nummer ist möglich).',
    partner:
      'Guten Tag. Stellen Sie sich bitte vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie und wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich? Was ist Ihr Hobby? Buchstabieren Sie danach bitte Ihren Nachnamen und nennen Sie eine Telefonnummer.',
    model:
      'Ich heiße Alex Costa. Ich bin 32 Jahre alt und komme aus Portugal. Ich wohne in Berlin. Ich spreche Portugiesisch und ein bisschen Deutsch. Ich bin Koch. Mein Hobby ist Musik. Costa: C–O–S–T–A. Meine Telefonnummer ist null drei null, fünf fünf fünf, null eins sieben vier.',
  },
  {
    id: 's2',
    part: 2,
    title: 'Um Informationen bitten und Informationen geben',
    card: 'Thema: Essen und Trinken\nFrühstück',
    instruction:
      'Fragen Sie Ihren Partner zum Wort „Frühstück“. Antworten Sie danach auf seine Frage.',
    reply:
      'Ich frühstücke um acht Uhr. Ich esse Brot mit Käse und trinke Kaffee.',
    partner: 'Was essen Sie gern zum Frühstück?',
    model:
      'Frage: Wann frühstücken Sie? — Partner: Ich frühstücke um acht Uhr.\nAntwort: Ich esse gern Brot und Käse zum Frühstück.',
  },
  {
    id: 's3',
    part: 2,
    title: 'Um Informationen bitten und Informationen geben',
    card: 'Thema: Freizeit\nWochenende',
    instruction:
      'Fragen Sie Ihren Partner zum Wort „Wochenende“. Antworten Sie danach auf seine Frage.',
    reply:
      'Am Samstag arbeite ich. Am Sonntag habe ich Zeit und gehe gern spazieren.',
    partner: 'Was machen Sie am Wochenende?',
    model:
      'Frage: Haben Sie am Wochenende Zeit? — Partner: Ja, am Sonntag habe ich Zeit.\nAntwort: Ich gehe am Wochenende gern spazieren.',
  },
  {
    id: 's4',
    part: 3,
    title: 'Bitten formulieren und darauf reagieren',
    card: 'water',
    cardLabel: 'Ein Glas Wasser',
    cardShort: 'Wasser',
    instruction:
      'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
    reply: 'Ja, natürlich. Hier ist Ihr Wasser. Bitte schön.',
    partner: 'Geben Sie mir bitte ein Glas Wasser.',
    model:
      'Bitte: Können Sie mir bitte ein Glas Wasser geben?\nReaktion: Ja, natürlich. Hier, bitte.',
  },
  {
    id: 's5',
    part: 3,
    title: 'Bitten formulieren und darauf reagieren',
    card: 'window',
    cardLabel: 'Ein offenes Fenster',
    cardShort: 'Fenster',
    instruction:
      'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
    reply: 'Ja, gern. Ich mache das Fenster auf.',
    partner: 'Machen Sie bitte das Fenster auf.',
    model:
      'Bitte: Können Sie bitte das Fenster öffnen?\nReaktion: Ja, gern. Ich mache es auf.',
  },
];

/** Exact 20-minute playlist: three unscored examples + 6/4/5 tasks; repeats 2/1/2. */
export function listenTrack(hearing: GoetheQuestion[]) {
  return [1, 2, 3].flatMap((part) =>
    [LISTEN_EXAMPLES[part - 1], ...hearing.filter((q) => q.part === part)].map(
      (question) => ({
        question,
        seconds: part === 1 ? 70 : part === 2 ? 40 : 85,
        repeats: part === 2 ? 1 : 2,
      }),
    ),
  );
}
export const LISTEN_TRACK = listenTrack(HEARING);

export const TEST_01: GoetheTest = {
  id: 'a1-01',
  number: 1,
  hearing: HEARING,
  reading: READING,
  form: FORM,
  letter: LETTER,
  speaking: SPEAKING,
};
