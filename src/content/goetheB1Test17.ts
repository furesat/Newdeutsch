import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 17 (topic and blog idea from Codex's case 17; fictional people and places). */
export const B1_TEST_17 = buildB1({
  number: 17,
  title: 'Singen in einer offenen Gruppe',
  photo: { cell: 16, alt: 'Eine gemischte Gruppe singt zusammen in einem Raum' },
  blog: {
    text: `Lukas schreibt – mein Alltag in Münster

Mittwoch, 22. Januar

Ich singe, seit ich denken kann: unter der Dusche, beim Kochen, im Auto. Aber nie vor anderen Menschen. Meine Stimme fand ich immer zu tief und zu unsicher. Als mein Freund Ben mir erzählt hat, dass er in einem offenen Chor singt, habe ich nur gelacht. Ich und ein Chor? Niemals.

Ben hat aber nicht aufgegeben, und vor drei Wochen bin ich mitgegangen. Ich hatte große Angst, dass ich allein vorsingen muss. Doch die Chorleiterin Annette hat gleich am Anfang gesagt: „Bei uns muss niemand vorsingen. Jeder ist willkommen.“ Noten lesen kann ich auch nicht, und das war ebenfalls kein Problem. Die meisten lernen die Lieder einfach durch Zuhören.

Wir proben jeden zweiten Donnerstag im Gemeindehaus. Im Chor sind Studenten, Rentner, eine Ärztin und sogar ein Busfahrer. Im Sommer gibt der Chor ein kleines Konzert im Park. Wer nicht auf die Bühne möchte, muss nicht mitmachen. Ich weiß noch nicht, ob ich mich traue.

Eins weiß ich aber: Nach jeder Probe gehe ich glücklich nach Hause. Nächstes Mal nehme ich zwei Kollegen aus dem Büro mit.

Euer Lukas`,
    example: { q: 'Lukas singt gern, wenn er allein ist.', a: 'Richtig' },
    items: [
      { q: 'Lukas wollte sofort in den Chor gehen, als Ben davon erzählte.', ok: false, why: 'Er hat nur gelacht und „Niemals“ gedacht.' },
      { q: 'Neue Leute müssen im Chor nicht allein singen.', ok: true, why: '„Bei uns muss niemand vorsingen.“' },
      { q: 'Für den Chor muss man Noten lesen können.', ok: false, why: 'Das war kein Problem; viele lernen durch Zuhören.' },
      { q: 'Die Proben finden alle zwei Wochen statt.', ok: true, why: 'Jeden zweiten Donnerstag.' },
      { q: 'Im Chor singen Menschen mit ganz verschiedenen Berufen.', ok: true, why: 'Studenten, Rentner, eine Ärztin, ein Busfahrer.' },
      { q: 'Alle Mitglieder müssen beim Konzert im Sommer singen.', ok: false, why: 'Wer nicht auf die Bühne möchte, muss nicht mitmachen.' },
    ],
  },
  articles: [
    {
      text: `Singen macht gesund

Wer regelmäßig in einer Gruppe singt, fühlt sich nicht nur besser, sondern ist auch seltener krank. Das zeigt eine Studie der Universität Frankfurt. Die Forscher haben bei Chormitgliedern vor und nach einer Probe Speichel untersucht. Nach dem Singen fanden sie deutlich mehr Stoffe, die den Körper vor Krankheiten schützen.

Auch für die Seele ist Singen gut. Viele Sängerinnen und Sänger berichten, dass sie nach der Probe weniger Stress spüren und besser schlafen. „Beim Singen atmet man tief und ruhig“, erklärt die Musiktherapeutin Ulrike Brandt. „Außerdem muss man sich ganz auf das Lied konzentrieren und vergisst seine Sorgen.“

Besonders wichtig sei das Gefühl, zu einer Gruppe zu gehören. Deshalb empfiehlt Brandt auch Menschen, die glauben, dass sie nicht singen können, es einmal auszuprobieren. „Es geht nicht darum, perfekt zu sein.“

aus einer deutschen Gesundheitszeitschrift`,
      example: { q: 'Die Forscher haben untersucht, …', a: 'wie sich Singen auf den Körper auswirkt.' },
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Chöre neue Mitglieder suchen.', 'Singen der Gesundheit hilft.', 'viele Menschen nicht singen können.'], a: 1, why: 'Wer singt, fühlt sich besser und ist seltener krank.' },
        { q: 'Was berichten viele Chormitglieder?', o: ['Sie sind nach der Probe ruhiger.', 'Sie haben nach der Probe Halsschmerzen.', 'Sie können nach der Probe nicht schlafen.'], a: 0, why: 'Weniger Stress und besserer Schlaf.' },
        { q: 'Was rät Frau Brandt?', o: ['Nur gute Sänger sollten in einen Chor gehen.', 'Man sollte vor dem Singen nichts essen.', 'Auch wer unsicher ist, sollte es probieren.'], a: 2, why: 'Auch Menschen, die glauben, nicht singen zu können.' },
      ],
    },
    {
      text: `Chören fehlen die Männer

Ob Kirchenchor, Pop-Chor oder Männergesangverein: Viele Chöre in Nordrhein-Westfalen haben Probleme, neue Mitglieder zu finden. Besonders Männer und junge Leute fehlen. Im Chorverband des Landes sind heute rund zwanzig Prozent weniger Sängerinnen und Sänger als vor zehn Jahren.

Einige Chöre haben deshalb neue Ideen. Der Chor „Klangfarben“ in Bielefeld probt zum Beispiel nicht mehr jede Woche, sondern nur einmal im Monat einen ganzen Samstag. „Für Berufstätige mit Familie ist das viel einfacher“, sagt Chorleiter Martin Kühn. Seitdem sind zwölf neue Mitglieder dazugekommen, darunter sieben Männer.

Andere Chöre singen inzwischen moderne Lieder statt alter Volkslieder oder treten in Kneipen statt in Kirchen auf. Der Chorverband bietet außerdem kostenlose Schnupperproben an, bei denen Interessierte ohne Anmeldung vorbeikommen können.

aus einer westfälischen Zeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein großes Fest für Chöre.', 'neue Lieder für Kirchenchöre.', 'Chöre, die Nachwuchs suchen.'], a: 2, why: 'Viele Chöre finden keine neuen Mitglieder.' },
        { q: 'Was hat der Chor „Klangfarben“ geändert?', o: ['Er trifft sich seltener, aber länger.', 'Er probt jetzt in einer Kneipe.', 'Er nimmt nur noch Männer auf.'], a: 0, why: 'Einmal im Monat einen ganzen Samstag statt jede Woche.' },
        { q: 'Was bietet der Chorverband an?', o: ['Unterricht im Singen für Männer.', 'Proben zum Kennenlernen ohne Kosten.', 'Geld für neue Chöre.'], a: 1, why: 'Kostenlose Schnupperproben.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen suchen ein neues Hobby.',
    example: { q: 'Frau Bauer möchte lernen, wie man Gitarre spielt.', a: 4 },
    ads: [
      'Gospelchor „Joyful Voices“\nWir suchen neue Stimmen! Probe montags 19:30 Uhr in der Lukaskirche. Kein Vorsingen.\nwww.joyfulvoices-muenster.de',
      'Tanzschule Rhythmus\nSalsa, Tango und Walzer für Paare und Singles. Neue Anfängerkurse ab März.\nwww.tanzschule-rhythmus.de',
      'Malkurs im Atelier\nAquarell für Anfänger: In sechs Abenden lernen Sie die wichtigsten Techniken. Material inklusive.\nTel. 0251 61 08 33',
      'Theatergruppe sucht Mitspieler\nWir spielen Komödien auf Plattdeutsch. Proben dienstags, Aufführung im Herbst.\ntheater-gievenbeck@web.de',
      'Musikschule Münster\nGitarrenunterricht für Erwachsene, einzeln oder in kleinen Gruppen. Leihinstrumente vorhanden.\nwww.musikschule-ms.de',
      'Fotoclub Linse\nGemeinsame Fototouren durch die Stadt und Bildbesprechung einmal im Monat.\nwww.fotoclub-linse.de',
      'Karaoke-Abend\nJeden Freitag ab 21 Uhr im „Kuhviertel“. Singen Sie Ihr Lieblingslied – Eintritt frei.\nwww.kuhviertel-bar.de',
      'Stimmbildung\nSie möchten Ihre Sprech- oder Singstimme verbessern? Einzelstunden bei einer Opernsängerin.\nTel. 0251 39 84 12',
      'Kochkurs „Aus aller Welt“\nJeden Monat ein anderes Land: Zusammen kochen und essen. Volkshochschule Münster.\nwww.vhs-muenster.de',
      'Laufkurs für Einsteiger\nIn 10 Wochen von 0 auf 5 Kilometer. Treffpunkt Aasee, zweimal pro Woche.\nwww.laufen-am-aasee.de',
    ],
    situations: [
      { q: 'Herr Schäfer singt gern in einer Gruppe und mag besonders Lieder aus Amerika.', a: 0, why: 'a) Gospelchor.' },
      { q: 'Sabine möchte mit Freunden in einer Bar zum Spaß singen, ohne vorher zu üben.', a: 6, why: 'g) Karaoke am Freitagabend.' },
      { q: 'Frau Kaya hält oft Vorträge und möchte, dass ihre Stimme kräftiger klingt.', a: 7, why: 'h) Stimmbildung, auch für die Sprechstimme.' },
      { q: 'Herr Lindner und seine Frau möchten zusammen tanzen lernen.', a: 1, why: 'b) Tanzschule.' },
      { q: 'Anna möchte gern auf einer Bühne stehen und eine Rolle spielen.', a: 3, why: 'd) Theatergruppe.' },
      { q: 'Jonas möchte lernen, wie man mit Pinsel und Farbe malt.', a: 2, why: 'c) Aquarell-Malkurs.' },
      { q: 'Herr Weber möchte in einer Gruppe Fußball spielen.', a: null, why: 'Keine Anzeige bietet Fußball an; der Laufkurs ist etwas anderes.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über die Frage, ob man für ein Hobby wie Singen oder Malen Talent braucht.',
    question: 'Glaubt die Person, dass man für ein Hobby kein besonderes Talent braucht?',
    example: { name: 'Gerda, 70, Münster', yes: true, text: 'Ich habe mit 65 angefangen zu malen. Meine Bilder sind nicht perfekt, aber ich habe so viel Freude daran. Das ist doch das Wichtigste.' },
    people: [
      { name: 'Florian, 28, Osnabrück', yes: false, why: 'Ohne Talent wird man schnell frustriert.', text: 'Ich habe drei Jahre Klavier gelernt und bin nie besser geworden. Irgendwann war ich nur noch frustriert. Ohne ein bisschen Talent macht ein Hobby keinen Spaß.' },
      { name: 'Melanie, 45, Münster', yes: true, why: 'Üben ist wichtiger als Talent.', text: 'Talent wird überschätzt. Wer regelmäßig übt, wird besser, egal wo er angefangen hat. Ich bin das beste Beispiel: Früher konnte ich kaum einen Ton halten, heute singe ich im Chor.' },
      { name: 'Carsten, 52, Greven', yes: false, why: 'In seiner Band braucht man Talent.', text: 'In unserer Band spielen wir auf Hochzeiten und Festen. Da muss jeder sein Instrument wirklich gut beherrschen. Ohne Talent geht das nicht.' },
      { name: 'Leyla, 24, Münster', yes: true, why: 'Gemeinsam etwas zu machen zählt.', text: 'Bei einem Hobby geht es doch nicht um Leistung. Ich spiele Volleyball nur zum Spaß, und die Hälfte unserer Mannschaft trifft den Ball kaum. Hauptsache, wir lachen zusammen.' },
      { name: 'Reinhard, 66, Telgte', yes: false, why: 'Talent zeigt, welches Hobby passt.', text: 'Jeder Mensch hat für irgendetwas Talent. Man sollte das Hobby wählen, für das man begabt ist. Dann hat man auch Erfolg und bleibt dabei.' },
      { name: 'Svenja, 33, Münster', yes: true, why: 'Ein Hobby ist zur Entspannung da.', text: 'In meinem Beruf muss ich jeden Tag Leistung bringen. In meiner Freizeit möchte ich einfach etwas machen, das mir guttut, ohne mich mit anderen zu vergleichen.' },
      { name: 'Paul, 19, Coesfeld', yes: false, why: 'Er möchte bei seinem Hobby gut sein.', text: 'Ich will bei allem, was ich mache, richtig gut sein. Deshalb habe ich mit dem Zeichnen wieder aufgehört. Ich war einfach nicht begabt genug.' },
    ],
  },
  rules: {
    context: 'Sie möchten in einem offenen Chor mitsingen und lesen die Informationen für neue Mitglieder.',
    text: `Offener Chor „Stimmenvielfalt“ – Informationen für Neue

Proben
Wir proben jeden zweiten Donnerstag von 19 bis 21 Uhr im Gemeindehaus St. Lamberti. In den Schulferien gibt es keine Proben.

Mitgliedsbeitrag
Die ersten drei Proben sind kostenlos. Danach zahlen Mitglieder 8 Euro im Monat. Schülerinnen, Schüler und Studierende zahlen die Hälfte. Wer gerade wenig Geld hat, spricht bitte mit der Chorleitung.

Noten und Texte
Notenkenntnisse sind nicht nötig. Die Texte bekommen Sie bei der Probe auf Papier. Aufnahmen zum Üben zu Hause schicken wir Ihnen per E-Mail.

Konzerte
Zweimal im Jahr geben wir ein Konzert. Wer mitsingen möchte, sollte mindestens bei den letzten vier Proben vor dem Konzert dabei sein.`,
    items: [
      { q: 'Wann fallen die Proben aus?', o: ['Wenn Schulferien sind.', 'Am Donnerstag nach einem Konzert.', 'Im Winter.'], a: 0, why: 'In den Schulferien gibt es keine Proben.' },
      { q: 'Wie viel bezahlt eine Studentin im Monat?', o: ['Nichts.', '8 Euro.', '4 Euro.'], a: 2, why: 'Studierende zahlen die Hälfte von 8 Euro.' },
      { q: 'Wie bekommt man Material zum Üben zu Hause?', o: ['Man kauft eine CD.', 'Man bekommt es elektronisch.', 'Man nimmt die Probe selbst auf.'], a: 1, why: 'Aufnahmen werden per E-Mail geschickt.' },
      { q: 'Wer darf beim Konzert mitsingen?', o: ['Nur wer vorher regelmäßig geprobt hat.', 'Nur Mitglieder, die Noten lesen können.', 'Jeder, der Lust hat.'], a: 0, why: 'Man sollte bei den letzten vier Proben dabei sein.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Lukas, hier ist Annette vom Chor. Ich wollte dir nur sagen, dass die Probe am Donnerstag ausnahmsweise nicht im Gemeindehaus ist, sondern in der Aula der Gesamtschule. Dort haben wir einen Flügel, und wir üben schon einmal mit Klavierbegleitung für das Sommerkonzert. Bring bitte auch deine Kollegen mit!',
      tf: { q: 'Die nächste Probe ist an einem anderen Ort.', ok: true, why: 'In der Aula der Gesamtschule.' },
      mc: { q: 'Warum wird dort geprobt?', o: ['Weil das Gemeindehaus renoviert wird.', 'Weil es dort ein Instrument gibt.', 'Weil mehr Leute kommen.'], a: 1, why: 'Dort gibt es einen Flügel.' },
    },
    {
      audio: 'Liebe Konzertbesucher, das Konzert des Jugendchors beginnt wegen eines technischen Problems mit der Beleuchtung etwa zwanzig Minuten später. Wir bitten um Ihr Verständnis. Im Foyer bieten wir Ihnen in der Zwischenzeit ein Getränk kostenlos an.',
      tf: { q: 'Das Konzert fällt heute aus.', ok: false, why: 'Es beginnt etwa zwanzig Minuten später.' },
      mc: { q: 'Was bekommen die Besucher?', o: ['Ihr Geld zurück.', 'Eine Karte für ein anderes Konzert.', 'Ein Getränk, ohne zu bezahlen.'], a: 2, why: 'Im Foyer ein Getränk kostenlos.' },
    },
    {
      audio: 'Und jetzt noch ein Veranstaltungstipp für Samstag: Auf dem Prinzipalmarkt findet von 14 bis 18 Uhr der „Tag der Chöre“ statt. Zwanzig Chöre aus Münster und Umgebung singen auf drei Bühnen. Um 17 Uhr dürfen alle Zuschauer beim großen Mitsingkonzert mitmachen. Die Texte werden auf einer Leinwand gezeigt.',
      tf: { q: 'Beim Tag der Chöre singen nur Chöre aus Münster.', ok: false, why: 'Auch aus der Umgebung.' },
      mc: { q: 'Was passiert um 17 Uhr?', o: ['Das Publikum singt mit.', 'Der beste Chor bekommt einen Preis.', 'Die Veranstaltung ist zu Ende.'], a: 0, why: 'Alle Zuschauer dürfen beim Mitsingkonzert mitmachen.' },
    },
    {
      audio: 'Hey Lukas, hier ist Ben. Du, ich habe heute mit Annette gesprochen. Sie sucht noch jemanden, der beim Sommerkonzert die Stühle organisiert und die Besucher begrüßt. Ich habe an dich gedacht, weil du ja nicht so gern auf der Bühne stehst. Dann bist du trotzdem dabei. Was meinst du?',
      tf: { q: 'Ben schlägt Lukas vor, beim Konzert allein zu singen.', ok: false, why: 'Er schlägt vor, dass Lukas Stühle organisiert und Gäste begrüßt.' },
      mc: { q: 'Warum denkt Ben an Lukas?', o: ['Weil Lukas gut organisieren kann.', 'Weil Lukas nicht gern vor Publikum singt.', 'Weil Lukas Annette gut kennt.'], a: 1, why: 'Lukas steht nicht so gern auf der Bühne.' },
    },
    {
      audio: 'Hier ist Radio Münsterland mit einem Gewinnspiel: Wir verlosen zwei Karten für das Konzert der Wiener Sängerknaben am 3. Mai in der Halle Münsterland. Rufen Sie jetzt an und sagen Sie uns, wie viele Mitglieder der Chor ungefähr hat. Die Lösung finden Sie auf unserer Internetseite.',
      tf: { q: 'Man kann Karten für ein Konzert gewinnen.', ok: true, why: 'Es werden zwei Karten verlost.' },
      mc: { q: 'Was muss man tun?', o: ['Ein Lied singen.', 'Eine Frage richtig beantworten.', 'Eine E-Mail schreiben.'], a: 1, why: 'Sagen, wie viele Mitglieder der Chor hat.' },
    },
  ],
  guide: {
    context: 'Sie besuchen einen Tag der offenen Tür in einer Musikschule.',
    audio: 'Herzlich willkommen in der Musikschule Münster! Ich bin Frank Lohmann, der Leiter der Schule. Viele denken, Musikschulen sind nur für Kinder. Das stimmt nicht: Fast ein Drittel unserer Schülerinnen und Schüler ist über 18, unser ältester Schüler ist 84. Heute können Sie in allen Räumen Instrumente ausprobieren. Im Erdgeschoss finden Sie Klavier und Gitarre, im ersten Stock Geigen und Blasinstrumente. Das Schlagzeug ist im Keller, damit es die anderen nicht stört. Wenn Ihnen ein Instrument gefällt, können Sie sich gleich für eine kostenlose Probestunde anmelden. Danach entscheiden Sie, ob Sie Einzelunterricht oder Gruppenunterricht möchten. Gruppenunterricht ist günstiger und macht vielen Erwachsenen mehr Spaß. Ein eigenes Instrument müssen Sie am Anfang nicht kaufen. Bei uns können Sie für zwölf Euro im Monat eines leihen. Um 16 Uhr spielt unser Lehrerorchester im großen Saal. Und im Café gibt es Kuchen, gebacken von unseren Schülerinnen und Schülern.',
    items: [
      { q: 'Was sagt Herr Lohmann über die Schüler der Musikschule?', o: ['Es sind nur Kinder.', 'Viele sind Erwachsene.', 'Die meisten sind über 80.'], a: 1, why: 'Fast ein Drittel ist über 18.' },
      { q: 'Wo kann man Schlagzeug spielen?', o: ['Im Keller.', 'Im Erdgeschoss.', 'Im ersten Stock.'], a: 0, why: 'Das Schlagzeug ist im Keller.' },
      { q: 'Was kann man heute machen, wenn einem ein Instrument gefällt?', o: ['Es sofort kaufen.', 'Einen Kurs bezahlen.', 'Eine Unterrichtsstunde ohne Kosten buchen.'], a: 2, why: 'Eine kostenlose Probestunde.' },
      { q: 'Was gilt für den Unterricht in der Gruppe?', o: ['Er kostet weniger.', 'Er ist nur für Kinder.', 'Er findet nur am Wochenende statt.'], a: 0, why: 'Gruppenunterricht ist günstiger.' },
      { q: 'Was passiert um 16 Uhr?', o: ['Es gibt Kuchen.', 'Die Lehrer machen Musik.', 'Die Schule schließt.'], a: 1, why: 'Das Lehrerorchester spielt.' },
    ],
  },
  chat: {
    context: 'Sie sind in einem Büro und hören, wie sich zwei Kollegen in der Kaffeeküche unterhalten.',
    audio: 'Lukas: Morgen, Ines! Hast du einen Moment? Ines: Klar, ich mache mir gerade einen Tee. Was gibt es? Lukas: Ich singe seit ein paar Wochen in einem Chor. Ines: Du? Das hätte ich nie gedacht! Lukas: Ich auch nicht. Aber es macht unglaublich Spaß. Und ich wollte fragen, ob du nicht Lust hast, mal mitzukommen. Ines: Ich weiß nicht. Ich habe früher im Schulchor gesungen, aber das ist zwanzig Jahre her. Lukas: Das ist doch super! Dann kannst du sicher mehr als ich. Ich kann nicht mal Noten lesen. Ines: Wann probt ihr denn? Lukas: Jeden zweiten Donnerstag um sieben. Ines: Donnerstags habe ich eigentlich Yoga. Aber das ist jede Woche, da könnte ich vielleicht mal eine Stunde ausfallen lassen. Lukas: Probier es einfach aus. Die ersten drei Proben kosten nichts. Ines: Und was singt ihr so? Lukas: Alles Mögliche, Pop, alte Schlager, auch ein Lied auf Spanisch. Ines: Spanisch? Das gefällt mir. Okay, ich komme nächste Woche mit. Fragst du Thomas auch? Lukas: Habe ich schon. Er hat leider keine Zeit, er hat gerade ein Baby bekommen.',
    items: [
      { q: 'Ines ist überrascht, dass Lukas in einem Chor singt.', ok: true, why: '„Das hätte ich nie gedacht!“' },
      { q: 'Ines hat noch nie in einem Chor gesungen.', ok: false, why: 'Sie hat früher im Schulchor gesungen.' },
      { q: 'Lukas glaubt, dass Ines mehr Erfahrung hat als er.', ok: true, why: '„Dann kannst du sicher mehr als ich.“' },
      { q: 'Ines macht am Donnerstag regelmäßig Sport.', ok: true, why: 'Donnerstags hat sie Yoga.' },
      { q: 'Am Anfang muss man für die Proben bezahlen.', ok: false, why: 'Die ersten drei Proben kosten nichts.' },
      { q: 'Der Chor singt nur deutsche Lieder.', ok: false, why: 'Auch ein Lied auf Spanisch.' },
      { q: 'Thomas kommt auch mit zur Probe.', ok: false, why: 'Er hat keine Zeit, weil er ein Baby bekommen hat.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Freizeit“ diskutiert mit der Chorleiterin Annette Wolff und dem Sportlehrer Markus Brenner zum Thema „Muss man für ein Hobby besonders begabt sein?“.',
    example: { q: 'Viele Erwachsene fangen kein neues Hobby an, weil sie Angst haben, nicht gut genug zu sein.', who: 0 },
    speakers: ['Moderatorin', 'Frau Wolff', 'Herr Brenner'],
    audio: 'Moderatorin: Herzlich willkommen bei „Freizeit“. Viele Erwachsene trauen sich nicht, ein neues Hobby anzufangen, weil sie glauben, sie sind nicht gut genug. Muss man für ein Hobby wirklich begabt sein? Bei mir sind Annette Wolff, sie leitet einen offenen Chor in Münster, und Markus Brenner, Sportlehrer und Trainer im Handballverein. Frau Wolff, wer kommt zu Ihnen? Frau Wolff: Ganz unterschiedliche Leute. Viele sagen beim ersten Mal: Ich kann eigentlich gar nicht singen. Nach ein paar Wochen merken sie, dass es doch geht. Die Stimme ist wie ein Muskel, man kann sie trainieren. Herr Brenner: Im Sport ist das ähnlich. Natürlich gibt es Kinder, die besonders schnell oder geschickt sind. Aber im Freizeitsport ist das nicht entscheidend. Wichtiger ist, dass man regelmäßig kommt. Moderatorin: Ein Hörer hat uns geschrieben, dass er sich in einer Gruppe schämt, weil die anderen besser sind. Frau Wolff: Das verstehe ich gut. Deshalb gibt es bei uns kein Vorsingen, und niemand muss allein singen. Herr Brenner: Bei uns im Verein haben wir extra eine Gruppe für Anfänger über 40 gegründet. Da sind alle auf dem gleichen Niveau. Moderatorin: Gibt es auch Probleme, wenn sehr unterschiedliche Menschen zusammen sind? Herr Brenner: Ja, manchmal wollen die Besseren gewinnen und die anderen nur Spaß haben. Das kann Streit geben. Frau Wolff: Im Chor ist das einfacher, weil alle zusammen ein Ziel haben: das Konzert. Moderatorin: Vielen Dank Ihnen beiden. Wenn Sie selbst ein neues Hobby suchen: Auf unserer Internetseite gibt es eine Liste mit offenen Gruppen in der Region.',
    items: [
      { q: 'Die Stimme kann man wie einen Teil des Körpers trainieren.', who: 1 },
      { q: 'Für Sport als Hobby ist Talent nicht das Wichtigste.', who: 2 },
      { q: 'Ein Zuhörer fühlt sich in einer Gruppe nicht wohl.', who: 0 },
      { q: 'Neue Mitglieder müssen nicht vor anderen allein zeigen, was sie können.', who: 1 },
      { q: 'Für ältere Anfänger gibt es ein eigenes Angebot.', who: 2 },
      { q: 'Unterschiedliche Ziele in einer Gruppe können zu Problemen führen.', who: 2 },
      { q: 'Ein gemeinsames Ziel macht die Arbeit in der Gruppe leichter.', who: 1 },
      { q: 'Im Internet findet man Gruppen für neue Hobbys.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben ein neues Hobby angefangen. Ihre Freundin Julia wohnt in einer anderen Stadt und weiß noch nichts davon. Schreiben Sie Julia eine E-Mail.',
      points: ['Beschreiben Sie: Was für ein Hobby ist das?', 'Begründen Sie: Warum macht es Ihnen Spaß?', 'Fragen Sie Julia nach ihren Hobbys.'],
      words: 80,
      model: 'Liebe Julia,\n\nstell dir vor, ich habe ein neues Hobby: Seit einem Monat spiele ich Theater! Eine Kollegin hat mich zu ihrer Theatergruppe mitgenommen. Wir proben jeden Dienstag und spielen im Herbst eine Komödie. Am Anfang war ich sehr nervös, aber die Gruppe ist total nett. Es macht mir Spaß, weil ich beim Spielen den Stress von der Arbeit vergesse. Außerdem lerne ich viele neue deutsche Wörter. Und du? Machst du noch Yoga, oder hast du etwas Neues angefangen?\n\nLiebe Grüße\nElena',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Online-Forum diskutieren Leute über das Thema „Hobbys für Erwachsene“. Sie lesen den Beitrag von Michael: „Mit 40 ist es zu spät, um ein Instrument zu lernen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Michaels Meinung.', 'Nennen Sie Gründe für Ihre Meinung.', 'Geben Sie ein Beispiel.'],
      words: 80,
      model: 'Hallo Michael,\n\nich glaube nicht, dass es zu spät ist. Natürlich lernen Kinder schneller. Aber Erwachsene können oft besser planen und üben regelmäßiger. Außerdem muss man ja nicht Profi werden, Hauptsache, es macht Spaß. Mein Onkel hat mit 52 angefangen, Saxofon zu spielen. Heute spielt er in einer kleinen Band und ist sehr glücklich. Ich würde dir raten: Probier es einfach aus, zum Beispiel mit einer Probestunde in einer Musikschule.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie haben sich für eine kostenlose Probestunde in der Musikschule angemeldet. Sie haben an diesem Tag einen wichtigen Termin bei der Arbeit. Schreiben Sie an Herrn Lohmann.',
      points: ['Sagen Sie die Probestunde höflich ab.', 'Bitten Sie um einen neuen Termin.'],
      words: 40,
      model: 'Sehr geehrter Herr Lohmann,\n\nleider kann ich am Mittwoch nicht zur Probestunde für Gitarre kommen, weil ich einen wichtigen Termin bei der Arbeit habe. Wäre auch ein Termin in der nächsten Woche möglich?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie singen in einem Chor und möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine offene Probe für neue Leute planen.',
    points: ['Wann und wo?', 'Wie machen wir Werbung?', 'Welche Lieder singen wir?', 'Wer begrüßt die neuen Leute?', 'Was machen wir nach der Probe?'],
    topics: ['Muss man für ein Hobby besonders begabt sein?', 'Sollte jedes Kind ein Musikinstrument lernen?'],
    partner: 'Ich spreche über die Frage, ob jedes Kind ein Instrument lernen sollte. Ich habe als Kind Flöte gelernt, aber ich mochte es nicht. In Venezuela, wo ich herkomme, gibt es ein großes Programm, bei dem viele Kinder im Orchester spielen. Ein Vorteil ist, dass Kinder Geduld lernen. Ein Nachteil ist, dass Unterricht teuer sein kann. Ich finde, jedes Kind sollte es probieren dürfen, aber nicht müssen. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Welches Hobby würden Sie gern noch lernen?“',
    model: 'Ich spreche heute über die Frage, ob man für ein Hobby besonders begabt sein muss. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich male seit zwei Jahren, obwohl ich in der Schule in Kunst immer schlecht war. In der Ukraine, wo ich herkomme, gehen viele Kinder nur in Kurse, wenn sie Talent haben. Ein Vorteil von Talent ist, dass man schneller Erfolg hat. Ein Nachteil ist, dass viele Menschen ohne Talent gar nicht erst anfangen. Ich finde, Freude ist wichtiger als Talent. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob jedes Kind ein Instrument lernen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Ich habe nie ein Instrument gelernt und finde das heute schade. In Japan lernen alle Kinder in der Schule ein Instrument, zum Beispiel Flöte. Ein Vorteil ist, dass Musik das Lernen unterstützt. Ein Nachteil ist, dass nicht alle Kinder Lust haben. Ich bin dafür. Danke.',
  },
});
