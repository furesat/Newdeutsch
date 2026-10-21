/** Original A1 mock test 6; fictional tasks, not official Goethe material. */
import type { GoetheTest } from './goetheA1';

export const TEST_06: GoetheTest = {
  id: 'a1-06',
  number: 6,
  hearing: [
    {
      id: 'f-h1',
      part: 1,
      number: 1,
      prompt: 'Was kostet die Bergbahn?',
      options: ['12 Euro', '22 Euro', '32 Euro'],
      answer: 1,
      audio:
        'Ein Ticket bitte. Kostet es zwölf Euro? Für Kinder ja. Für Erwachsene kostet die Fahrt hin und zurück zweiundzwanzig Euro. Mit Mittagessen kostet es zweiunddreißig. Ohne Essen bitte.',
      explanation: 'Das Ticket für Erwachsene ohne Essen kostet 22 Euro.',
    },
    {
      id: 'f-h2',
      part: 1,
      number: 2,
      prompt: 'Wann fährt der Bus ab?',
      options: ['8.15 Uhr', '8.30 Uhr', '9 Uhr'],
      answer: 0,
      audio:
        'Fährt der Bus um halb neun? Heute schon um Viertel nach acht. Um neun beginnt die Führung. Dann müssen wir früh los.',
      explanation: 'Der Bus fährt um 8.15 Uhr ab.',
    },
    {
      id: 'f-h3',
      part: 1,
      number: 3,
      prompt: 'Wo treffen sie sich?',
      options: ['Im Museum', 'Am Bahnhof', 'Vor dem Hotel'],
      answer: 2,
      audio:
        'Treffen wir uns am Bahnhof? Nein, vor dem Hotel. Danach fahren wir zusammen ins Museum. Gut, ich warte vor dem Hotel.',
      explanation: 'Sie treffen sich vor dem Hotel.',
    },
    {
      id: 'f-h4',
      part: 1,
      number: 4,
      prompt: 'Was bestellt der Mann?',
      options: ['Wasser', 'Kaffee', 'Tee'],
      answer: 1,
      audio:
        'Möchten Sie Tee? Lieber einen Kaffee bitte. Wasser habe ich schon. Mit Milch, aber ohne Zucker. Gern.',
      explanation: 'Der Mann bestellt Kaffee.',
      pictures: ['water', 'coffee', 'tea'],
    },
    {
      id: 'f-h5',
      part: 1,
      number: 5,
      prompt: 'Wie fahren sie zum See?',
      options: ['Mit dem Zug', 'Zu Fuß', 'Mit dem Bus'],
      answer: 2,
      audio:
        'Gehen wir zu Fuß zum See? Das ist zu weit. Der Zug fährt heute nicht. Nehmen wir den Bus? Ja, das ist gut.',
      explanation: 'Sie fahren mit dem Bus.',
      pictures: ['train', 'walk', 'bus'],
    },
    {
      id: 'f-h6',
      part: 1,
      number: 6,
      prompt: 'Wann besuchen sie das Museum?',
      options: ['Am Samstag', 'Am Sonntag', 'Am Montag'],
      answer: 1,
      audio:
        'Gehen wir Samstag ins Museum? Da arbeite ich. Montag ist es geschlossen. Dann gehen wir am Sonntag.',
      explanation: 'Sie besuchen das Museum am Sonntag.',
    },
    {
      id: 'f-h7',
      part: 2,
      number: 7,
      prompt: 'Heute darf man im See schwimmen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Gäste, heute ist Schwimmen im See nicht erlaubt. Bitte bleiben Sie am Strand.',
      explanation: 'Schwimmen im See ist heute nicht erlaubt.',
    },
    {
      id: 'f-h8',
      part: 2,
      number: 8,
      prompt: 'Das Konzert beginnt eine Stunde später.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Liebe Gäste, unser Konzert beginnt heute nicht um neunzehn, sondern um zwanzig Uhr. Vielen Dank für Ihre Geduld.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'f-h9',
      part: 2,
      number: 9,
      prompt: 'Der letzte Zug fährt um 23 Uhr.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      audio:
        'Achtung Reisende, der letzte Zug fährt heute um dreiundzwanzig Uhr. Danach fahren keine Züge mehr.',
      explanation: 'Die Ansage bestätigt die Aussage.',
    },
    {
      id: 'f-h10',
      part: 2,
      number: 10,
      prompt: 'Das Museum ist morgen geöffnet.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      audio:
        'Liebe Besucher, morgen bleibt unser Museum geschlossen. Ab Dienstag sind wir wieder für Sie da.',
      explanation:
        'Liebe Besucher, morgen bleibt unser Museum geschlossen. Ab Dienstag sind wir wieder für Sie da.',
    },
    {
      id: 'f-h11',
      part: 3,
      number: 11,
      prompt: 'Was soll Mia mitnehmen?',
      options: ['Einen Regenschirm', 'Eine Jacke', 'Eine Flasche Wasser'],
      answer: 2,
      audio:
        'Mia, wir fahren morgen an den See. Eine Jacke liegt schon im Auto. Regen gibt es nicht. Nimm bitte eine Flasche Wasser mit.',
      explanation: 'Im Hörtext: Eine Flasche Wasser.',
    },
    {
      id: 'f-h12',
      part: 3,
      number: 12,
      prompt: 'Wo sollen die Gäste warten?',
      options: ['Am Eingang', 'Im Garten', 'Im Restaurant'],
      answer: 1,
      audio:
        'Liebe Gäste, warten Sie bitte im Garten. Am Eingang ist es zu eng und das Restaurant wird noch sauber gemacht. Ich hole Sie dort ab.',
      explanation: 'Im Hörtext: Im Garten.',
    },
    {
      id: 'f-h13',
      part: 3,
      number: 13,
      prompt: 'Wann kommt Ben zurück?',
      options: ['Dienstag', 'Donnerstag', 'Samstag'],
      answer: 1,
      audio:
        'Hallo, ich fahre am Dienstag weg und komme am Donnerstag zurück. Samstag können wir uns dann treffen.',
      explanation: 'Im Hörtext: Donnerstag.',
    },
    {
      id: 'f-h14',
      part: 3,
      number: 14,
      prompt: 'Was soll Tim reservieren?',
      options: ['Ein Zimmer', 'Einen Tisch', 'Zwei Fahrräder'],
      answer: 2,
      audio:
        'Tim, das Zimmer und den Tisch habe ich schon reserviert. Reserviere bitte noch zwei Fahrräder für Samstag. Wir möchten eine Tour machen.',
      explanation: 'Im Hörtext: Zwei Fahrräder.',
    },
    {
      id: 'f-h15',
      part: 3,
      number: 15,
      prompt: 'Welche Nummer soll Susi wählen?',
      options: ['089 555 0621', '089 555 0612', '089 555 0661'],
      answer: 0,
      audio:
        'Susi, ruf bitte im Hotel an. Die Nummer ist null acht neun, fünf fünf fünf, null sechs zwei eins. Nicht null sechs eins zwei. Danke!',
      explanation: 'Im Hörtext: 089 555 0621.',
    },
  ],
  reading: [
    {
      id: 'f-l1',
      part: 1,
      number: 1,
      prompt: 'Paula und Finn fahren mit dem Zug an den See.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Hallo Paula,\nam Sonntag fahren wir mit dem Bus an den See. Der Bus fährt um 8 Uhr am Bahnhof ab. Wir nehmen etwas zu essen mit. Bring bitte deinen Badeanzug mit. Um 18 Uhr sind wir wieder zu Hause.\nLiebe Grüße\nFinn',
      explanation: 'Sie fahren mit dem Bus.',
    },
    {
      id: 'f-l2',
      part: 1,
      number: 2,
      prompt: 'Der Bus fährt am Morgen ab.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Hallo Paula,\nam Sonntag fahren wir mit dem Bus an den See. Der Bus fährt um 8 Uhr am Bahnhof ab. Wir nehmen etwas zu essen mit. Bring bitte deinen Badeanzug mit. Um 18 Uhr sind wir wieder zu Hause.\nLiebe Grüße\nFinn',
      explanation: 'Der Bus fährt um 8 Uhr ab.',
    },
    {
      id: 'f-l3',
      part: 1,
      number: 3,
      prompt: 'Paula soll einen Badeanzug mitbringen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Hallo Paula,\nam Sonntag fahren wir mit dem Bus an den See. Der Bus fährt um 8 Uhr am Bahnhof ab. Wir nehmen etwas zu essen mit. Bring bitte deinen Badeanzug mit. Um 18 Uhr sind wir wieder zu Hause.\nLiebe Grüße\nFinn',
      explanation: 'Finn bittet sie um den Badeanzug.',
    },
    {
      id: 'f-l4',
      part: 1,
      number: 4,
      prompt: 'Frau Meyer kann schon um 12 Uhr in ihr Zimmer.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'Guten Tag Frau Meyer,\nIhre Hotelbuchung vom 12. bis 14. August ist bestätigt. Ihr Zimmer ist ab 15 Uhr frei. Frühstück gibt es von 7 bis 10 Uhr. Unser Hotel liegt fünf Minuten zu Fuß vom Bahnhof entfernt. Bitte reisen Sie bis 20 Uhr an.\nIhr Hotelteam',
      explanation: 'Das Zimmer ist erst ab 15 Uhr frei.',
    },
    {
      id: 'f-l5',
      part: 1,
      number: 5,
      prompt: 'Vom Bahnhof kann Frau Meyer zum Hotel laufen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'Guten Tag Frau Meyer,\nIhre Hotelbuchung vom 12. bis 14. August ist bestätigt. Ihr Zimmer ist ab 15 Uhr frei. Frühstück gibt es von 7 bis 10 Uhr. Unser Hotel liegt fünf Minuten zu Fuß vom Bahnhof entfernt. Bitte reisen Sie bis 20 Uhr an.\nIhr Hotelteam',
      explanation: 'Das Hotel liegt fünf Minuten zu Fuß vom Bahnhof entfernt.',
    },
    {
      id: 'f-l6',
      part: 2,
      number: 6,
      prompt:
        'Sie möchten auf den Berg, aber nicht zu Fuß gehen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-06-06-berg.webp',
      imageText:
        'a · BERGWANDERUNG AM SONNTAG\nGemeinsam zu Fuß auf den Berg\nStart: 9 Uhr am Bahnhof\nDauer: vier Stunden\nBitte feste Schuhe mitbringen.\n\nb · BERGBAHN PANORAMA\nMit der Bahn auf den Berg\nTäglich · 8–17 Uhr\nFahrt: zehn Minuten\nTicket hin und zurück: 22 €',
      explanation: 'Die Bergbahn fährt in zehn Minuten auf den Berg.',
    },
    {
      id: 'f-l7',
      part: 2,
      number: 7,
      prompt:
        'Sie möchten am Freitagabend von Berlin nach München fahren und weniger als 40 Euro bezahlen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-06-07-reise.webp',
      imageText:
        'a · NACHTBUS NACH MÜNCHEN\nFreitag · Abfahrt 22 Uhr\nAb Hauptbahnhof Berlin\nTicket: 29 €\nBuchung: nachtbus-reise.example\n\nb · ZUG NACH MÜNCHEN\nFreitag · Abfahrt 9 Uhr\nAb Hauptbahnhof Berlin\nTicket: 59 €\nBuchung: zug-reise.example',
      explanation: 'Der Nachtbus fährt um 22 Uhr und kostet 29 Euro.',
    },
    {
      id: 'f-l8',
      part: 2,
      number: 8,
      prompt:
        'Sie möchten kochen lernen und essen kein Fleisch. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-06-08-kochen.webp',
      imageText:
        'a · KOCHKURS GRÜN\nKochen ohne Fleisch\nDienstag · 18–21 Uhr\nGemüse, Reis und frische Kräuter\nAnmeldung: kochkurs-gruen.example\n\nb · GRILLKURS AM SEE\nFleisch und Fisch vom Grill\nSamstag · 15–18 Uhr\nKurs im Garten\nAnmeldung: grillkurs-see.example',
      explanation: 'Kochkurs Grün bietet Kochen ohne Fleisch.',
    },
    {
      id: 'f-l9',
      part: 2,
      number: 9,
      prompt:
        'Sie möchten nach der Arbeit um 21 Uhr trainieren. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 1,
      image: 'test-06-09-sport.webp',
      imageText:
        'a · FITNESS FRÜH\nMontag–Freitag · 6–14 Uhr\nSamstag · 8–12 Uhr\nTraining vor der Arbeit\nKontakt: fitness-frueh.example\n\nb · SPORT AM ABEND\nMontag–Freitag · 16–23 Uhr\nSamstag · 16–20 Uhr\nTraining nach der Arbeit\nKontakt: sport-abend.example',
      explanation: 'Sport am Abend ist werktags bis 23 Uhr geöffnet.',
    },
    {
      id: 'f-l10',
      part: 2,
      number: 10,
      prompt:
        'Sie studieren und möchten ein Museum mit günstigerem Eintritt besuchen. Welcher Text passt?',
      options: ['Text a', 'Text b'],
      answer: 0,
      image: 'test-06-10-museum.webp',
      imageText:
        'a · STADTMUSEUM\nDienstag–Sonntag · 10–18 Uhr\nErwachsene: 8 €\nStudierende: 4 € mit Ausweis\nMontag geschlossen\n\nb · KINO AM PARK\nTäglich · ab 14 Uhr\nAlle Tickets: 10 €\nKeine Ermäßigung für Studierende\nKontakt: kino-park.example',
      explanation:
        'Im Stadtmuseum zahlen Studierende mit Ausweis 4 statt 8 Euro.',
    },
    {
      id: 'f-l11',
      part: 3,
      number: 11,
      prompt: 'Sie dürfen hier ein Feuer machen.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'CAMPINGPLATZ\nFeuer und Grillen hier verboten.\nGrillplatz am Eingang.',
      explanation: 'Hier sind Feuer und Grillen verboten.',
    },
    {
      id: 'f-l12',
      part: 3,
      number: 12,
      prompt: 'Bei schönem Wetter können Sie heute im Garten frühstücken.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'FRÜHSTÜCK\nHeute bei schönem Wetter auch im Garten.\n7–10 Uhr.',
      explanation: 'Bei schönem Wetter gibt es das Frühstück heute auch im Garten.',
    },
    {
      id: 'f-l13',
      part: 3,
      number: 13,
      prompt: 'Sie dürfen die Tiere füttern.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'TIERPARK\nBitte die Tiere nicht füttern!\nFutter kann den Tieren schaden.',
      explanation: 'Die Tiere dürfen nicht gefüttert werden.',
    },
    {
      id: 'f-l14',
      part: 3,
      number: 14,
      prompt: 'Sie müssen Ihr Ticket am Eingang zeigen.',
      options: ['Richtig', 'Falsch'],
      answer: 0,
      document:
        'MUSEUMSEINGANG\nBitte Ticket bereithalten und hier zeigen.\nDanach gehen Sie nach rechts.',
      explanation: 'Tickets werden am Eingang kontrolliert.',
    },
    {
      id: 'f-l15',
      part: 3,
      number: 15,
      prompt: 'Sie können Ihr Gepäck hier kostenlos aufbewahren.',
      options: ['Richtig', 'Falsch'],
      answer: 1,
      document:
        'GEPÄCKAUFBEWAHRUNG\n3 Euro pro Gepäckstück und Tag.\nGeöffnet: 8–20 Uhr.',
      explanation: 'Die Aufbewahrung kostet 3 Euro und ist nicht kostenlos.',
    },
  ],
  form: {
    title: 'Anmeldung zur Busreise',
    prompt:
      'Ihre Freundin Elif Kaya möchte eine Busreise nach Salzburg buchen. Sie wohnt in der Parkstraße 31 in München. Ihre Postleitzahl ist 80331. Ihre Telefonnummer ist 089 555 0606. Sie möchte am 16. Juni reisen und braucht zwei Tickets. Ergänzen Sie die fünf fehlenden Angaben.',
    given: [
      ['Vorname', 'Elif'],
      ['Familienname', 'Kaya'],
      ['Wohnort', 'München'],
      ['Reiseziel', 'Salzburg'],
    ],
    fields: [
      {
        label: 'Straße und Hausnummer',
        answers: ['Parkstraße 31', 'Parkstrasse 31', 'Parkstr. 31'],
      },
      {
        label: 'Postleitzahl',
        answers: ['80331'],
      },
      {
        label: 'Telefonnummer',
        answers: [
          '089 555 0606',
          '0895550606',
          '+49 89 555 0606',
          '0049 89 555 0606',
        ],
      },
      {
        label: 'Reisetag',
        answers: ['16.06.', '16.6.', '16. Juni', '16 Juni', '16/06'],
      },
      {
        label: 'Anzahl der Tickets',
        answers: ['2', 'zwei', '2 Tickets', 'zwei Tickets'],
      },
    ],
  },
  letter: {
    prompt:
      'Sie möchten im August drei Nächte in einem Hotel wohnen. Schreiben Sie an das Hotel.',
    points: [
      'Nennen Sie Ihre Reisedaten.',
      'Fragen Sie nach dem Preis für ein Einzelzimmer.',
      'Fragen Sie, ob Frühstück dabei ist.',
    ],
    instruction:
      'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Schreiben Sie auch eine Anrede und einen Gruß.',
    model:
      'Sehr geehrte Damen und Herren,\nich möchte vom 12. bis 15. August bei Ihnen wohnen. Was kostet ein Einzelzimmer für drei Nächte? Ist Frühstück im Preis dabei?\nMit freundlichen Grüßen\nAlex',
  },
  speaking: [
    {
      id: 'f-s1',
      part: 1,
      title: 'Sich vorstellen',
      card: 'Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',
      instruction:
        'Stellen Sie sich vor. Buchstabieren Sie danach Ihren Nachnamen und nennen Sie eine Telefonnummer (eine erfundene Nummer ist möglich).',
      partner:
        'Guten Tag. Bitte stellen Sie sich vor. Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie? Wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich und was ist Ihr Hobby? Buchstabieren Sie dann bitte Ihren Nachnamen und nennen Sie eine Telefonnummer.',
      model:
        'Ich heiße Elif Kaya. Ich bin 26 Jahre alt und komme aus der Türkei. Ich wohne in München. Ich spreche Englisch und ein bisschen Deutsch. Ich bin Studentin. Ich lese gern. Kaya: K–A–Y–A. Meine Telefonnummer ist null drei null, fünf fünf fünf, null sieben zwei vier.',
    },
    {
      id: 'f-s2',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Urlaub\nHotel',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Hotel“. Antworten Sie danach auf seine Frage.',
      reply: 'Mein Hotel ist neben dem Bahnhof.',
      partner: 'Wie lange bleiben Sie im Hotel?',
      model:
        'Frage: Wo ist Ihr Hotel? — Partner: Mein Hotel ist neben dem Bahnhof.\nAntwort: Ich bleibe drei Nächte.',
    },
    {
      id: 'f-s3',
      part: 2,
      title: 'Um Informationen bitten und Informationen geben',
      card: 'Thema: Freizeit\nAusflug',
      instruction:
        'Fragen Sie Ihren Partner zum Wort „Ausflug“. Antworten Sie danach auf seine Frage.',
      reply: 'Ich mache am Sonntag einen Ausflug.',
      partner: 'Wohin fahren Sie gern?',
      model:
        'Frage: Wann machen Sie einen Ausflug? — Partner: Ich mache am Sonntag einen Ausflug.\nAntwort: Ich fahre gern an den See.',
    },
    {
      id: 'f-s4',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'water',
      cardLabel: 'Ein Glas Wasser',
      cardShort: 'Wasser',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, gern. Hier ist Ihr Wasser.',
      partner: 'Bringen Sie mir bitte ein Glas Wasser.',
      model:
        'Bitte: Können Sie mir bitte ein Glas Wasser bringen?\nReaktion: Ja, gern. Hier ist Ihr Wasser.',
    },
    {
      id: 'f-s5',
      part: 3,
      title: 'Bitten formulieren und darauf reagieren',
      card: 'window',
      cardLabel: 'Ein offenes Fenster',
      cardShort: 'Fenster',
      instruction:
        'Sehen Sie die Bildkarte an und bitten Sie Ihren Partner um etwas. Reagieren Sie danach auf seine Bitte.',
      reply: 'Ja, natürlich. Ich mache das Fenster zu.',
      partner: 'Schließen Sie bitte das Fenster.',
      model:
        'Bitte: Können Sie bitte das Fenster schließen?\nReaktion: Ja, natürlich. Ich mache das Fenster zu.',
    },
  ],
};
