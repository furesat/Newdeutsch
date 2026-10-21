/** Original adult A1 practice material, mock test 2. Same structure as TEST_01; not official Goethe items. */
import type { GoetheForm, GoetheLetter, GoetheQuestion, GoetheTest, SpeakingTask } from './goetheA1';

const tf = ['Richtig', 'Falsch'];

const HEARING: GoetheQuestion[] = [
  {
    id: 'b-h1',
    part: 1,
    number: 1,
    prompt: 'Wie viel kosten die Äpfel?',
    options: ['1,80 Euro', '2,40 Euro', '2,80 Euro'],
    answer: 2,
    audio:
      'Guten Tag, ich möchte ein Kilo Äpfel. Gern. Die roten kosten zwei Euro vierzig, die grünen zwei Euro achtzig. Dann nehme ich die grünen, bitte. Das macht zwei Euro achtzig.',
    explanation: 'Die Frau nimmt die grünen Äpfel: 2,80 Euro.',
  },
  {
    id: 'b-h2',
    part: 1,
    number: 2,
    prompt: 'Wann kommt der Techniker?',
    options: ['Am Dienstag', 'Am Mittwoch', 'Am Donnerstag'],
    answer: 2,
    audio:
      'Kann der Techniker am Dienstag kommen? Nein, am Dienstag und am Mittwoch hat er leider keine Zeit. Er kommt am Donnerstag um neun Uhr. Gut, Donnerstag passt mir.',
    explanation: 'Dienstag und Mittwoch geht nicht. Er kommt am Donnerstag.',
  },
  {
    id: 'b-h3',
    part: 1,
    number: 3,
    prompt: 'Wie kommt Herr Yılmaz heute zum Arzt?',
    options: ['Mit dem Zug', 'Mit dem Bus', 'Zu Fuß'],
    pictures: ['train', 'bus', 'walk'],
    answer: 2,
    audio:
      'Herr Yılmaz, nehmen Sie den Bus zur Praxis? Nein, heute nicht. Das Wetter ist schön und die Praxis ist nicht weit. Ich gehe zu Fuß. Das sind nur zehn Minuten.',
    explanation: 'Er geht zu Fuß, weil die Praxis nah ist.',
  },
  {
    id: 'b-h4',
    part: 1,
    number: 4,
    prompt: 'In welchem Stock ist die Wohnung?',
    options: ['Im ersten Stock', 'Im dritten Stock', 'Im vierten Stock'],
    answer: 1,
    audio:
      'Ist die Wohnung im ersten Stock? Nein, im ersten Stock wohnt Familie Neumann. Unsere Wohnung ist im dritten Stock. Leider gibt es keinen Aufzug. Kein Problem, ich gehe gern zu Fuß.',
    explanation: 'Die Wohnung ist im dritten Stock.',
  },
  {
    id: 'b-h5',
    part: 1,
    number: 5,
    prompt: 'Was trinkt die Frau?',
    options: ['Kaffee', 'Tee', 'Wasser'],
    pictures: ['coffee', 'tea', 'water'],
    answer: 1,
    audio:
      'Was möchtest du trinken? Einen Kaffee? Nein, danke. Am Abend trinke ich keinen Kaffee. Ich nehme einen Tee mit Zitrone. Und ein Wasser für dich? Ja, gern.',
    explanation: 'Die Frau trinkt Tee; das Wasser ist für den Mann.',
  },
  {
    id: 'b-h6',
    part: 1,
    number: 6,
    prompt: 'Was hat der Mann vergessen?',
    options: ['Seinen Schlüssel', 'Sein Handy', 'Seine Brille'],
    answer: 0,
    audio:
      'Oh nein! Was ist los? Mein Handy habe ich, meine Brille auch. Aber mein Schlüssel ist noch in der Wohnung. Kein Problem, ich habe einen Schlüssel dabei.',
    explanation: 'Handy und Brille hat er. Der Schlüssel ist noch in der Wohnung.',
  },
  {
    id: 'b-h7',
    part: 2,
    number: 7,
    prompt: 'Der Zug nach München hat zwanzig Minuten Verspätung.',
    options: tf,
    answer: 0,
    audio:
      'Information zum Zug nach München, Abfahrt zehn Uhr fünfzehn. Der Zug hat heute circa zwanzig Minuten Verspätung. Wir bitten um Entschuldigung.',
    explanation: 'Die Durchsage nennt circa zwanzig Minuten Verspätung.',
  },
  {
    id: 'b-h8',
    part: 2,
    number: 8,
    prompt: 'Das Obst ist heute billiger.',
    options: tf,
    answer: 1,
    audio:
      'Liebe Kundinnen und Kunden, heute ist unser Gemüse besonders günstig. Tomaten und Paprika kosten nur die Hälfte. Sie finden das Angebot direkt am Eingang.',
    explanation: 'Das Angebot gilt für Gemüse, nicht für Obst.',
  },
  {
    id: 'b-h9',
    part: 2,
    number: 9,
    prompt: 'Das Flugzeug nach Wien startet von Ausgang B 12.',
    options: tf,
    answer: 1,
    audio:
      'Passagiere des Fluges nach Wien: Ihr Flug startet heute nicht von Ausgang B zwölf, sondern von Ausgang C drei. Bitte gehen Sie jetzt zu Ausgang C drei.',
    explanation: 'Der neue Ausgang ist C 3, nicht B 12.',
  },
  {
    id: 'b-h10',
    part: 2,
    number: 10,
    prompt: 'Das Schwimmbad ist heute geschlossen.',
    options: tf,
    answer: 0,
    audio:
      'Hier ist der Anrufbeantworter vom Stadtbad. Heute bleibt das Schwimmbad wegen Reparaturen geschlossen. Ab morgen sind wir wieder von acht bis zwanzig Uhr für Sie da.',
    explanation: 'Heute ist das Bad wegen Reparaturen geschlossen.',
  },
  {
    id: 'b-h11',
    part: 3,
    number: 11,
    prompt: 'Wann soll Herr Schulz zurückrufen?',
    options: ['Heute bis 16 Uhr', 'Heute bis 18 Uhr', 'Morgen um 9 Uhr'],
    answer: 0,
    audio:
      'Guten Tag, Herr Schulz. Hier ist das Autohaus Berg. Ihr Auto ist fertig. Bitte rufen Sie uns heute bis sechzehn Uhr zurück. Sie können das Auto bis achtzehn Uhr abholen. Danke.',
    explanation: 'Rückruf bis 16 Uhr; 18 Uhr ist die Abholzeit.',
  },
  {
    id: 'b-h12',
    part: 3,
    number: 12,
    prompt: 'Was macht Julia am Abend?',
    options: ['Sie geht ins Kino.', 'Sie kocht.', 'Sie arbeitet.'],
    answer: 1,
    audio:
      'Hallo Ben, hier ist Julia. Ins Kino gehe ich heute leider nicht. Ich bin müde. Ich bleibe zu Hause und koche etwas. Möchtest du zum Essen kommen? Ruf mich an!',
    explanation: 'Julia bleibt zu Hause und kocht.',
  },
  {
    id: 'b-h13',
    part: 3,
    number: 13,
    prompt: 'Wie viel kostet der Kurs?',
    options: ['95 Euro', '115 Euro', '150 Euro'],
    answer: 1,
    audio:
      'Guten Tag, hier ist die Volkshochschule. Sie haben nach dem Yogakurs gefragt. Der Kurs hat zehn Termine und kostet hundertfünfzehn Euro. Die Anmeldung ist bis Freitag möglich.',
    explanation: 'Hundertfünfzehn Euro = 115 Euro.',
  },
  {
    id: 'b-h14',
    part: 3,
    number: 14,
    prompt: 'Wo treffen sich Tom und Sina?',
    options: ['Am Eingang vom Park', 'Vor dem Supermarkt', 'An der Haltestelle'],
    answer: 0,
    audio:
      'Hallo Sina, hier ist Tom. Wir treffen uns morgen nicht an der Haltestelle. Da ist eine Baustelle. Ich warte am Eingang vom Park, neben dem Supermarkt. Bis morgen!',
    explanation: 'Tom wartet am Eingang vom Park.',
  },
  {
    id: 'b-h15',
    part: 3,
    number: 15,
    prompt: 'Was soll Mia mitbringen?',
    options: ['Ein Foto', 'Ihren Ausweis', 'Geld'],
    answer: 1,
    audio:
      'Hallo Mia, hier ist Frau Krause vom Bürgeramt. Für Ihren Termin morgen brauchen wir noch Ihren Ausweis. Das Foto haben wir schon. Bezahlen können Sie mit Karte. Bis morgen.',
    explanation: 'Das Foto ist schon da; Mia soll ihren Ausweis mitbringen.',
  },
];

const EMAILS = {
  visit:
    'Liebe Oma,\n\nam Sonntag komme ich mit Lukas zu dir. Wir fahren mit dem Zug und sind um 11 Uhr in Bremen. Vom Bahnhof nehmen wir ein Taxi. Ich bringe einen Kuchen mit. Lukas muss am Abend wieder arbeiten, er fährt um 17 Uhr zurück.\n\nBis Sonntag!\nDeine Emma',
  course:
    'Hallo Herr Vogel,\n\nich bin krank und kann morgen nicht zum Deutschkurs kommen. Ich habe einen Termin beim Arzt. Können Sie mir bitte die Hausaufgaben per E-Mail schicken? Am Donnerstag bin ich wieder im Kurs.\n\nViele Grüße\nAhmet Kaya',
};

const ads = [
  'a · FITNESS AKTIV\nSport am Morgen\nMontag bis Freitag · 6–9 Uhr\nErstes Training kostenlos\nwww.fitness-aktiv.example\n\nb · SPORTVEREIN NORD\nFußball für Erwachsene\nDienstag · 19–21 Uhr\n15 € pro Monat\nwww.sv-nord.example',
  'a · FAHRRAD-PROFI\nFahrräder reparieren\nMontag bis Samstag · 9–18 Uhr\nTermin nicht nötig\nwww.fahrrad-profi.example\n\nb · RAD UND REISE\nFahrräder mieten\nTäglich · 8–20 Uhr\nab 12 € pro Tag\nwww.rad-reise.example',
  'a · KOCHSCHULE ZWIEBEL\nItalienisch kochen\nFreitag · 18–21 Uhr\n45 € pro Abend\nwww.kochschule-zwiebel.example\n\nb · KINDERKOCHEN\nKochen für Kinder (8–12 Jahre)\nSamstag · 10–12 Uhr\n15 € pro Kind\nwww.kinderkochen.example',
  'a · FLOHMARKT AM RATHAUS\nSamstag · 8–14 Uhr\nKleidung, Bücher, Spiele\nEintritt frei\nwww.flohmarkt-rathaus.example\n\nb · MÖBELHAUS LINDE\nNeue Sofas und Tische\nMontag bis Samstag · 10–19 Uhr\nLieferung nach Hause: 30 €\nwww.moebel-linde.example',
  'a · ZAHNARZTPRAXIS DR. ÖZ\nMontag bis Freitag · 8–12 Uhr\nTermine nur am Telefon\nTelefon: 0221 555 0137\n\nb · ZAHNARZT-NOTDIENST\nSamstag und Sonntag · 10–18 Uhr\nOhne Termin\nTelefon: 0221 555 0199',
];

const READING: GoetheQuestion[] = [
  {
    id: 'b-l1',
    part: 1,
    number: 1,
    prompt: 'Emma und Lukas fahren mit dem Auto nach Bremen.',
    options: tf,
    answer: 1,
    document: EMAILS.visit,
    explanation: 'Sie fahren mit dem Zug und nehmen dann ein Taxi.',
  },
  {
    id: 'b-l2',
    part: 1,
    number: 2,
    prompt: 'Emma bringt einen Kuchen mit.',
    options: tf,
    answer: 0,
    document: EMAILS.visit,
    explanation: 'In der E-Mail steht: Ich bringe einen Kuchen mit.',
  },
  {
    id: 'b-l3',
    part: 1,
    number: 3,
    prompt: 'Lukas bleibt bis Montag bei der Oma.',
    options: tf,
    answer: 1,
    document: EMAILS.visit,
    explanation: 'Lukas fährt am Sonntag um 17 Uhr zurück.',
  },
  {
    id: 'b-l4',
    part: 1,
    number: 4,
    prompt: 'Ahmet geht morgen zum Arzt.',
    options: tf,
    answer: 0,
    document: EMAILS.course,
    explanation: 'Ahmet hat morgen einen Termin beim Arzt.',
  },
  {
    id: 'b-l5',
    part: 1,
    number: 5,
    prompt: 'Ahmet möchte die Hausaufgaben am Donnerstag abholen.',
    options: tf,
    answer: 1,
    document: EMAILS.course,
    explanation: 'Er möchte die Hausaufgaben per E-Mail bekommen.',
  },
  {
    id: 'b-l6',
    part: 2,
    number: 6,
    prompt:
      'Sie möchten vor der Arbeit Sport machen und zuerst nichts bezahlen. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 0,
    imageText: ads[0],
    explanation: 'Fitness Aktiv: morgens 6–9 Uhr, erstes Training kostenlos.',
  },
  {
    id: 'b-l7',
    part: 2,
    number: 7,
    prompt:
      'Sie machen Urlaub und brauchen für drei Tage ein Fahrrad. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 1,
    imageText: ads[1],
    explanation: 'Bei Rad und Reise kann man Fahrräder mieten.',
  },
  {
    id: 'b-l8',
    part: 2,
    number: 8,
    prompt:
      'Ihre Tochter ist zehn Jahre alt und möchte kochen lernen. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 1,
    imageText: ads[2],
    explanation: 'Kinderkochen ist für Kinder von 8 bis 12 Jahren.',
  },
  {
    id: 'b-l9',
    part: 2,
    number: 9,
    prompt:
      'Sie möchten billig gebrauchte Bücher kaufen. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 0,
    imageText: ads[3],
    explanation: 'Auf dem Flohmarkt gibt es gebrauchte Bücher.',
  },
  {
    id: 'b-l10',
    part: 2,
    number: 10,
    prompt:
      'Es ist Sonntag und Sie haben starke Zahnschmerzen. Welche Anzeige passt?',
    options: ['a', 'b'],
    answer: 1,
    imageText: ads[4],
    explanation: 'Der Notdienst ist am Wochenende ohne Termin geöffnet.',
  },
  {
    id: 'b-l11',
    part: 3,
    number: 11,
    prompt: 'Sie können hier am Abend parken.',
    options: tf,
    answer: 0,
    document:
      'PARKPLATZ\nNur für Kunden: 8–20 Uhr\nAb 20 Uhr: Parken für alle frei',
    explanation: 'Ab 20 Uhr dürfen alle hier parken.',
  },
  {
    id: 'b-l12',
    part: 3,
    number: 12,
    prompt: 'Sie können hier mit Karte bezahlen.',
    options: tf,
    answer: 1,
    document: 'KIOSK AM SEE\nLeider nur Barzahlung!\nKeine Kartenzahlung.',
    explanation: 'Man kann nur bar bezahlen.',
  },
  {
    id: 'b-l13',
    part: 3,
    number: 13,
    prompt: 'Vom 3. bis 9. Juni können Sie zu Dr. Weiß gehen.',
    options: tf,
    answer: 0,
    document:
      'PRAXIS DR. HAHN\nUrlaub vom 3. bis 9. Juni\nVertretung: Dr. Weiß, Bahnhofstraße 4',
    explanation: 'In dieser Zeit hat Dr. Hahn Urlaub; Dr. Weiß ist die Vertretung.',
  },
  {
    id: 'b-l14',
    part: 3,
    number: 14,
    prompt: 'Den Aufzug können Sie heute nicht benutzen.',
    options: tf,
    answer: 0,
    document:
      'AUFZUG KAPUTT!\nBitte die Treppe benutzen.\nDer Techniker kommt morgen.',
    explanation: 'Der Aufzug ist kaputt; man soll die Treppe nehmen.',
  },
  {
    id: 'b-l15',
    part: 3,
    number: 15,
    prompt: 'Ein Kind mit 10 Jahren fährt kostenlos.',
    options: tf,
    answer: 1,
    document:
      'FAHRKARTEN\nKinder bis 5 Jahre: frei\nKinder 6–14 Jahre: halber Preis',
    explanation: 'Kinder von 6 bis 14 Jahren bezahlen den halben Preis; nur Kinder bis 5 Jahre fahren kostenlos.',
  },
];

const FORM: GoetheForm = {
  title: 'Anmeldung Sportverein',
  prompt:
    'Ihr Freund Mehmet Demir möchte im Sportverein Fußball spielen. Mehmet ist am 5. August 1990 in Izmir geboren. Er wohnt in der Lindenallee 7 in 50667 Köln. Seine E-Mail-Adresse ist mehmet.demir@example.com. Er möchte am Wochenende spielen. Helfen Sie Mehmet und ergänzen Sie die fünf Angaben im Formular.',
  given: [
    ['Vorname', 'Mehmet'],
    ['Familienname', 'Demir'],
    ['Geburtsort', 'Izmir'],
    ['Wohnort', 'Köln'],
  ],
  fields: [
    {
      label: 'Geburtsdatum',
      answers: [
        '05.08.1990',
        '5.8.1990',
        '05/08/1990',
        '5. August 1990',
        '5 August 1990',
        '1990-08-05',
      ],
    },
    {
      label: 'Straße und Hausnummer',
      answers: ['Lindenallee 7'],
    },
    { label: 'Postleitzahl', answers: ['50667'] },
    {
      label: 'E-Mail',
      answers: ['mehmet.demir@example.com'],
    },
    {
      label: 'Training: unter der Woche oder am Wochenende?',
      answers: ['am Wochenende', 'Wochenende'],
    },
  ],
};

const LETTER: GoetheLetter = {
  prompt:
    'Sie haben am Samstag Geburtstag und machen eine Party. Schreiben Sie an Ihre Nachbarin, Frau Lange.',
  points: [
    'Sagen Sie, wann die Party ist.',
    'Laden Sie Frau Lange ein.',
    'Fragen Sie, ob sie Stühle hat.',
  ],
  instruction:
    'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
  model:
    'Liebe Frau Lange,\n\nam Samstag habe ich Geburtstag. Die Party beginnt um 19 Uhr in meiner Wohnung. Möchten Sie auch kommen? Ich lade Sie herzlich ein. Haben Sie vielleicht zwei Stühle für mich?\n\nViele Grüße\nAlex',
};

const SPEAKING: SpeakingTask[] = [
  {
    id: 'b-s1',
    part: 1,
    title: 'Sich vorstellen',
    card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
    instruction:
      'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Vornamen und nennen Sie Ihre Postleitzahl (eine erfundene Zahl ist möglich).',
    partner:
      'Hallo. Bitte stellen Sie sich vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie und wo wohnen Sie? Welche Sprachen sprechen Sie? Was sind Sie von Beruf? Was machen Sie gern? Buchstabieren Sie danach bitte Ihren Vornamen und nennen Sie Ihre Postleitzahl.',
    model:
      'Mein Name ist Deniz Aydın. Ich bin 28 Jahre alt. Ich komme aus der Türkei und wohne jetzt in Köln. Ich spreche Türkisch, Englisch und ein bisschen Deutsch. Ich bin Krankenpflegerin. Ich lese gern. Deniz: D–E–N–I–Z. Meine Postleitzahl ist fünf null sechs sechs sieben.',
  },
  {
    id: 'b-s2',
    part: 2,
    title: 'Um Informationen bitten und Informationen geben',
    card: 'Thema: Einkaufen\nSupermarkt',
    instruction:
      'Fragen Sie Ihren Partner zum Wort „Supermarkt“. Antworten Sie danach auf seine Frage.',
    reply: 'Ich kaufe meistens am Samstag ein. Der Supermarkt ist neben meinem Haus.',
    partner: 'Was kaufen Sie im Supermarkt?',
    model:
      'Frage: Wann gehen Sie in den Supermarkt? — Partner: Meistens am Samstag.\nAntwort: Ich kaufe Brot, Obst und Milch.',
  },
  {
    id: 'b-s3',
    part: 2,
    title: 'Um Informationen bitten und Informationen geben',
    card: 'Thema: Wohnen\nKüche',
    instruction:
      'Fragen Sie Ihren Partner zum Wort „Küche“. Antworten Sie danach auf seine Frage.',
    reply: 'Meine Küche ist klein, aber hell. Ich koche jeden Abend.',
    partner: 'Kochen Sie gern?',
    model:
      'Frage: Ist Ihre Küche groß? — Partner: Nein, sie ist klein, aber hell.\nAntwort: Ja, ich koche gern, am liebsten Suppe.',
  },
  {
    id: 'b-s4',
    part: 3,
    title: 'Bitten formulieren und darauf reagieren',
    card: 'coffee',
    cardLabel: 'Eine Tasse Kaffee',
    cardShort: 'Kaffee',
    instruction:
      'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
    reply: 'Ja, gern. Mit Milch und Zucker?',
    partner: 'Bringen Sie mir bitte einen Kaffee.',
    model:
      'Bitte: Können Sie mir bitte einen Kaffee machen?\nReaktion: Ja, gern. Mit Milch?',
  },
  {
    id: 'b-s5',
    part: 3,
    title: 'Bitten formulieren und darauf reagieren',
    card: 'bus',
    cardLabel: 'Ein Bus',
    cardShort: 'Bus',
    instruction:
      'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
    reply: 'Ja, natürlich. Der Bus fährt um acht Uhr zehn.',
    partner: 'Sagen Sie mir bitte, wann der nächste Bus fährt.',
    model:
      'Bitte: Können Sie mir bitte sagen, wann der Bus kommt?\nReaktion: Ja, natürlich. Er kommt in fünf Minuten.',
  },
];

export const TEST_02: GoetheTest = {
  id: 'a1-02',
  number: 2,
  hearing: HEARING,
  reading: READING,
  form: FORM,
  letter: LETTER,
  speaking: SPEAKING,
};
