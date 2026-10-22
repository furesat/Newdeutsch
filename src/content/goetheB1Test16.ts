import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 16 (topic and blog idea from Codex's case 16; fictional people and places). */
export const B1_TEST_16 = buildB1({
  number: 16,
  title: 'Vorlesen für Kinder',
  photo: { cell: 15, alt: 'Eine Frau liest Kindern aus einem Bilderbuch vor' },
  blog: {
    text: `Zeyneps Notizen – Familienleben in Augsburg

Samstag, 8. Februar

Vor ein paar Wochen saß meine Nichte Elif bei mir auf dem Sofa, mit ihrem Lieblingsbuch über einen kleinen Bären. Lesen kann sie noch nicht, sie ist erst vier. Trotzdem hat sie mir die ganze Geschichte erzählt, Bild für Bild. Ich habe zugehört, Fragen gestellt, und am Ende haben wir die Geschichte zusammen auf Deutsch und auf Türkisch erzählt. Wir hatten beide unglaublich viel Spaß.

Da kam mir eine Idee. Viele Familien in meinem Stadtteil sprechen zu Hause eine andere Sprache als Deutsch, und nicht alle Eltern trauen sich, auf Deutsch vorzulesen. Ich bin also in die Stadtbibliothek gegangen und habe gefragt, ob man dort Vorlesetreffen für Familien machen könnte. Die Mitarbeiterin war sofort begeistert und hat uns einen Raum mit Kissen und Teppich gegeben.

Jetzt treffen wir uns jeden zweiten Sonntag. Die Kinder suchen aus einem Korb mit fünf Büchern eines aus. Länger als eine halbe Stunde lese ich nie, denn danach können die Kleinen nicht mehr ruhig sitzen. Die Eltern bleiben die ganze Zeit dabei, und viele lesen inzwischen selbst mit.

Mein nächstes Ziel: Bücher in zwei Sprachen. Die Bibliothek will dafür extra Geld beantragen.

Eure Zeynep`,
    example: { q: 'Elif ist die Tochter von Zeyneps Schwester oder Bruder.', a: 'Richtig' },
    items: [
      { q: 'Elif hat Zeynep aus einem Buch vorgelesen.', ok: false, why: 'Sie kann noch nicht lesen, sie hat die Geschichte zu den Bildern erzählt.' },
      { q: 'Zeynep und Elif haben die Geschichte in zwei Sprachen erzählt.', ok: true, why: 'Auf Deutsch und auf Türkisch.' },
      { q: 'Die Bibliothek hat Zeynep einen Platz für die Treffen gegeben.', ok: true, why: 'Einen Raum mit Kissen und Teppich.' },
      { q: 'Die Kinder hören bei jedem Treffen dasselbe Buch.', ok: false, why: 'Sie suchen eines aus einem Korb mit fünf Büchern aus.' },
      { q: 'Eine Vorlesestunde dauert ungefähr eine Stunde.', ok: false, why: 'Zeynep liest nie länger als eine halbe Stunde.' },
      { q: 'Während des Treffens sind die Eltern im Raum.', ok: true, why: 'Die Eltern bleiben die ganze Zeit dabei.' },
    ],
  },
  articles: [
    {
      text: `Jedes dritte Kind bekommt nie eine Geschichte vorgelesen

Das ist das Ergebnis einer neuen Studie der Stiftung Lesen. Für die Untersuchung wurden über 800 Eltern von Kindern zwischen zwei und acht Jahren befragt. In vielen Familien fehlt nach eigenen Angaben einfach die Zeit. Andere Eltern sagten, sie würden lieber Hörbücher oder Videos benutzen.

Dabei zeigt die Forschung schon lange, wie wichtig das Vorlesen ist. Kinder, denen regelmäßig vorgelesen wird, kennen mehr Wörter, können sich besser konzentrieren und haben später in der Schule weniger Probleme. „Es kommt nicht darauf an, wie lange man liest“, sagt die Pädagogin Dr. Sabine Hartl. „Schon zehn Minuten am Abend machen einen großen Unterschied.“

Auch die Sprache spielt keine Rolle. Eltern, die besser Türkisch, Arabisch oder Polnisch sprechen, sollten in dieser Sprache vorlesen. Wichtig ist nur, dass das Kind Freude an Geschichten bekommt.

aus einer deutschen Wochenzeitung`,
      example: { q: 'Für die Studie wurden …', a: 'mehr als 800 Mütter und Väter befragt.' },
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['viele Eltern ihren Kindern nicht vorlesen.', 'Kinder heute mehr Videos sehen als früher.', 'Bücher für Kinder teurer werden.'], a: 0, why: 'Jedes dritte Kind bekommt nie etwas vorgelesen.' },
        { q: 'Was sagt Dr. Hartl?', o: ['Man sollte mindestens eine Stunde lesen.', 'Auch wenig Zeit zum Vorlesen hilft schon.', 'Vorlesen ist nur am Abend sinnvoll.'], a: 1, why: 'Schon zehn Minuten machen einen großen Unterschied.' },
        { q: 'Was wird Eltern mit einer anderen Muttersprache geraten?', o: ['Nur auf Deutsch vorzulesen.', 'Lieber Hörbücher zu benutzen.', 'In ihrer eigenen Sprache vorzulesen.'], a: 2, why: 'Sie sollten in der Sprache vorlesen, die sie besser sprechen.' },
      ],
    },
    {
      text: `Großeltern auf Zeit

In Augsburg gibt es seit fünf Jahren das Projekt „Lesepaten“. Ältere Menschen, die gern lesen, besuchen einmal in der Woche einen Kindergarten oder eine Grundschule und lesen dort kleinen Gruppen vor. Heute machen über 120 Frauen und Männer mit, die meisten sind über 65.

Eine von ihnen ist die frühere Krankenschwester Renate Hofbauer. „Meine eigenen Enkel wohnen in Hamburg, ich sehe sie nur zweimal im Jahr“, erzählt sie. „Hier habe ich jede Woche zwanzig Enkel.“ Die Kinder freuen sich auf sie, und manche bringen inzwischen ihre eigenen Lieblingsbücher mit.

Bevor die Lesepaten beginnen, besuchen sie einen kurzen Kurs. Dort lernen sie zum Beispiel, wie man mit der Stimme spielt und wie man unruhige Kinder wieder für eine Geschichte interessiert. Das Projekt sucht dringend neue Freiwillige, besonders Männer.

aus einer bayerischen Tageszeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein Projekt, bei dem Senioren Kindern vorlesen.', 'einen neuen Kindergarten in Augsburg.', 'Großeltern, die in Hamburg wohnen.'], a: 0, why: 'Ältere Menschen lesen in Kindergärten und Schulen vor.' },
        { q: 'Warum macht Frau Hofbauer mit?', o: ['Sie war früher Lehrerin.', 'Sie braucht etwas Geld.', 'Sie sieht ihre eigenen Enkel nur selten.'], a: 2, why: 'Ihre Enkel wohnen weit weg.' },
        { q: 'Was lernen die Lesepaten im Kurs?', o: ['Wie man Bücher für Kinder schreibt.', 'Wie man spannend vorliest.', 'Wie man Kinder in der Schule unterrichtet.'], a: 1, why: 'Mit der Stimme spielen und unruhige Kinder interessieren.' },
      ],
    },
  ],
  ads: {
    context: 'Bekannte von Ihnen suchen Angebote für Kinder und Familien.',
    example: { q: 'Familie Huber möchte am Wochenende mit den Kindern ins Theater gehen.', a: 3 },
    ads: [
      'Babyschwimmen\nFür Babys ab 3 Monaten mit Mama oder Papa. Warmes Wasser, kleine Gruppen. Donnerstags vormittags.\nwww.familienbad-augsburg.de',
      'Hausaufgabenhilfe\nStudierende helfen Kindern der 1. bis 6. Klasse bei den Hausaufgaben. Mo–Do 14–16 Uhr, 5 Euro pro Stunde.\nTel. 0821 45 12 90',
      'Kinderbuchladen „Kleiner Bär“\nBilderbücher in über 20 Sprachen, auch zweisprachig. Jeden Mittwoch Vorlesestunde.\nwww.kleiner-baer-buch.de',
      'Puppentheater am Dom\nSamstag und Sonntag 15 Uhr: „Der Räuber Hotzenplotz“. Für Kinder ab 4.\nwww.puppentheater-augsburg.de',
      'Musikgarten\nSingen, tanzen, Instrumente ausprobieren: Musikkurs für Kinder von 1 bis 3 Jahren mit Begleitung.\nwww.musikschule-augsburg.de',
      'Babysitter gesucht?\nUnsere Babysitter haben einen Erste-Hilfe-Kurs gemacht und sind geprüft. Auch abends und am Wochenende.\nwww.babysitter-service-schwaben.de',
      'Kinderturnen im Verein\nFür Kinder von 4 bis 6 Jahren: Klettern, Springen, Balancieren. Dienstags 16 Uhr.\nwww.tsv-augsburg-ost.de',
      'Familienzentrum Oberhausen\nBeratung für Eltern in Deutsch, Türkisch und Arabisch. Ohne Termin, kostenlos.\nTel. 0821 32 40 17',
      'Kinderflohmarkt\nKleidung, Spielzeug und Bücher für Kinder – günstig kaufen und verkaufen. Sonntag in der Stadthalle.\nwww.flohmarkt-augsburg.de',
      'Schreibwerkstatt für Kids\nKinder von 9 bis 12 schreiben eigene Geschichten und machen daraus ein kleines Buch. In den Ferien.\nwww.vhs-augsburg.de',
    ],
    situations: [
      { q: 'Herr Demir möchte seinem Sohn Bücher auf Deutsch und Türkisch kaufen.', a: 2, why: 'c) Kinderbuchladen mit zweisprachigen Büchern.' },
      { q: 'Lisa ist 10 und erfindet gern Geschichten. Sie möchte lernen, besser zu schreiben.', a: 9, why: 'j) Schreibwerkstatt für 9- bis 12-Jährige.' },
      { q: 'Frau Novak hat Fragen zur Erziehung und möchte jemanden um Rat fragen.', a: 7, why: 'h) Beratung für Eltern im Familienzentrum.' },
      { q: 'Familie Berger sucht eine Frau, die bei ihnen wohnt und jeden Tag auf die Kinder aufpasst.', a: null, why: 'Die Babysitter kommen nur stundenweise; niemand bietet eine Betreuerin an, die bei der Familie wohnt.' },
      { q: 'Ahmed geht in die 3. Klasse und braucht nach der Schule Hilfe beim Lernen.', a: 1, why: 'b) Hausaufgabenhilfe.' },
      { q: 'Frau Schmid möchte die Kleidung, die ihrer Tochter zu klein ist, verkaufen.', a: 8, why: 'i) Kinderflohmarkt.' },
      { q: 'Tobias ist fünf und hat sehr viel Energie. Seine Eltern suchen ein Sportangebot.', a: 6, why: 'g) Kinderturnen für 4- bis 6-Jährige.' },
    ],
  },
  opinions: {
    context: 'In einer Elternzeitschrift lesen Sie Kommentare zu einem Artikel über die Frage, ob Kinder unter sechs Jahren ein Tablet benutzen sollten.',
    question: 'Ist die Person dafür, dass kleine Kinder ein Tablet benutzen?',
    example: { name: 'Sophie, 33, Augsburg', yes: false, text: 'Meine Tochter ist vier und hat noch nie ein Tablet in der Hand gehabt. Sie malt, spielt draußen und schaut Bücher an. Das reicht völlig.' },
    people: [
      { name: 'Markus, 39, Friedberg', yes: true, why: 'Es gibt gute Lern-Apps.', text: 'Es gibt wirklich gute Apps, mit denen Kinder Buchstaben und Zahlen lernen. Mein Sohn hat so mit fünf schon seinen Namen schreiben gelernt. Ich sehe da kein Problem.' },
      { name: 'Ayşe, 29, Augsburg', yes: true, why: 'Es hilft, mit der Familie im Ausland zu sprechen.', text: 'Meine Eltern leben in der Türkei. Mit dem Tablet kann meine Tochter jeden Abend mit Oma und Opa sprechen und sie dabei sehen. Das ist für uns sehr wertvoll.' },
      { name: 'Gabriele, 61, Königsbrunn', yes: false, why: 'Kinder bewegen sich sonst zu wenig.', text: 'Als Erzieherin sehe ich jeden Tag Kinder, die nicht mehr richtig klettern oder springen können. Kleine Kinder müssen sich bewegen, nicht auf einen Bildschirm schauen.' },
      { name: 'Jan, 35, Augsburg', yes: true, why: 'Mit klaren Regeln ist es in Ordnung.', text: 'Bei uns gibt es klare Regeln: zwanzig Minuten am Tag, nur zusammen mit einem Erwachsenen. So funktioniert es gut, und die Kinder lernen den Umgang mit der Technik.' },
      { name: 'Petra, 44, Gersthofen', yes: false, why: 'Kinder werden unruhig und können schlechter schlafen.', text: 'Wir haben es probiert und schnell wieder aufgehört. Nach dem Tablet war unser Sohn immer unruhig und konnte abends nicht einschlafen.' },
      { name: 'Ole, 31, Augsburg', yes: false, why: 'Er liest lieber mit seinen Kindern.', text: 'Ein Buch kann man zusammen anschauen, man kann darüber reden und lachen. Ein Tablet macht jeder für sich allein. Für Kinder unter sechs ist das nichts.' },
      { name: 'Derya, 37, Neusäß', yes: true, why: 'Es ist manchmal eine praktische Hilfe.', text: 'Ehrlich gesagt bin ich froh, dass es Tablets gibt. Bei einer langen Autofahrt oder beim Arzt im Wartezimmer hilft es, wenn mein Sohn kurz einen Film anschauen kann.' },
    ],
  },
  rules: {
    context: 'Sie möchten mit Ihrem Kind zu einem Vorlesenachmittag in der Stadtbibliothek gehen und lesen die Informationen.',
    text: `Stadtbibliothek Augsburg – Vorlesenachmittage für Familien

Für wen?
Die Vorlesenachmittage sind für Kinder von drei bis sieben Jahren. Kinder kommen bitte immer mit einem Erwachsenen. Geschwister, die jünger sind, können gern mitkommen.

Anmeldung
Eine Anmeldung ist nicht nötig. Weil der Raum nur für 25 Personen Platz hat, empfehlen wir, etwa zehn Minuten vor Beginn zu kommen.

Ablauf
Wir lesen zwei kurze Bücher vor, danach basteln oder malen die Kinder etwas zur Geschichte. Insgesamt dauert ein Nachmittag eine Stunde. Einmal im Monat lesen wir auf Deutsch und Türkisch.

Mitbringen
Bitte bringen Sie keine Getränke oder Snacks in den Leseraum. Papier und Farben stellt die Bibliothek. Wer möchte, kann im Anschluss mit dem eigenen Ausweis Bücher ausleihen.`,
    items: [
      { q: 'Wer darf zum Vorlesenachmittag kommen?', o: ['Nur Kinder ab drei Jahren.', 'Kinder ab acht Jahren ohne Eltern.', 'Kinder zusammen mit Erwachsenen.'], a: 2, why: 'Kinder kommen mit einem Erwachsenen; jüngere Geschwister auch.' },
      { q: 'Warum sollte man früher kommen?', o: ['Weil die Plätze begrenzt sind.', 'Weil man sich anmelden muss.', 'Weil vorher gebastelt wird.'], a: 0, why: 'Der Raum hat nur Platz für 25 Personen.' },
      { q: 'Was machen die Kinder nach dem Vorlesen?', o: ['Sie singen Lieder.', 'Sie machen etwas Kreatives.', 'Sie leihen Bücher aus.'], a: 1, why: 'Sie basteln oder malen etwas zur Geschichte.' },
      { q: 'Was sollen die Familien nicht mitnehmen?', o: ['Etwas zu essen.', 'Einen Ausweis.', 'Kleine Geschwister.'], a: 0, why: 'Keine Getränke oder Snacks in den Leseraum.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Zeynep, hier ist Frau Brunner von der Stadtbibliothek. Ich habe eine gute Nachricht: Die Stadt hat unseren Antrag angenommen. Wir bekommen 800 Euro für Bücher in zwei Sprachen. Können Sie mir bis Freitag eine Liste schicken, welche Bücher wir bestellen sollen? Vielen Dank und bis bald!',
      tf: { q: 'Die Bibliothek bekommt Geld für neue Bücher.', ok: true, why: '800 Euro für Bücher in zwei Sprachen.' },
      mc: { q: 'Was soll Zeynep machen?', o: ['Die Bücher selbst kaufen.', 'Einen Antrag schreiben.', 'Vorschläge für Bücher schicken.'], a: 2, why: 'Eine Liste mit Büchern bis Freitag.' },
    },
    {
      audio: 'Liebe Eltern, am kommenden Montag bleibt der Kindergarten Sonnenschein wegen einer Fortbildung des Teams geschlossen. Für Kinder, deren Eltern arbeiten müssen, gibt es eine Notbetreuung im Kindergarten Regenbogen in der Bahnhofstraße. Bitte melden Sie Ihr Kind dafür bis Donnerstag an.',
      tf: { q: 'Am Montag können alle Kinder in ihren normalen Kindergarten gehen.', ok: false, why: 'Der Kindergarten Sonnenschein ist geschlossen.' },
      mc: { q: 'Was müssen Eltern tun, die Betreuung brauchen?', o: ['Ihr Kind rechtzeitig anmelden.', 'Mit dem Team sprechen.', 'Am Montag früher kommen.'], a: 0, why: 'Bis Donnerstag anmelden.' },
    },
    {
      audio: 'Und hier ein Tipp für Familien: Am Sonntag ist im Botanischen Garten Familientag. Von 10 bis 16 Uhr gibt es eine Schatzsuche, Märchen unter den Bäumen und ein Puppentheater. Kinder bis 14 Jahre haben freien Eintritt, Erwachsene zahlen die Hälfte. Bei Regen findet das Programm im Gewächshaus statt.',
      tf: { q: 'Bei schlechtem Wetter fällt der Familientag aus.', ok: false, why: 'Das Programm findet dann im Gewächshaus statt.' },
      mc: { q: 'Was müssen Erwachsene bezahlen?', o: ['Nichts.', 'Den halben Preis.', 'Den normalen Preis.'], a: 1, why: 'Erwachsene zahlen die Hälfte.' },
    },
    {
      audio: 'Hi Zeynep, hier ist Mehmet, Elifs Papa. Elif spricht seit Tagen nur noch von deinem Vorlesetreffen. Sie fragt, ob sie nächstes Mal ihr eigenes Buch mitbringen darf, das über den kleinen Bären. Und noch was: Meine Kollegin hat auch zwei Kinder und würde gern kommen. Ist das okay? Ruf mich kurz zurück.',
      tf: { q: 'Elif hat das letzte Vorlesetreffen nicht gefallen.', ok: false, why: 'Sie spricht seit Tagen nur noch davon.' },
      mc: { q: 'Was möchte Mehmet wissen?', o: ['Wann das nächste Treffen ist.', 'Ob noch mehr Kinder mitkommen dürfen.', 'Wo die Bibliothek ist.'], a: 1, why: 'Ob seine Kollegin mit ihren Kindern kommen kann.' },
    },
    {
      audio: 'Achtung, eine Durchsage für unsere jungen Besucher und ihre Eltern: Die Kinderbuchabteilung im ersten Stock schließt heute schon um 17 Uhr, weil wir neue Regale aufbauen. Bücher können Sie bis 19 Uhr unten an der Ausleihe abgeben. Ab morgen erwartet euch eine neue Leseecke mit Zelt!',
      tf: { q: 'Heute kann man nach 17 Uhr keine Bücher mehr zurückbringen.', ok: false, why: 'Bis 19 Uhr unten an der Ausleihe.' },
      mc: { q: 'Was gibt es ab morgen?', o: ['Neue Öffnungszeiten.', 'Einen neuen Platz zum Lesen.', 'Ein Zelt für eine Veranstaltung im Garten.'], a: 1, why: 'Eine neue Leseecke mit Zelt.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einem Informationsabend für neue Lesepaten teil.',
    audio: 'Guten Abend und schön, dass Sie da sind! Ich bin Martina Graf und leite das Projekt „Lesepaten“ in Augsburg. Zuerst ein paar Worte zum Ablauf. Als Lesepate besuchen Sie einmal pro Woche für etwa eine Stunde einen Kindergarten oder eine Grundschule. Welchen Tag Sie wählen, entscheiden Sie selbst mit der Einrichtung. Bevor Sie anfangen, brauchen wir von Ihnen ein erweitertes Führungszeugnis. Das ist bei der Arbeit mit Kindern Pflicht. Die Kosten dafür übernimmt die Stadt. Dann besuchen Sie unseren Einführungskurs. Er findet an zwei Samstagen statt. Dort üben wir zum Beispiel, wie man Kinder mit Fragen in die Geschichte holt. Bücher müssen Sie nicht kaufen. In jeder Einrichtung gibt es eine Bücherkiste, die wir regelmäßig austauschen. Wenn Sie einmal krank sind oder in den Urlaub fahren, sagen Sie bitte direkt der Einrichtung Bescheid, nicht mir. Und einmal im Jahr, im Dezember, laden wir alle Lesepaten zu einem Abendessen ein, als kleines Dankeschön.',
    items: [
      { q: 'Wie oft besuchen die Lesepaten eine Einrichtung?', o: ['Jeden Tag.', 'Jede Woche einmal.', 'Einmal im Monat.'], a: 1, why: 'Einmal pro Woche für etwa eine Stunde.' },
      { q: 'Wer bezahlt das Führungszeugnis?', o: ['Die Lesepaten selbst.', 'Der Kindergarten.', 'Die Stadt.'], a: 2, why: 'Die Kosten übernimmt die Stadt.' },
      { q: 'Wann findet der Kurs statt?', o: ['An zwei Wochenenden.', 'An einem Abend.', 'Jeden Samstag.'], a: 0, why: 'An zwei Samstagen.' },
      { q: 'Woher bekommen die Lesepaten die Bücher?', o: ['Aus der Stadtbibliothek.', 'Sie kaufen sie selbst.', 'Aus einer Kiste in der Einrichtung.'], a: 2, why: 'In jeder Einrichtung gibt es eine Bücherkiste.' },
      { q: 'Wen sollen die Lesepaten informieren, wenn sie nicht kommen können?', o: ['Frau Graf.', 'Den Kindergarten oder die Schule.', 'Die anderen Lesepaten.'], a: 1, why: 'Direkt der Einrichtung Bescheid sagen.' },
    ],
  },
  chat: {
    context: 'Sie sitzen auf einem Spielplatz und hören, wie sich zwei Mütter unterhalten.',
    audio: 'Zeynep: Hallo Katja! Schön, dich zu sehen. Ist das deine Kleine dort auf der Schaukel? Katja: Ja, das ist Mia. Sie ist jetzt drei. Und du, bist du mit Elif hier? Zeynep: Ja, ich passe heute auf sie auf. Sag mal, hast du schon von unseren Vorlesetreffen in der Bibliothek gehört? Katja: Ja, eine Nachbarin hat mir davon erzählt. Ich wollte schon lange mal kommen, aber sonntags besuchen wir meistens meine Schwiegereltern. Zeynep: Ach so. Wir treffen uns aber nur jeden zweiten Sonntag. Vielleicht passt es ja mal. Katja: Das stimmt. Ehrlich gesagt lese ich Mia zu Hause fast nie vor. Abends bin ich nach der Arbeit so müde. Zeynep: Das verstehe ich. Aber es müssen keine langen Geschichten sein. Elif liebt Bücher mit vielen Bildern und wenig Text. Katja: Gute Idee. Mia schaut sich am liebsten Tierbücher an. Zeynep: Dann komm doch am Sonntag in zwei Wochen. Da lesen wir ein Buch über einen Zoo. Katja: Das klingt toll. Muss ich mich anmelden? Zeynep: Nein, einfach kommen. Aber sei ein bisschen früher da, es wird immer voller.',
    items: [
      { q: 'Mia ist Katjas Tochter.', ok: true, why: '„Das ist Mia. Sie ist jetzt drei.“' },
      { q: 'Katja hat noch nie von den Vorlesetreffen gehört.', ok: false, why: 'Eine Nachbarin hat ihr davon erzählt.' },
      { q: 'Am Sonntag besucht Katja oft Verwandte.', ok: true, why: 'Sonntags besucht sie meistens die Schwiegereltern.' },
      { q: 'Katja liest ihrer Tochter jeden Abend etwas vor.', ok: false, why: 'Sie liest fast nie vor.' },
      { q: 'Zeynep empfiehlt Bücher mit kurzen Texten.', ok: true, why: 'Bücher mit vielen Bildern und wenig Text.' },
      { q: 'Beim nächsten Treffen geht es um Tiere.', ok: true, why: 'Sie lesen ein Buch über einen Zoo.' },
      { q: 'Katja muss sich für das Treffen vorher anmelden.', ok: false, why: '„Nein, einfach kommen.“' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Familie heute“ diskutiert mit der Kinderärztin Dr. Lena Vogt und dem Medienpädagogen Sascha Klein zum Thema „Wie viel Zeit sollten Kinder mit Bildschirmen verbringen?“.',
    example: { q: 'Schon kleine Kinder benutzen heute oft Handys und Tablets.', who: 0 },
    speakers: ['Moderator', 'Frau Vogt', 'Herr Klein'],
    audio: 'Moderator: Willkommen bei „Familie heute“. Schon Kinder im Kindergartenalter benutzen heute oft Handys und Tablets. Wie viel Bildschirmzeit ist in Ordnung? Darüber spreche ich mit Doktor Lena Vogt, Kinderärztin in Augsburg, und mit Sascha Klein, er berät Schulen zum Thema Medien. Frau Vogt, was erleben Sie in Ihrer Praxis? Frau Vogt: Ich sehe immer mehr Kinder, die schlecht schlafen oder sich nicht konzentrieren können. Oft schauen sie abends noch lange auf einen Bildschirm. Für Kinder unter drei Jahren empfehle ich deshalb: am besten gar keine Bildschirme. Herr Klein: Das sehe ich ein bisschen anders. Es kommt nicht nur darauf an, wie lange, sondern was die Kinder machen. Ein Video-Anruf mit der Oma ist etwas ganz anderes als stundenlange Videos. Moderator: Ein Vater hat uns geschrieben, dass sein Sohn wütend wird, wenn er das Tablet abgeben muss. Herr Klein: Das ist ganz normal. Wichtig ist, dass man die Regeln vorher zusammen festlegt, zum Beispiel mit einer Uhr. Frau Vogt: Und die Eltern müssen ein Vorbild sein. Wer beim Essen selbst immer aufs Handy schaut, kann von den Kindern nichts anderes erwarten. Moderator: Was sollten Eltern statt Bildschirmzeit anbieten? Frau Vogt: Bewegung draußen, so viel wie möglich. Und natürlich Vorlesen. Herr Klein: Da stimme ich zu. Aber man sollte Medien nicht verbieten. Kinder müssen lernen, gut damit umzugehen. Moderator: Vielen Dank Ihnen beiden. Die Empfehlungen zur Bildschirmzeit finden Sie auf unserer Internetseite.',
    items: [
      { q: 'Viele Kinder haben Probleme mit dem Schlafen.', who: 1 },
      { q: 'Sehr kleine Kinder sollten überhaupt nicht auf Bildschirme schauen.', who: 1 },
      { q: 'Wichtiger als die Zeit ist, was ein Kind am Bildschirm macht.', who: 2 },
      { q: 'Ein Kind ärgert sich, wenn es nicht mehr spielen darf.', who: 0 },
      { q: 'Familien sollten die Regeln gemeinsam vorher besprechen.', who: 2 },
      { q: 'Eltern sollten selbst weniger aufs Handy schauen.', who: 1 },
      { q: 'Kinder sollen lernen, Medien richtig zu benutzen.', who: 2 },
      { q: 'Im Internet gibt es Tipps, wie lange Kinder Bildschirme benutzen sollten.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben mit Ihrem Kind oder einem Kind aus Ihrer Familie ein Kinderfest besucht. Ihr Freund Samir hat auch Kinder. Schreiben Sie Samir eine E-Mail.',
      points: ['Beschreiben Sie: Wo waren Sie und was gab es dort?', 'Begründen Sie: Was hat dem Kind am besten gefallen?', 'Machen Sie einen Vorschlag für ein gemeinsames Treffen.'],
      words: 80,
      model: 'Lieber Samir,\n\nam Sonntag war ich mit meinem Neffen Can beim Kinderfest im Stadtpark. Es gab ein Puppentheater, Spiele und einen Stand, an dem die Kinder Masken basteln konnten. Can hat am besten das Puppentheater gefallen, weil der Räuber so lustig war. Er hat die ganze Zeit gelacht und erzählt immer noch davon. Im Mai gibt es wieder ein Fest. Wollen wir mit allen Kindern zusammen hingehen? Danach könnten wir noch ein Eis essen.\n\nViele Grüße\nHakan',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Elternforum diskutieren Leute über das Thema „Vorlesen“. Sie lesen den Beitrag von Tanja: „Vorlesen ist altmodisch. Meine Kinder hören lieber Hörbücher, dann habe ich abends auch etwas Zeit für mich.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Tanjas Meinung.', 'Nennen Sie Vorteile des Vorlesens.', 'Erzählen Sie von Ihren Erfahrungen.'],
      words: 80,
      model: 'Hallo Tanja,\n\nich verstehe gut, dass Eltern abends müde sind. Hörbücher sind auch nicht schlecht. Trotzdem finde ich Vorlesen wichtig. Beim Vorlesen ist man zusammen, das Kind kann Fragen stellen und man kann über die Bilder sprechen. So lernen Kinder viele neue Wörter. Bei uns liest jeden Abend entweder mein Mann oder ich zehn Minuten vor. Das ist unsere ruhigste Zeit am Tag, und meine Tochter schläft danach sofort ein.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihr Kind hat sich für einen Ferienkurs in der Stadtbibliothek angemeldet. Es ist jetzt krank. Schreiben Sie an die Kursleiterin, Frau Brunner.',
      points: ['Sagen Sie den Kurs ab.', 'Fragen Sie, ob es später noch einen Kurs gibt.'],
      words: 40,
      model: 'Sehr geehrte Frau Brunner,\n\nleider kann meine Tochter Mila nicht am Ferienkurs ab Montag teilnehmen, weil sie krank ist. Gibt es in den nächsten Ferien noch einmal einen ähnlichen Kurs? Sie würde sehr gern mitmachen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner einen Vorlesenachmittag für Familien aus Ihrem Deutschkurs planen.',
    points: ['Wann und wo?', 'Welche Bücher?', 'Für welches Alter?', 'Was machen die Kinder nach dem Vorlesen?', 'Wie laden wir die Familien ein?'],
    topics: ['Wie viel Zeit sollten Kinder mit Bildschirmen verbringen?', 'Sollten Eltern ihren Kindern jeden Tag vorlesen?'],
    partner: 'Ich spreche über die Frage, ob Eltern ihren Kindern jeden Tag vorlesen sollten. Meine Mutter hat mir jeden Abend eine Geschichte erzählt, ohne Buch. In Ghana, wo ich herkomme, erzählen die Großeltern viele Geschichten. Ein Vorteil ist, dass Kinder viele Wörter lernen. Ein Nachteil ist, dass manche Eltern sehr wenig Zeit haben. Ich finde, ein paar Minuten am Tag schafft jeder. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wie war das in Ihrer Kindheit?“',
    model: 'Ich spreche heute über die Frage, wie viel Zeit Kinder mit Bildschirmen verbringen sollten. Zuerst erzähle ich von meiner Familie, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Meine Kinder dürfen am Wochenende eine Stunde fernsehen. In Indien, wo ich herkomme, haben viele Kinder schon sehr früh ein eigenes Handy. Ein Vorteil ist, dass Kinder mit Apps lernen können. Ein Nachteil ist, dass sie sich weniger bewegen. Ich finde, eine Stunde am Tag ist genug. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Eltern ihren Kindern jeden Tag vorlesen sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Ich lese meinem Sohn jeden Abend auf Spanisch vor. In Mexiko lesen viele Eltern nur selten vor, weil sie lange arbeiten. Ein Vorteil ist, dass das Kind ruhig wird und gut schläft. Ein Nachteil ist, dass es Zeit kostet. Ich finde es trotzdem sehr wichtig. Danke.',
  },
});
