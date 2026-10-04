/** Original A1 mock test 3; fictional tasks, not official Goethe material. */
import type { GoetheTest } from './goetheA1';

export const TEST_03: GoetheTest = {
  id: 'a1-03',
  number: 3,
  hearing: [
    {
      id: 'c-h1',
      part: 1,
      number: 1,
      prompt: 'Was kostet das Frühstück?',
      options: ['6 Euro', '8 Euro', '10 Euro'],
      answer: 1,
      audio:
        'Guten Morgen. Kostet das Frühstück zehn Euro? Nein, für unsere Gäste kostet es acht Euro. Nur der Kaffee kostet sechs Euro. Dann nehme ich das Frühstück.',
      explanation: 'Das Frühstück kostet acht Euro.',
    },
    {
      id: 'c-h2',
      part: 1,
      number: 2,
      prompt: 'Wann kommt der Zug an?',
      options: ['14.10 Uhr', '14.30 Uhr', '15.10 Uhr'],
      answer: 2,
      audio:
        'Kommt dein Zug um halb drei? Das war der Plan. Er hat vierzig Minuten Verspätung und kommt erst um zehn nach drei. Ich warte am Bahnhof.',
      explanation: '14.30 Uhr plus 40 Minuten: 15.10 Uhr.',
    },
    {
      id: 'c-h3',
      part: 1,
      number: 3,
      prompt: 'Wo ist die Apotheke?',
      options: ['Neben der Bank', 'Gegenüber der Schule', 'Im Bahnhof'],
      answer: 0,
      audio:
        'Entschuldigung, ist die Apotheke im Bahnhof? Nein. Gehen Sie zur Bank. Direkt daneben ist die Apotheke. Die Schule ist auf der anderen Straßenseite.',
      explanation: 'Die Apotheke ist neben der Bank.',
    },
    {
      id: 'c-h4',
      part: 1,
      number: 4,
      prompt: 'Was trinkt der Mann?',
      options: ['Kaffee', 'Tee', 'Wasser'],
      answer: 2,
      audio:
        'Möchten Sie Kaffee oder Tee? Danke, keinen Kaffee. Tee habe ich schon getrunken. Bringen Sie mir bitte ein Glas Wasser. Gern.',
      explanation: 'Er bestellt Wasser.',
      pictures: ['coffee', 'tea', 'water'],
    },
    {
      id: 'c-h5',
      part: 1,
      number: 5,
      prompt: 'Wie fährt Anna zur Arbeit?',
      options: ['Mit dem Zug', 'Mit dem Bus', 'Zu Fuß'],
      answer: 1,
      audio:
        'Anna, gehst du heute zu Fuß zur Arbeit? Nein, es regnet. Ich fahre mit dem Bus. Der Zug hält nicht bei meiner Firma.',
      explanation: 'Anna nimmt den Bus.',
      pictures: ['train', 'bus', 'walk'],
    },
    {
      id: 'c-h6',
      part: 1,
      number: 6,
      prompt: 'Wann hat der Mann Zeit?',
      options: ['Am Dienstag', 'Am Mittwoch', 'Am Donnerstag'],
      answer: 0,
      audio:
        'Können wir uns am Mittwoch treffen? Da arbeite ich. Donnerstag habe ich einen Arzttermin. Dienstag passt gut. Dann sehen wir uns am Dienstag.',
      explanation: 'Er hat am Dienstag Zeit.',
    },
    {
      id: 'c-h7',
      part: 2,
      number: 7,
      prompt: 'Die Fahrgäste müssen an der nächsten Station aussteigen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Fahrgäste, dieser Zug fährt weiter bis zum Hauptbahnhof. Sie müssen an der nächsten Station nicht aussteigen.',
      explanation: 'Der Zug fährt weiter bis zum Hauptbahnhof.',
    },
    {
      id: 'c-h8',
      part: 2,
      number: 8,
      prompt: 'Die Information ist im ersten Stock.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Liebe Besucher, die Information finden Sie im ersten Stock, direkt neben dem Aufzug. Wir helfen Ihnen gern.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'c-h9',
      part: 2,
      number: 9,
      prompt: 'Heute gibt es das Mittagessen bis 15 Uhr.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Gäste, heute gibt es Mittagessen nur bis vierzehn Uhr. Getränke bekommen Sie bis fünfzehn Uhr.',
      explanation: 'Mittagessen gibt es nur bis 14 Uhr.',
    },
    {
      id: 'c-h10',
      part: 2,
      number: 10,
      prompt: 'Der Bus zum Flughafen fährt von Platz vier.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Achtung am Busbahnhof: Der Bus zum Flughafen fährt heute von Platz vier. Bitte warten Sie dort.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'c-h11',
      part: 3,
      number: 11,
      prompt: 'Was soll Paul mitbringen?',
      options: ['Eine Jacke', 'Ein Buch', 'Einen Kuchen'],
      answer: 2,
      audio:
        'Hallo Paul, morgen feiern wir bei mir. Eine Jacke brauchst du nicht, wir sind drinnen. Bring bitte einen Kuchen mit. Das Buch kannst du nächste Woche zurückgeben.',
      explanation: 'Im Hörtext: Einen Kuchen.',
    },
    {
      id: 'c-h12',
      part: 3,
      number: 12,
      prompt: 'Wo treffen sie sich?',
      options: ['Vor dem Kino', 'Vor der Post', 'Im Café'],
      answer: 1,
      audio:
        'Hallo Sara, ich bin noch im Café. Wir treffen uns aber vor der Post, nicht vor dem Kino. Ich bin in zehn Minuten da.',
      explanation: 'Im Hörtext: Vor der Post.',
    },
    {
      id: 'c-h13',
      part: 3,
      number: 13,
      prompt: 'Welche Nummer soll Lena anrufen?',
      options: ['030 555 0321', '030 555 0312', '030 555 0331'],
      answer: 0,
      audio:
        'Lena, ruf bitte die neue Nummer an: null drei null, fünf fünf fünf, null drei zwei eins. Die alte Nummer endet mit drei eins zwei und funktioniert nicht mehr.',
      explanation: 'Im Hörtext: 030 555 0321.',
    },
    {
      id: 'c-h14',
      part: 3,
      number: 14,
      prompt: 'Wann kann Tom das Fahrrad abholen?',
      options: ['Heute Abend', 'Morgen Vormittag', 'Morgen Nachmittag'],
      answer: 2,
      audio:
        'Hallo Tom, dein Fahrrad ist leider noch nicht fertig. Heute Abend geht es nicht. Morgen Vormittag kommt das neue Teil. Ab morgen Nachmittag kannst du es abholen.',
      explanation: 'Im Hörtext: Morgen Nachmittag.',
    },
    {
      id: 'c-h15',
      part: 3,
      number: 15,
      prompt: 'Was kauft Eva?',
      options: ['Milch', 'Eier', 'Brot'],
      answer: 1,
      audio:
        'Eva, wir haben noch Milch und Brot. Für den Kuchen fehlen Eier. Kauf bitte sechs Eier. Danke!',
      explanation: 'Im Hörtext: Eier.',
    },
  ],
  reading: [
    {
      id: 'c-l1',
      part: 1,
      number: 1,
      prompt: 'Jonas kommt mit dem Bus.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Liebe Mira,\nich komme am Freitag um 18 Uhr mit dem Zug nach Leipzig. Kannst du mich am Bahnhof abholen? Ich bleibe bis Sonntag. Wir können am Samstag ins Museum gehen.\nViele Grüße\nJonas',
      explanation: 'Jonas kommt mit dem Zug.',
    },
    {
      id: 'c-l2',
      part: 1,
      number: 2,
      prompt: 'Jonas bleibt bis Sonntag.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Liebe Mira,\nich komme am Freitag um 18 Uhr mit dem Zug nach Leipzig. Kannst du mich am Bahnhof abholen? Ich bleibe bis Sonntag. Wir können am Samstag ins Museum gehen.\nViele Grüße\nJonas',
      explanation: 'Er schreibt: Ich bleibe bis Sonntag.',
    },
    {
      id: 'c-l3',
      part: 1,
      number: 3,
      prompt: 'Jonas möchte am Samstag ins Museum gehen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Liebe Mira,\nich komme am Freitag um 18 Uhr mit dem Zug nach Leipzig. Kannst du mich am Bahnhof abholen? Ich bleibe bis Sonntag. Wir können am Samstag ins Museum gehen.\nViele Grüße\nJonas',
      explanation: 'Der Museumsbesuch ist am Samstag geplant.',
    },
    {
      id: 'c-l4',
      part: 1,
      number: 4,
      prompt: 'Frau Roth muss ein Buch mitbringen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Liebe Frau Roth,\nder Deutschkurs beginnt am Montag, dem 7. September, um 18 Uhr. Bitte bringen Sie ein Heft und einen Stift mit. Der Kurs findet in Raum 14 statt. Bücher bekommen Sie von uns.\nFreundliche Grüße\nIhre Sprachschule',
      explanation: 'Bücher bekommt sie von der Sprachschule.',
    },
    {
      id: 'c-l5',
      part: 1,
      number: 5,
      prompt: 'Der Kurs beginnt am Abend.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Liebe Frau Roth,\nder Deutschkurs beginnt am Montag, dem 7. September, um 18 Uhr. Bitte bringen Sie ein Heft und einen Stift mit. Der Kurs findet in Raum 14 statt. Bücher bekommen Sie von uns.\nFreundliche Grüße\nIhre Sprachschule',
      explanation: 'Der Kurs beginnt um 18 Uhr.',
    },
    {
      id: 'c-l6',
      part: 2,
      number: 6,
      prompt:
        'Sie arbeiten von Montag bis Freitag und möchten am Samstag Deutsch lernen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-03-06-kurs.webp',
      imageText:
        'a · LERNPUNKT MITTE\nDeutsch am Samstag\nJeden Samstag · 10–13 Uhr\nFür Anfänger\nKontakt: lernpunkt-mitte.example\n\nb · SPRACHEN AM FLUSS\nFranzösisch am Abend\nDienstag und Donnerstag · 18–20 Uhr\nFür Anfänger\nKontakt: sprachen-fluss.example',
      explanation: 'Lernpunkt Mitte bietet Deutsch am Samstag.',
    },
    {
      id: 'c-l7',
      part: 2,
      number: 7,
      prompt:
        'Sie müssen morgens um 6 Uhr zum Flughafen fahren. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-03-07-fahrt.webp',
      imageText:
        'a · FLUGHAFEN-EXPRESS\nVom Hauptbahnhof zum Flughafen\nTäglich · 5–23 Uhr\nAlle 20 Minuten · Fahrt: 35 Minuten\nTicket: 9 €\n\nb · BUS ZUM SEE\nVom Hauptbahnhof zum Badesee\nSamstag und Sonntag · 9–18 Uhr\nAlle 60 Minuten · Fahrt: 50 Minuten\nTicket: 6 €',
      explanation: 'Der Flughafen-Express fährt täglich ab 5 Uhr.',
    },
    {
      id: 'c-l8',
      part: 2,
      number: 8,
      prompt:
        'Sie suchen Arbeit am Samstag und haben noch keine Erfahrung. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-03-08-arbeit.webp',
      imageText:
        'a · HOTEL AM MARKT\nFrühstücksservice gesucht\nMontag bis Freitag · 6–10 Uhr\nErfahrung nötig\nKontakt: hotel-markt.example\n\nb · CAFÉ AM TOR\nHilfe für Samstag gesucht\nSamstag · 10–16 Uhr\nAuch ohne Erfahrung\nKontakt: cafe-tor.example',
      explanation:
        'Das Café am Tor sucht Hilfe für Samstag, auch ohne Erfahrung.',
    },
    {
      id: 'c-l9',
      part: 2,
      number: 9,
      prompt:
        'Sie möchten einen gebrauchten Tisch kostenlos am Sonntag abholen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-03-09-moebel.webp',
      imageText:
        'a · MÖBELHAUS NORD\nNeue Tische und Stühle\nMontag–Samstag · 9–18 Uhr\nLieferung gegen Aufpreis\nKontakt: moebel-nord.example\n\nb · ZU VERSCHENKEN\nKleiner Küchentisch mit zwei Stühlen\nKostenlos · gebraucht\nNur Selbstabholung am Sonntag\nKontakt: tisch-abholung.example',
      explanation: 'Der Küchentisch ist kostenlos; Selbstabholung am Sonntag.',
    },
    {
      id: 'c-l10',
      part: 2,
      number: 10,
      prompt:
        'Sie haben Zahnschmerzen und brauchen am Samstag einen Termin. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-03-10-arzt.webp',
      imageText:
        'a · ZAHNARZT DR. NEUMANN\nTermine auch am Samstag\nSamstag · 9–12 Uhr\nNur nach Anmeldung\nTelefon: 030 555 0201\n\nb · HAUSARZT DR. LANGE\nMontag–Freitag · 8–16 Uhr\nSamstag geschlossen\nOhne Termin: 8–9 Uhr\nTelefon: 030 555 0202',
      explanation:
        'Der Zahnarzt bietet Samstag Termine von 9 bis 12 Uhr nach Anmeldung.',
    },
    {
      id: 'c-l11',
      part: 3,
      number: 11,
      prompt: 'Sie können hier mit Karte bezahlen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document: 'KASSE\nNur Barzahlung.\nKeine Kartenzahlung möglich.',
      explanation: 'An der Kasse ist nur Barzahlung möglich.',
    },
    {
      id: 'c-l12',
      part: 3,
      number: 12,
      prompt: 'Sie dürfen Ihren Hund mitnehmen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'CAFÉ-GARTEN\nHunde sind draußen willkommen.\nIm Café sind keine Hunde erlaubt.',
      explanation: 'Im Garten sind Hunde willkommen.',
    },
    {
      id: 'c-l13',
      part: 3,
      number: 13,
      prompt: 'Sie können am Sonntag ein Buch ausleihen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'BÜCHEREI\nMontag–Freitag: 10–18 Uhr\nSamstag: 10–13 Uhr\nSonntag geschlossen.',
      explanation: 'Die Bücherei ist am Sonntag geschlossen.',
    },
    {
      id: 'c-l14',
      part: 3,
      number: 14,
      prompt: 'Sie müssen für den Aufzug in den ersten Stock gehen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'AUFZUG\nDer Aufzug ist im Erdgeschoss.\nBitte gehen Sie durch die Tür links.',
      explanation: 'Der Aufzug ist im Erdgeschoss.',
    },
    {
      id: 'c-l15',
      part: 3,
      number: 15,
      prompt: 'Sie können Ihre Jacke hier abgeben.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'GARDEROBE\nJacken und Mäntel bitte hier abgeben.\nKostenlos für unsere Gäste.',
      explanation: 'Jacken können an der Garderobe abgegeben werden.',
    },
  ],
  form: {
    title: 'Anmeldung zur Stadtführung',
    prompt:
      'Ihr Freund Matteo Ricci möchte an einer Stadtführung in Leipzig teilnehmen. Er kommt aus Italien und wohnt in der Lindenstraße 27 in Leipzig. Seine Postleitzahl ist 04109. Er ist 34 Jahre alt und möchte die Führung am Samstag besuchen. Seine E-Mail-Adresse ist matteo.ricci@example.com. Ergänzen Sie die fünf fehlenden Angaben.',
    given: [
      ['Vorname', 'Matteo'],
      ['Familienname', 'Ricci'],
      ['Wohnort', 'Leipzig'],
      ['Sprache der Führung', 'Deutsch'],
    ],
    fields: [
      {
        label: 'Land',
        answers: ['Italien'],
      },
      {
        label: 'Straße und Hausnummer',
        answers: ['Lindenstraße 27', 'Lindenstrasse 27', 'Lindenstr. 27'],
      },
      {
        label: 'Postleitzahl',
        answers: ['04109'],
      },
      {
        label: 'Alter',
        answers: ['34', '34 Jahre', 'vierunddreißig'],
      },
      {
        label: 'Tag der Führung',
        answers: ['Samstag', 'am Samstag'],
      },
    ],
  },
  letter: {
    prompt:
      'Sie möchten Ihre Freundin Mia am Wochenende besuchen. Schreiben Sie an Mia.',
    points: [
      'Sagen Sie, wann Sie kommen.',
      'Fragen Sie, ob Sie bei Mia schlafen können.',
      'Schlagen Sie eine gemeinsame Aktivität vor.',
    ],
    instruction:
      'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
    model:
      'Liebe Mia,\nich möchte dich am Samstag besuchen. Kann ich bei dir schlafen? Wir können am Sonntag zusammen ins Museum gehen. Hast du Zeit?\nLiebe Grüße\nAlex',
  },
  speaking: [
    {
      id: 'c-s1',
      part: 1,
      title: 'Sich vorstellen',
      card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
      instruction:
        'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Nachnamen und nennen Sie eine Telefonnummer (eine erfundene Nummer ist möglich).',
      partner:
        'Guten Tag. Bitte stellen Sie sich vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie? Wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich und was ist Ihr Hobby? Buchstabieren Sie dann bitte Ihren Nachnamen und nennen Sie eine Telefonnummer.',
      model:
        'Ich heiße Mira Novak. Ich bin 31 Jahre alt und komme aus Tschechien. Ich wohne in Leipzig. Ich spreche Englisch und ein bisschen Deutsch. Ich bin Verkäuferin. Ich lese gern. Novak: N–O–V–A–K. Meine Telefonnummer ist null drei null, fünf fünf fünf, null sieben zwei vier.',
    },
    {
      id: 'c-s2',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Reisen\nBahnhof',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Bahnhof“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich fahre morgen früh zum Bahnhof.',
      partner: 'Wie kommen Sie zum Bahnhof?',
      model:
        'Frage: Wann fahren Sie zum Bahnhof? — Partner: Ich fahre morgen früh zum Bahnhof.\nAntwort: Ich fahre mit dem Bus.',
    },
    {
      id: 'c-s3',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Freizeit\nMusik',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Musik“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich höre gern Popmusik.',
      partner: 'Hören Sie jeden Tag Musik?',
      model:
        'Frage: Welche Musik hören Sie gern? — Partner: Ich höre gern Popmusik.\nAntwort: Ja, ich höre jeden Abend Musik.',
    },
    {
      id: 'c-s4',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'book',
      cardLabel: 'Ein Buch',
      cardShort: 'Buch',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, gern. Hier ist das Buch.',
      partner: 'Geben Sie mir bitte das Buch.',
      model:
        'Bitte: Können Sie mir bitte das Buch geben?\nReaktion: Ja, gern. Hier ist das Buch.',
    },
    {
      id: 'c-s5',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'pen',
      cardLabel: 'Ein Stift',
      cardShort: 'Stift',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, natürlich. Hier, bitte.',
      partner: 'Leihen Sie mir bitte einen Stift.',
      model:
        'Bitte: Können Sie mir bitte einen Stift leihen?\nReaktion: Ja, natürlich. Hier, bitte.',
    },
  ],
};
