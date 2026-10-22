import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 14 (topic and blog idea from Codex's case 14; fictional people and places). */
export const B1_TEST_14 = buildB1({
  number: 14,
  title: 'Gebrauchte Bücher für das Studium',
  photo: { cell: 13, alt: 'Studierende tauschen Bücher an einem Tisch' },
  blog: {
    text: `Evas Studienblog – Leben und Lernen in Potsdam

Donnerstag, 3. April

Am Anfang meines Studiums war ich fast geschockt. Für das erste Semester stand auf der Liste ein Lehrbuch für 89 Euro, dazu noch drei andere Bücher. Ich habe alles neu bestellt, weil ich dachte, das muss so sein. Ein paar Wochen später habe ich gesehen, dass Studierende aus höheren Semestern genau diese Bücher im Flur verschenkten.

Meine Freundin Jana hatte die gleiche Erfahrung gemacht. Zusammen hatten wir dann eine Idee: eine Tauschbörse für Bücher, direkt in der Mensa, am ersten Mittwoch jedes Semesters. Wer mitmachen will, bringt Bücher mit, die er nicht mehr braucht, und nimmt andere mit. Eintritt muss niemand bezahlen.

Ein Tipp, den wir allen geben: Schaut genau, welche Auflage ein Buch hat! Manche Professoren arbeiten mit der neuesten Ausgabe, und in einer alten Auflage stehen dann andere Aufgaben auf anderen Seiten. Nicht jeder möchte seine Bücher für immer weggeben. Deshalb kann man bei uns Bücher auch nur für ein Semester ausleihen.

Beim ersten Termin kamen über hundert Leute. Jetzt sammeln wir Wünsche: Bald stellen wir eine Liste mit den Büchern ins Netz, die am meisten gesucht werden.

Eure Eva`,
    example: { q: 'Eva studiert in Potsdam.', a: 'Richtig' },
    items: [
      { q: 'Eva hat ihre ersten Bücher gebraucht gekauft.', ok: false, why: 'Sie hat alles neu bestellt.' },
      { q: 'Ältere Studierende haben Bücher kostenlos abgegeben.', ok: true, why: 'Sie verschenkten die Bücher im Flur.' },
      { q: 'Eva hatte die Idee für die Tauschbörse allein.', ok: false, why: 'Sie hatte die Idee zusammen mit Jana.' },
      { q: 'Für die Tauschbörse muss man nichts bezahlen.', ok: true, why: 'Eintritt muss niemand bezahlen.' },
      { q: 'Bei alten Auflagen können die Aufgaben anders sein.', ok: true, why: 'In einer alten Auflage stehen andere Aufgaben auf anderen Seiten.' },
      { q: 'Bei der Börse muss man seine Bücher für immer abgeben.', ok: false, why: 'Man kann Bücher auch nur für ein Semester ausleihen.' },
    ],
  },
  articles: [
    {
      text: `Wenn das Lehrbuch teurer ist als die Miete für eine Woche

Eine Umfrage der Studierendenvertretung an der Universität Leipzig zeigt: Im Durchschnitt geben Studierende im ersten Jahr rund 300 Euro für Bücher und andere Lernmaterialien aus. In Fächern wie Medizin oder Jura ist es oft doppelt so viel.

Viele Studierende versuchen deshalb zu sparen. Fast die Hälfte kauft Bücher gebraucht, ein Drittel arbeitet nur mit den Exemplaren aus der Bibliothek. Das ist aber nicht immer einfach: Vor den Prüfungen sind die wichtigsten Bücher in der Bibliothek oft wochenlang ausgeliehen.

Die Universität hat jetzt reagiert. Für die zwanzig Bücher, die am häufigsten gebraucht werden, kauft sie eine digitale Version. Studierende können diese Bücher dann kostenlos am eigenen Laptop lesen. „Das ist ein guter Anfang“, sagt die Sprecherin der Studierendenvertretung, Paula Ernst. „Aber viele Fächer gehen dabei leer aus.“

aus einer sächsischen Tageszeitung`,
      example: { q: 'Im ersten Jahr kosten Bücher und Lernmaterial …', a: 'im Durchschnitt etwa 300 Euro.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['die Kosten für Lernmaterial im Studium.', 'neue Öffnungszeiten der Bibliothek.', 'die Miete von Studierenden.'], a: 0, why: 'Es geht darum, wie viel Studierende für Bücher ausgeben und wie sie sparen.' },
        { q: 'Was ist das Problem mit der Bibliothek?', o: ['Sie ist am Wochenende geschlossen.', 'Wichtige Bücher sind vor Prüfungen nicht da.', 'Man muss für das Ausleihen bezahlen.'], a: 1, why: 'Vor den Prüfungen sind die wichtigsten Bücher oft wochenlang ausgeliehen.' },
        { q: 'Was meint Paula Ernst zum Angebot der Universität?', o: ['Es ist viel zu teuer.', 'Es ist schon perfekt.', 'Es hilft, ist aber nicht genug.'], a: 2, why: 'Ein guter Anfang, aber viele Fächer gehen leer aus.' },
      ],
    },
    {
      text: `Die Tauschregale sind voll

In vielen Städten in Brandenburg findet man sie inzwischen: alte Telefonzellen oder Holzschränke, in denen Bücher stehen. Jeder darf ein Buch herausnehmen und dafür ein anderes hineinstellen. Bezahlen muss man nichts, und es gibt auch keine Kontrolle.

In Cottbus gibt es inzwischen zwölf solche Bücherschränke. Die meisten werden von Nachbarn betreut, die regelmäßig nach dem Rechten sehen. „Manchmal stellen Leute ganze Kisten mit alten Zeitschriften hinein“, erzählt Rentner Klaus Meier, der sich seit vier Jahren um einen Schrank in seiner Straße kümmert. „Die muss ich dann zum Altpapier bringen.“

Trotzdem ist er von der Idee überzeugt. Besonders Kinderbücher seien sehr beliebt, sagt er. Die Stadt möchte im nächsten Jahr fünf weitere Schränke aufstellen, vor allem in der Nähe von Schulen. Wer mithelfen möchte, kann sich beim Kulturamt melden.

aus einer Brandenburger Zeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Buchladen in Cottbus.', 'Orte, an denen man Bücher kostenlos tauschen kann.', 'die Geschichte der Telefonzellen.'], a: 1, why: 'Bücherschränke, in denen man Bücher nehmen und hineinstellen kann.' },
        { q: 'Was ärgert Herrn Meier manchmal?', o: ['Leute bringen Dinge, die nicht in den Schrank gehören.', 'Niemand nimmt die Bücher mit.', 'Die Stadt hilft ihm nicht.'], a: 0, why: 'Manche stellen ganze Kisten mit alten Zeitschriften hinein.' },
        { q: 'Was plant die Stadt?', o: ['Sie will die Schränke kontrollieren.', 'Sie will nur noch Kinderbücher anbieten.', 'Sie will mehr Schränke, besonders bei Schulen.'], a: 2, why: 'Fünf weitere Schränke, vor allem in der Nähe von Schulen.' },
      ],
    },
  ],
  ads: {
    context: 'Einige Studierende aus Ihrem Deutschkurs suchen Angebote rund um Bücher und Lernen.',
    example: { q: 'Mehmet möchte seine alten Schulbücher verkaufen und schnell Geld dafür bekommen.', a: 2 },
    ads: [
      'Lerngruppe Statistik\nWir treffen uns jeden Dienstag in der Bibliothek und lösen gemeinsam Aufgaben. Neue Leute willkommen!\nstatistik-lerngruppe@uni-potsdam.de',
      'Fachbuchhandlung am Campus\nNeue Lehrbücher für alle Fächer. Mit Studierendenausweis 5 % Rabatt.\nwww.campus-buch-potsdam.de',
      'Wir kaufen Ihre Bücher!\nSchicken Sie uns eine Liste, Sie bekommen in 24 Stunden ein Angebot. Bezahlung sofort nach Erhalt.\nwww.buchankauf-schnell.de',
      'Vorlesen für Senioren\nDas Seniorenheim Sonnenhof sucht Freiwillige, die einmal in der Woche Zeitung oder Geschichten vorlesen.\nTel. 0331 24 58 19',
      'Druckerei Kopierfix\nAbschlussarbeiten drucken und binden – in zwei Stunden fertig. Studierende zahlen weniger.\nwww.kopierfix-potsdam.de',
      'Lesecafé „Seite 9“\nKaffee, Kuchen und über 2.000 Bücher zum Lesen vor Ort. Jeden Freitag Lesungen junger Autoren.\nwww.lesecafe-seite9.de',
      'Englisch für das Studium\nKurs für Studierende, die Fachtexte auf Englisch lesen müssen. Abends, zweimal pro Woche.\nwww.sprachenzentrum-potsdam.de',
      'Antiquariat Schulze\nAlte und seltene Bücher, Landkarten und Postkarten. Mo–Fr 10–18 Uhr.\nTel. 0331 87 10 22',
      'E-Reader günstig\nGebrauchte Geräte zum Lesen digitaler Bücher, geprüft und mit einem Jahr Garantie.\nwww.ereader-zweite-hand.de',
      'Schreibberatung\nProbleme mit der Hausarbeit? Unsere Tutoren helfen bei Aufbau und Sprache. Kostenlos für Studierende.\nschreibzentrum@uni-potsdam.de',
    ],
    situations: [
      { q: 'Lara hat Schwierigkeiten mit ihrer ersten Hausarbeit und braucht Hilfe.', a: 9, why: 'j) Schreibberatung für Hausarbeiten.' },
      { q: 'Tom versteht die Aufgaben in Statistik nicht gut und möchte nicht allein üben.', a: 0, why: 'a) Lerngruppe Statistik.' },
      { q: 'Herr Ko sucht für seinen Vater ein altes Buch, das man nicht mehr in normalen Läden findet.', a: 7, why: 'h) Antiquariat mit alten und seltenen Büchern.' },
      { q: 'Aylin muss ihre Bachelorarbeit morgen abgeben und hat sie noch nicht gedruckt.', a: 4, why: 'e) Drucken und binden in zwei Stunden.' },
      { q: 'Julia möchte in ihrer Freizeit etwas für ältere Menschen tun.', a: 3, why: 'd) Vorlesen im Seniorenheim.' },
      { q: 'Paul sucht eine Wohnung in der Nähe der Universität.', a: null, why: 'Keine Anzeige bietet Wohnungen an.' },
      { q: 'Nina möchte nicht mehr so viele schwere Bücher tragen und lieber auf einem Gerät lesen.', a: 8, why: 'i) Gebrauchte E-Reader.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift für Studierende lesen Sie Kommentare zu einem Artikel über die Frage, ob Lehrbücher nur noch digital angeboten werden sollten.',
    question: 'Ist die Person für Lehrbücher nur in digitaler Form?',
    example: { name: 'Leonie, 21, Potsdam', yes: true, text: 'Ich lese alles auf meinem Tablet. So habe ich alle Bücher immer dabei und kann direkt im Text suchen. Papier brauche ich nicht mehr.' },
    people: [
      { name: 'Hannes, 24, Berlin', yes: false, why: 'Er lernt besser mit Papier.', text: 'Ich kann mich am Bildschirm einfach nicht lange konzentrieren. Mit einem Buch auf Papier und einem Stift lerne ich viel besser. Das möchte ich nicht verlieren.' },
      { name: 'Selin, 20, Potsdam', yes: true, why: 'Digitale Bücher sind billiger und leichter.', text: 'Digitale Bücher sind meistens billiger, und mein Rucksack ist viel leichter. Für Studierende mit wenig Geld wäre das eine große Hilfe.' },
      { name: 'Gerd, 58, Leipzig', yes: false, why: 'Gebrauchte Bücher werden dann unmöglich.', text: 'Ich bin Professor für Geschichte. Ein Papierbuch kann man weiterverkaufen oder verschenken. Mit einer digitalen Lizenz geht das meistens nicht. Dann gibt es bald keine gebrauchten Bücher mehr.' },
      { name: 'Jonas, 26, Halle', yes: true, why: 'Digitale Bücher kann man schnell aktualisieren.', text: 'In meinem Fach ändert sich das Wissen jedes Jahr. Digitale Bücher kann man schnell aktualisieren. Darum bin ich klar dafür.' },
      { name: 'Ana, 22, Potsdam', yes: false, why: 'Nicht alle haben ein gutes Gerät.', text: 'Nicht alle haben einen guten Laptop oder ein Tablet. Ich habe ein altes Handy, und darauf kann ich keine 400 Seiten lesen. Das wäre ungerecht.' },
      { name: 'Felix, 23, Cottbus', yes: false, why: 'Er möchte beides haben.', text: 'Am besten wäre es, wenn man wählen kann. Ich lese gern digital, aber für Prüfungen drucke ich mir trotzdem die wichtigsten Kapitel aus. Nur digital finde ich falsch.' },
      { name: 'Miriam, 30, Potsdam', yes: true, why: 'Sie kann so neben dem Beruf lernen.', text: 'Ich studiere neben meinem Beruf und lerne oft in der Straßenbahn. Mit digitalen Büchern geht das ganz einfach. Ich hoffe, dass es bald nur noch solche gibt.' },
    ],
  },
  rules: {
    context: 'Sie möchten Bücher in der Universitätsbibliothek ausleihen und lesen die Benutzungsordnung.',
    text: `Universitätsbibliothek – Ausleihe

Bibliotheksausweis
Ihr Studierendenausweis ist gleichzeitig Ihr Bibliotheksausweis. Er muss einmal am Infoschalter freigeschaltet werden. Gäste können für 20 Euro im Jahr einen eigenen Ausweis bekommen.

Leihfrist
Bücher können Sie vier Wochen ausleihen. Die Leihfrist verlängert sich automatisch, wenn niemand das Buch vorgemerkt hat, höchstens dreimal.

Gebühren
Wenn Sie ein Buch zu spät zurückgeben, zahlen Sie pro Buch und Tag 50 Cent. Bei einem verlorenen Buch müssen Sie den Preis für ein neues Exemplar bezahlen.

Präsenzbestand
Bücher mit einem roten Punkt können Sie nur im Lesesaal benutzen. Kopieren und Scannen ist dort an den Geräten im Erdgeschoss möglich.`,
    items: [
      { q: 'Was müssen Studierende tun, bevor sie das erste Buch ausleihen?', o: ['Einen neuen Ausweis kaufen.', 'Ihren Studierendenausweis einmal am Schalter freischalten lassen.', 'Eine Gebühr bezahlen.'], a: 1, why: 'Der Ausweis muss einmal am Infoschalter freigeschaltet werden.' },
      { q: 'Wann wird die Leihfrist nicht verlängert?', o: ['Wenn eine andere Person das Buch haben möchte.', 'Wenn das Buch neu ist.', 'Wenn man es online verlängert.'], a: 0, why: 'Nur wenn niemand das Buch vorgemerkt hat.' },
      { q: 'Was passiert, wenn man ein Buch verliert?', o: ['Man darf nichts mehr ausleihen.', 'Man zahlt 50 Cent pro Tag.', 'Man muss ein neues Buch bezahlen.'], a: 2, why: 'Man bezahlt den Preis für ein neues Exemplar.' },
      { q: 'Bücher mit rotem Punkt …', o: ['darf man nicht mit nach Hause nehmen.', 'kann man kostenlos kopieren.', 'sind besonders teuer.'], a: 0, why: 'Sie sind nur im Lesesaal benutzbar.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Eva, hier ist Jana. Ich habe gerade mit der Mensa gesprochen. Am Mittwoch können wir den Raum leider erst ab 14 Uhr haben, nicht schon um 12, weil vorher noch Mittagessen ist. Ich finde das gar nicht schlimm, dann haben wir mehr Zeit zum Aufbauen. Kannst du bitte die Plakate ändern? Danke!',
      tf: { q: 'Die Tauschbörse beginnt später als geplant.', ok: true, why: 'Erst ab 14 Uhr statt um 12.' },
      mc: { q: 'Was soll Eva machen?', o: ['Die Mensa anrufen.', 'Mehr Tische besorgen.', 'Die Zeit auf den Plakaten korrigieren.'], a: 2, why: 'Sie soll die Plakate ändern.' },
    },
    {
      audio: 'Liebe Besucherinnen und Besucher, die Universitätsbibliothek schließt heute wegen einer Betriebsversammlung bereits um 16 Uhr. Die Rückgabeautomaten am Eingang sind aber wie immer rund um die Uhr geöffnet. Morgen sind wir ab 8 Uhr wieder für Sie da.',
      tf: { q: 'Heute kann man nach 16 Uhr keine Bücher mehr zurückgeben.', ok: false, why: 'Die Rückgabeautomaten sind rund um die Uhr geöffnet.' },
      mc: { q: 'Warum schließt die Bibliothek früher?', o: ['Wegen einer Versammlung der Mitarbeiter.', 'Wegen Bauarbeiten.', 'Wegen eines Feiertags.'], a: 0, why: 'Wegen einer Betriebsversammlung.' },
    },
    {
      audio: 'Und nun ein Tipp für alle Leseratten: Am Samstag findet auf dem Luisenplatz der große Bücherflohmarkt statt. Von 9 bis 17 Uhr können Sie dort Bücher, Comics und Schallplatten kaufen. Wer selbst verkaufen möchte, muss sich bis Donnerstag beim Stadtmarketing anmelden. Ein Stand kostet zehn Euro.',
      tf: { q: 'Man kann sich noch am Samstag als Verkäufer anmelden.', ok: false, why: 'Anmeldung bis Donnerstag.' },
      mc: { q: 'Was kostet es, wenn man etwas verkaufen möchte?', o: ['Nichts.', 'Zehn Euro.', 'Siebzehn Euro.'], a: 1, why: 'Ein Stand kostet zehn Euro.' },
    },
    {
      audio: 'Guten Tag, Frau Novak, hier spricht Herr Brandt vom Buchladen „Lesezeichen“. Das Lehrbuch, das Sie bestellt haben, ist leider nicht mehr lieferbar, weil im Mai eine neue Auflage erscheint. Wir könnten Ihnen ein gebrauchtes Exemplar der alten Auflage besorgen, das kostet nur die Hälfte. Bitte rufen Sie uns zurück.',
      tf: { q: 'Frau Novak kann ihr Buch heute abholen.', ok: false, why: 'Das Buch ist nicht lieferbar.' },
      mc: { q: 'Was bietet Herr Brandt an?', o: ['Das Geld zurückzuzahlen.', 'Ein älteres, günstigeres Buch.', 'Die neue Auflage sofort zu schicken.'], a: 1, why: 'Ein gebrauchtes Exemplar der alten Auflage für die Hälfte.' },
    },
    {
      audio: 'Hier ist der Studierendenservice mit einer Information: Ab dem nächsten Semester bekommen alle Erstsemester einen Gutschein über 50 Euro für Lernmaterial. Sie können ihn in allen Buchhandlungen in Potsdam einlösen, aber nicht für Bücher aus dem Internet. Der Gutschein liegt in Ihrer Begrüßungsmappe.',
      tf: { q: 'Neue Studierende bekommen Geld für Bücher.', ok: true, why: 'Einen Gutschein über 50 Euro für Lernmaterial.' },
      mc: { q: 'Wo kann man den Gutschein nicht benutzen?', o: ['In Buchhandlungen in Potsdam.', 'Für Lernmaterial.', 'Beim Einkaufen im Internet.'], a: 2, why: 'Nicht für Bücher aus dem Internet.' },
    },
  ],
  guide: {
    context: 'Sie sind neu an der Universität und nehmen an einer Führung durch die Bibliothek teil.',
    audio: 'Herzlich willkommen in der Universitätsbibliothek! Mein Name ist Katrin Vogel, ich arbeite hier seit acht Jahren. In der nächsten halben Stunde zeige ich Ihnen, wie Sie sich bei uns zurechtfinden. Wir stehen jetzt im Erdgeschoss. Links ist der Infoschalter. Dort bekommen Sie Hilfe, wenn Sie ein Buch nicht finden. Rechts sehen Sie die Schließfächer. Taschen und Jacken dürfen nämlich nicht mit in die Lesesäle. Für die Schließfächer brauchen Sie eine Ein-Euro-Münze, die Sie später zurückbekommen. Im ersten Stock sind die Bücher für Sprachen und Literatur, im zweiten Stock Naturwissenschaften. Ganz oben, im dritten Stock, gibt es Räume für Gruppenarbeit. Die können Sie online für bis zu drei Stunden reservieren. Essen ist in der ganzen Bibliothek verboten, Wasser in Flaschen ist aber erlaubt. Und noch etwas Wichtiges: Jeden Donnerstag um 17 Uhr gibt es einen kostenlosen Kurs, wie man im Online-Katalog richtig sucht. Ich kann ihn Ihnen sehr empfehlen.',
    items: [
      { q: 'Wo bekommt man Hilfe bei der Suche nach einem Buch?', o: ['Am Infoschalter.', 'Im dritten Stock.', 'Bei den Schließfächern.'], a: 0, why: 'Am Infoschalter links im Erdgeschoss.' },
      { q: 'Was braucht man für ein Schließfach?', o: ['Einen Ausweis.', 'Ein Geldstück.', 'Eine Reservierung.'], a: 1, why: 'Eine Ein-Euro-Münze.' },
      { q: 'Wo findet man Bücher über Chemie und Physik?', o: ['Neben dem Infoschalter.', 'Ganz oben.', 'Eine Etage über den Büchern für Sprachen.'], a: 2, why: 'Naturwissenschaften im zweiten Stock, Sprachen im ersten.' },
      { q: 'Was darf man mit in die Lesesäle nehmen?', o: ['Ein belegtes Brötchen.', 'Eine Jacke.', 'Eine Flasche Wasser.'], a: 2, why: 'Wasser in Flaschen ist erlaubt.' },
      { q: 'Was empfiehlt Frau Vogel?', o: ['Einen Kurs zur Suche im Katalog.', 'Früh am Morgen zu kommen.', 'Räume immer für drei Stunden zu reservieren.'], a: 0, why: 'Den kostenlosen Kurs zum Online-Katalog.' },
    ],
  },
  chat: {
    context: 'Sie sitzen in der Mensa und hören, wie sich zwei Studierende unterhalten.',
    audio: 'Lukas: Hey Eva, ist der Platz noch frei? Eva: Klar, setz dich. Na, wie war deine erste Woche? Lukas: Ganz gut, aber ich bin ein bisschen schockiert. Ich soll fünf Bücher für Anatomie kaufen. Zusammen kosten die fast 400 Euro! Eva: Oh je. Hast du sie schon gekauft? Lukas: Noch nicht. Ich wollte erst mal hören, was andere machen. Eva: Gut so. Komm nächsten Mittwoch zu unserer Tauschbörse. Vielleicht findest du da einige. Lukas: Eine Tauschbörse? Aber ich habe noch gar keine Bücher zum Tauschen. Eva: Das macht nichts. Erstsemester dürfen auch so etwas mitnehmen. Und wenn du später fertig bist, bringst du sie einfach wieder. Lukas: Super. Mein Professor hat aber gesagt, wir brauchen die neueste Auflage. Eva: Bei Anatomie ist das oft nicht so wichtig, der Körper ändert sich ja nicht. Aber frag lieber noch mal nach. Lukas: Mache ich. Und was ist mit der Bibliothek? Eva: Die hat die Bücher auch, aber nur wenige Exemplare. Vor den Prüfungen sind sie immer weg. Lukas: Dann komme ich auf jeden Fall am Mittwoch. Soll ich dir beim Aufbauen helfen? Eva: Gern! Wir fangen um eins an.',
    items: [
      { q: 'Lukas ist mit seiner ersten Woche an der Universität zufrieden.', ok: true, why: 'Es war ganz gut.' },
      { q: 'Lukas hat die Bücher für Anatomie schon gekauft.', ok: false, why: 'Noch nicht.' },
      { q: 'Neue Studierende dürfen auch ohne eigene Bücher zur Tauschbörse kommen.', ok: true, why: 'Erstsemester dürfen auch so etwas mitnehmen.' },
      { q: 'Laut Lukas ist die Auflage für seinen Professor egal.', ok: false, why: 'Der Professor will die neueste Auflage.' },
      { q: 'Eva rät Lukas, beim Professor noch einmal zu fragen.', ok: true, why: '„Frag lieber noch mal nach.“' },
      { q: 'Die Bibliothek hat keine Bücher für Anatomie.', ok: false, why: 'Sie hat sie, aber nur wenige Exemplare.' },
      { q: 'Lukas bietet an, Eva bei der Vorbereitung zu helfen.', ok: true, why: 'Er will beim Aufbauen helfen.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Campus heute“ diskutiert mit der Studentin Marie Hoffmann und dem Verleger Thomas Kraus zum Thema „Sind Lehrbücher zu teuer?“.',
    example: { q: 'Viele Studierende geben im ersten Jahr mehrere hundert Euro für Bücher aus.', who: 0 },
    speakers: ['Moderator', 'Frau Hoffmann', 'Herr Kraus'],
    audio: 'Moderator: Guten Abend und willkommen bei „Campus heute“. Studierende geben im ersten Jahr oft mehrere hundert Euro für Bücher aus. Sind Lehrbücher zu teuer? Bei mir sind Marie Hoffmann, sie studiert Medizin und hat eine Tauschbörse gegründet, und Thomas Kraus, er leitet einen Verlag für Fachbücher. Frau Hoffmann, wie sehen Sie das? Frau Hoffmann: Für viele Studierende sind die Preise ein echtes Problem. Ich kenne Leute, die neben dem Studium zwanzig Stunden in der Woche arbeiten, nur um Bücher und Miete bezahlen zu können. Herr Kraus: Ich verstehe das. Aber man muss auch sehen, wie viel Arbeit in so einem Buch steckt. An einem Medizinbuch arbeiten oft zehn Autoren und mehrere Jahre lang. Moderator: Warum gibt es dann so oft neue Auflagen? Frau Hoffmann: Das frage ich mich auch. Manchmal ändern sich nur ein paar Seiten, und trotzdem kann man die alte Auflage nicht mehr benutzen. Herr Kraus: In der Medizin ändert sich das Wissen wirklich schnell. Bei uns kommt eine neue Auflage nur, wenn es wichtige Neuigkeiten gibt. Moderator: Inzwischen gibt es an fast jeder Universität eine Tauschbörse. Was halten Sie davon? Herr Kraus: Ehrlich gesagt verkaufen wir dadurch weniger Bücher. Aber ich finde die Idee trotzdem gut, weil mehr Menschen unsere Bücher lesen. Frau Hoffmann: Das freut mich zu hören. Ich wünsche mir außerdem, dass Universitäten mehr digitale Lizenzen kaufen. Herr Kraus: Bei digitalen Büchern ist es schwierig, weil sie oft kopiert werden. Trotzdem bieten wir den Universitäten günstige Pakete an. Moderator: Vielen Dank an Sie beide. Nächste Woche sprechen wir in „Campus heute“ über Wohnungen für Studierende.',
    items: [
      { q: 'Manche Studierende müssen viel jobben, um Bücher bezahlen zu können.', who: 1 },
      { q: 'Für ein Fachbuch arbeiten oft viele Menschen über lange Zeit.', who: 2 },
      { q: 'Manchmal ändern sich in einer neuen Ausgabe nur wenige Seiten.', who: 1 },
      { q: 'Neue Ausgaben gibt es nur, wenn sich wirklich etwas geändert hat.', who: 2 },
      { q: 'Wegen der Tauschbörsen werden weniger Bücher verkauft.', who: 2 },
      { q: 'Universitäten sollten mehr Bücher in digitaler Form kaufen.', who: 1 },
      { q: 'Tauschbörsen gibt es heute an vielen Hochschulen.', who: 0 },
      { q: 'In der nächsten Sendung geht es um das Wohnen im Studium.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben auf einem Bücherflohmarkt viele günstige Bücher gefunden. Ihr Freund Daniel liest auch gern. Schreiben Sie Daniel eine E-Mail.',
      points: ['Beschreiben Sie: Was haben Sie gefunden?', 'Begründen Sie: Warum hat Ihnen der Flohmarkt gefallen?', 'Machen Sie einen Vorschlag für ein Treffen.'],
      words: 80,
      model: 'Lieber Daniel,\n\ngestern war ich auf dem Bücherflohmarkt am Luisenplatz und habe sieben Bücher für nur zwölf Euro gekauft. Darunter sind zwei Krimis, die du bestimmt auch gern lesen würdest, und ein altes Kochbuch. Der Flohmarkt hat mir sehr gefallen, weil die Leute freundlich waren und viel über ihre Bücher erzählt haben. Außerdem gab es guten Kaffee. Wollen wir uns am Sonntag im Park treffen? Dann bringe ich dir die Krimis mit.\n\nViele Grüße\nAylin',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Online-Forum für Studierende diskutieren Leute über das Thema „Neue oder gebrauchte Bücher?“. Sie lesen den Beitrag von Kim: „Ich kaufe nur neue Bücher. Gebrauchte sind schmutzig und voller Notizen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Kims Meinung.', 'Nennen Sie Vor- und Nachteile gebrauchter Bücher.', 'Schreiben Sie, wie Sie selbst Bücher kaufen.'],
      words: 80,
      model: 'Hallo Kim,\n\nich verstehe, dass du saubere Bücher magst. Aber ich finde gebrauchte Bücher sehr praktisch. Sie kosten oft nur die Hälfte, und die Notizen von anderen Studierenden helfen manchmal sogar beim Lernen. Ein Nachteil ist, dass man manchmal eine alte Auflage bekommt. Deshalb prüfe ich immer das Jahr. Ich kaufe meine Bücher meistens gebraucht im Internet oder auf der Tauschbörse an unserer Uni. Nur wenn ich ein Buch sehr lange brauche, kaufe ich es neu.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie haben ein Buch aus der Universitätsbibliothek verloren. Schreiben Sie an die Bibliothek, Frau Vogel.',
      points: ['Erklären Sie, was passiert ist.', 'Fragen Sie, was Sie jetzt tun müssen.'],
      words: 40,
      model: 'Sehr geehrte Frau Vogel,\n\nleider habe ich das Buch „Einführung in die Statistik“ verloren, wahrscheinlich im Bus. Ich habe schon beim Fundbüro gefragt, aber es wurde nicht gefunden. Können Sie mir sagen, wie ich jetzt ein neues Exemplar bezahlen soll?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine Tauschbörse für Bücher in Ihrem Deutschkurs organisieren.',
    points: ['Wann und wo?', 'Wer kann mitmachen?', 'Welche Bücher?', 'Wie informieren wir die anderen?', 'Was machen wir mit Büchern, die übrig bleiben?'],
    topics: ['Neue oder gebrauchte Lernmaterialien kaufen?', 'Sollten alle Lehrbücher kostenlos sein?'],
    partner: 'Ich spreche über die Frage, ob alle Lehrbücher kostenlos sein sollten. Als Schüler musste ich meine Bücher selbst bezahlen. In Finnland, wo meine Cousine wohnt, sind Bücher in der Schule kostenlos. Ein Vorteil ist, dass alle die gleichen Chancen haben. Ein Nachteil ist, dass der Staat sehr viel Geld dafür braucht. Ich bin dafür, dass wenigstens Schulbücher nichts kosten. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wo kaufen Sie Ihre Bücher am liebsten?“',
    model: 'Ich spreche heute über die Frage, ob man neue oder gebrauchte Lernmaterialien kaufen sollte. Zuerst erzähle ich von meinen Erfahrungen, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Für meinen Deutschkurs habe ich das Buch gebraucht gekauft, für die Hälfte des Preises. In Syrien, wo ich herkomme, geben ältere Geschwister ihre Bücher oft an die jüngeren weiter. Ein Vorteil gebrauchter Bücher ist der Preis. Ein Nachteil ist, dass manchmal schon Lösungen eingetragen sind. Ich kaufe meistens gebraucht. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob alle Lehrbücher kostenlos sein sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Für mein Studium habe ich viel Geld für Bücher ausgegeben. In Polen bekommen Kinder in der Grundschule die Bücher kostenlos. Ein Vorteil ist, dass Familien sparen. Ein Nachteil ist, dass die Bücher oft schon alt sind. Ich bin für kostenlose Schulbücher. Danke.',
  },
});
