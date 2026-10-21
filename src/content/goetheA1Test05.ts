/** Original A1 mock test 5; fictional tasks, not official Goethe material. */
import type { GoetheTest } from './goetheA1';

export const TEST_05: GoetheTest = {
  id: 'a1-05',
  number: 5,
  hearing: [
    {
      id: 'e-h1',
      part: 1,
      number: 1,
      prompt: 'Was kostet das Zimmer pro Monat?',
      options: ['420 Euro', '480 Euro', '520 Euro'],
      answer: 1,
      audio:
        'Kostet das Zimmer vierhundertzwanzig Euro? Nein, das war der alte Preis. Jetzt kostet es vierhundertachtzig Euro im Monat. Mit Garage sind es fünfhundertzwanzig Euro. Ich brauche keine Garage.',
      explanation: 'Ohne Garage kostet das Zimmer 480 Euro.',
    },
    {
      id: 'e-h2',
      part: 1,
      number: 2,
      prompt: 'Wann beginnt die Arbeit?',
      options: ['7 Uhr', '7.30 Uhr', '8 Uhr'],
      answer: 0,
      audio:
        'Fange ich morgen um acht an? Nein, am ersten Tag bitte schon um sieben. Sonst beginnen wir um halb acht. Gut, dann bin ich um sieben da.',
      explanation: 'Am ersten Tag beginnt die Arbeit um sieben Uhr.',
    },
    {
      id: 'e-h3',
      part: 1,
      number: 3,
      prompt: 'Wo findet der Kurs statt?',
      options: ['Raum 12', 'Raum 21', 'Raum 22'],
      answer: 2,
      audio:
        'Ist der Computerkurs in Raum zwölf? Heute nicht. Raum einundzwanzig ist auch besetzt. Wir treffen uns in Raum zweiundzwanzig.',
      explanation: 'Heute findet der Kurs in Raum 22 statt.',
    },
    {
      id: 'e-h4',
      part: 1,
      number: 4,
      prompt: 'Was trinkt die Frau in der Pause?',
      options: ['Kaffee', 'Tee', 'Wasser'],
      answer: 1,
      audio:
        'Noch einen Kaffee? Nein, ich hatte heute schon zwei. In der Pause trinke ich Tee. Wasser nehme ich später.',
      explanation: 'Sie möchte Tee.',
      pictures: ['coffee', 'tea', 'water'],
    },
    {
      id: 'e-h5',
      part: 1,
      number: 5,
      prompt: 'Wie fährt Luis nach Hause?',
      options: ['Mit dem Bus', 'Mit dem Zug', 'Zu Fuß'],
      answer: 1,
      audio:
        'Luis, fährst du mit dem Bus nach Hause? Heute nehme ich den Zug. Zu Fuß ist es zu weit und der Bus ist zu langsam.',
      explanation: 'Luis fährt mit dem Zug.',
      pictures: ['bus', 'train', 'walk'],
    },
    {
      id: 'e-h6',
      part: 1,
      number: 6,
      prompt: 'Wann ist der Termin?',
      options: ['Am Dienstag', 'Am Donnerstag', 'Am Freitag'],
      answer: 1,
      audio:
        'Ist mein Termin am Dienstag? Nein, am Donnerstag. Freitag sind wir geschlossen. Gut, dann komme ich am Donnerstag.',
      explanation: 'Der Termin ist am Donnerstag.',
    },
    {
      id: 'e-h7',
      part: 2,
      number: 7,
      prompt: 'Alle Mitarbeiter sollen in Raum zehn kommen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Guten Morgen, bitte kommen alle Mitarbeiter jetzt in Raum zehn. Dort beginnt unsere Besprechung.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'e-h8',
      part: 2,
      number: 8,
      prompt: 'Pakete kann man heute bis 19 Uhr abholen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Kunden, Pakete können Sie heute nur bis siebzehn Uhr abholen. Der Laden bleibt bis neunzehn Uhr geöffnet.',
      explanation:
        'Liebe Kunden, Pakete können Sie heute nur bis siebzehn Uhr abholen. Der Laden bleibt bis neunzehn Uhr geöffnet.',
    },
    {
      id: 'e-h9',
      part: 2,
      number: 9,
      prompt: 'Der Aufzug funktioniert nicht.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Achtung: Unser Aufzug ist kaputt. Bitte benutzen Sie die Treppe. Wir bitten um Entschuldigung.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'e-h10',
      part: 2,
      number: 10,
      prompt: 'Der Computerkurs fällt heute aus.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Teilnehmer, unser Computerkurs findet heute statt. Er beginnt aber eine halbe Stunde später.',
      explanation:
        'Liebe Teilnehmer, unser Computerkurs findet heute statt. Er beginnt aber eine halbe Stunde später.',
    },
    {
      id: 'e-h11',
      part: 3,
      number: 11,
      prompt: 'Was soll Rosa mitbringen?',
      options: ['Ein Foto', 'Einen Ausweis', 'Ein Buch'],
      answer: 1,
      audio:
        'Hallo Rosa, bring morgen bitte deinen Ausweis mit. Ein Foto brauchst du nicht und das Buch bekommst du von uns.',
      explanation: 'Im Hörtext: Einen Ausweis.',
    },
    {
      id: 'e-h12',
      part: 3,
      number: 12,
      prompt: 'Wann wird der Schrank geliefert?',
      options: ['Montag', 'Mittwoch', 'Freitag'],
      answer: 2,
      audio:
        'Guten Tag, Ihr Schrank kommt leider nicht am Montag. Am Mittwoch ist unser Fahrer nicht da. Wir liefern am Freitag. Bitte entschuldigen Sie.',
      explanation: 'Im Hörtext: Freitag.',
    },
    {
      id: 'e-h13',
      part: 3,
      number: 13,
      prompt: 'Wohin soll Karim kommen?',
      options: ['Zum Bahnhof', 'Zur Bank', 'Zum Büro'],
      answer: 2,
      audio:
        'Karim, ich warte heute im Büro auf dich. Zum Bahnhof musst du nicht kommen. Die Bank ist schon geschlossen. Bis gleich.',
      explanation: 'Im Hörtext: Zum Büro.',
    },
    {
      id: 'e-h14',
      part: 3,
      number: 14,
      prompt: 'Wie lange bleibt die Freundin?',
      options: ['Zwei Tage', 'Drei Tage', 'Eine Woche'],
      answer: 0,
      audio:
        'Hallo, ich komme am Samstag und fahre am Montagmorgen wieder. Ich bleibe also zwei Tage bei dir. Eine Woche kann ich leider nicht bleiben.',
      explanation: 'Im Hörtext: Zwei Tage.',
    },
    {
      id: 'e-h15',
      part: 3,
      number: 15,
      prompt: 'Welche Telefonnummer ist richtig?',
      options: ['040 555 0521', '040 555 0512', '040 555 0551'],
      answer: 1,
      audio:
        'Hier ist die neue Nummer vom Büro: null vier null, fünf fünf fünf, null fünf eins zwei. Bitte speichern Sie sie. Die alte Nummer endet mit fünf zwei eins.',
      explanation: 'Im Hörtext: 040 555 0512.',
    },
  ],
  reading: [
    {
      id: 'e-l1',
      part: 1,
      number: 1,
      prompt: 'Emils neue Wohnung hat drei Zimmer.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Liebe Lena,\nich habe eine neue Wohnung in Hannover. Sie hat zwei Zimmer und eine kleine Küche. Am Samstag möchte ich umziehen. Kannst du mir ab 10 Uhr helfen? Danach lade ich dich zum Mittagessen ein.\nViele Grüße\nEmil',
      explanation: 'Die Wohnung hat zwei Zimmer.',
    },
    {
      id: 'e-l2',
      part: 1,
      number: 2,
      prompt: 'Lena soll Emil am Samstag helfen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Liebe Lena,\nich habe eine neue Wohnung in Hannover. Sie hat zwei Zimmer und eine kleine Küche. Am Samstag möchte ich umziehen. Kannst du mir ab 10 Uhr helfen? Danach lade ich dich zum Mittagessen ein.\nViele Grüße\nEmil',
      explanation: 'Emil zieht am Samstag um und bittet um Hilfe.',
    },
    {
      id: 'e-l3',
      part: 1,
      number: 3,
      prompt: 'Emil lädt Lena nach dem Umzug zum Essen ein.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Liebe Lena,\nich habe eine neue Wohnung in Hannover. Sie hat zwei Zimmer und eine kleine Küche. Am Samstag möchte ich umziehen. Kannst du mir ab 10 Uhr helfen? Danach lade ich dich zum Mittagessen ein.\nViele Grüße\nEmil',
      explanation: 'Danach lädt er sie zum Mittagessen ein.',
    },
    {
      id: 'e-l4',
      part: 1,
      number: 4,
      prompt: 'Frau Silva muss einen Computer mitbringen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Sehr geehrte Frau Silva,\nvielen Dank für Ihre Anmeldung. Ihr Computerkurs beginnt am Dienstag um 18 Uhr. Wir treffen uns in Raum 8. Sie müssen keinen eigenen Computer mitbringen. Bitte bezahlen Sie die Kursgebühr von 60 Euro vor dem ersten Termin.\nIhr Kursbüro',
      explanation: 'Sie muss keinen eigenen Computer mitbringen.',
    },
    {
      id: 'e-l5',
      part: 1,
      number: 5,
      prompt: 'Frau Silva soll vor dem Kurs 60 Euro bezahlen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Sehr geehrte Frau Silva,\nvielen Dank für Ihre Anmeldung. Ihr Computerkurs beginnt am Dienstag um 18 Uhr. Wir treffen uns in Raum 8. Sie müssen keinen eigenen Computer mitbringen. Bitte bezahlen Sie die Kursgebühr von 60 Euro vor dem ersten Termin.\nIhr Kursbüro',
      explanation: 'Die Kursgebühr ist vor dem ersten Termin zu bezahlen.',
    },
    {
      id: 'e-l6',
      part: 2,
      number: 6,
      prompt:
        'Sie brauchen ab Januar für drei Monate ein möbliertes Zimmer. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-05-06-zimmer.webp',
      imageText:
        'a · ZIMMER AM PARK\nMöbliertes Zimmer zu vermieten\nAb 1. Januar · mindestens drei Monate\n480 € pro Monat\nKontakt: zimmer-park.example\n\nb · HOTEL ROSENHOF\nEinzelzimmer mit Frühstück\nBuchung ab einer Nacht\n72 € pro Nacht\nKontakt: hotel-rosenhof.example',
      explanation:
        'Zimmer am Park ist ab 1. Januar für mindestens drei Monate möbliert zu mieten.',
    },
    {
      id: 'e-l7',
      part: 2,
      number: 7,
      prompt:
        'Sie möchten nur am Wochenende arbeiten und haben keine Erfahrung. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-05-07-job.webp',
      imageText:
        'a · SUPERMARKT AM RING\nHilfe an der Kasse gesucht\nMontag–Freitag · 8–14 Uhr\nDeutschkenntnisse erforderlich\nKontakt: supermarkt-ring.example\n\nb · LAGER SONNENWEG\nHilfe beim Packen gesucht\nSamstag und Sonntag · 14–18 Uhr\nKeine Erfahrung nötig\nKontakt: lager-sonnenweg.example',
      explanation: 'Lager Sonnenweg bietet Wochenendarbeit ohne Erfahrung.',
    },
    {
      id: 'e-l8',
      part: 2,
      number: 8,
      prompt:
        'Sie kennen Computer noch nicht gut und möchten abends einen Kurs besuchen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-05-08-kurs.webp',
      imageText:
        'a · COMPUTERKURS START\nFür Anfänger\nDienstag · 18–20 Uhr\nE-Mail und Internet lernen\nAnmeldung: computer-start.example\n\nb · COMPUTERKURS PLUS\nFür Fortgeschrittene\nFreitag · 9–12 Uhr\nProgramme schreiben lernen\nAnmeldung: computer-plus.example',
      explanation:
        'Computerkurs Start ist für Anfänger, dienstags von 18 bis 20 Uhr.',
    },
    {
      id: 'e-l9',
      part: 2,
      number: 9,
      prompt:
        'Sie möchten am Samstag um 9 Uhr ein Paket abholen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-05-09-paket.webp',
      imageText:
        'a · PAKETSHOP AM BAHNHOF\nPakete abholen und verschicken\nMontag–Freitag · 8–18 Uhr\nSamstag · 8–12 Uhr\nBahnhofstraße 4\n\nb · POST AM MARKT\nPakete abholen und verschicken\nMontag–Freitag · 9–17 Uhr\nSamstag geschlossen\nMarktstraße 12',
      explanation:
        'Paketshop am Bahnhof ist samstags von 8 bis 12 Uhr geöffnet.',
    },
    {
      id: 'e-l10',
      part: 2,
      number: 10,
      prompt:
        'Ihr Laptop funktioniert nicht mehr. Sie brauchen eine Reparatur. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-05-10-computer.webp',
      imageText:
        'a · COMPUTERSERVICE KLEIN\nIhr Computer funktioniert nicht?\nWir reparieren Computer und Laptops.\nMontag–Freitag · 10–18 Uhr\nKontakt: computerservice-klein.example\n\nb · DRUCK UND KOPIE\nTexte und Fotos drucken\nMontag–Samstag · 9–19 Uhr\nKeine Computerreparaturen\nKontakt: druck-kopie.example',
      explanation: 'Computerservice Klein repariert Computer und Laptops.',
    },
    {
      id: 'e-l11',
      part: 3,
      number: 11,
      prompt: 'Sie dürfen hier kopieren.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document: 'KOPIERER\nKopien: 10 Cent pro Seite\nBitte Münzen einwerfen.',
      explanation: 'Der Kopierer ist gegen Bezahlung benutzbar.',
    },
    {
      id: 'e-l12',
      part: 3,
      number: 12,
      prompt: 'Sie können die Wohnung ohne Anmeldung ansehen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'WOHNUNG ZU VERMIETEN\nFrei ab 1. April\nBesichtigung nach Anmeldung.',
      explanation: 'Besichtigung nur nach Anmeldung.',
    },
    {
      id: 'e-l13',
      part: 3,
      number: 13,
      prompt: 'Sie müssen sich für die Beratung anmelden.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document: 'BERATUNG\nNur mit Termin.\nBitte vorher telefonisch anmelden.',
      explanation: 'Für die Beratung ist eine Anmeldung nötig.',
    },
    {
      id: 'e-l14',
      part: 3,
      number: 14,
      prompt: 'Sie dürfen nach 20 Uhr noch bohren.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'HAUSORDNUNG\nBohren nur von 8 bis 20 Uhr.\nSonntags nicht bohren.',
      explanation: 'Nach 20 Uhr ist Bohren nicht erlaubt.',
    },
    {
      id: 'e-l15',
      part: 3,
      number: 15,
      prompt: 'Sie bekommen das Paket nur mit Ausweis.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'PAKETABHOLUNG\nBitte Ausweis und Abholschein zeigen.\nKeine Ausgabe ohne Ausweis.',
      explanation: 'Für die Abholung ist ein Ausweis nötig.',
    },
  ],
  form: {
    title: 'Anmeldung zum Computerkurs',
    prompt:
      'Ihr Freund Pablo Ruiz möchte sich für einen Computerkurs anmelden. Pablo kommt aus Spanien und wohnt in der Schulstraße 16 in Hannover. Seine Postleitzahl ist 30159. Er ist 29 Jahre alt und hat nur am Dienstag Zeit. Er möchte den Anfängerkurs besuchen. Ergänzen Sie die fünf Angaben im Formular.',
    given: [
      ['Vorname', 'Pablo'],
      ['Familienname', 'Ruiz'],
      ['Wohnort', 'Hannover'],
      ['Land', 'Spanien'],
    ],
    fields: [
      {
        label: 'Straße und Hausnummer',
        answers: ['Schulstraße 16', 'Schulstrasse 16', 'Schulstr. 16'],
      },
      {
        label: 'Postleitzahl',
        answers: ['30159'],
      },
      {
        label: 'Alter',
        answers: ['29', '29 Jahre', 'neunundzwanzig'],
      },
      {
        label: 'Kurstag',
        answers: ['Dienstag', 'am Dienstag'],
      },
      {
        label: 'Kurs: Anfängerkurs oder Fortgeschrittenenkurs?',
        answers: ['Anfängerkurs', 'Anfänger', 'Anfaengerkurs', 'Anfaenger'],
      },
    ],
  },
  letter: {
    prompt:
      'Sie haben eine neue Wohnung und möchten Freunde einladen. Schreiben Sie an Ihren Freund Jan.',
    points: [
      'Sagen Sie, warum Sie schreiben.',
      'Nennen Sie Tag und Uhrzeit der Einladung.',
      'Bitten Sie Jan, etwas mitzubringen.',
    ],
    instruction:
      'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
    model:
      'Lieber Jan,\nich habe eine neue Wohnung und möchte dich einladen. Komm bitte am Samstag um 18 Uhr. Kannst du einen Salat mitbringen? Ich koche für uns.\nLiebe Grüße\nAlex',
  },
  speaking: [
    {
      id: 'e-s1',
      part: 1,
      title: 'Sich vorstellen',
      card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
      instruction:
        'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Nachnamen und nennen Sie eine Telefonnummer (eine erfundene Nummer ist möglich).',
      partner:
        'Guten Tag. Bitte stellen Sie sich vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie? Wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich und was ist Ihr Hobby? Buchstabieren Sie dann bitte Ihren Nachnamen und nennen Sie eine Telefonnummer.',
      model:
        'Ich heiße Pablo Ruiz. Ich bin 29 Jahre alt und komme aus Spanien. Ich wohne in Hannover. Ich spreche Englisch und ein bisschen Deutsch. Ich bin Koch. Ich lese gern. Ruiz: R–U–I–Z. Meine Telefonnummer ist null drei null, fünf fünf fünf, null sieben zwei vier.',
    },
    {
      id: 'e-s2',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Arbeit\nPause',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Pause“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich habe um zwölf Uhr Pause.',
      partner: 'Was machen Sie in der Pause?',
      model:
        'Frage: Wann haben Sie Pause? — Partner: Ich habe um zwölf Uhr Pause.\nAntwort: Ich esse etwas und gehe spazieren.',
    },
    {
      id: 'e-s3',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Wohnen\nZimmer',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Zimmer“. Antworten Sie danach auf seine Frage.',
      reply: 'Meine Wohnung hat zwei Zimmer.',
      partner: 'Ist Ihr Zimmer groß?',
      model:
        'Frage: Wie viele Zimmer hat Ihre Wohnung? — Partner: Meine Wohnung hat zwei Zimmer.\nAntwort: Nein, es ist klein, aber hell.',
    },
    {
      id: 'e-s4',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'bread',
      cardLabel: 'Ein Brot',
      cardShort: 'Brot',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, natürlich. Hier ist das Brot.',
      partner: 'Geben Sie mir bitte etwas Brot.',
      model:
        'Bitte: Können Sie mir bitte etwas Brot geben?\nReaktion: Ja, natürlich. Hier ist das Brot.',
    },
    {
      id: 'e-s5',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'chair',
      cardLabel: 'Ein Stuhl',
      cardShort: 'Stuhl',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, gern. Hier ist ein Stuhl.',
      partner: 'Bringen Sie mir bitte einen Stuhl.',
      model:
        'Bitte: Können Sie mir bitte einen Stuhl bringen?\nReaktion: Ja, gern. Hier ist ein Stuhl.',
    },
  ],
};
