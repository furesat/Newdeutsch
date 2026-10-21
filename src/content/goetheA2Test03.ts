import type { A2Test } from './goetheA2';

/** Original A2 mock test 3 (own texts; format only from the public Modellsatz). */
const abc = (a: string, b: string, c: string) => [a, b, c];
const tf = ['Richtig', 'Falsch'];
const AF = ['a', 'b', 'c', 'd', 'e', 'f', 'x'];

const ADS = [
  'a) Schwimmkurs für Erwachsene, Hallenbad, Montag und Donnerstag 19 Uhr',
  'b) Kinderfahrrad, 2 Jahre alt, sehr gut, 40 Euro',
  'c) Wir suchen Aushilfe im Café, Samstag und Sonntag, auch ohne Erfahrung',
  'd) Tanzabend für Paare – Walzer und Salsa, Freitag 20 Uhr',
  'e) Zimmer in Wohngemeinschaft frei, 350 Euro warm, nur für Studierende',
  'f) Computerhilfe zu Hause – wir kommen zu Ihnen, auch für Senioren',
];

const STORE = [
  'a) Erdgeschoss: Kosmetik, Taschen, Information',
  'b) 1. Stock: Damenmode, Schuhe',
  'c) 2. Stock: Herrenmode, Sportbekleidung',
  'd) 3. Stock: Haushalt, Elektro, Kundenservice',
  'e) 4. Stock: Restaurant mit Dachterrasse',
];

const GIFTS = ['a) Schal', 'b) Kochbuch', 'c) Kinokarten', 'd) Pflanze', 'e) Tasse', 'f) Spiel', 'g) Kalender', 'h) Schokolade', 'i) Kopfhörer'];

export const TEST_A2_03: A2Test = {
  id: 'a2-3',
  number: 3,
  parts: [
    {
      section: 'reading',
      part: 1,
      title: 'Lesen Teil 1 · Zeitungsartikel',
      instruction: 'Lesen Sie den Zeitungsartikel. Welche Lösung passt zu den Aufgaben 1–5: a, b oder c?',
      text:
        'Mit dem Rad zur Arbeit – auch im Winter\n\nKarim Haddad wohnt in einem Dorf zwölf Kilometer von Villach entfernt. Jeden Morgen fährt er mit dem Fahrrad in die Stadt, wo er als Elektriker arbeitet. „Früher bin ich mit dem Auto gefahren, aber ich stand jeden Tag im Stau“, sagt er. Mit dem Rad braucht er vierzig Minuten – nur zehn Minuten länger als mit dem Auto.\n\nSeit zwei Jahren fährt er auch im Winter. Er hat spezielle Reifen und warme Handschuhe. Nur bei viel Schnee nimmt er den Bus. „Am Anfang haben meine Kollegen gelacht. Jetzt fahren schon drei von ihnen auch mit dem Rad.“\n\nSeine Firma hilft dabei: Es gibt eine Dusche und einen Raum für die Fahrräder. Mit dem gesparten Geld für Benzin hat Karim im Sommer eine Radreise an der Donau gemacht. Nächstes Jahr möchte er mit seinem Sohn bis nach Budapest fahren.',
      plays: 0,
    },
    {
      section: 'reading',
      part: 2,
      title: 'Lesen Teil 2 · Informationstafel',
      instruction: 'Sie sind in einem Kaufhaus und lesen die Tafel am Eingang. Welche Lösung passt zu den Aufgaben 6–10: a, b oder c?',
      text: STORE.join('\n'),
      plays: 0,
    },
    {
      section: 'reading',
      part: 3,
      title: 'Lesen Teil 3 · E-Mail',
      instruction: 'Lesen Sie die E-Mail. Welche Lösung passt zu den Aufgaben 11–15: a, b oder c?',
      text:
        'Liebe Frau Weber,\n\nvielen Dank für Ihre Nachricht. Leider kann ich nächste Woche nicht wie geplant am Dienstag zur Nachhilfe für Ihre Tochter Lea kommen. Ich habe an diesem Tag eine Prüfung an der Universität.\n\nIch könnte am Mittwoch oder am Donnerstag kommen, beide Tage ab 15 Uhr. Bitte sagen Sie mir, welcher Tag für Lea besser ist.\n\nLea hat in der letzten Stunde sehr gut mitgearbeitet. Bei den Brüchen hat sie noch Probleme, deshalb habe ich ihr ein paar Übungen mitgegeben. Sie muss sie aber nicht alle machen – zehn Aufgaben sind genug.\n\nÜbrigens: Im August bin ich drei Wochen bei meiner Familie in Polen. In dieser Zeit kann leider keine Nachhilfe stattfinden.\n\nMit freundlichen Grüßen\nKasia Nowak',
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
      instruction: 'Ein Gespräch (einmal). Was schenkt Sophie wem zu Weihnachten? Wählen Sie für 6–10 eine Lösung a–i.',
      audio:
        'Sophie, hast du schon alle Weihnachtsgeschenke? – Fast! Für meine Mutter habe ich einen warmen Schal gekauft, sie friert immer. – Und dein Vater? – Er kocht seit dem Sommer so gern, er bekommt ein Kochbuch mit Rezepten aus Italien. – Schön. Und deine Schwester? – Sie geht so gern ins Kino, also bekommt sie zwei Kinokarten – dann kann sie mit ihrem Freund gehen. – Und dein kleiner Bruder? – Für ihn habe ich ein Spiel gekauft, das wir alle zusammen spielen können. – Und für deine Oma? – Oma hat einen Garten, aber im Winter ist sie viel in der Wohnung. Ich bringe ihr eine schöne Pflanze für das Wohnzimmer mit.',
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
        'Herzlich willkommen zu unserer Sendung „Mein Verein“. Bei mir ist heute Herr Petrović vom Fußballverein Grün-Weiß. Herr Petrović, was machen Sie im Verein? – Ich trainiere die Kinder, sie sind zwischen acht und zehn Jahre alt. Das mache ich ehrenamtlich, also ohne Geld. – Wie oft trainieren die Kinder? – Zweimal pro Woche, am Dienstag und am Freitag. Am Wochenende haben wir oft Spiele. – Spielen nur Jungen in Ihrer Mannschaft? – Nein, wir haben auch fünf Mädchen, und die sind sehr gut! – Was ist für Sie das Wichtigste? – Dass die Kinder Spaß haben. Gewinnen ist schön, aber nicht so wichtig. Viele Kinder haben Eltern aus anderen Ländern, im Team lernen sie auch Deutsch. – Sucht der Verein noch Hilfe? – Ja, wir brauchen dringend Leute, die am Samstag die Kinder zu den Spielen fahren können.',
      plays: 2,
    },
  ],
  questions: [
    // Lesen Teil 1
    { id: 'a2-3-l1', section: 'reading', part: 1, number: 1, prompt: 'Karim Haddad …', options: abc('wohnt in Villach.', 'arbeitet in Villach.', 'arbeitet in einem Dorf.'), answer: 1, explanation: 'Er fährt in die Stadt (Villach), wo er als Elektriker arbeitet.' },
    { id: 'a2-3-l2', section: 'reading', part: 1, number: 2, prompt: 'Mit dem Auto hat er …', options: abc('dreißig Minuten gebraucht.', 'vierzig Minuten gebraucht.', 'fünfzig Minuten gebraucht.'), answer: 0, explanation: 'Mit dem Rad 40 Minuten – nur 10 Minuten länger als mit dem Auto.' },
    { id: 'a2-3-l3', section: 'reading', part: 1, number: 3, prompt: 'Wenn viel Schnee liegt, …', options: abc('bleibt er zu Hause.', 'fährt er mit dem Auto.', 'fährt er mit dem Bus.'), answer: 2, explanation: '„Nur bei viel Schnee nimmt er den Bus.“' },
    { id: 'a2-3-l4', section: 'reading', part: 1, number: 4, prompt: 'Seine Kollegen …', options: abc('lachen immer noch über ihn.', 'fahren zum Teil auch mit dem Rad.', 'fahren alle mit dem Auto.'), answer: 1, explanation: 'Drei Kollegen fahren jetzt auch mit dem Rad.' },
    { id: 'a2-3-l5', section: 'reading', part: 1, number: 5, prompt: 'Mit dem gesparten Geld …', options: abc('hat er eine Radreise gemacht.', 'hat er neue Reifen gekauft.', 'fährt er nach Budapest.'), answer: 0, explanation: 'Er hat eine Radreise an der Donau gemacht; Budapest ist erst nächstes Jahr geplant.' },
    // Lesen Teil 2
    { id: 'a2-3-l6', section: 'reading', part: 2, number: 6, prompt: 'Ihr Mann braucht eine neue Hose. Wohin gehen Sie?', options: abc('1. Stock', '2. Stock', '3. Stock'), answer: 1, explanation: '2. Stock: Herrenmode.' },
    { id: 'a2-3-l7', section: 'reading', part: 2, number: 7, prompt: 'Ihr Wasserkocher ist kaputt und Sie haben noch Garantie. Wohin gehen Sie?', options: abc('3. Stock', 'Erdgeschoss', '4. Stock'), answer: 0, explanation: '3. Stock: Elektro, Kundenservice.' },
    { id: 'a2-3-l8', section: 'reading', part: 2, number: 8, prompt: 'Sie möchten nach dem Einkaufen etwas essen. Wohin gehen Sie?', options: abc('Erdgeschoss', '3. Stock', '4. Stock'), answer: 2, explanation: '4. Stock: Restaurant.' },
    { id: 'a2-3-l9', section: 'reading', part: 2, number: 9, prompt: 'Sie brauchen eine Sporthose für das Fitnessstudio. Wohin gehen Sie?', options: abc('1. Stock', '2. Stock', 'Erdgeschoss'), answer: 1, explanation: '2. Stock: Sportbekleidung.' },
    { id: 'a2-3-l10', section: 'reading', part: 2, number: 10, prompt: 'Ihre Freundin hat bald Geburtstag. Sie möchten ihr eine Handtasche kaufen. Wohin gehen Sie?', options: abc('1. Stock', 'Erdgeschoss', '4. Stock'), answer: 1, explanation: 'Erdgeschoss: Taschen.' },
    // Lesen Teil 3
    { id: 'a2-3-l11', section: 'reading', part: 3, number: 11, prompt: 'Kasia kann am Dienstag nicht kommen, weil …', options: abc('sie krank ist.', 'sie eine Prüfung hat.', 'sie nach Polen fährt.'), answer: 1, explanation: '„Ich habe an diesem Tag eine Prüfung an der Universität.“' },
    { id: 'a2-3-l12', section: 'reading', part: 3, number: 12, prompt: 'Kasia schlägt vor: …', options: abc('Mittwoch oder Donnerstag', 'nur Donnerstag', 'Montag oder Mittwoch'), answer: 0, explanation: 'Mittwoch oder Donnerstag, ab 15 Uhr.' },
    { id: 'a2-3-l13', section: 'reading', part: 3, number: 13, prompt: 'Frau Weber soll …', options: abc('Kasia anrufen.', 'einen Tag auswählen.', 'die Übungen korrigieren.'), answer: 1, explanation: '„Bitte sagen Sie mir, welcher Tag für Lea besser ist.“' },
    { id: 'a2-3-l14', section: 'reading', part: 3, number: 14, prompt: 'Lea soll …', options: abc('alle Übungen machen.', 'keine Übungen machen.', 'zehn Aufgaben machen.'), answer: 2, explanation: '„zehn Aufgaben sind genug“' },
    { id: 'a2-3-l15', section: 'reading', part: 3, number: 15, prompt: 'Im August …', options: abc('gibt es keine Nachhilfe.', 'kommt Kasia öfter.', 'besucht Lea Kasias Familie.'), answer: 0, explanation: 'Kasia ist in Polen – keine Nachhilfe.' },
    // Lesen Teil 4
    { id: 'a2-3-l16', section: 'reading', part: 4, number: 16, prompt: 'Herr Yıldız ist 70 Jahre alt und hat Probleme mit seinem neuen Laptop.', options: AF, answer: 5, explanation: 'f) Computerhilfe zu Hause, auch für Senioren.' },
    { id: 'a2-3-l17', section: 'reading', part: 4, number: 17, prompt: 'Ana hat nie schwimmen gelernt und arbeitet bis 17 Uhr.', options: AF, answer: 0, explanation: 'a) Schwimmkurs für Erwachsene, 19 Uhr.' },
    { id: 'a2-3-l18', section: 'reading', part: 4, number: 18, prompt: 'Tobias studiert und möchte am Wochenende Geld verdienen.', options: AF, answer: 2, explanation: 'c) Aushilfe im Café, Samstag und Sonntag.' },
    { id: 'a2-3-l19', section: 'reading', part: 4, number: 19, prompt: 'Familie Marić sucht eine Wohnung mit drei Zimmern.', options: AF, answer: 6, explanation: 'e) ist nur ein WG-Zimmer für Studierende → x.' },
    { id: 'a2-3-l20', section: 'reading', part: 4, number: 20, prompt: 'Mira und ihr Mann möchten zusammen am Abend etwas Neues ausprobieren.', options: AF, answer: 3, explanation: 'd) Tanzabend für Paare, Freitag 20 Uhr.' },
    // Hören Teil 1
    { id: 'a2-3-h1', section: 'hearing', part: 1, number: 1, prompt: 'Was ist heute im Schwimmbad?', options: abc('Es ist geschlossen.', 'Es schließt früher.', 'Es öffnet später.'), answer: 1, audio: 'Liebe Badegäste, heute schließt unser Hallenbad wegen einer Veranstaltung schon um 17 Uhr. Bitte verlassen Sie das Wasser um 16 Uhr 45. Morgen sind wir wieder wie immer bis 21 Uhr für Sie da.', explanation: 'Heute schließt es schon um 17 Uhr – früher als sonst.' },
    { id: 'a2-3-h2', section: 'hearing', part: 1, number: 2, prompt: 'Wann soll Herr Schuster zum Termin kommen?', options: abc('Am Montag um 9 Uhr', 'Am Montag um 11 Uhr', 'Am Dienstag um 9 Uhr'), answer: 1, audio: 'Guten Tag, Herr Schuster, hier ist die Zahnarztpraxis Dr. Lang. Wir müssen Ihren Termin am Montag leider verschieben. Statt um neun Uhr kommen Sie bitte am selben Tag um elf. Wenn das nicht geht, rufen Sie uns bitte an.', explanation: 'Selber Tag (Montag), aber um elf statt um neun.' },
    { id: 'a2-3-h3', section: 'hearing', part: 1, number: 3, prompt: 'Wo ist der Treffpunkt für die Stadtführung?', options: abc('Am Bahnhof', 'Vor dem Rathaus', 'Vor der Kirche'), answer: 2, audio: 'Information für alle Teilnehmer der Stadtführung um 14 Uhr: Wegen eines Marktes auf dem Rathausplatz treffen wir uns heute nicht vor dem Rathaus, sondern vor der Stadtkirche.', explanation: 'Nicht vor dem Rathaus, sondern vor der Kirche.' },
    { id: 'a2-3-h4', section: 'hearing', part: 1, number: 4, prompt: 'Was soll Wastl kaufen?', options: abc('Milch und Eier', 'Brot und Butter', 'Milch und Brot'), answer: 0, audio: 'Hallo Wastl, ich bin’s, Resi. Kannst du auf dem Heimweg noch einkaufen? Brot und Butter haben wir noch, aber wir brauchen Milch und sechs Eier für den Kuchen morgen. Danke dir!', explanation: 'Brot und Butter sind da – er soll Milch und Eier kaufen.' },
    { id: 'a2-3-h5', section: 'hearing', part: 1, number: 5, prompt: 'Wie wird das Wetter am Wochenende?', options: abc('Kalt und windig', 'Warm und sonnig', 'Kühl mit Regen'), answer: 1, audio: 'Und jetzt der Wetterbericht: Heute und morgen ist es noch kühl und es gibt Regen. Aber am Wochenende wird es wärmer – bis zu 24 Grad und viel Sonne. Perfekt für einen Ausflug!', explanation: 'Am Wochenende warm und sonnig.' },
    // Hören Teil 2
    { id: 'a2-3-h6', section: 'hearing', part: 2, number: 6, prompt: 'Mutter', options: GIFTS, answer: 0, explanation: 'Für ihre Mutter einen warmen Schal.' },
    { id: 'a2-3-h7', section: 'hearing', part: 2, number: 7, prompt: 'Vater', options: GIFTS, answer: 1, explanation: 'Ihr Vater bekommt ein Kochbuch.' },
    { id: 'a2-3-h8', section: 'hearing', part: 2, number: 8, prompt: 'Schwester', options: GIFTS, answer: 2, explanation: 'Ihre Schwester bekommt zwei Kinokarten.' },
    { id: 'a2-3-h9', section: 'hearing', part: 2, number: 9, prompt: 'Bruder', options: GIFTS, answer: 5, explanation: 'Für den Bruder ein Spiel.' },
    { id: 'a2-3-h10', section: 'hearing', part: 2, number: 10, prompt: 'Oma', options: GIFTS, answer: 3, explanation: 'Oma bekommt eine Pflanze für das Wohnzimmer.' },
    // Hören Teil 3
    { id: 'a2-3-h11', section: 'hearing', part: 3, number: 11, prompt: 'Was ist das Problem?', options: abc('Das Zimmer ist zu laut.', 'Das Zimmer ist zu kalt.', 'Das Zimmer ist nicht sauber.'), answer: 0, audio: 'Entschuldigung, ich habe Zimmer 214. Das Zimmer ist schön und sauber, aber direkt unter dem Fenster ist eine Bar. Ich konnte die ganze Nacht nicht schlafen. – Das tut mir leid. Ich gebe Ihnen ein Zimmer auf der Gartenseite.', explanation: 'Wegen der Bar unter dem Fenster ist es zu laut.' },
    { id: 'a2-3-h12', section: 'hearing', part: 3, number: 12, prompt: 'Wie viel bezahlt die Frau?', options: abc('12 Euro', '15 Euro', '18 Euro'), answer: 1, audio: 'Was macht das? – Die zwei Tassen kosten zusammen zwölf Euro, und der Teller sechs. Das sind achtzehn Euro. Aber heute gibt es drei Euro Rabatt für jeden Einkauf. – Ach, schön!', explanation: '18 Euro minus 3 Euro Rabatt = 15 Euro.' },
    { id: 'a2-3-h13', section: 'hearing', part: 3, number: 13, prompt: 'Was macht der Mann am Wochenende?', options: abc('Er arbeitet.', 'Er besucht seine Eltern.', 'Er fährt in die Berge.'), answer: 1, audio: 'Kommst du am Wochenende mit in die Berge? – Ich würde gern, aber meine Eltern haben Hochzeitstag, da fahre ich zu ihnen. Und am Montag muss ich wieder arbeiten.', explanation: 'Er fährt zu seinen Eltern.' },
    { id: 'a2-3-h14', section: 'hearing', part: 3, number: 14, prompt: 'Welches Medikament bekommt die Frau?', options: abc('Tabletten', 'Tropfen', 'Eine Salbe'), answer: 1, audio: 'Ich habe seit gestern Halsschmerzen. Haben Sie Tabletten? – Haben Sie Probleme mit dem Magen? Dann sind diese Tropfen besser, die nehmen Sie dreimal am Tag. – Ja, mein Magen ist empfindlich. Dann nehme ich die Tropfen.', explanation: 'Sie nimmt die Tropfen.' },
    { id: 'a2-3-h15', section: 'hearing', part: 3, number: 15, prompt: 'Wann fährt der nächste Bus?', options: abc('In fünf Minuten', 'In zehn Minuten', 'In zwanzig Minuten'), answer: 2, audio: 'Entschuldigung, ist der Bus zum Krankenhaus schon weg? – Ja, leider, gerade vor fünf Minuten. Der nächste kommt in zwanzig Minuten. Sie können aber auch zu Fuß gehen, das sind nur zehn Minuten.', explanation: 'Der nächste Bus kommt in zwanzig Minuten.' },
    // Hören Teil 4
    { id: 'a2-3-h16', section: 'hearing', part: 4, number: 16, prompt: 'Herr Petrović bekommt Geld für das Training.', options: tf, answer: 1, explanation: 'Er macht es ehrenamtlich, also ohne Geld.' },
    { id: 'a2-3-h17', section: 'hearing', part: 4, number: 17, prompt: 'Die Kinder trainieren zweimal pro Woche.', options: tf, answer: 0, explanation: '„Zweimal pro Woche, am Dienstag und am Freitag.“' },
    { id: 'a2-3-h18', section: 'hearing', part: 4, number: 18, prompt: 'In der Mannschaft spielen nur Jungen.', options: tf, answer: 1, explanation: 'Es gibt auch fünf Mädchen.' },
    { id: 'a2-3-h19', section: 'hearing', part: 4, number: 19, prompt: 'Für Herrn Petrović ist Gewinnen das Wichtigste.', options: tf, answer: 1, explanation: 'Am wichtigsten ist, dass die Kinder Spaß haben.' },
    { id: 'a2-3-h20', section: 'hearing', part: 4, number: 20, prompt: 'Der Verein sucht Leute, die am Samstag Auto fahren können.', options: tf, answer: 0, explanation: 'Sie brauchen Leute, die die Kinder am Samstag zu den Spielen fahren.' },
  ],
  writing: [
    {
      part: 1,
      situation: 'Sie fahren heute mit dem Zug zu Ihrer Freundin Resi nach Salzburg. Der Zug hat Verspätung. Schreiben Sie Resi eine SMS.',
      points: ['Sagen Sie, dass Sie später kommen.', 'Schreiben Sie, wann Sie ankommen.', 'Fragen Sie, ob Resi Sie abholen kann.'],
      words: [20, 30],
      register: 'du',
      model: 'Hallo Resi, mein Zug hat leider Verspätung. Ich komme erst um 18:40 Uhr in Salzburg an, nicht um 18 Uhr. Kannst du mich trotzdem am Bahnhof abholen? Liebe Grüße',
    },
    {
      part: 2,
      situation: 'Sie haben im Internet bei einem Online-Shop eine Jacke bestellt. Sie haben aber eine falsche Farbe bekommen. Schreiben Sie dem Kundenservice eine E-Mail.',
      points: ['Beschreiben Sie das Problem.', 'Sagen Sie, was Sie möchten.', 'Fragen Sie, wie Sie die Jacke zurückschicken können.'],
      words: [30, 40],
      register: 'Sie',
      model: 'Sehr geehrte Damen und Herren, ich habe letzte Woche eine blaue Jacke bestellt, aber ich habe eine rote bekommen. Ich möchte die Jacke gern in Blau haben. Wie kann ich die rote Jacke zurückschicken? Mit freundlichen Grüßen',
    },
  ],
  speaking: [
    {
      part: 1,
      title: 'Sprechen Teil 1 · Fragen zur Person',
      instruction: 'Sie bekommen vier Karten. Stellen Sie Ihrer Partnerin / Ihrem Partner zu jeder Karte eine Frage und beantworten Sie auch ihre / seine Fragen.',
      card: ['Heimatland?', 'Deutsch lernen?', 'Lieblingsessen?', 'Sport?'],
      model: 'Woher kommst du? – Aus der Türkei, aus Bursa. / Seit wann lernst du Deutsch? – Seit einem Jahr, im Kurs und mit einer App. / Was isst du am liebsten? – Gemüse mit Reis. / Machst du Sport? – Ja, ich gehe zweimal pro Woche schwimmen.',
      weight: 5,
    },
    {
      part: 2,
      title: 'Sprechen Teil 2 · Über sich erzählen',
      instruction: 'Erzählen Sie etwas über Ihr Leben. Das Thema: „Wie war Ihr letzter Urlaub?“ Sprechen Sie etwa eine Minute. Danach stellt die Prüferin / der Prüfer Fragen.',
      card: ['Wohin?', 'Mit wem?', 'Was gemacht?', 'Wetter?'],
      model: 'Im Sommer war ich eine Woche am Wörthersee. Ich bin mit meiner Frau und zwei Freunden gefahren. Wir haben jeden Tag im See gebadet und sind einmal auf einen Berg gewandert. Das Wetter war fast immer schön, nur am letzten Tag hat es geregnet. Nächstes Jahr möchte ich wieder hinfahren.',
      weight: 10,
    },
    {
      part: 3,
      title: 'Sprechen Teil 3 · Gemeinsam etwas planen',
      instruction: 'Sie möchten mit Ihrer Partnerin / Ihrem Partner am Freitag zusammen ein Geschenk für eine Kollegin kaufen. Finden Sie einen Termin. Hier ist Ihr Kalender.',
      card: ['7:00–15:00 Arbeit', '15:30 frei', '17:00 Zahnarzt', '18:30 frei', '20:00 Abendessen mit Familie'],
      model: 'Wann hast du am Freitag Zeit? – Bis drei arbeite ich. Passt es dir um halb vier? – Nein, da bin ich noch im Kurs. Wie wäre es um fünf? – Um fünf habe ich einen Termin beim Zahnarzt. Geht es um halb sieben? – Ja, das passt. Treffen wir uns vor dem Kaufhaus? – Gute Idee, bis Freitag!',
      weight: 10,
    },
  ],
};
