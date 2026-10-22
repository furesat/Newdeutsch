import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 9 (topic and blog idea from Codex's case 9; fictional people and places). */
export const B1_TEST_09 = buildB1({
  number: 9,
  title: 'Ein Garten auf dem Balkon',
  photo: { cell: 8, alt: 'Gemüse und Kräuter in Kästen auf einem kleinen Balkon' },
  blog: {
    text: `JuliasGrüneEcke.de – Gärtnern auf vier Quadratmetern

Mittwoch, 14. Juni

Meine Wohnung in der Mainzer Neustadt hat keinen Garten, nur einen kleinen Balkon im dritten Stock. Letztes Frühjahr brauchte ich frisches Basilikum für eine Tomatensoße und habe mir im Supermarkt einen Topf gekauft. Der stand dann auf dem Balkon und wuchs so gut, dass ich mutig wurde: Petersilie, Schnittlauch, Erdbeeren, Tomaten …

Leider wuchs nicht alles. Die Tomaten blieben klein und grün. Eine Gärtnerin auf dem Wochenmarkt hat mir dann erklärt, dass mein Balkon nach Norden zeigt und Tomaten viel mehr Sonne brauchen. Sie hat mir Salat, Minze und Spinat empfohlen, die auch im Halbschatten wachsen. Seitdem klappt es viel besser.

Ein Problem war das Gewicht. Nasse Erde ist schwer, und ich hatte Angst um meinen alten Balkon. Deshalb stehen die großen Kästen jetzt direkt auf dem Boden an der Hauswand, und am Geländer hängen nur kleine Töpfe mit Kräutern. Im Sommer gieße ich früh am Morgen, bevor ich zur Arbeit fahre. Abends würde das Wasser die Schnecken anlocken, hat mir die Gärtnerin gesagt.

Als ich im August zwei Wochen in Portugal war, hat sich meine Nachbarin Frau Becker um alles gekümmert. Als Dank bekommt sie jetzt jede Woche frische Kräuter. Viele Leute aus dem Haus haben mich inzwischen nach Tipps gefragt. Deshalb plane ich für den Herbst ein kleines Treffen im Hof, bei dem wir Samen und Erfahrungen tauschen.

Bis bald, eure Julia`,
    example: { q: 'Julia wohnt in einer Wohnung ohne eigenen Garten.', a: 'Richtig' },
    items: [
      { q: 'Am Anfang hat Julia nur eine einzige Pflanze gekauft.', ok: true, why: 'Sie hat einen Topf Basilikum gekauft.' },
      { q: 'Julias Tomaten wuchsen sehr gut.', ok: false, why: 'Sie blieben klein und grün.' },
      { q: 'Auf Julias Balkon gibt es wenig Sonne.', ok: true, why: 'Der Balkon zeigt nach Norden.' },
      { q: 'Die schweren Pflanzkästen hängen am Geländer.', ok: false, why: 'Sie stehen auf dem Boden; am Geländer hängen nur kleine Töpfe.' },
      { q: 'Julia gießt ihre Pflanzen im Sommer am Abend.', ok: false, why: 'Sie gießt früh am Morgen.' },
      { q: 'Julia möchte mit Nachbarn Samen tauschen.', ok: true, why: 'Sie plant ein Treffen im Hof.' },
    ],
  },
  articles: [
    {
      text: `Gemüse über den Autos

Auf dem Dach eines Parkhauses mitten in Wiesbaden wachsen seit diesem Frühjahr Tomaten, Kürbisse und Sonnenblumen. Ein Verein hat dort 60 große Holzkisten aufgestellt, die Bürgerinnen und Bürger für eine Saison mieten können. Eine Kiste kostet 25 Euro; Erde, Wasser und Werkzeug sind inklusive.

Die Nachfrage war riesig: Alle Kisten waren nach wenigen Tagen vergeben, auf der Warteliste stehen über 200 Namen. „Viele Menschen in der Stadt haben keinen eigenen Garten, möchten aber trotzdem etwas anbauen“, sagt die Vereinsvorsitzende Ulrike Seifert. Besonders beliebt ist das Projekt bei Familien mit Kindern, die hier zum ersten Mal sehen, wie Gemüse wächst.

Einfach war der Anfang nicht. Weil das Dach nur ein bestimmtes Gewicht tragen kann, musste ein Fachmann die Pläne prüfen. Außerdem gibt es auf dem Dach keinen Wasseranschluss. Das Wasser wird deshalb in großen Tanks gesammelt, wenn es regnet.

aus einer hessischen Zeitung`,
      example: { q: 'Eine Holzkiste kann man …', a: 'für eine Saison mieten.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein neues Parkhaus in Wiesbaden.', 'einen Garten an einem ungewöhnlichen Ort in der Stadt.', 'einen Kurs für Kinder.'], a: 1, why: 'Auf einem Parkhausdach wird Gemüse angebaut.' },
        { q: 'Warum ist das Projekt so beliebt?', o: ['Weil die Kisten nichts kosten.', 'Weil es dort viele Parkplätze gibt.', 'Weil viele Stadtbewohner keinen Garten haben.'], a: 2, why: 'Viele haben keinen eigenen Garten, wollen aber etwas anbauen.' },
        { q: 'Woher kommt das Wasser für die Pflanzen?', o: ['Aus Regen, der gesammelt wird.', 'Aus einer Leitung im Parkhaus.', 'Die Mieter bringen es mit.'], a: 0, why: 'Regenwasser wird in großen Tanks gesammelt.' },
      ],
    },
    {
      text: `Honig vom Rathausdach

Seit drei Jahren stehen auf dem Dach des Rathauses in Darmstadt sechs Bienenstöcke. Betreut werden sie von einem Hobby-Imker, der im Rathaus als Hausmeister arbeitet. Im letzten Sommer haben die Bienen über 100 Kilo Honig produziert. Er wird im Bürgerbüro in kleinen Gläsern verkauft; das Geld bekommt ein Kindergarten.

Dass Bienen in der Stadt gut leben, überrascht viele. Doch in Städten gibt es oft mehr verschiedene Blumen als auf dem Land, wo auf großen Feldern nur eine Pflanze wächst. Außerdem werden in Gärten und Parks seltener Mittel gegen Insekten benutzt.

Nicht alle Mitarbeiter im Rathaus waren am Anfang begeistert. Einige hatten Angst, gestochen zu werden. Passiert ist das bisher aber nur einmal – dem Imker selbst. Inzwischen gibt es sogar eine Warteliste von Kolleginnen und Kollegen, die beim Honigernten helfen möchten.

aus einer deutschen Tageszeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['auf einem öffentlichen Gebäude Honig produziert wird.', 'ein Kindergarten Bienen hält.', 'das Rathaus neue Mitarbeiter sucht.'], a: 0, why: 'Auf dem Rathausdach stehen Bienenstöcke.' },
        { q: 'Warum geht es den Bienen in der Stadt gut?', o: ['Weil es in der Stadt wärmer ist.', 'Weil es dort mehr Arten von Blüten gibt.', 'Weil es dort keine Felder gibt.'], a: 1, why: 'In Städten gibt es oft mehr verschiedene Blumen.' },
        { q: 'Wie denken die Mitarbeiter heute über die Bienen?', o: ['Viele haben noch immer Angst.', 'Sie wollen, dass die Bienen wegkommen.', 'Viele möchten bei der Arbeit mit den Bienen helfen.'], a: 2, why: 'Es gibt eine Warteliste für das Honigernten.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Freundinnen und Freunde interessieren sich für Pflanzen und Gärten.',
    example: { q: 'Carla möchte am Wochenende lernen, welche wilden Pflanzen man essen kann.', a: 3 },
    ads: [
      'Gartencenter Grünwerk\nAlles für Balkon und Garten: Pflanzen, Erde, Kästen. Kostenlose Beratung am Samstag.\nwww.gruenwerk-mainz.de',
      'Kleingarten zu verpachten\nGarten mit Gartenhaus, 300 m², in Mainz-Bretzenheim. Pacht 280 € im Jahr. Nur an Mitglieder des Vereins.\nTel. 06131 55 21 44',
      'Pflanzentauschbörse\nAm 2. Mai im Stadtpark: Ableger, Samen und Pflanzen tauschen. Kein Verkauf, nur Tausch!\nwww.pflanzentausch-mainz.de',
      'Kräuterwanderung\nMit einer Biologin durch die Rheinwiesen: wilde Kräuter erkennen und sammeln. Sonntag, 10 Uhr, 8 €.\nwww.natur-erleben-rheinhessen.de',
      'Gärtner für Ihren Garten\nRasen mähen, Hecken schneiden, Laub entfernen – wir machen das für Sie. Kostenloses Angebot vor Ort.\nTel. 06131 99 40 12',
      'Workshop: Gemüse im Topf\nSo wachsen Tomaten, Paprika und Salat auf kleinstem Raum. Samstag 14–17 Uhr, Material inklusive.\nwww.vhs-mainz.de',
      'Blumen-Abo fürs Büro\nJede Woche frische Blumen für Ihr Büro oder Ihre Praxis, inklusive Lieferung.\nwww.bluemchen-abo.de',
      'Schulgarten sucht Helfer\nWer hilft unseren Grundschulkindern in den Sommerferien beim Gießen? Ehrenamtlich, zwei Stunden pro Woche.\nschulgarten@grundschule-mainz.de',
      'Pflanzen-Doktor\nIhre Zimmerpflanze hat gelbe Blätter? Schicken Sie uns ein Foto, wir beraten online. 5 € pro Frage.\nwww.pflanzendoktor.de',
      'Imkerei Weber\nHonig aus der Region, direkt vom Imker. Verkauf jeden Freitag auf dem Wochenmarkt.\nwww.imkerei-weber.de',
    ],
    situations: [
      { q: 'Frau Klein möchte lernen, wie man auf ihrem kleinen Balkon Gemüse anbaut.', a: 5, why: 'f) Workshop: Gemüse im Topf auf kleinstem Raum.' },
      { q: 'Herr Roth möchte einen eigenen Garten mit einer Hütte, in dem er am Wochenende sein kann.', a: 1, why: 'b) Kleingarten mit Gartenhaus.' },
      { q: 'Lea hat zu viele Ableger von ihren Pflanzen und möchte dafür andere bekommen.', a: 2, why: 'c) Pflanzentauschbörse.' },
      { q: 'Die Zimmerpflanze von Herrn Meyer verliert Blätter, und er möchte schnell einen Rat.', a: 8, why: 'i) Pflanzen-Doktor berät online.' },
      { q: 'Familie Schäfer hat keine Zeit mehr, ihren großen Garten selbst zu pflegen.', a: 4, why: 'e) Gärtner übernimmt die Gartenarbeit.' },
      { q: 'Frau Wolf ist Rentnerin und möchte sich im Sommer mit Kindern um Pflanzen kümmern.', a: 7, why: 'h) Schulgarten sucht Helfer für die Sommerferien.' },
      { q: 'Tim sucht einen Kurs, in dem er lernt, kleine Bonsai-Bäume zu schneiden.', a: null, why: 'Keine Anzeige bietet so einen Kurs an.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über den Plan der Stadt, aus einem großen Parkplatz einen Park zu machen.',
    question: 'Ist die Person für den Park?',
    example: { name: 'Bernd, 61, Mainz', yes: true, text: 'Ich wohne direkt am Parkplatz und sehe jeden Tag nur Autos und Beton. Ein bisschen Grün würde allen guttun. Ich freue mich auf den Park!' },
    people: [
      { name: 'Sabine, 42, Mainz', yes: false, why: 'Ihre Kunden kommen mit dem Auto.', text: 'Ich habe ein kleines Geschäft in der Nähe. Viele Kunden kommen mit dem Auto. Wenn der Parkplatz wegfällt, kommen sie nicht mehr. Ich bin dagegen.' },
      { name: 'Ali, 35, Wiesbaden', yes: true, why: 'Bäume kühlen die heiße Innenstadt.', text: 'Im Sommer ist es in der Innenstadt furchtbar heiß. Bäume geben Schatten und kühlen die Luft. Wir brauchen jeden Park, den wir bekommen können.' },
      { name: 'Herta, 77, Mainz', yes: true, why: 'Sie könnte sich dort ausruhen und Leute treffen.', text: 'Für ältere Menschen wie mich gibt es kaum Bänke in der Stadt. In einem Park könnte ich mich ausruhen und andere Leute treffen. Ich finde die Idee wunderbar.' },
      { name: 'Tobias, 29, Mainz', yes: false, why: 'Er braucht den Parkplatz nachts.', text: 'Ich arbeite im Schichtdienst und komme nachts mit dem Auto. Busse fahren um diese Zeit nicht. Ohne den Parkplatz weiß ich nicht, wo ich parken soll.' },
      { name: 'Monika, 50, Ingelheim', yes: true, why: 'Es gibt genug Parkhäuser in der Nähe.', text: 'Natürlich brauchen manche Menschen Parkplätze. Aber es gibt zwei Parkhäuser in der Nähe, die nie voll sind. Deshalb unterstütze ich den Plan.' },
      { name: 'Kemal, 38, Mainz', yes: false, why: 'Er glaubt nicht, dass der Park gepflegt wird.', text: 'Ein Park ist schön, aber wer bezahlt die Pflege? Die Stadt hat kein Geld, und nach zwei Jahren sieht es dort aus wie auf einer Müllkippe. Ich glaube nicht an das Projekt.' },
      { name: 'Lisa, 24, Mainz', yes: true, why: 'Ein Park wäre für sie ein Ort zum Lernen und Entspannen.', text: 'Ich studiere hier und wohne in einer kleinen Wohnung ohne Balkon. Ein Park wäre für mich ein Ort zum Lernen und Entspannen. Bitte baut ihn!' },
    ],
  },
  rules: {
    context: 'Sie haben ein Beet in einem Gemeinschaftsgarten gemietet und lesen die Gartenordnung.',
    text: `Gemeinschaftsgarten „Grüne Oase“ – Gartenordnung

Beete
Jedes Mitglied bekommt ein Beet für eine Saison. Wer sein Beet vier Wochen lang nicht pflegt, bekommt eine Erinnerung. Danach kann das Beet an jemanden von der Warteliste gehen.

Wasser
Gegossen wird mit dem Regenwasser aus den Tonnen. Den Wasserhahn am Haus benutzen Sie bitte nur, wenn die Tonnen leer sind.

Werkzeug
Werkzeug finden Sie im Schuppen. Der Schlüssel liegt in einem Kasten neben der Tür; den Code bekommen Sie bei der Anmeldung. Bitte reinigen Sie das Werkzeug nach der Benutzung.

Gemeinsame Arbeit
Einmal im Monat treffen wir uns samstags zur gemeinsamen Gartenarbeit. Wer nicht kommen kann, übernimmt bitte eine andere Aufgabe, zum Beispiel das Gießen, wenn andere Mitglieder im Urlaub sind.`,
    items: [
      { q: 'Was passiert, wenn man sich lange nicht um sein Beet kümmert?', o: ['Man muss eine Strafe zahlen.', 'Man bekommt zuerst einen Hinweis.', 'Das Beet wird sofort weitergegeben.'], a: 1, why: 'Nach vier Wochen bekommt man eine Erinnerung.' },
      { q: 'Womit soll man normalerweise gießen?', o: ['Mit Wasser aus dem Hahn.', 'Mit Wasser, das man selbst mitbringt.', 'Mit gesammeltem Regenwasser.'], a: 2, why: 'Gegossen wird mit dem Regenwasser aus den Tonnen.' },
      { q: 'Wie kommt man an das Werkzeug?', o: ['Mit einem Code für den Schlüsselkasten.', 'Man fragt die Nachbarn.', 'Man kauft es im Schuppen.'], a: 0, why: 'Den Code bekommt man bei der Anmeldung.' },
      { q: 'Wer bei der gemeinsamen Arbeit fehlt, …', o: ['darf nicht mehr Mitglied sein.', 'soll auf andere Weise helfen.', 'muss das Werkzeug reinigen.'], a: 1, why: 'Man übernimmt eine andere Aufgabe.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Frau Lehmann, hier ist das Gartencenter Grünwerk. Die Balkonkästen, die Sie bestellt haben, sind angekommen. Leider fehlen noch die passenden Halterungen, die kommen erst nächste Woche. Sie können die Kästen aber schon jetzt abholen. Wenn Sie lieber alles zusammen haben möchten, rufen wir Sie an, sobald die Halterungen da sind.',
      tf: { q: 'Frau Lehmanns Bestellung ist komplett angekommen.', ok: false, why: 'Die Halterungen fehlen noch.' },
      mc: { q: 'Was kann Frau Lehmann tun?', o: ['Die Kästen schon jetzt holen.', 'Andere Halterungen kaufen.', 'Die Bestellung zurückgeben.'], a: 0, why: 'Sie kann die Kästen schon jetzt abholen.' },
    },
    {
      audio: 'Und hier unser Gartentipp der Woche: Bei der Hitze in den nächsten Tagen brauchen Balkonpflanzen besonders viel Wasser. Gießen Sie am besten frühmorgens, nicht in der Mittagssonne. Pflanzen in dunklen Töpfen werden schnell zu heiß. Stellen Sie sie mittags am besten in den Schatten. Und vergessen Sie die Vögel nicht: Eine flache Schale mit Wasser hilft ihnen sehr.',
      tf: { q: 'Man sollte die Pflanzen in der Mittagszeit gießen.', ok: false, why: 'Am besten frühmorgens, nicht in der Mittagssonne.' },
      mc: { q: 'Was wird für Vögel empfohlen?', o: ['Futter auf den Balkon legen.', 'Eine Schale mit Wasser aufstellen.', 'Ein Vogelhaus bauen.'], a: 1, why: 'Eine flache Schale mit Wasser.' },
    },
    {
      audio: 'Liebe Besucherinnen und Besucher der Gartenschau, in zehn Minuten beginnt auf der Seebühne die Vorführung „Gärtnern auf kleinem Raum“. Die Teilnahme ist kostenlos. Im Anschluss können Sie an unserem Stand Pflanzen kaufen. Bitte beachten Sie: Wegen des starken Windes ist der Aussichtsturm heute geschlossen.',
      tf: { q: 'Für die Vorführung muss man extra bezahlen.', ok: false, why: 'Die Teilnahme ist kostenlos.' },
      mc: { q: 'Was ist heute nicht möglich?', o: ['Pflanzen kaufen.', 'Die Vorführung besuchen.', 'Auf den Turm steigen.'], a: 2, why: 'Der Aussichtsturm ist wegen des Windes geschlossen.' },
    },
    {
      audio: 'Hallo Julia, hier ist Frau Becker. Ich gieße gerade deine Pflanzen. Den Salat haben leider die Schnecken gefressen, das tut mir leid. Aber die Erdbeeren sind reif. Darf ich ein paar für meine Enkelin nehmen? Und noch etwas: Einer deiner Kästen hat ein Loch, das Wasser läuft auf meinen Balkon. Vielleicht kannst du ihn nach dem Urlaub austauschen.',
      tf: { q: 'Frau Becker kümmert sich während Julias Urlaub um die Pflanzen.', ok: true, why: 'Sie gießt gerade Julias Pflanzen.' },
      mc: { q: 'Was ist mit einem Kasten passiert?', o: ['Er ist kaputt und verliert Wasser.', 'Er ist vom Balkon gefallen.', 'Die Schnecken sind darin.'], a: 0, why: 'Er hat ein Loch, das Wasser läuft heraus.' },
    },
    {
      audio: 'Mainz. Die Stadt will mehr Grün auf die Dächer bringen. Wer sein Garagen- oder Hausdach bepflanzt, bekommt ab Juli bis zu 50 Prozent der Kosten zurück, höchstens aber 5000 Euro. Anträge kann man ab sofort online stellen. Die Stadt hofft, dass die Dächer im Sommer die Hitze in der Innenstadt verringern.',
      tf: { q: 'Die Stadt unterstützt grüne Dächer mit Geld.', ok: true, why: 'Bis zu 50 Prozent der Kosten.' },
      mc: { q: 'Warum möchte die Stadt grüne Dächer?', o: ['Damit es mehr Gemüse gibt.', 'Damit die Häuser schöner aussehen.', 'Damit es im Sommer weniger heiß ist.'], a: 2, why: 'Die Dächer sollen die Hitze verringern.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch einen Botanischen Garten teil.',
    audio: 'Herzlich willkommen im Botanischen Garten! Ich bin Doktor Klaus Neumann und arbeite hier als Biologe. Unser Rundgang dauert etwa eine Stunde. Wir beginnen im Tropenhaus. Dort ist es sehr warm und feucht, deshalb können Sie Ihre Jacken hier am Eingang an die Haken hängen. Im Tropenhaus wachsen Bananen, Kaffee und Kakao. Bitte berühren Sie die Pflanzen nicht, manche sind giftig. Danach gehen wir in den Steingarten mit Pflanzen aus den Alpen. Viele von ihnen blühen nur wenige Wochen im Jahr, und Sie haben Glück: Gerade jetzt ist die beste Zeit. Zum Schluss besuchen wir unseren Schaugarten für Balkon und Terrasse. Dort zeigen wir, welche Pflanzen auch auf einem kleinen Balkon wachsen. Samen davon können Sie im Shop kaufen. Fotos für private Zwecke sind überall erlaubt. Und noch ein Hinweis: Der Garten schließt heute schon um 17 Uhr, weil abends eine Veranstaltung stattfindet.',
    items: [
      { q: 'Was können die Besucher am Eingang machen?', o: ['Ihre Jacken aufhängen.', 'Eine Karte kaufen.', 'Kaffee trinken.'], a: 0, why: 'Jacken an die Haken am Eingang hängen.' },
      { q: 'Warum soll man im Tropenhaus nichts anfassen?', o: ['Weil die Pflanzen sehr selten sind.', 'Weil einige Pflanzen gefährlich sind.', 'Weil es sehr heiß ist.'], a: 1, why: 'Manche Pflanzen sind giftig.' },
      { q: 'Was ist besonders am Steingarten?', o: ['Er ist nur im Winter offen.', 'Er ist ganz neu.', 'Viele Pflanzen blühen gerade jetzt.'], a: 2, why: 'Gerade jetzt ist die beste Zeit.' },
      { q: 'Im Shop kann man …', o: ['Fotos kaufen.', 'Samen für Balkonpflanzen kaufen.', 'Gartengeräte leihen.'], a: 1, why: 'Samen der Balkonpflanzen gibt es im Shop.' },
      { q: 'Warum schließt der Garten heute früher?', o: ['Wegen des Wetters.', 'Wegen Bauarbeiten.', 'Wegen einer Abendveranstaltung.'], a: 2, why: 'Abends findet eine Veranstaltung statt.' },
    ],
  },
  chat: {
    context: 'Sie sind im Treppenhaus und hören, wie sich zwei Nachbarinnen unterhalten.',
    audio: 'Frau Becker: Julia! Schön, dass du wieder da bist. Wie war Portugal? Julia: Wunderbar, danke! Und vielen Dank, dass Sie sich um meine Pflanzen gekümmert haben. Frau Becker: Gern geschehen. Aber leider haben es nicht alle geschafft. Der Salat ist weg, die Schnecken waren schneller als ich. Julia: Das macht nichts. Ich pflanze im September einfach neuen. Hat es die ganze Zeit nicht geregnet? Frau Becker: Nur einmal, in der ersten Woche. Ich musste jeden Morgen gießen. Julia: Oje, das tut mir leid. Das war bestimmt viel Arbeit. Frau Becker: Ach was, das hat mir Spaß gemacht. Meine Enkelin war auch zwei Tage da und hat mitgeholfen. Sie hat übrigens ein paar Erdbeeren gegessen, ich hoffe, das ist in Ordnung. Julia: Natürlich! Dafür sind sie ja da. Ich habe Ihnen übrigens etwas aus Portugal mitgebracht, eine Flasche Olivenöl. Frau Becker: Das wäre doch nicht nötig gewesen! Julia: Doch, doch. Und im Oktober mache ich ein Treffen im Hof, für alle, die Pflanzen haben. Kommen Sie auch? Frau Becker: Gern. Ich bringe Ableger von meinen Geranien mit.',
    items: [
      { q: 'Julia war im Urlaub in Spanien.', ok: false, why: 'Sie war in Portugal.' },
      { q: 'Ein Teil der Pflanzen hat den Urlaub nicht überlebt.', ok: true, why: 'Den Salat haben die Schnecken gefressen.' },
      { q: 'Während Julias Urlaub hat es oft geregnet.', ok: false, why: 'Nur einmal, in der ersten Woche.' },
      { q: 'Frau Becker fand das Gießen anstrengend.', ok: false, why: 'Es hat ihr Spaß gemacht.' },
      { q: 'Frau Beckers Enkelin hat beim Gießen geholfen.', ok: true, why: 'Sie war zwei Tage da und hat mitgeholfen.' },
      { q: 'Julia hat Frau Becker ein Geschenk mitgebracht.', ok: true, why: 'Eine Flasche Olivenöl.' },
      { q: 'Frau Becker kommt zu Julias Treffen.', ok: true, why: '„Gern. Ich bringe Ableger … mit.“' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Stadt im Wandel“ diskutiert mit der Landschaftsarchitektin Carola Weiß und dem Bauunternehmer Frank Hoffmann zum Thema „Brauchen Städte mehr Grünflächen?“.',
    example: { q: 'In vielen Städten gibt es zu wenige Wohnungen.', who: 0 },
    speakers: ['Moderatorin', 'Frau Weiß', 'Herr Hoffmann'],
    audio: 'Moderatorin: Willkommen bei „Stadt im Wandel“. In vielen Städten fehlen Wohnungen, gleichzeitig fordern die Bürger mehr Parks und Bäume. Wie passt das zusammen? Darüber spreche ich mit Frau Weiß, Landschaftsarchitektin, und mit Herrn Hoffmann, der Wohnhäuser baut. Frau Weiß, warum brauchen Städte mehr Grün? Frau Weiß: Weil es in den Sommern immer heißer wird. Ein Park kann die Temperatur in seiner Umgebung um mehrere Grad senken. Außerdem sind Grünflächen wichtig für die Gesundheit. Wer einen Park in der Nähe hat, bewegt sich mehr. Herr Hoffmann: Das bestreite ich gar nicht. Aber wir brauchen auch dringend Wohnungen. Jede freie Fläche, die wir nicht bebauen, macht die Mieten teurer. Moderatorin: Viele Hörer haben uns geschrieben, dass sie gern einen Garten hätten, aber keinen finden. Frau Weiß: Genau. Deshalb sollte man bei jedem neuen Haus Dachgärten oder Gemeinschaftsgärten einplanen. Das kostet nicht viel Platz. Herr Hoffmann: Das machen wir in unseren neuen Projekten schon. Allerdings werden die Wohnungen dadurch etwas teurer, und das muss man den Mietern auch sagen. Moderatorin: Wer sollte für Parks bezahlen? Herr Hoffmann: Das ist Aufgabe der Stadt. Private Firmen können nicht alles übernehmen. Frau Weiß: Ich finde, auch Bürger können mithelfen, zum Beispiel als Paten für Bäume vor ihrem Haus. Das gibt es in einigen Städten schon. Moderatorin: Vielen Dank, das war eine spannende Diskussion. Und zum Schluss ein Hinweis: Am Samstag pflanzt die Stadt im Volkspark hundert neue Bäume, und jeder kann mitmachen.',
    items: [
      { q: 'Grünflächen machen die Luft in der Umgebung kühler.', who: 1 },
      { q: 'Wer in der Nähe eines Parks wohnt, ist körperlich aktiver.', who: 1 },
      { q: 'Wenn weniger gebaut wird, steigen die Mieten.', who: 2 },
      { q: 'Viele Zuhörer wünschen sich einen eigenen Garten.', who: 0 },
      { q: 'Grün auf Dächern braucht wenig zusätzlichen Platz.', who: 1 },
      { q: 'Grüne Dächer machen Wohnungen etwas teurer.', who: 2 },
      { q: 'Für Parks ist die Stadt verantwortlich.', who: 2 },
      { q: 'Alle können am Wochenende beim Pflanzen von Bäumen helfen.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben auf Ihrem Balkon zum ersten Mal Gemüse angebaut. Ihre Freundin Nina hat einen Garten und gibt Ihnen oft Tipps. Schreiben Sie Nina eine E-Mail.',
      points: ['Beschreiben Sie: Was wächst auf Ihrem Balkon?', 'Begründen Sie: Was hat funktioniert und was nicht?', 'Machen Sie einen Vorschlag für einen Besuch.'],
      words: 80,
      model: 'Liebe Nina,\n\ndu wirst es nicht glauben: Auf meinem Balkon wachsen jetzt Tomaten, Salat und drei Sorten Kräuter! Der Salat und die Kräuter sind wunderbar, die habe ich schon oft gegessen. Mit den Tomaten hatte ich weniger Glück, sie sind noch ganz grün. Ich glaube, sie bekommen zu wenig Sonne. Kannst du mir vielleicht einen Tipp geben? Komm doch nächstes Wochenende vorbei, dann zeige ich dir alles, und wir machen zusammen einen Salat.\n\nLiebe Grüße\nElif',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Fernsehen eine Sendung zum Thema „Grün in der Stadt“ gesehen. Im Online-Gästebuch der Sendung schreibt Klaus: „Für Parks gibt es in unserer Stadt keinen Platz. Wir brauchen Wohnungen, keine Blumen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf die Meinung von Klaus.', 'Nennen Sie Vorteile oder Nachteile von Parks.', 'Geben Sie ein Beispiel aus Ihrer Stadt.'],
      words: 80,
      model: 'Hallo Klaus,\n\nich verstehe, dass Wohnungen sehr wichtig sind. Trotzdem finde ich, dass eine Stadt auch Parks braucht. Im Sommer ist es zwischen den Häusern oft unerträglich heiß, und Bäume machen die Luft kühler. Außerdem können sich Kinder dort bewegen und ältere Menschen andere treffen. In meiner Stadt wurde vor zwei Jahren ein kleiner Park neben neuen Wohnhäusern gebaut. Seitdem ist dort immer viel los. Ich glaube, man kann beides planen: Wohnungen und Grün.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihre Vermieterin, Frau Schulte, hat Sie eingeladen, bei einem Treffen über die Gestaltung des Innenhofs mitzureden. Sie haben an dem Termin keine Zeit. Schreiben Sie Frau Schulte eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund und machen Sie einen Vorschlag für den Hof.'],
      words: 40,
      model: 'Sehr geehrte Frau Schulte,\n\nvielen Dank für die Einladung. Leider kann ich am Montag nicht kommen, weil ich Spätdienst habe. Ich würde mich sehr über ein paar Bänke und Blumenkästen im Hof freuen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs möchte den grauen Hof der Sprachschule mit Pflanzen schöner machen. Sie planen die Aktion mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Welche Pflanzen?', 'Wann arbeiten wir?', 'Was kostet das und wer zahlt?', 'Wer kümmert sich später darum?', 'Wen fragen wir um Erlaubnis?'],
    topics: ['Sollte jede Stadt mehr Grünflächen haben?', 'Ist ein eigener Garten heute noch wichtig?'],
    partner: 'Ich spreche über die Frage, ob ein eigener Garten heute noch wichtig ist. Meine Eltern hatten früher einen großen Garten mit Obstbäumen, und ich habe dort jeden Sommer gespielt. In Armenien, meinem Heimatland, haben auf dem Land fast alle Familien einen Garten. Ein Vorteil ist, dass man eigenes Obst und Gemüse hat. Ein Nachteil ist, dass ein Garten viel Arbeit macht. Ich finde, ein kleiner Garten oder ein Balkon reicht auch. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wo gehen Sie in Ihrer Stadt gern ins Grüne?“',
    model: 'Ich spreche heute über die Frage, ob jede Stadt mehr Grünflächen haben sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich wohne in einer Straße ohne einen einzigen Baum, und im Sommer ist es dort sehr heiß. In Ägypten, wo ich herkomme, gibt es in den großen Städten nur wenige Parks. Ein Vorteil von Grünflächen ist, dass die Luft besser wird. Ein Nachteil ist, dass dann weniger Platz für Wohnungen bleibt. Ich finde, jede Stadt braucht mehr Grün. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob ein eigener Garten heute noch wichtig ist. Zuerst erzähle ich von meiner Familie, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Wir haben einen kleinen Schrebergarten am Stadtrand, wo wir am Wochenende grillen. In Rumänien, wo ich herkomme, pflanzen viele Menschen ihr eigenes Gemüse an. Ein Vorteil ist die frische Luft, ein Nachteil sind die Kosten. Ich finde, ein Garten ist ein großes Glück, aber man braucht viel Zeit. Danke.',
  },
});
