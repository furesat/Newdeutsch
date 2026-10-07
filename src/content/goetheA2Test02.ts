import type { A2Test } from './goetheA2';

/** Original A2 mock test 2 (own texts; format only from the public Modellsatz). */
const abc = (a: string, b: string, c: string) => [a, b, c];
const tf = ['Richtig', 'Falsch'];
const AF = ['a', 'b', 'c', 'd', 'e', 'f', 'x'];

const ADS = [
  'a) Gebrauchte Möbel günstig abzugeben – nur Abholung, Samstag',
  'b) Nachhilfe Mathematik für Schüler, auch online',
  'c) Lauftreff für Anfänger, dienstags 18 Uhr, Stadtpark, gratis',
  'd) Umzugshelfer mit Transporter, auch am Wochenende',
  'e) Gesprächsrunde Deutsch – Kaffee und Kuchen, Mittwoch 15 Uhr, Stadtteilzentrum',
  'f) Fotokurs mit dem Handy, 3 Abende, 45 Euro',
];

const BOARD = [
  'a) Erdgeschoss: Anmeldung, Apotheke',
  'b) 1. Stock: Hausärztin Dr. Brunner, Labor',
  'c) 2. Stock: Zahnarzt, Kinderarzt',
  'd) 3. Stock: Physiotherapie, Massage',
  'e) 4. Stock: Augenarzt, Optiker',
];

const DAYS = ['a) Hotel', 'b) Bibliothek', 'c) Markt', 'd) Fitnessstudio', 'e) Bahnhof', 'f) Krankenhaus', 'g) Schule', 'h) Gärtnerei', 'i) Bäckerei'];

export const TEST_A2_02: A2Test = {
  id: 'a2-2',
  number: 2,
  parts: [
    {
      section: 'reading',
      part: 1,
      title: 'Lesen Teil 1 · Zeitungsartikel',
      instruction: 'Lesen Sie den Zeitungsartikel. Welche Lösung passt zu den Aufgaben 1–5: a, b oder c?',
      text:
        'Ein Garten für alle\n\nIn der Siedlung am Fluss gab es lange nur eine leere Wiese hinter den Häusern. Im Frühling hatte die Rentnerin Gerda Lechner eine Idee: Warum pflanzen wir dort nicht zusammen Gemüse? Sie hat einen Zettel an jede Haustür geklebt. Zum ersten Treffen kamen nur sechs Leute, heute sind es über vierzig.\n\nJede Familie hat jetzt ein kleines Beet. Die Werkzeuge kaufen alle zusammen, das Wasser bezahlt die Stadt. „Viele Nachbarn haben sich vorher nie gegrüßt“, erzählt Frau Lechner. „Jetzt sitzen wir am Abend zusammen und tauschen Rezepte.“\n\nBesonders die Kinder lieben den Garten. Sie gießen die Pflanzen und dürfen die Erdbeeren selbst ernten. Im Herbst gibt es ein Fest mit Suppe aus dem eigenen Gemüse. Nächstes Jahr möchte die Gruppe auch Bienen halten – dafür sucht sie noch jemanden mit Erfahrung.',
      plays: 0,
    },
    {
      section: 'reading',
      part: 2,
      title: 'Lesen Teil 2 · Informationstafel',
      instruction: 'Sie sind im Ärztehaus und lesen die Tafel am Eingang. Welche Lösung passt zu den Aufgaben 6–10: a, b oder c?',
      text: BOARD.join('\n'),
      plays: 0,
    },
    {
      section: 'reading',
      part: 3,
      title: 'Lesen Teil 3 · E-Mail',
      instruction: 'Lesen Sie die E-Mail. Welche Lösung passt zu den Aufgaben 11–15: a, b oder c?',
      text:
        'Hallo Murat,\n\nendlich habe ich Zeit für eine lange Mail! Seit Oktober arbeite ich in einem Hotel in Innsbruck, im Service. Die Arbeit macht mir Spaß, aber am Wochenende bin ich oft sehr müde, weil wir dann die meisten Gäste haben.\n\nMein Chef ist streng, aber fair. Letzte Woche hat er gefragt, ob ich im Winter an der Rezeption arbeiten möchte. Dafür muss ich aber besser Englisch sprechen. Deshalb mache ich jetzt jeden Montag einen Online-Kurs.\n\nIm Dezember habe ich zehn Tage Urlaub. Zuerst wollte ich nach Hause fliegen, aber die Flüge sind zu teuer. Hast du nicht Lust, mich zu besuchen? Wir könnten Ski fahren – oder du lernst es, ich habe es auch erst hier gelernt! Meine Wohnung ist klein, aber das Sofa ist bequem.\n\nViele Grüße\nDeniz',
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
      instruction: 'Ein Gespräch (einmal). Wo arbeitet Lisa an welchem Tag? Wählen Sie für 6–10 eine Lösung a–i.',
      audio:
        'Lisa, du hast ja jetzt so viele Jobs! Wie schaffst du das? – Ach, es geht. Am Montag arbeite ich in der Bibliothek, da räume ich die Bücher ein. – Und am Dienstag? – Dienstag bin ich früh im Hotel, ich mache das Frühstück für die Gäste. – Und Mittwoch hast du frei? – Nein, mittwochs verkaufe ich Obst und Gemüse auf dem Markt, bei meinem Onkel. Am Donnerstag gebe ich Kurse im Fitnessstudio, Yoga für Anfänger. – Wow. Und Freitag? – Freitag habe ich wirklich frei! Aber am Samstag helfe ich in der Bäckerei von meiner Freundin, ab sechs Uhr morgens. – Puh, ich bin schon vom Zuhören müde!',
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
        'Guten Abend und willkommen bei „Menschen bei uns“. Heute spreche ich mit Frau Novak. Frau Novak, Sie arbeiten als Busfahrerin. Seit wann machen Sie das? – Seit acht Jahren. Vorher war ich Verkäuferin in einem Schuhgeschäft. – Warum haben Sie gewechselt? – Ich wollte immer gern fahren, schon als Kind. Und im Geschäft war ich den ganzen Tag drinnen. – Was gefällt Ihnen am meisten? – Die Fahrgäste! Viele kenne ich schon lange, sie erzählen mir von ihren Enkeln oder ihrem Urlaub. – Und was ist schwierig? – Der Verkehr am Morgen. Und manchmal sind Leute unfreundlich, wenn der Bus Verspätung hat. Aber das ist ja nicht meine Schuld. – Wie sieht Ihre Woche aus? – Ich arbeite in Schichten, auch am Wochenende. Dafür habe ich oft unter der Woche frei, dann gehe ich mit meinem Hund in den Wald. – Danke für das Gespräch!',
      plays: 2,
    },
  ],
  questions: [
    // Lesen Teil 1
    { id: 'a2-2-l1', section: 'reading', part: 1, number: 1, prompt: 'Die Idee für den Garten hatte …', options: abc('die Stadt.', 'eine Rentnerin.', 'eine Familie mit Kindern.'), answer: 1, explanation: 'Die Rentnerin Gerda Lechner hatte die Idee.' },
    { id: 'a2-2-l2', section: 'reading', part: 1, number: 2, prompt: 'Zum ersten Treffen kamen …', options: abc('sechs Personen.', 'über vierzig Personen.', 'alle Nachbarn.'), answer: 0, explanation: '„Zum ersten Treffen kamen nur sechs Leute.“' },
    { id: 'a2-2-l3', section: 'reading', part: 1, number: 3, prompt: 'Das Wasser für den Garten …', options: abc('bezahlen die Familien.', 'bezahlt Frau Lechner.', 'bezahlt die Stadt.'), answer: 2, explanation: '„das Wasser bezahlt die Stadt“' },
    { id: 'a2-2-l4', section: 'reading', part: 1, number: 4, prompt: 'Die Kinder dürfen …', options: abc('die Werkzeuge kaufen.', 'Erdbeeren ernten.', 'die Suppe kochen.'), answer: 1, explanation: 'Sie dürfen die Erdbeeren selbst ernten.' },
    { id: 'a2-2-l5', section: 'reading', part: 1, number: 5, prompt: 'Für die Bienen sucht die Gruppe …', options: abc('mehr Geld.', 'einen größeren Garten.', 'eine Person mit Erfahrung.'), answer: 2, explanation: 'Sie sucht noch jemanden mit Erfahrung.' },
    // Lesen Teil 2
    { id: 'a2-2-l6', section: 'reading', part: 2, number: 6, prompt: 'Sie brauchen eine neue Brille. Wohin gehen Sie?', options: abc('2. Stock', '3. Stock', '4. Stock'), answer: 2, explanation: '4. Stock: Augenarzt, Optiker.' },
    { id: 'a2-2-l7', section: 'reading', part: 2, number: 7, prompt: 'Ihr Rücken tut weh und Sie haben ein Rezept für Massagen. Wohin gehen Sie?', options: abc('3. Stock', '1. Stock', 'Erdgeschoss'), answer: 0, explanation: '3. Stock: Physiotherapie, Massage.' },
    { id: 'a2-2-l8', section: 'reading', part: 2, number: 8, prompt: 'Ihre Tochter (4) hat Fieber. Wohin gehen Sie?', options: abc('1. Stock', '2. Stock', '4. Stock'), answer: 1, explanation: '2. Stock: Kinderarzt.' },
    { id: 'a2-2-l9', section: 'reading', part: 2, number: 9, prompt: 'Sie möchten Tabletten gegen Kopfschmerzen kaufen. Wohin gehen Sie?', options: abc('Erdgeschoss', '1. Stock', '3. Stock'), answer: 0, explanation: 'Die Apotheke ist im Erdgeschoss.' },
    { id: 'a2-2-l10', section: 'reading', part: 2, number: 10, prompt: 'Die Ärztin möchte Ihr Blut untersuchen. Wohin gehen Sie?', options: abc('2. Stock', 'Erdgeschoss', '1. Stock'), answer: 2, explanation: '1. Stock: Labor.' },
    // Lesen Teil 3
    { id: 'a2-2-l11', section: 'reading', part: 3, number: 11, prompt: 'Deniz ist am Wochenende oft müde, weil …', options: abc('dann viele Gäste im Hotel sind.', 'er dann einen Kurs macht.', 'er dann Ski fährt.'), answer: 0, explanation: '„weil wir dann die meisten Gäste haben“' },
    { id: 'a2-2-l12', section: 'reading', part: 3, number: 12, prompt: 'Der Chef möchte, dass Deniz im Winter …', options: abc('mehr Urlaub nimmt.', 'an der Rezeption arbeitet.', 'im Service bleibt.'), answer: 1, explanation: 'Er fragt, ob Deniz an der Rezeption arbeiten möchte.' },
    { id: 'a2-2-l13', section: 'reading', part: 3, number: 13, prompt: 'Den Online-Kurs macht Deniz …', options: abc('am Wochenende.', 'jeden Tag.', 'montags.'), answer: 2, explanation: '„jeden Montag einen Online-Kurs“' },
    { id: 'a2-2-l14', section: 'reading', part: 3, number: 14, prompt: 'Deniz fliegt im Dezember nicht nach Hause, weil …', options: abc('er keinen Urlaub hat.', 'die Flüge zu teuer sind.', 'er Ski fahren lernen muss.'), answer: 1, explanation: '„die Flüge sind zu teuer“' },
    { id: 'a2-2-l15', section: 'reading', part: 3, number: 15, prompt: 'Murat kann …', options: abc('auf dem Sofa schlafen.', 'im Hotel schlafen.', 'bei einem Kollegen schlafen.'), answer: 0, explanation: '„Meine Wohnung ist klein, aber das Sofa ist bequem.“' },
    // Lesen Teil 4
    { id: 'a2-2-l16', section: 'reading', part: 4, number: 16, prompt: 'Svetlana zieht nächsten Samstag um und hat kein Auto.', options: AF, answer: 3, explanation: 'd) Umzugshelfer mit Transporter, auch am Wochenende.' },
    { id: 'a2-2-l17', section: 'reading', part: 4, number: 17, prompt: 'Herr Aksoy möchte nachmittags mit anderen Leuten Deutsch sprechen.', options: AF, answer: 4, explanation: 'e) Gesprächsrunde Deutsch, Mittwoch 15 Uhr.' },
    { id: 'a2-2-l18', section: 'reading', part: 4, number: 18, prompt: 'Familie Berger braucht billig einen Tisch und Stühle für die neue Wohnung.', options: AF, answer: 0, explanation: 'a) Gebrauchte Möbel günstig.' },
    { id: 'a2-2-l19', section: 'reading', part: 4, number: 19, prompt: 'Nadia möchte Gitarre spielen lernen.', options: AF, answer: 6, explanation: 'Keine Anzeige bietet Gitarrenunterricht an → x.' },
    { id: 'a2-2-l20', section: 'reading', part: 4, number: 20, prompt: 'Paul hat noch nie Sport gemacht und möchte nach der Arbeit laufen, ohne viel zu bezahlen.', options: AF, answer: 2, explanation: 'c) Lauftreff für Anfänger, 18 Uhr, gratis.' },
    // Hören Teil 1
    { id: 'a2-2-h1', section: 'hearing', part: 1, number: 1, prompt: 'Wohin soll die Frau zurückrufen?', options: abc('Ins Büro', 'Auf das Handy', 'Zu Hause'), answer: 1, audio: 'Guten Tag, Frau Kaya, hier spricht die Autowerkstatt Moser. Ihr Auto ist fertig. Bitte rufen Sie uns nicht im Büro an, das ist heute schon geschlossen. Rufen Sie einfach auf meinem Handy zurück: null sechs sechs vier, zwölf, vierunddreißig, sechsundfünfzig.', explanation: 'Das Büro ist geschlossen – sie soll auf das Handy zurückrufen.' },
    { id: 'a2-2-h2', section: 'hearing', part: 1, number: 2, prompt: 'Was ist heute im Angebot?', options: abc('Äpfel', 'Käse', 'Fisch'), answer: 2, audio: 'Liebe Kundinnen und Kunden, heute nur bis 18 Uhr: Frischer Fisch aus der Region, ein Kilo nur neun Euro neunzig. Den Käse und die Äpfel finden Sie diese Woche zum normalen Preis.', explanation: 'Im Angebot ist frischer Fisch.' },
    { id: 'a2-2-h3', section: 'hearing', part: 1, number: 3, prompt: 'Wann beginnt der Elternabend?', options: abc('Um 18 Uhr', 'Um 18:30 Uhr', 'Um 19 Uhr'), answer: 2, audio: 'Liebe Eltern, eine Information: Der Elternabend am Donnerstag beginnt nicht um halb sieben, sondern erst um sieben Uhr, weil der Raum vorher besetzt ist. Wir treffen uns in der Turnhalle.', explanation: 'Nicht halb sieben, sondern erst um sieben Uhr.' },
    { id: 'a2-2-h4', section: 'hearing', part: 1, number: 4, prompt: 'Was ist mit der Linie 4?', options: abc('Sie fährt heute nicht.', 'Sie fährt eine andere Strecke.', 'Sie fährt nur bis zum Bahnhof.'), answer: 1, audio: 'Eine Information für unsere Fahrgäste: Wegen einer Baustelle in der Hauptstraße fährt die Linie vier bis Freitag über die Bahnhofstraße. Die Haltestelle Rathaus wird nicht angefahren.', explanation: 'Wegen der Baustelle fährt sie über die Bahnhofstraße – eine andere Strecke.' },
    { id: 'a2-2-h5', section: 'hearing', part: 1, number: 5, prompt: 'Was soll Jonas machen?', options: abc('Den Schlüssel holen', 'Die Blumen gießen', 'Die Post holen'), answer: 1, audio: 'Hallo Jonas, Gülben hier. Danke, dass du nach unserer Wohnung schaust! Den Schlüssel hast du ja schon. Die Post holt meine Nachbarin. Kannst du bitte nur zweimal pro Woche die Blumen gießen? Danke!', explanation: 'Schlüssel hat er schon, Post holt die Nachbarin – er soll die Blumen gießen.' },
    // Hören Teil 2
    { id: 'a2-2-h6', section: 'hearing', part: 2, number: 6, prompt: 'Montag', options: DAYS, answer: 1, explanation: 'Am Montag arbeitet sie in der Bibliothek.' },
    { id: 'a2-2-h7', section: 'hearing', part: 2, number: 7, prompt: 'Dienstag', options: DAYS, answer: 0, explanation: 'Dienstag macht sie das Frühstück im Hotel.' },
    { id: 'a2-2-h8', section: 'hearing', part: 2, number: 8, prompt: 'Mittwoch', options: DAYS, answer: 2, explanation: 'Mittwochs verkauft sie Obst und Gemüse auf dem Markt.' },
    { id: 'a2-2-h9', section: 'hearing', part: 2, number: 9, prompt: 'Donnerstag', options: DAYS, answer: 3, explanation: 'Am Donnerstag gibt sie Yoga im Fitnessstudio.' },
    { id: 'a2-2-h10', section: 'hearing', part: 2, number: 10, prompt: 'Samstag', options: DAYS, answer: 8, explanation: 'Am Samstag hilft sie in der Bäckerei.' },
    // Hören Teil 3
    { id: 'a2-2-h11', section: 'hearing', part: 3, number: 11, prompt: 'Was isst der Mann?', options: abc('Eine Suppe', 'Ein Schnitzel', 'Einen Salat'), answer: 0, audio: 'Was darf es sein? Das Schnitzel ist heute sehr gut. – Hm, das ist mir zu viel. Ich habe keinen großen Hunger. Ich nehme nur die Gemüsesuppe, bitte. – Gern. Und einen Salat dazu? – Nein danke.', explanation: 'Er nimmt nur die Gemüsesuppe.' },
    { id: 'a2-2-h12', section: 'hearing', part: 3, number: 12, prompt: 'Wann kommt der Techniker?', options: abc('Heute Nachmittag', 'Morgen Vormittag', 'Morgen Nachmittag'), answer: 1, audio: 'Mein Internet funktioniert seit gestern nicht. Kann heute noch jemand kommen? – Heute leider nicht mehr. Morgen früh zwischen acht und zwölf geht es. – Gut, morgen Vormittag bin ich zu Hause.', explanation: 'Morgen zwischen acht und zwölf – also morgen Vormittag.' },
    { id: 'a2-2-h13', section: 'hearing', part: 3, number: 13, prompt: 'Wie fährt die Frau nach Wien?', options: abc('Mit dem Auto', 'Mit dem Bus', 'Mit dem Zug'), answer: 2, audio: 'Fährst du wieder mit dem Auto nach Wien? – Nein, im Winter ist mir das zu gefährlich. Der Bus ist billig, aber er braucht so lange. Ich nehme den Zug, da kann ich lesen.', explanation: 'Sie nimmt den Zug.' },
    { id: 'a2-2-h14', section: 'hearing', part: 3, number: 14, prompt: 'Was schenken sie Oma?', options: abc('Blumen', 'Ein Buch', 'Einen Kuchen'), answer: 1, audio: 'Was schenken wir Oma zum Geburtstag? Wieder Blumen? – Die hat sie schon so oft bekommen. Sie liest doch so gern, kaufen wir ihr ein Buch. Und den Kuchen backen wir sowieso. – Gute Idee.', explanation: 'Sie kaufen ihr ein Buch; den Kuchen backen sie sowieso.' },
    { id: 'a2-2-h15', section: 'hearing', part: 3, number: 15, prompt: 'Wo ist die Toilette?', options: abc('Neben dem Eingang', 'Im ersten Stock', 'Hinter der Küche'), answer: 0, audio: 'Entschuldigung, wo ist hier die Toilette? Im ersten Stock? – Nein, oben sind nur Büros. Gehen Sie wieder zurück, gleich neben dem Eingang, links.', explanation: 'Gleich neben dem Eingang.' },
    // Hören Teil 4
    { id: 'a2-2-h16', section: 'hearing', part: 4, number: 16, prompt: 'Frau Novak fährt seit acht Jahren Bus.', options: tf, answer: 0, explanation: '„Seit acht Jahren.“' },
    { id: 'a2-2-h17', section: 'hearing', part: 4, number: 17, prompt: 'Vorher hat sie in einem Büro gearbeitet.', options: tf, answer: 1, explanation: 'Sie war Verkäuferin in einem Schuhgeschäft.' },
    { id: 'a2-2-h18', section: 'hearing', part: 4, number: 18, prompt: 'Sie spricht gern mit den Fahrgästen.', options: tf, answer: 0, explanation: '„Die Fahrgäste! Viele kenne ich schon lange …“' },
    { id: 'a2-2-h19', section: 'hearing', part: 4, number: 19, prompt: 'Am Morgen ist der Verkehr kein Problem.', options: tf, answer: 1, explanation: 'Der Verkehr am Morgen ist schwierig.' },
    { id: 'a2-2-h20', section: 'hearing', part: 4, number: 20, prompt: 'An freien Tagen geht sie mit ihrem Hund spazieren.', options: tf, answer: 0, explanation: '„dann gehe ich mit meinem Hund in den Wald“' },
  ],
  writing: [
    {
      part: 1,
      situation: 'Ihr Freund Jonas hat nächste Woche Geburtstag und macht eine Party. Sie kommen gern. Schreiben Sie Jonas eine SMS.',
      points: ['Bedanken Sie sich für die Einladung.', 'Fragen Sie, was Sie mitbringen sollen.', 'Fragen Sie nach dem Weg.'],
      words: [20, 30],
      register: 'du',
      model: 'Hallo Jonas, danke für die Einladung! Ich komme sehr gern. Was soll ich mitbringen? Vielleicht einen Salat? Und wie komme ich zu dir? Fährt ein Bus? Bis bald!',
    },
    {
      part: 2,
      situation: 'Sie wohnen in einer Mietwohnung. Seit drei Tagen funktioniert die Heizung nicht. Schreiben Sie Ihrem Vermieter, Herrn Gruber, eine E-Mail.',
      points: ['Beschreiben Sie das Problem.', 'Bitten Sie um schnelle Hilfe.', 'Sagen Sie, wann Sie zu Hause sind.'],
      words: [30, 40],
      register: 'Sie',
      model: 'Sehr geehrter Herr Gruber, seit drei Tagen funktioniert die Heizung in meiner Wohnung nicht. Es ist sehr kalt, besonders am Abend. Könnten Sie bitte schnell einen Techniker schicken? Ich bin jeden Tag ab 16 Uhr zu Hause. Mit freundlichen Grüßen',
    },
  ],
  speaking: [
    {
      part: 1,
      title: 'Sprechen Teil 1 · Fragen zur Person',
      instruction: 'Sie bekommen vier Karten. Stellen Sie Ihrer Partnerin / Ihrem Partner zu jeder Karte eine Frage und beantworten Sie auch ihre / seine Fragen.',
      card: ['Geburtstag?', 'Familie?', 'Hobby?', 'Urlaub?'],
      model: 'Wann hast du Geburtstag? – Im Juli, am zwölften. / Hast du Geschwister? – Ja, einen Bruder, er wohnt in Izmir. / Was ist dein Hobby? – Ich fotografiere gern. / Wohin fährst du im Urlaub? – Meistens ans Meer.',
      weight: 5,
    },
    {
      part: 2,
      title: 'Sprechen Teil 2 · Über sich erzählen',
      instruction: 'Erzählen Sie etwas über Ihr Leben. Das Thema: „Wie wohnen Sie?“ Sprechen Sie etwa eine Minute. Danach stellt die Prüferin / der Prüfer Fragen.',
      card: ['Wohnung oder Haus?', 'Lieblingszimmer?', 'Nachbarn?', 'Stadt oder Land?'],
      model: 'Ich wohne in einer Zwei-Zimmer-Wohnung im dritten Stock. Mein Lieblingszimmer ist die Küche, weil ich dort koche und mit Freunden sitze. Meine Nachbarn sind nett, eine ältere Frau gießt manchmal meine Blumen. Ich wohne lieber in der Stadt, weil ich kein Auto brauche.',
      weight: 10,
    },
    {
      part: 3,
      title: 'Sprechen Teil 3 · Gemeinsam etwas planen',
      instruction: 'Sie möchten mit Ihrer Partnerin / Ihrem Partner am Sonntag zusammen für einen Freund ein Abschiedsessen kochen. Finden Sie einen Termin. Hier ist Ihr Kalender.',
      card: ['9:00 Laufen im Park', '11:00 frei', '13:00 Mittagessen bei Tante Rosl', '16:00 frei', '19:00 Serie mit Mitbewohnern'],
      model: 'Wann hast du am Sonntag Zeit? – Am Morgen gehe ich laufen. Geht es um elf? – Um elf schlafe ich noch, das ist zu früh für mich! Wie wäre es am Nachmittag, um vier? – Ja, um vier habe ich Zeit. Wer kauft ein? – Ich kaufe am Samstag ein, du bringst den Nachtisch mit. – Super, so machen wir es!',
      weight: 10,
    },
  ],
};
