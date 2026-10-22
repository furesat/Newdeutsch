import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 12 (topic and blog idea from Codex's case 12; fictional people and places). */
export const B1_TEST_12 = buildB1({
  number: 12,
  title: 'Vegetarische Angebote in der Kantine',
  photo: { cell: 11, alt: 'Kolleginnen und Kollegen probieren vegetarische Gerichte in einer Küche' },
  blog: {
    text: `PaulsMittagspause.de – Essen bei der Arbeit

Dienstag, 4. März

In unserer Kantine gab es jahrelang jeden Tag dasselbe Prinzip: ein Fleischgericht und einen kleinen Salat. Wer kein Fleisch isst, hatte Pech. Ich esse selbst noch Fleisch, aber nicht jeden Tag, und viele Kolleginnen und Kollegen wollten mehr Auswahl.

Im Herbst haben wir deshalb eine Umfrage gemacht. Über 200 Leute haben mitgemacht, und fast die Hälfte wünschte sich mindestens ein vegetarisches Gericht pro Tag. Mit diesen Ergebnissen sind wir zur Küchenleiterin, Frau Haller, gegangen. Sie war offen für die Idee, hatte aber Sorgen: Werden die Leute das wirklich essen? Und was kostet es?

Wir haben uns auf einen Probiertag geeinigt. Die Küche hat zwei vegetarische Gerichte gekocht: eine Gemüselasagne und ein Linsencurry. Jeder Gast bekam kleine Portionen von beiden und einen Fragebogen. Die Lasagne war der klare Sieger. Das Curry kam gut an, war aber wegen der vielen Gewürze zu teuer. Frau Haller hat das Rezept geändert, jetzt kostet es so viel wie die anderen Gerichte.

Seit Januar gibt es jeden Tag ein vegetarisches Gericht, Fleisch steht aber weiterhin auf der Karte. Als Nächstes möchte ich mit Frau Haller darüber sprechen, woher die Zutaten kommen. Vielleicht können wir Gemüse von Bauern aus der Region kaufen.

Euer Paul`,
    example: { q: 'In Pauls Kantine gab es früher kaum etwas ohne Fleisch.', a: 'Richtig' },
    items: [
      { q: 'Paul isst kein Fleisch.', ok: false, why: 'Er isst noch Fleisch, aber nicht jeden Tag.' },
      { q: 'Bei der Umfrage wünschten sich viele Kollegen ein vegetarisches Gericht.', ok: true, why: 'Fast die Hälfte wünschte sich mindestens eins pro Tag.' },
      { q: 'Frau Haller machte sich Gedanken über die Kosten.', ok: true, why: 'Sie fragte: Was kostet es?' },
      { q: 'Beim Probiertag konnte man beide Gerichte probieren.', ok: true, why: 'Jeder bekam kleine Portionen von beiden.' },
      { q: 'Das Curry blieb ohne Änderung auf der Karte.', ok: false, why: 'Das Rezept wurde geändert, weil es zu teuer war.' },
      { q: 'In der Kantine gibt es kein Fleisch mehr.', ok: false, why: 'Fleisch steht weiterhin auf der Karte.' },
    ],
  },
  articles: [
    {
      text: `Veggie-Donnerstag an Freiburger Schulen

An allen Grundschulen in Freiburg gibt es seit diesem Schuljahr donnerstags nur vegetarisches Mittagessen. Die Stadt will damit den Fleischkonsum senken und den Kindern zeigen, dass Essen ohne Fleisch gut schmecken kann. Auf dem Speiseplan stehen zum Beispiel Gemüsepfanne mit Reis, Kartoffelpuffer oder Spinatknödel.

Nicht alle Eltern sind begeistert. Einige haben sich beschwert, weil ihre Kinder donnerstags kaum etwas essen. „Mein Sohn bringt das Essen fast immer zurück“, schreibt ein Vater in einem Brief an die Zeitung. Die Stadt hat deshalb eine Ernährungsberaterin eingestellt, die mit den Köchen neue Rezepte entwickelt.

Erste Zahlen sind trotzdem positiv: Nach drei Monaten werfen die Schulen donnerstags nicht mehr Essen weg als an anderen Tagen. Die Kosten sind sogar etwas gesunken, weil Gemüse günstiger ist als Fleisch. Die Stadt will das Projekt deshalb im nächsten Jahr auf die Gymnasien ausdehnen.

aus einer baden-württembergischen Zeitung`,
      example: { q: 'Den fleischlosen Tag gibt es …', a: 'an den Grundschulen der Stadt.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen Kochkurs für Kinder.', 'einen Tag ohne Fleisch beim Schulessen.', 'neue Schulen in Freiburg.'], a: 1, why: 'Donnerstags gibt es an Grundschulen nur vegetarisches Essen.' },
        { q: 'Was hat die Stadt nach den Beschwerden gemacht?', o: ['Sie hat den Donnerstag wieder abgeschafft.', 'Sie hat wieder mehr Fleisch gekocht.', 'Sie hat eine Fachfrau für Ernährung angestellt.'], a: 2, why: 'Eine Ernährungsberaterin entwickelt neue Rezepte.' },
        { q: 'Was zeigen die ersten Ergebnisse?', o: ['Das Essen am Donnerstag kostet weniger.', 'Die Kinder essen donnerstags mehr.', 'Es wird mehr Essen weggeworfen.'], a: 0, why: 'Die Kosten sind etwas gesunken.' },
      ],
    },
    {
      text: `Bestellen, bevor man Hunger hat

In der Kantine eines großen Versicherungsunternehmens in Karlsruhe bestellen die Mitarbeiter ihr Mittagessen seit einem Jahr am Vortag – per App. Bis 15 Uhr kann man aus drei Gerichten wählen. Die Küche weiß dann genau, wie viele Portionen sie kochen muss.

Das Ergebnis ist beeindruckend: Die Menge an Essen, die weggeworfen wird, ist um zwei Drittel gesunken. „Früher haben wir jeden Tag große Töpfe voller Reste entsorgt“, erzählt Küchenchef Andreas Wolf. Das gesparte Geld gibt die Kantine für bessere Zutaten aus, zum Beispiel für Bio-Gemüse.

Wer vergisst zu bestellen, muss nicht hungern: Einige Portionen werden immer zusätzlich gekocht. Allerdings gibt es für spontane Esser nur das Gericht, von dem noch etwas übrig ist. Einige Mitarbeiter finden das System unpraktisch, weil sie am Tag vorher noch nicht wissen, worauf sie mittags Lust haben.

aus einer deutschen Wirtschaftszeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['man das Essen in einer Kantine vorher bestellt.', 'eine Firma ihre Kantine schließt.', 'die Mitarbeiter selbst kochen.'], a: 0, why: 'Die Mitarbeiter bestellen ihr Essen am Vortag per App.' },
        { q: 'Was macht die Kantine mit dem gesparten Geld?', o: ['Sie senkt die Preise.', 'Sie kauft bessere Lebensmittel.', 'Sie stellt mehr Köche ein.'], a: 1, why: 'Das Geld geht in bessere Zutaten.' },
        { q: 'Was kritisieren einige Mitarbeiter?', o: ['Die Gerichte sind zu teuer.', 'Es gibt zu wenig Auswahl.', 'Sie wissen am Tag vorher noch nicht, was sie essen möchten.'], a: 2, why: 'Sie wissen noch nicht, worauf sie mittags Lust haben.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen interessieren sich für Essen und Kochen.',
    example: { q: 'Herr Roth möchte am Samstag lernen, wie man selbst Brot backt.', a: 5 },
    ads: [
      'Vegane Kochschule\nAn vier Abenden lernen Sie die Grundlagen der veganen Küche. Ab 20 Uhr, mit gemeinsamem Essen.\nwww.vegan-kochen-freiburg.de',
      'Mittagstisch Rosengarten\nTäglich zwei Gerichte, eines davon vegetarisch. 9,50 € inklusive Suppe. Mo–Fr 11:30–14 Uhr.\nTel. 0761 45 22 18',
      'Ernährungsberatung\nAbnehmen, Allergien, Diabetes: Wir beraten Sie persönlich. Krankenkassen zahlen oft einen Teil.\nwww.ernaehrung-freiburg.de',
      'Food-Truck-Festival\nAm Wochenende auf dem Messeplatz: 30 Food-Trucks mit Essen aus aller Welt. Eintritt frei.\nwww.foodtruck-festival.de',
      'Catering für Firmen\nWir liefern Mittagessen für Teams ab zehn Personen, auch vegetarisch und glutenfrei.\nwww.catering-schwarzwald.de',
      'Brotbackkurs\nSauerteigbrot selbst backen: Samstag 9–15 Uhr in der Bäckerei Moser. Jeder nimmt ein Brot mit nach Hause.\nTel. 0761 33 18 47',
      'Kochkurs für Männer\nEinfache Gerichte für jeden Tag, ohne Vorkenntnisse. Dienstags um 18:30 Uhr.\nwww.vhs-freiburg.de',
      'Gemüse-Abo vom Kaiserstuhl\nJede Woche frisches Gemüse direkt vom Bauernhof. Lieferung auch ins Büro.\nwww.kaiserstuhl-gemuese.de',
      'Weinprobe\nFreitagabend: sechs Weine aus Baden und kleine Speisen. 25 € pro Person.\nwww.weingut-ritter.de',
      'Gewürzladen Orient\nÜber 300 Gewürze aus aller Welt, auch in kleinen Mengen. Kochtipps gratis.\nwww.gewuerze-orient.de',
    ],
    situations: [
      { q: 'Herr Bauer hat noch nie gekocht und möchte einfache Gerichte für den Alltag lernen.', a: 6, why: 'g) Kochkurs ohne Vorkenntnisse.' },
      { q: 'Ihre Abteilung möchte für eine Besprechung mit 15 Leuten Essen ins Büro bestellen.', a: 4, why: 'e) Catering für Teams ab zehn Personen.' },
      { q: 'Frau Nguyen möchte lernen, ohne tierische Produkte zu kochen.', a: 0, why: 'a) Vegane Kochschule.' },
      { q: 'Herr Klein sucht einen Kurs, in dem er lernt, Torten schön zu dekorieren.', a: null, why: 'Keine Anzeige bietet so einen Kurs an.' },
      { q: 'Sarah hat eine Allergie gegen bestimmte Lebensmittel und möchte sich beraten lassen.', a: 2, why: 'c) Ernährungsberatung bei Allergien.' },
      { q: 'Tim möchte für ein indisches Gericht besondere Gewürze kaufen.', a: 9, why: 'j) Gewürzladen.' },
      { q: 'Frau Weber möchte jede Woche frisches Gemüse ins Büro bekommen.', a: 7, why: 'h) Gemüse-Abo mit Lieferung ins Büro.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über eine Firma, deren Kantine nur noch vegetarisches Essen anbietet.',
    question: 'Ist die Person für eine Kantine ohne Fleisch?',
    example: { name: 'Helmut, 57, Offenburg', yes: false, text: 'Ich arbeite körperlich schwer und brauche mittags etwas Ordentliches. Ein Salat macht mich nicht satt. Die Firma soll uns nicht vorschreiben, was wir essen.' },
    people: [
      { name: 'Clara, 29, Freiburg', yes: true, why: 'Sie findet die Entscheidung mutig und richtig.', text: 'Fleisch ist schlecht für das Klima. Eine Kantine, in der jeden Tag Hunderte Menschen essen, kann viel bewirken. Ich finde die Entscheidung mutig und richtig.' },
      { name: 'Ahmet, 41, Lörrach', yes: false, why: 'Eine Kantine sollte für alle etwas haben.', text: 'Ich esse aus religiösen Gründen kein Schweinefleisch, aber gern Hähnchen. Eine Kantine sollte für alle etwas haben, statt etwas ganz zu verbieten.' },
      { name: 'Birgit, 50, Emmendingen', yes: true, why: 'Sie isst gesünder und will nicht mehr zurück.', text: 'Seit unsere Kantine vegetarisch ist, esse ich gesünder und fühle mich nachmittags weniger müde. Am Anfang war ich skeptisch, heute würde ich nicht mehr zurückwollen.' },
      { name: 'Jens, 36, Freiburg', yes: false, why: 'Er will selbst entscheiden, was er isst.', text: 'Wer kein Fleisch essen will, muss es ja nicht. Aber warum soll man es den anderen wegnehmen? Ich lasse mir nicht gern sagen, was ich essen soll.' },
      { name: 'Marie, 24, Kehl', yes: true, why: 'Vegetarisches Essen kann günstiger sein.', text: 'Gutes vegetarisches Essen ist oft günstiger. Wenn die Kantine dadurch die Preise senken kann, ist das gut für alle, besonders für Azubis wie mich.' },
      { name: 'Stefan, 45, Waldkirch', yes: false, why: 'Ganz ohne Fleisch geht ihm zu weit.', text: 'Ich esse selbst wenig Fleisch und finde mehr vegetarische Gerichte super. Aber ganz ohne Fleisch? Das geht mir zu weit. Zwei, drei fleischfreie Tage pro Woche wären ein guter Kompromiss.' },
      { name: 'Fatima, 33, Freiburg', yes: true, why: 'Sie freut sich über mehr Abwechslung.', text: 'In vielen Ländern isst man selten Fleisch, und das Essen ist trotzdem wunderbar. Ich freue mich, wenn die Kantine endlich mehr Abwechslung bietet.' },
    ],
  },
  rules: {
    context: 'Sie fangen in einer neuen Firma an und lesen die Informationen zur Kantine.',
    text: `Betriebskantine – Informationen für Mitarbeiterinnen und Mitarbeiter

Öffnungszeiten
Die Kantine ist montags bis freitags von 11:30 bis 14 Uhr geöffnet. Zwischen 12 und 12:30 Uhr ist es meistens sehr voll; wenn möglich, kommen Sie bitte früher oder später.

Bezahlen
Bezahlt wird nur mit dem Mitarbeiterausweis. Laden Sie Geld am Automaten neben dem Eingang auf. Die Firma übernimmt pro Essen 2,50 Euro.

Gäste
Besucher dürfen in der Kantine essen, wenn ein Mitarbeiter sie begleitet. Sie zahlen den vollen Preis.

Allergien
Auf dem Speiseplan sind alle Allergene angegeben. Bei Fragen wenden Sie sich bitte direkt an das Küchenpersonal. Wer eine besondere Diät braucht, kann sie mit einer ärztlichen Bescheinigung bei der Küchenleitung anmelden.`,
    items: [
      { q: 'Wann sollte man möglichst nicht in die Kantine gehen?', o: ['Kurz nach Mittag.', 'Um 11:30 Uhr.', 'Nach 13 Uhr.'], a: 0, why: 'Zwischen 12 und 12:30 Uhr ist es sehr voll.' },
      { q: 'Wie bezahlt man?', o: ['Bar an der Kasse.', 'Mit einer Karte der Firma.', 'Mit dem Handy.'], a: 1, why: 'Nur mit dem Mitarbeiterausweis.' },
      { q: 'Gäste …', o: ['essen kostenlos.', 'dürfen allein kommen.', 'zahlen mehr als Mitarbeiter.'], a: 2, why: 'Sie zahlen den vollen Preis, die Firma zahlt nichts dazu.' },
      { q: 'Was braucht man für eine besondere Diät?', o: ['Ein Schreiben vom Arzt.', 'Einen Termin beim Chef.', 'Nichts.'], a: 0, why: 'Eine ärztliche Bescheinigung.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo, Herr Krämer, hier ist Frau Haller aus der Kantine. Sie hatten nach einem glutenfreien Essen gefragt. Ab nächster Woche kochen wir jeden Tag ein Gericht ohne Gluten. Sie müssen es aber bis 10 Uhr morgens bei uns bestellen, per Telefon oder E-Mail. Auf dem Speiseplan ist es mit einem grünen Punkt markiert.',
      tf: { q: 'Ab nächster Woche gibt es für Herrn Krämer täglich ein passendes Gericht.', ok: true, why: 'Jeden Tag ein Gericht ohne Gluten.' },
      mc: { q: 'Was muss Herr Krämer tun?', o: ['Das Essen vormittags bestellen.', 'Einen grünen Punkt kaufen.', 'Selbst kochen.'], a: 0, why: 'Bis 10 Uhr morgens bestellen.' },
    },
    {
      audio: 'Und nun ein Tipp für alle, die gern gut essen: Am Wochenende findet auf dem Münsterplatz das Fest der regionalen Küche statt. Restaurants aus der Region bieten kleine Gerichte für drei bis fünf Euro an. Am Sonntag um 14 Uhr zeigt ein bekannter Koch, wie man ein vegetarisches Menü kocht. Bei Regen findet das Fest in der Markthalle statt.',
      tf: { q: 'Auf dem Fest gibt es Essen aus vielen Ländern der Welt.', ok: false, why: 'Es geht um regionale Küche.' },
      mc: { q: 'Was passiert am Sonntag um 14 Uhr?', o: ['Das Fest endet.', 'Ein Koch kocht vor Publikum.', 'Es gibt Musik.'], a: 1, why: 'Ein bekannter Koch zeigt ein vegetarisches Menü.' },
    },
    {
      audio: 'Liebe Gäste, heute ist Veggie-Tag in unserer Kantine. Alle vegetarischen Gerichte kosten nur 4 Euro. Wer seinen eigenen Becher für den Kaffee mitbringt, bekommt außerdem 20 Cent Rabatt. Der Nachtisch ist heute leider schon ausverkauft.',
      tf: { q: 'Heute sind vegetarische Gerichte billiger als sonst.', ok: true, why: 'Sie kosten nur 4 Euro.' },
      mc: { q: 'Was gibt es heute nicht mehr?', o: ['Kaffee.', 'Vegetarische Gerichte.', 'Etwas Süßes nach dem Essen.'], a: 2, why: 'Der Nachtisch ist ausverkauft.' },
    },
    {
      audio: 'Hallo Paul, hier ist Svenja. Du, das Linsencurry heute war super! Kannst du Frau Haller fragen, ob sie mir das Rezept gibt? Ich möchte es am Samstag für meine Eltern kochen. Und noch was: Morgen schaffe ich es nicht in die Kantine, ich habe eine Besprechung. Wir können ja übermorgen zusammen essen.',
      tf: { q: 'Svenja hat das Curry nicht geschmeckt.', ok: false, why: 'Es war super.' },
      mc: { q: 'Warum möchte Svenja das Rezept?', o: ['Sie arbeitet in der Kantine.', 'Sie will es für ihre Familie kochen.', 'Sie will es verkaufen.'], a: 1, why: 'Sie will es für ihre Eltern kochen.' },
    },
    {
      audio: 'Freiburg. Die Mensa der Universität bietet ab dem nächsten Semester jeden Tag zwei vegane Gerichte an. Fleisch gibt es nur noch an drei Tagen pro Woche. Die Studierenden hatten sich in einer Umfrage mehrheitlich für diese Änderung ausgesprochen. Die Preise bleiben gleich.',
      tf: { q: 'In der Mensa gibt es ab dem nächsten Semester jeden Tag Fleisch.', ok: false, why: 'Nur noch an drei Tagen pro Woche.' },
      mc: { q: 'Wer wollte die Änderung?', o: ['Die Köche.', 'Die Stadt.', 'Die meisten Studierenden.'], a: 2, why: 'Die Mehrheit in einer Umfrage.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch die Großküche eines Krankenhauses teil.',
    audio: 'Guten Morgen und willkommen in unserer Großküche! Ich bin Markus Schmid, der Küchenchef. Hier kochen wir jeden Tag rund 1500 Essen für Patienten, Mitarbeiter und Besucher. Bevor wir in die Küche gehen, müssen Sie bitte diese Haarnetze und Kittel anziehen. Das ist wegen der Hygiene sehr wichtig. Schmuck wie Ringe und Uhren legen Sie bitte in die Schließfächer. Unsere Arbeit beginnt schon um fünf Uhr morgens. Zuerst wird das Frühstück vorbereitet, danach beginnt das Kochen für den Mittag. Viele Patienten brauchen besondere Kost, zum Beispiel ohne Salz oder ohne Zucker. Deshalb haben wir eine eigene Diätküche mit zwei Ernährungsberaterinnen. In der Gemüseabteilung sehen Sie gleich, wie viel wir schneiden müssen: allein an einem Tag fast 300 Kilo Kartoffeln. Zum Schluss dürfen Sie unser Mittagessen probieren. Heute gibt es Gemüseeintopf, der ist übrigens vegetarisch.',
    items: [
      { q: 'Was müssen die Besucher vor dem Rundgang tun?', o: ['Ihre Hände desinfizieren.', 'Besondere Kleidung anziehen.', 'Ihre Taschen abgeben.'], a: 1, why: 'Haarnetze und Kittel anziehen.' },
      { q: 'Wann beginnt die Arbeit in der Küche?', o: ['Sehr früh am Morgen.', 'Um acht Uhr.', 'Am Mittag.'], a: 0, why: 'Schon um fünf Uhr morgens.' },
      { q: 'Warum gibt es eine Diätküche?', o: ['Weil die Mitarbeiter abnehmen wollen.', 'Weil Besucher dort essen.', 'Weil manche Kranke besonderes Essen brauchen.'], a: 2, why: 'Viele Patienten brauchen besondere Kost.' },
      { q: 'Was erfahren die Besucher über die Gemüseabteilung?', o: ['Dort arbeiten Ernährungsberaterinnen.', 'Dort wird sehr viel geschnitten.', 'Dort kocht man das Frühstück.'], a: 1, why: 'Fast 300 Kilo Kartoffeln an einem Tag.' },
      { q: 'Was bekommen die Besucher am Ende?', o: ['Ein Rezept.', 'Einen Kittel.', 'Etwas zum Probieren.'], a: 2, why: 'Sie dürfen das Mittagessen probieren.' },
    ],
  },
  chat: {
    context: 'Sie sind in der Kantine und hören, wie sich zwei Kolleginnen beim Mittagessen unterhalten.',
    audio: 'Sabine: Du isst ja das Curry! Ich dachte, du magst nichts Scharfes. Yasemin: Mag ich auch nicht. Aber Frau Haller hat das Rezept geändert, es ist jetzt viel milder. Probier mal! Sabine: Hm, wirklich lecker. Ich nehme sonst immer das Fleischgericht, aus Gewohnheit. Yasemin: Ich auch, früher. Aber seit mein Arzt gesagt hat, dass ich weniger Fleisch essen soll, nehme ich fast immer das vegetarische Gericht. Sabine: Und du wirst davon satt? Yasemin: Am Anfang hatte ich nachmittags oft Hunger. Jetzt nehme ich einfach noch einen Joghurt mit ins Büro. Sabine: Gute Idee. Weißt du, was ich schade finde? Dass es keinen Nachtisch mehr gibt. Yasemin: Doch, den gibt es noch, aber nur noch freitags. Die Küche will Zucker sparen. Sabine: Ach so. Na ja, ist vielleicht auch besser. Sag mal, gehst du nächste Woche zur Betriebsversammlung? Da wird über die neue Kantine gesprochen. Yasemin: Ja, ich will vorschlagen, dass es mehr Salat gibt. Kommst du mit? Sabine: Wenn ich bis dahin mein Projekt fertig habe, gern.',
    items: [
      { q: 'Yasemin isst normalerweise gern scharf.', ok: false, why: 'Sie mag nichts Scharfes.' },
      { q: 'Das Curry schmeckt jetzt weniger scharf.', ok: true, why: 'Es ist jetzt viel milder.' },
      { q: 'Sabine nimmt meistens das Gericht mit Fleisch.', ok: true, why: 'Aus Gewohnheit.' },
      { q: 'Yasemin isst wegen ihres Arztes weniger Fleisch.', ok: true, why: 'Ihr Arzt hat es ihr geraten.' },
      { q: 'Yasemin wurde vom vegetarischen Essen immer sofort satt.', ok: false, why: 'Am Anfang hatte sie nachmittags oft Hunger.' },
      { q: 'In der Kantine gibt es gar keinen Nachtisch mehr.', ok: false, why: 'Es gibt ihn noch, aber nur freitags.' },
      { q: 'Sabine kommt sicher zur Betriebsversammlung.', ok: false, why: 'Nur, wenn ihr Projekt fertig ist.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Arbeit & Leben“ diskutiert mit der Ernährungswissenschaftlerin Dr. Julia Beck und dem Metzgermeister Hans Kerner zum Thema „Brauchen wir weniger Fleisch in Kantinen?“.',
    example: { q: 'Viele Menschen essen täglich in einer Kantine.', who: 0 },
    speakers: ['Moderator', 'Frau Beck', 'Herr Kerner'],
    audio: 'Moderator: Willkommen bei „Arbeit & Leben“. Millionen Menschen essen jeden Tag in Kantinen. Immer mehr Firmen bieten dort weniger Fleisch an, manche gar keins mehr. Ist das richtig? Bei mir sind Frau Doktor Beck, Ernährungswissenschaftlerin, und Herr Kerner, Metzgermeister aus dem Schwarzwald. Frau Beck, warum sollten Kantinen weniger Fleisch anbieten? Frau Beck: Aus zwei Gründen. Erstens essen die meisten Deutschen viel mehr Fleisch, als gesund ist. Zweitens ist die Produktion von Fleisch schlecht für das Klima. Kantinen können hier viel verändern, weil sie so viele Menschen erreichen. Herr Kerner: Das sehe ich anders. Ich bin nicht gegen vegetarisches Essen, aber die Menschen sollen selbst entscheiden. Wenn die Kantine kein Fleisch mehr anbietet, holen sich viele mittags eine Bratwurst an der Ecke. Damit ist nichts gewonnen. Moderator: Viele Hörer haben geschrieben, dass das vegetarische Essen in ihrer Kantine langweilig ist. Frau Beck: Das ist leider oft so. Viele Köche haben nie gelernt, gut vegetarisch zu kochen. Da braucht es Weiterbildung. Herr Kerner: Und Qualität kostet Geld. Ich finde, wenn schon Fleisch, dann gutes Fleisch aus der Region, auch wenn es etwas teurer ist. Dann isst man automatisch weniger davon. Frau Beck: Da sind wir uns ausnahmsweise einig. Weniger, aber besser – das wäre ein guter Weg. Moderator: Und wer soll das bezahlen? Herr Kerner: Die Firmen. Ein gutes Mittagessen für die Mitarbeiter lohnt sich für jede Firma. Moderator: Vielen Dank Ihnen beiden. Nächste Woche sprechen wir über das Thema Kaffee am Arbeitsplatz.',
    items: [
      { q: 'Die meisten Menschen essen zu viel Fleisch.', who: 1 },
      { q: 'Kantinen haben großen Einfluss, weil dort viele Menschen essen.', who: 1 },
      { q: 'Ohne Fleisch in der Kantine kaufen manche Leute ihr Essen woanders.', who: 2 },
      { q: 'Viele Zuhörer finden das fleischlose Essen in ihrer Kantine nicht interessant.', who: 0 },
      { q: 'Köche sollten lernen, besser ohne Fleisch zu kochen.', who: 1 },
      { q: 'Teures Fleisch aus der Umgebung führt dazu, dass man weniger isst.', who: 2 },
      { q: 'Die Arbeitgeber sollten für gutes Essen zahlen.', who: 2 },
      { q: 'In der nächsten Sendung geht es um ein Getränk bei der Arbeit.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'In Ihrer Firma gab es einen vegetarischen Probiertag in der Kantine. Ihr Kollege Ben war im Urlaub. Schreiben Sie Ben eine E-Mail.',
      points: ['Beschreiben Sie: Was gab es?', 'Begründen Sie: Was hat Ihnen am besten geschmeckt?', 'Machen Sie einen Vorschlag für ein gemeinsames Mittagessen.'],
      words: 80,
      model: 'Hallo Ben,\n\nich hoffe, du hattest einen schönen Urlaub! Du hast am Dienstag etwas verpasst: In der Kantine gab es einen Probiertag mit zwei vegetarischen Gerichten, einer Lasagne und einem Curry. Am besten hat mir die Lasagne geschmeckt, weil sie viel Gemüse hatte und trotzdem richtig satt gemacht hat. Das Curry war mir ein bisschen zu scharf. Ab nächster Woche gibt es jeden Tag ein vegetarisches Gericht. Sollen wir am Montag zusammen essen gehen?\n\nViele Grüße\nMurat',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Essen am Arbeitsplatz“ gehört. Im Online-Gästebuch der Sendung schreibt Andrea: „Wer den ganzen Tag arbeitet, braucht mittags Fleisch. Vegetarisches Essen macht nicht satt.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Andreas Meinung.', 'Nennen Sie Vorteile oder Nachteile von vegetarischem Essen.', 'Geben Sie ein Beispiel aus Ihrem Alltag.'],
      words: 80,
      model: 'Liebe Andrea,\n\nich sehe das anders. Ich arbeite auf dem Bau und esse seit einem Jahr mittags meistens vegetarisch. Gerichte mit Linsen, Bohnen oder Kartoffeln machen sehr satt. Außerdem fühle ich mich nachmittags weniger müde als früher. Ein Nachteil ist, dass es in vielen Kantinen nur einen langweiligen Salat gibt. Da müssen die Köche noch viel lernen. Ich finde, jeder soll selbst wählen dürfen, aber es sollte immer ein gutes vegetarisches Gericht geben.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Die Küchenleiterin, Frau Haller, hat Sie gebeten, am Mittwoch bei einer Besprechung über den neuen Speiseplan dabei zu sein. Sie können nicht. Schreiben Sie Frau Haller eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund und machen Sie einen Vorschlag für den Speiseplan.'],
      words: 40,
      model: 'Sehr geehrte Frau Haller,\n\nvielen Dank für die Einladung. Leider kann ich am Mittwoch nicht teilnehmen, weil ich bei einem Kunden in Basel bin. Ich würde mir mehr Salate und Suppen wünschen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Team hat ein großes Projekt abgeschlossen. Sie möchten mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner ein gemeinsames Essen für alle organisieren.',
    points: ['Wo essen?', 'Wann?', 'Was essen (auch vegetarisch)?', 'Wer bezahlt?', 'Wer reserviert?'],
    topics: ['Sollten Kantinen weniger Fleisch anbieten?', 'Sollte gesundes Essen günstiger sein?'],
    partner: 'Ich spreche über die Frage, ob gesundes Essen günstiger sein sollte. Ich achte auf meine Ernährung, aber frisches Obst und Gemüse sind oft teurer als Fertiggerichte. In Kroatien, meinem Heimatland, kaufen viele Leute auf dem Markt, wo es billiger ist. Ein Vorteil von günstigem gesundem Essen ist, dass alle gesünder leben können. Ein Nachteil ist, dass die Bauern dann weniger verdienen. Ich finde, der Staat sollte gesundes Essen unterstützen. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was essen Sie selbst normalerweise in der Mittagspause?“',
    model: 'Ich spreche heute über die Frage, ob Kantinen weniger Fleisch anbieten sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. In meiner Firma gibt es seit einem Jahr jeden Tag ein vegetarisches Gericht, und ich nehme es oft. In Indien, wo ich herkomme, essen viele Menschen gar kein Fleisch. Ein Vorteil ist, dass es gesünder und besser für das Klima ist. Ein Nachteil ist, dass manche Kollegen unzufrieden sind. Ich finde, es sollte immer beides geben. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob gesundes Essen günstiger sein sollte. Zuerst erzähle ich von meiner Familie, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Mit drei Kindern ist es für uns schwer, immer frisches Gemüse zu kaufen. In Polen, wo ich herkomme, sind Lebensmittel etwas billiger. Ein Vorteil von niedrigen Preisen ist, dass Kinder gesünder essen. Ein Nachteil ist, dass der Staat Geld dafür braucht. Ich bin trotzdem dafür. Danke.',
  },
});
