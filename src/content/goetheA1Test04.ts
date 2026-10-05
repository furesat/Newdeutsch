/** Original A1 mock test 4; fictional tasks, not official Goethe material. */
import type { GoetheTest } from './goetheA1';

export const TEST_04: GoetheTest = {
  id: 'a1-04',
  number: 4,
  hearing: [
    {
      id: 'd-h1',
      part: 1,
      number: 1,
      prompt: 'Was kostet die Fahrkarte?',
      options: ['3 Euro', '4 Euro', '5 Euro'],
      answer: 1,
      audio:
        'Eine Fahrkarte bitte. Kostet sie drei Euro? Die Kinderkarte kostet drei Euro. Für Erwachsene sind es vier Euro. Die Tageskarte kostet fünf Euro. Dann bitte eine Karte für vier Euro.',
      explanation: 'Die einfache Erwachsenenkarte kostet vier Euro.',
    },
    {
      id: 'd-h2',
      part: 1,
      number: 2,
      prompt: 'Wann beginnt der Kurs?',
      options: ['17 Uhr', '17.30 Uhr', '18 Uhr'],
      answer: 2,
      audio:
        'Beginnt unser Kurs um halb sechs? Nein, heute erst um sechs. Um fünf kommt die Lehrerin, aber der Unterricht beginnt um achtzehn Uhr.',
      explanation: 'Der Unterricht beginnt um 18 Uhr.',
    },
    {
      id: 'd-h3',
      part: 1,
      number: 3,
      prompt: 'Wo arbeitet Julia?',
      options: ['Im Krankenhaus', 'Im Hotel', 'Im Supermarkt'],
      answer: 0,
      audio:
        'Julia, arbeitest du noch im Hotel? Nein, jetzt arbeite ich im Krankenhaus. Mein Bruder arbeitet im Supermarkt.',
      explanation: 'Julia arbeitet im Krankenhaus.',
    },
    {
      id: 'd-h4',
      part: 1,
      number: 4,
      prompt: 'Was bestellt die Frau?',
      options: ['Tee', 'Kaffee', 'Wasser'],
      answer: 0,
      audio:
        'Was möchten Sie trinken? Einen Tee bitte. Mit Milch? Nein, ohne Milch. Kaffee trinke ich nur am Morgen. Wasser habe ich noch.',
      explanation: 'Sie bestellt Tee.',
      pictures: ['tea', 'coffee', 'water'],
    },
    {
      id: 'd-h5',
      part: 1,
      number: 5,
      prompt: 'Wie kommt der Mann zum Markt?',
      options: ['Zu Fuß', 'Mit dem Bus', 'Mit dem Zug'],
      answer: 0,
      audio:
        'Fährt ein Bus zum Markt? Ja, aber zu Fuß brauchen Sie nur fünf Minuten. Gut, dann gehe ich zu Fuß. Der Bahnhof ist weiter weg.',
      explanation: 'Er geht zu Fuß.',
      pictures: ['walk', 'bus', 'train'],
    },
    {
      id: 'd-h6',
      part: 1,
      number: 6,
      prompt: 'An welchem Tag gehen sie schwimmen?',
      options: ['Am Montag', 'Am Freitag', 'Am Sonntag'],
      answer: 2,
      audio:
        'Gehen wir am Freitag schwimmen? Da habe ich keine Zeit. Montag muss ich arbeiten. Sonntag passt. Gut, dann am Sonntag.',
      explanation: 'Sie gehen am Sonntag schwimmen.',
    },
    {
      id: 'd-h7',
      part: 2,
      number: 7,
      prompt: 'Die Kunden können heute nur bar bezahlen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Liebe Kunden, unsere Karten funktionieren heute nicht. Bitte bezahlen Sie heute nur bar. Vielen Dank.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'd-h8',
      part: 2,
      number: 8,
      prompt: 'Der Arzt ist heute bis 18 Uhr da.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Patienten, der Arzt ist heute nur bis sechzehn Uhr da. Die Anmeldung ist bis achtzehn Uhr geöffnet.',
      explanation:
        'Liebe Patienten, der Arzt ist heute nur bis sechzehn Uhr da. Die Anmeldung ist bis achtzehn Uhr geöffnet.',
    },
    {
      id: 'd-h9',
      part: 2,
      number: 9,
      prompt: 'Der Eingang zum Konzert ist hinter dem Gebäude.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Liebe Konzertgäste, benutzen Sie bitte den Eingang hinter dem Gebäude. Der Eingang vorne ist geschlossen.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'd-h10',
      part: 2,
      number: 10,
      prompt: 'Kinder brauchen heute ein Ticket.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Besucher, heute haben alle Kinder freien Eintritt. Nur Erwachsene brauchen ein Ticket.',
      explanation:
        'Liebe Besucher, heute haben alle Kinder freien Eintritt. Nur Erwachsene brauchen ein Ticket.',
    },
    {
      id: 'd-h11',
      part: 3,
      number: 11,
      prompt: 'Was soll Nina kaufen?',
      options: ['Tomaten', 'Kartoffeln', 'Äpfel'],
      answer: 0,
      audio:
        'Nina, für heute Abend fehlen Tomaten. Kartoffeln sind noch im Schrank und Äpfel haben wir auch. Bring bitte ein Kilo Tomaten.',
      explanation: 'Im Hörtext: Tomaten.',
    },
    {
      id: 'd-h12',
      part: 3,
      number: 12,
      prompt: 'Wann kommt der Handwerker?',
      options: ['8 Uhr', '9 Uhr', '10 Uhr'],
      answer: 2,
      audio:
        'Guten Tag, hier ist Herr König. Ich komme morgen nicht um acht und auch nicht um neun. Ich bin um zehn Uhr bei Ihnen. Bitte bleiben Sie zu Hause.',
      explanation: 'Im Hörtext: 10 Uhr.',
    },
    {
      id: 'd-h13',
      part: 3,
      number: 13,
      prompt: 'Wo liegt der Schlüssel?',
      options: ['Auf dem Tisch', 'In der Küche', 'Bei der Nachbarin'],
      answer: 2,
      audio:
        'Hallo Max, der Schlüssel liegt nicht mehr auf dem Tisch. Ich habe ihn unserer Nachbarin gegeben. Sie ist zu Hause. In der Küche findest du ihn nicht.',
      explanation: 'Im Hörtext: Bei der Nachbarin.',
    },
    {
      id: 'd-h14',
      part: 3,
      number: 14,
      prompt: 'Welchen Bus nimmt Amir?',
      options: ['Linie 12', 'Linie 21', 'Linie 32'],
      answer: 1,
      audio:
        'Amir, zur Schule musst du heute den Bus einundzwanzig nehmen. Linie zwölf fährt zum Bahnhof. Linie zweiunddreißig fährt heute nicht.',
      explanation: 'Im Hörtext: Linie 21.',
    },
    {
      id: 'd-h15',
      part: 3,
      number: 15,
      prompt: 'Was bringt Lea zum Fest mit?',
      options: ['Saft', 'Brot', 'Käse'],
      answer: 0,
      audio:
        'Lea, kannst du Saft zum Fest mitbringen? Brot kauft Ben und den Käse habe ich schon. Vielen Dank!',
      explanation: 'Im Hörtext: Saft.',
    },
  ],
  reading: [
    {
      id: 'd-l1',
      part: 1,
      number: 1,
      prompt: 'Nora feiert am Sonntag Geburtstag.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Hallo David,\nich feiere meinen Geburtstag am Samstag, dem 18. Mai, ab 19 Uhr bei mir zu Hause. Du brauchst nichts zu essen mitzubringen. Kannst du deine Gitarre mitbringen? Meine Wohnung ist in der Blumenstraße 6.\nLiebe Grüße\nNora',
      explanation: 'Nora feiert am Samstag.',
    },
    {
      id: 'd-l2',
      part: 1,
      number: 2,
      prompt: 'David soll ein Instrument mitbringen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Hallo David,\nich feiere meinen Geburtstag am Samstag, dem 18. Mai, ab 19 Uhr bei mir zu Hause. Du brauchst nichts zu essen mitzubringen. Kannst du deine Gitarre mitbringen? Meine Wohnung ist in der Blumenstraße 6.\nLiebe Grüße\nNora',
      explanation: 'Er soll seine Gitarre mitbringen.',
    },
    {
      id: 'd-l3',
      part: 1,
      number: 3,
      prompt: 'Die Feier findet bei Nora zu Hause statt.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Hallo David,\nich feiere meinen Geburtstag am Samstag, dem 18. Mai, ab 19 Uhr bei mir zu Hause. Du brauchst nichts zu essen mitzubringen. Kannst du deine Gitarre mitbringen? Meine Wohnung ist in der Blumenstraße 6.\nLiebe Grüße\nNora',
      explanation: 'Nora schreibt: bei mir zu Hause.',
    },
    {
      id: 'd-l4',
      part: 1,
      number: 4,
      prompt: 'Herr Ali bezahlt 35 Euro für die Reparatur.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Guten Tag Herr Ali,\nIhr Fahrrad ist fertig. Sie können es morgen zwischen 9 und 18 Uhr abholen. Die Reparatur kostet 35 Euro. Am Samstag ist unsere Werkstatt geschlossen. Bitte bringen Sie Ihren Abholschein mit.\nIhre Radwerkstatt',
      explanation: 'Die Reparatur kostet 35 Euro.',
    },
    {
      id: 'd-l5',
      part: 1,
      number: 5,
      prompt: 'Herr Ali kann das Fahrrad am Samstag abholen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Guten Tag Herr Ali,\nIhr Fahrrad ist fertig. Sie können es morgen zwischen 9 und 18 Uhr abholen. Die Reparatur kostet 35 Euro. Am Samstag ist unsere Werkstatt geschlossen. Bitte bringen Sie Ihren Abholschein mit.\nIhre Radwerkstatt',
      explanation: 'Die Werkstatt ist am Samstag geschlossen.',
    },
    {
      id: 'd-l6',
      part: 2,
      number: 6,
      prompt:
        'Sie haben nach der Arbeit keine Zeit zum Einkaufen und möchten Obst nach Hause bestellen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-04-06-einkauf.webp',
      imageText:
        'a · FRISCH ZU HAUSE\nObst und Gemüse bestellen\nLieferung Montag–Freitag · 17–20 Uhr\nWir bringen Ihren Einkauf nach Hause.\nKontakt: frisch-zuhause.example\n\nb · MARKT AM PLATZ\nFrisches Obst und Gemüse\nSamstag · 7–13 Uhr\nNur Verkauf am Markt · keine Lieferung\nKontakt: markt-platz.example',
      explanation: 'Frisch zu Hause liefert werktags von 17 bis 20 Uhr.',
    },
    {
      id: 'd-l7',
      part: 2,
      number: 7,
      prompt:
        'Ihr Fahrrad ist kaputt und muss repariert werden. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-04-07-fahrrad.webp',
      imageText:
        'a · RADWERKSTATT OST\nFahrrad kaputt?\nWir reparieren Ihr Fahrrad.\nMontag–Freitag · 9–18 Uhr\nKontakt: radwerkstatt-ost.example\n\nb · FAHRRADLADEN WEST\nNeue Fahrräder für Erwachsene\nMontag–Samstag · 10–19 Uhr\nVerkauf · keine Reparaturen\nKontakt: fahrrad-west.example',
      explanation: 'Die Radwerkstatt Ost repariert Fahrräder.',
    },
    {
      id: 'd-l8',
      part: 2,
      number: 8,
      prompt:
        'Sie sind 30 Jahre alt und möchten abends schwimmen lernen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-04-08-schwimmen.webp',
      imageText:
        'a · SCHWIMMSCHULE BLAU\nSchwimmen für Kinder\nFür Kinder von 6 bis 10 Jahren\nSamstag · 10–11 Uhr\nAnmeldung: schwimmschule-blau.example\n\nb · SCHWIMMEN AM ABEND\nAnfängerkurs für Erwachsene\nMittwoch · 19–20 Uhr\nKleine Gruppen\nAnmeldung: schwimmen-abend.example',
      explanation: 'Schwimmen am Abend ist ein Anfängerkurs für Erwachsene.',
    },
    {
      id: 'd-l9',
      part: 2,
      number: 9,
      prompt:
        'Sie suchen jemanden für Ihre Kinder am Samstagabend. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-04-09-hilfe.webp',
      imageText:
        'a · BABYSITTERIN LISA\nIch betreue Ihre Kinder.\nAbends ab 18 Uhr\nAuch am Wochenende\nKontakt: lisa-kinder.example\n\nb · HUNDEBETREUUNG TOM\nSpaziergänge mit Ihrem Hund\nTäglich · 8–17 Uhr\nAuch am Wochenende\nKontakt: tom-hunde.example',
      explanation: 'Lisa betreut Kinder abends und auch am Wochenende.',
    },
    {
      id: 'd-l10',
      part: 2,
      number: 10,
      prompt:
        'Sie möchten am Sonntag mit Ihrer Familie ein kostenloses Konzert besuchen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-04-10-konzert.webp',
      imageText:
        'a · JAZZ IM HOF\nFreitag · 20 Uhr\nKonzert unter freiem Himmel\nEintritt: 12 €\nKarten an der Abendkasse\n\nb · MUSIK AM SONNTAG\nSonntag · 11 Uhr\nKonzert für die ganze Familie\nEintritt frei\nIm Stadtpark',
      explanation:
        'Musik am Sonntag beginnt um 11 Uhr im Stadtpark, Eintritt frei.',
    },
    {
      id: 'd-l11',
      part: 3,
      number: 11,
      prompt: 'Sie dürfen hier Ihr Fahrrad abstellen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'EINGANG FREI HALTEN\nHier keine Fahrräder abstellen!\nFahrradplätze hinter dem Haus.',
      explanation: 'Am Eingang sind Fahrräder nicht erlaubt.',
    },
    {
      id: 'd-l12',
      part: 3,
      number: 12,
      prompt: 'Sie können hier am Abend schwimmen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'SCHWIMMBAD\nTäglich geöffnet: 7–22 Uhr\nLetzter Einlass: 21 Uhr.',
      explanation: 'Das Schwimmbad ist bis 22 Uhr geöffnet.',
    },
    {
      id: 'd-l13',
      part: 3,
      number: 13,
      prompt: 'Sie dürfen mit Essen in den Kursraum gehen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'KURSRAUM\nBitte keine Speisen und Getränke mitnehmen.\nEssen nur im Pausenraum.',
      explanation: 'Essen ist nur im Pausenraum erlaubt.',
    },
    {
      id: 'd-l14',
      part: 3,
      number: 14,
      prompt: 'Sie müssen im Wartezimmer leise sein.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document: 'WARTEZIMMER\nBitte leise sprechen.\nHandys bitte ausschalten.',
      explanation: 'Im Wartezimmer soll man leise sprechen.',
    },
    {
      id: 'd-l15',
      part: 3,
      number: 15,
      prompt: 'Sie bekommen heute zwei Tickets zum Preis von einem.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'KINO-AKTION HEUTE\nZwei Tickets kaufen – nur eines bezahlen!\nGilt für alle Filme vor 18 Uhr.',
      explanation:
        'Für Filme vor 18 Uhr bekommt man zwei Tickets zum Preis von einem.',
    },
  ],
  form: {
    title: 'Anmeldung zum Schwimmkurs',
    prompt:
      'Ihre Freundin Hana Sato möchte schwimmen lernen. Hana ist am 5. Juli 1998 in Osaka geboren. Sie wohnt in der Rosenstraße 9 in Bremen. Ihre Postleitzahl ist 28195. Ihre Telefonnummer ist 0421 555 0404. Sie möchte den Abendkurs besuchen. Helfen Sie Hana und ergänzen Sie die fünf Angaben.',
    given: [
      ['Vorname', 'Hana'],
      ['Familienname', 'Sato'],
      ['Geburtsort', 'Osaka'],
      ['Wohnort', 'Bremen'],
    ],
    fields: [
      {
        label: 'Geburtsdatum',
        answers: ['05.07.1998', '5.7.1998', '5. Juli 1998', '1998-07-05'],
      },
      {
        label: 'Straße und Hausnummer',
        answers: ['Rosenstraße 9', 'Rosenstrasse 9', 'Rosenstr. 9'],
      },
      {
        label: 'Postleitzahl',
        answers: ['28195'],
      },
      {
        label: 'Telefonnummer',
        answers: [
          '0421 555 0404',
          '04215550404',
          '+49 421 555 0404',
          '0049 421 555 0404',
        ],
      },
      {
        label: 'Kurs: Vormittagskurs oder Abendkurs?',
        answers: ['Abendkurs', 'Abend'],
      },
    ],
  },
  letter: {
    prompt:
      'Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie an Ihre Lehrerin Frau Braun.',
    points: [
      'Entschuldigen Sie sich.',
      'Sagen Sie, warum Sie nicht kommen können.',
      'Fragen Sie nach den Hausaufgaben.',
    ],
    instruction:
      'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
    model:
      'Liebe Frau Braun,\nentschuldigen Sie bitte, ich kann morgen nicht zum Deutschkurs kommen. Ich habe einen Arzttermin. Können Sie mir bitte die Hausaufgaben schicken?\nVielen Dank und freundliche Grüße\nAlex',
  },
  speaking: [
    {
      id: 'd-s1',
      part: 1,
      title: 'Sich vorstellen',
      card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
      instruction:
        'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Nachnamen und nennen Sie eine Telefonnummer (eine erfundene Nummer ist möglich).',
      partner:
        'Guten Tag. Bitte stellen Sie sich vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie? Wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich und was ist Ihr Hobby? Buchstabieren Sie dann bitte Ihren Nachnamen und nennen Sie eine Telefonnummer.',
      model:
        'Ich heiße Hana Sato. Ich bin 28 Jahre alt und komme aus Japan. Ich wohne in Bremen. Ich spreche Englisch und ein bisschen Deutsch. Ich bin Lehrerin. Ich lese gern. Sato: S–A–T–O. Meine Telefonnummer ist null drei null, fünf fünf fünf, null sieben zwei vier.',
    },
    {
      id: 'd-s2',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Einkaufen\nObst',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Obst“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich kaufe Obst auf dem Markt.',
      partner: 'Welches Obst essen Sie gern?',
      model:
        'Frage: Wo kaufen Sie Obst? — Partner: Ich kaufe Obst auf dem Markt.\nAntwort: Ich esse gern Äpfel.',
    },
    {
      id: 'd-s3',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Freizeit\nSport',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Sport“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich mache am Dienstag Sport.',
      partner: 'Welchen Sport machen Sie gern?',
      model:
        'Frage: Wann machen Sie Sport? — Partner: Ich mache am Dienstag Sport.\nAntwort: Ich schwimme gern.',
    },
    {
      id: 'd-s4',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'phone',
      cardLabel: 'Ein Telefon',
      cardShort: 'Telefon',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, gern. Hier ist mein Telefon.',
      partner: 'Darf ich bitte Ihr Telefon benutzen?',
      model:
        'Bitte: Kann ich bitte Ihr Telefon benutzen?\nReaktion: Ja, gern. Hier ist mein Telefon.',
    },
    {
      id: 'd-s5',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'bag',
      cardLabel: 'Eine Tasche',
      cardShort: 'Tasche',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, gern. Ich trage Ihre Tasche.',
      partner: 'Tragen Sie bitte meine Tasche.',
      model:
        'Bitte: Können Sie bitte meine Tasche tragen?\nReaktion: Ja, gern. Ich trage Ihre Tasche.',
    },
  ],
};
