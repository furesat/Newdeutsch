import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 7 (topic and blog idea from Codex's case 7; fictional people and places). */
export const B1_TEST_07 = buildB1({
  number: 7,
  title: 'Einkaufen ohne Verpackung',
  photo: { cell: 6, alt: 'Gemüse und Getreide in mitgebrachten Behältern' },
  blog: {
    text: `SarasSpeisekammer.at – einfach, saisonal, selbst gemacht

Donnerstag, 10. Oktober

Ich wollte schon lange weniger Plastik wegwerfen, aber ehrlich gesagt war mir das Einkaufen ohne Verpackung zu kompliziert. Als im September in Wilten, meinem Viertel in Innsbruck, ein kleiner Unverpacktladen aufgemacht hat, hat mich meine Schwester einfach mitgenommen. Natürlich hatte ich die Hälfte der Gläser zu Hause vergessen.

Das war aber kein Problem. Im Laden stehen Pfandgläser, die man für zwei Euro ausleihen kann. Das Prinzip ist einfach: Man stellt das leere Glas zuerst auf die Waage an der Kasse, dann füllt man es an den großen Behältern selbst. Beim Bezahlen wird das Gewicht des Glases abgezogen.

Ich kaufe dort inzwischen vor allem Reis, Nudeln, Linsen und Haferflocken, außerdem Seife und Waschmittel. Obst und Gemüse hole ich weiter am Markt. Was mich überrascht hat: Nicht alles im Laden kommt aus Tirol. Reis zum Beispiel wächst hier ja nicht. Die Besitzerin sagt aber ehrlich, woher jedes Produkt stammt.

Billiger ist es übrigens nicht immer. Nudeln kosten etwas mehr als im Supermarkt, Gewürze dafür deutlich weniger, weil man nur die Menge kauft, die man braucht. Der größte Unterschied ist für mich die Planung: Am Sonntag schreibe ich eine Liste und stelle die leeren Gläser schon an die Tür. Dienstags gehe ich dann auf dem Weg von der Arbeit einkaufen.

Bis bald, eure Sara`,
    example: { q: 'Saras Schwester kam beim ersten Besuch mit.', a: 'Richtig' },
    items: [
      { q: 'Sara hatte beim ersten Einkauf alles dabei, was sie brauchte.', ok: false, why: 'Sie hatte die Hälfte der Gläser vergessen.' },
      { q: 'Wer keine Gläser mitbringt, kann im Laden welche bekommen.', ok: true, why: 'Es gibt Pfandgläser für zwei Euro.' },
      { q: 'Das Glas wird erst nach dem Einkauf gewogen.', ok: false, why: 'Das leere Glas kommt zuerst auf die Waage.' },
      { q: 'Sara kauft im Laden auch frisches Gemüse.', ok: false, why: 'Obst und Gemüse holt sie weiter am Markt.' },
      { q: 'Die Besitzerin informiert, woher die Waren kommen.', ok: true, why: 'Sie sagt ehrlich, woher jedes Produkt stammt.' },
      { q: 'Sara kauft einmal in der Woche zu einer festen Zeit ein.', ok: true, why: 'Sie plant am Sonntag und kauft dienstags ein.' },
    ],
  },
  articles: [
    {
      text: `Nachfüllen statt neu kaufen

Eine große Supermarktkette testet in fünf Filialen in Wien und Graz sogenannte Nachfüllstationen. Kundinnen und Kunden können dort Waschmittel, Spülmittel und Duschgel in ihre alten Flaschen füllen. Bezahlt wird nach Gewicht, und der Preis liegt etwa zehn Prozent unter dem der verpackten Produkte.

Die ersten Monate zeigen allerdings, dass sich Gewohnheiten nur langsam ändern. Nur ungefähr jeder zwanzigste Kunde nutzt die Stationen regelmäßig. „Viele wissen gar nicht, dass es das Angebot gibt, oder sie haben ihre Flasche nicht dabei“, sagt Projektleiter Martin Reiter. Die Kette will deshalb an den Eingängen Schilder aufstellen und leere Flaschen verkaufen, die man immer wieder füllen kann.

Umweltorganisationen finden den Versuch gut, fordern aber mehr: Auch Lebensmittel wie Reis oder Müsli sollten in großen Supermärkten ohne Verpackung angeboten werden. Die Kette lehnt das vorerst ab, weil die Hygieneregeln dafür strenger sind.

aus einer österreichischen Tageszeitung`,
      example: { q: 'An den Stationen kann man …', a: 'Produkte zum Waschen und Putzen nachfüllen.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['neue Filialen in Wien und Graz.', 'einen Versuch, Haushaltsprodukte ohne neue Flasche zu verkaufen.', 'billige Lebensmittel.'], a: 1, why: 'Eine Supermarktkette testet Nachfüllstationen für Waschmittel und Duschgel.' },
        { q: 'Warum nutzen bisher wenige Kunden die Stationen?', o: ['Weil die Produkte teurer sind.', 'Weil die Stationen oft kaputt sind.', 'Weil viele das Angebot nicht kennen oder keine Flasche dabeihaben.'], a: 2, why: 'So erklärt es der Projektleiter.' },
        { q: 'Was fordern Umweltorganisationen?', o: ['Auch Lebensmittel soll es ohne Packung geben.', 'Die Stationen sollen wieder weg.', 'Die Preise sollen sinken.'], a: 0, why: 'Reis oder Müsli sollen ohne Verpackung angeboten werden.' },
      ],
    },
    {
      text: `Der Becher, der wiederkommt

Wer in Bregenz einen Kaffee zum Mitnehmen kauft, bekommt ihn in vielen Cafés inzwischen in einem grünen Mehrwegbecher. Für den Becher zahlt man einen Euro Pfand. Zurückgeben kann man ihn in jedem der 40 Cafés und Bäckereien, die beim System mitmachen – nicht nur dort, wo man ihn bekommen hat. Die Becher werden gespült und bis zu 500 Mal verwendet.

Die Idee stammt von zwei Studentinnen, die sich über die vollen Mülleimer in der Innenstadt geärgert haben. Am Anfang machten nur drei Cafés mit. Heute unterstützt auch die Stadt das Projekt: Sie hat die ersten 10 000 Becher bezahlt.

Ein Problem gibt es noch: Viele Kunden nehmen den Becher mit nach Hause und bringen ihn nie zurück. Etwa jeder vierte Becher fehlt. Die Gründerinnen wollen deshalb eine App einführen, die an die Rückgabe erinnert.

aus einer Vorarlberger Wochenzeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['man Kaffeebecher in Bregenz mehrmals benutzen kann.', 'Cafés in Bregenz schließen müssen.', 'zwei Studentinnen ein Café eröffnet haben.'], a: 0, why: 'In vielen Cafés gibt es Mehrwegbecher mit Pfand.' },
        { q: 'Wo kann man einen Becher zurückgeben?', o: ['Nur dort, wo man ihn gekauft hat.', 'In allen Geschäften, die beim Projekt dabei sind.', 'Bei der Stadt.'], a: 1, why: 'In jedem der 40 Cafés und Bäckereien im System.' },
        { q: 'Welches Problem gibt es?', o: ['Die Becher gehen schnell kaputt.', 'Die Stadt will nicht mehr zahlen.', 'Viele Becher kommen nicht zurück.'], a: 2, why: 'Etwa jeder vierte Becher fehlt.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Bekannten möchten umweltfreundlicher leben und suchen passende Angebote.',
    example: { q: 'Nadine möchte selbst Seife herstellen.', a: 3 },
    ads: [
      'Gemüsekiste vom Biohof\nJede Woche eine Kiste mit Gemüse der Saison direkt vor Ihre Tür. Mindestlaufzeit drei Monate.\nwww.biohof-mair.at',
      'Kochkurs: Reste verwerten\nAus Brot von gestern und weichem Gemüse wird ein Festessen. Donnerstag, 18 Uhr.\nwww.kochwerkstatt-ibk.at',
      'Second-Hand-Mode für Kinder\nGrößen 50 bis 164, sauber und geprüft. Ankauf jeden Montag.\nTel. 0512 22 47 81',
      'Seifen selbst machen\nWorkshop für Erwachsene: Wir stellen Seife aus natürlichen Zutaten her. Alle Materialien inklusive.\nwww.naturwerkstatt.at',
      'Bauernmarkt am Samstag\nJeden Samstag 7–12 Uhr auf dem Marktplatz: Käse, Brot, Eier und Gemüse von Höfen aus der Umgebung.\nwww.bauernmarkt-innsbruck.at',
      'Lieferdienst mit dem Lastenrad\nWir bringen Ihre Einkäufe umweltfreundlich nach Hause – innerhalb der Stadt in zwei Stunden.\nTel. 0512 90 33 18',
      'Gläser gesucht!\nFür unseren Unverpacktladen suchen wir saubere Schraubgläser. Bitte einfach im Geschäft abgeben.\nwww.lose-wilten.at',
      'Foodsharing-Treffen\nLebensmittel retten: Wir holen übrig gebliebenes Essen von Bäckereien ab und verteilen es. Neue Helfer willkommen.\nwww.foodsharing-tirol.at',
      'Stofftaschen bedrucken\nEinkaufstaschen aus Baumwolle mit Ihrem eigenen Design. Ab 20 Stück, Lieferung in einer Woche.\nwww.beutel-druck.at',
      'Vortrag: Plastik im Alltag\nWie viel Plastik steckt in Kosmetik und Kleidung? Eintritt frei, Stadtbibliothek, Mittwoch 19 Uhr.\nwww.stadtbibliothek-innsbruck.at',
    ],
    situations: [
      { q: 'Frau Huber möchte, dass ihr jede Woche frisches Gemüse gebracht wird.', a: 0, why: 'a) Gemüsekiste vor die Tür.' },
      { q: 'Marco möchte lernen, wie man aus übrig gebliebenen Lebensmitteln etwas Gutes kocht.', a: 1, why: 'b) Kochkurs: Reste verwerten.' },
      { q: 'Familie Berger sucht einen Laden, in dem man gebrauchte Möbel kaufen kann.', a: null, why: 'c) verkauft nur Kinderkleidung. Keine Anzeige passt.' },
      { q: 'Lisa möchte am Wochenende Eier und Käse direkt von Bauern kaufen.', a: 4, why: 'e) Bauernmarkt am Samstag.' },
      { q: 'Herr Kofler hat zu Hause viele leere Marmeladegläser und möchte sie sinnvoll weitergeben.', a: 6, why: 'g) Der Unverpacktladen sucht Gläser.' },
      { q: 'Svenja möchte sich in ihrer Freizeit dafür einsetzen, dass weniger Essen weggeworfen wird.', a: 7, why: 'h) Foodsharing sucht neue Helfer.' },
      { q: 'Ein Verein braucht für ein Fest 50 Taschen mit seinem Logo.', a: 8, why: 'i) Stofftaschen mit eigenem Design ab 20 Stück.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über ein mögliches Verbot, Obst und Gemüse in Plastik zu verpacken.',
    question: 'Ist die Person für ein Verbot?',
    example: { name: 'Karin, 52, Kufstein', yes: true, text: 'Warum muss eine einzelne Gurke in Plastik eingepackt sein? Das ist doch verrückt. Ein Verbot ist schon lange nötig.' },
    people: [
      { name: 'Thomas, 36, Innsbruck', yes: false, why: 'Ohne Verpackung wird mehr Essen weggeworfen.', text: 'Ohne Verpackung werden Obst und Gemüse schneller schlecht. Dann wird noch mehr weggeworfen. Ich halte ein Verbot für den falschen Weg.' },
      { name: 'Fatma, 44, Schwaz', yes: true, why: 'Lose Ware am Markt funktioniert; weg mit dem Plastik.', text: 'In der Türkei kaufe ich seit jeher alles lose am Markt, und es funktioniert wunderbar. Ich verstehe nicht, warum das hier nicht gehen soll. Weg mit dem Plastik!' },
      { name: 'Manfred, 68, Lienz', yes: false, why: 'Verpackte Ware hält für ihn länger.', text: 'Ich bin alt und kann nicht jeden Tag einkaufen gehen. Verpackte Ware hält bei mir länger. Man sollte auch an Menschen wie mich denken.' },
      { name: 'Julia, 25, Innsbruck', yes: true, why: 'Nur ein Gesetz ändert etwas.', text: 'Ich arbeite im Supermarkt und sehe jeden Tag, wie viel Plastik wir wegwerfen. Freiwillig ändern die Firmen nichts. Nur ein Gesetz hilft.' },
      { name: 'Georg, 47, Imst', yes: false, why: 'Statt eines Verbots sollen Supermärkte mehr unverpackte Ware anbieten.', text: 'Natürlich ist zu viel Plastik schlecht. Aber statt eines Verbots sollten die Supermärkte einfach mehr unverpackte Ware anbieten. Dann kann jeder selbst entscheiden.' },
      { name: 'Sandra, 39, Hall', yes: true, why: 'Ein Verbot würde es allen leichter machen.', text: 'Ich habe zwei Kinder und versuche, ihnen zu zeigen, wie man die Umwelt schützt. Leider gibt es im Supermarkt kaum andere Möglichkeiten. Ein Verbot würde es allen leichter machen.' },
      { name: 'Paul, 58, Telfs', yes: true, why: 'Er hat seine Meinung geändert und unterstützt ein Verbot.', text: 'Früher habe ich gedacht, ein paar Tüten mehr oder weniger sind egal. Seit ich gesehen habe, wie viel Plastik im Meer schwimmt, bin ich anderer Meinung. Ich unterstütze ein Verbot.' },
    ],
  },
  rules: {
    context: 'Sie möchten zum ersten Mal im Unverpacktladen einkaufen und lesen die Hinweise.',
    text: `So kaufen Sie bei uns ein – Unverpacktladen „Lose Wilten“

Behälter
Bringen Sie saubere Gläser, Dosen oder Stoffbeutel mit. Wir prüfen jeden Behälter am Eingang, ob er sauber ist. Für Öl und Essig nehmen Sie bitte nur Flaschen mit festem Verschluss.

Abfüllen
Stellen Sie Ihr leeres Gefäß zuerst auf die Waage am Eingang und kleben Sie den Zettel mit dem Gewicht darauf. Bei den Behältern mit Nüssen und Trockenfrüchten benutzen Sie bitte die Schaufeln, nicht die Hände.

Pfandgläser
Wenn Sie keine eigenen Behälter dabeihaben, können Sie unsere Gläser für zwei Euro Pfand nehmen. Das Pfand bekommen Sie zurück, wenn Sie das Glas sauber zurückbringen.

Bezahlen
Wir nehmen Bargeld und Karten. Ab einem Einkauf von 50 Euro liefern wir innerhalb von Innsbruck kostenlos nach Hause.`,
    items: [
      { q: 'Was passiert am Eingang?', o: ['Die Mitarbeiter kontrollieren, ob die Behälter sauber sind.', 'Man bekommt kostenlos Gläser.', 'Man muss eine Kundenkarte zeigen.'], a: 0, why: '„Wir prüfen jeden Behälter am Eingang …“' },
      { q: 'Was muss man vor dem Abfüllen tun?', o: ['Die Hände waschen.', 'Eine Schaufel kaufen.', 'Den leeren Behälter wiegen.'], a: 2, why: 'Das leere Gefäß zuerst auf die Waage stellen.' },
      { q: 'Das Geld für ein Pfandglas …', o: ['bekommt man nur mit Kassenzettel zurück.', 'bekommt man für ein gereinigtes Glas zurück.', 'ist ein Geschenk für den Laden.'], a: 1, why: 'Man bekommt es zurück, wenn das Glas sauber ist.' },
      { q: 'Wann bringt der Laden die Einkäufe nach Hause?', o: ['Bei jedem Einkauf.', 'Wenn man mindestens 50 Euro ausgibt.', 'Nur außerhalb von Innsbruck.'], a: 1, why: 'Ab 50 Euro innerhalb von Innsbruck kostenlos.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo, Frau Wallner, hier ist der Biohof Mair. Ihre Gemüsekiste können wir diese Woche leider erst am Freitag statt am Donnerstag bringen, weil unser Lieferwagen in der Werkstatt ist. Wenn Ihnen das nicht passt, können Sie die Kiste auch am Donnerstag ab 15 Uhr direkt bei uns am Hof abholen. Sagen Sie uns bitte kurz Bescheid. Danke!',
      tf: { q: 'Die Lieferung kommt diese Woche später.', ok: true, why: 'Am Freitag statt am Donnerstag.' },
      mc: { q: 'Was kann Frau Wallner auch machen?', o: ['Die Kiste selbst beim Hof holen.', 'Die Lieferung absagen.', 'Eine größere Kiste bestellen.'], a: 0, why: 'Am Donnerstag ab 15 Uhr am Hof abholen.' },
    },
    {
      audio: 'Ein Tipp für alle, die am Wochenende in Innsbruck unterwegs sind: Am Samstag öffnet in der Markthalle der erste Tauschmarkt für Küchengeräte. Wer einen Mixer, eine Pfanne oder Geschirr nicht mehr braucht, kann es mitbringen und gegen etwas anderes tauschen. Geld wird nicht verlangt. Was übrig bleibt, bekommt ein Sozialkaufhaus.',
      tf: { q: 'Auf dem Markt kann man Küchensachen kaufen.', ok: false, why: 'Man tauscht, Geld wird nicht verlangt.' },
      mc: { q: 'Was passiert mit den Sachen, die am Ende übrig sind?', o: ['Sie werden weggeworfen.', 'Sie gehen an ein Geschäft für Menschen mit wenig Geld.', 'Die Besitzer nehmen sie wieder mit.'], a: 1, why: 'Ein Sozialkaufhaus bekommt sie.' },
    },
    {
      audio: 'Liebe Kundinnen und Kunden, bitte beachten Sie: Ab heute gibt es an unseren Kassen keine kostenlosen Papiertüten mehr. Wiederverwendbare Taschen bekommen Sie an der Kasse für einen Euro. Wenn Sie Ihre alte Tasche zurückbringen, bekommen Sie eine neue kostenlos. Vielen Dank, dass Sie mithelfen, Müll zu vermeiden.',
      tf: { q: 'Sie hören eine Information über Einkaufstaschen.', ok: true, why: 'Es geht um Papiertüten und wiederverwendbare Taschen.' },
      mc: { q: 'Was bekommt man, wenn man eine alte Tasche zurückbringt?', o: ['Einen Euro.', 'Eine Papiertüte.', 'Eine neue Tasche ohne Kosten.'], a: 2, why: '„… bekommen Sie eine neue kostenlos.“' },
    },
    {
      audio: 'Hi Sara, hier ist Mehmet. Ich war heute zum ersten Mal in deinem Unverpacktladen. Super Tipp! Nur eine Frage: Die Linsen, die ich gekauft habe, sehen ganz anders aus als die aus dem Supermarkt. Muss ich die vorher in Wasser legen? Auf meinem Glas steht ja nichts. Ruf mich doch heute Abend kurz an, ich möchte sie morgen kochen.',
      tf: { q: 'Mehmet war schon oft in dem Laden.', ok: false, why: 'Er war heute zum ersten Mal dort.' },
      mc: { q: 'Was möchte Mehmet wissen?', o: ['Wo der Laden ist.', 'Wie man die Linsen vorbereitet.', 'Was die Linsen kosten.'], a: 1, why: 'Ob er sie vorher in Wasser legen muss.' },
    },
    {
      audio: 'Innsbruck. Die Stadt will bis 2030 den Müll an den Schulen halbieren. Ab Herbst bekommen deshalb alle Volksschulkinder eine eigene Trinkflasche und eine Brotdose geschenkt. Einwegflaschen und Alufolie sollen dann in den Pausen nicht mehr nötig sein. Das Projekt kostet die Stadt rund 80 000 Euro.',
      tf: { q: 'Die Stadt möchte, dass Schulen weniger Abfall produzieren.', ok: true, why: 'Der Müll an den Schulen soll halbiert werden.' },
      mc: { q: 'Was bekommen die Kinder?', o: ['Ein gesundes Pausenbrot.', 'Alufolie.', 'Eine Flasche zum Trinken und eine Dose für das Essen.'], a: 2, why: 'Eine Trinkflasche und eine Brotdose.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung über einen Biobauernhof teil.',
    audio: 'Grüß Gott und herzlich willkommen auf dem Biohof Mair! Ich bin Elisabeth Mair, und zusammen mit meinem Mann führe ich diesen Hof seit fünfzehn Jahren. Wir fangen gleich hier bei den Hühnern an. Unsere 300 Hühner dürfen den ganzen Tag draußen laufen. Bitte gehen Sie nicht in das Gehege, die Tiere erschrecken sonst. Danach gehen wir zu den Gemüsefeldern. Dort dürfen Sie gern selbst eine Karotte aus der Erde ziehen und probieren – das Gemüse ist ja ohne Gift gewachsen. Anschließend zeige ich Ihnen unseren Kuhstall. Wir haben nur zwölf Kühe, das ist für Tirol eher wenig. Die Milch verkaufen wir nicht, wir machen daraus Käse. Am Ende der Führung können Sie in unserem Hofladen einkaufen. Im Laden ist niemand: Sie legen das Geld einfach in die Kassa beim Eingang. Wir vertrauen unseren Kunden. Bitte bringen Sie eigene Taschen mit, wir haben keine Tüten. Und jetzt kommen Sie, die Hühner warten!',
    items: [
      { q: 'Was sollen die Besucher bei den Hühnern beachten?', o: ['Nicht zu den Tieren hineingehen.', 'Die Hühner nicht füttern.', 'Leise sprechen.'], a: 0, why: '„Bitte gehen Sie nicht in das Gehege …“' },
      { q: 'Auf dem Feld dürfen die Besucher …', o: ['Gemüse kaufen.', 'selbst Gemüse ernten und essen.', 'Pflanzen setzen.'], a: 1, why: 'Eine Karotte aus der Erde ziehen und probieren.' },
      { q: 'Was macht der Hof mit der Milch?', o: ['Er verkauft sie an eine Molkerei.', 'Er gibt sie den Kälbern.', 'Er stellt Käse daraus her.'], a: 2, why: '„… wir machen daraus Käse.“' },
      { q: 'Wie bezahlt man im Hofladen?', o: ['Nur mit Karte.', 'Bei Frau Mair persönlich.', 'Man legt das Geld selbst in eine Kasse.'], a: 2, why: 'Im Laden ist niemand; das Geld kommt in die Kassa beim Eingang.' },
      { q: 'Was sollen die Besucher mitbringen?', o: ['Eigene Taschen.', 'Gummistiefel.', 'Kleingeld.'], a: 0, why: 'Der Hof hat keine Tüten.' },
    ],
  },
  chat: {
    context: 'Sie sind im Supermarkt und hören, wie sich zwei Bekannte an der Kasse unterhalten.',
    audio: 'Herr Moser: Frau Lechner! Schön, Sie zu sehen. Na, auch beim Wocheneinkauf? Frau Lechner: Ja, aber nur für ein paar Sachen. Das meiste kaufe ich jetzt im neuen Unverpacktladen. Herr Moser: Wirklich? Ich dachte immer, das ist nur was für junge Leute. Frau Lechner: Das habe ich auch gedacht. Aber meine Enkelin hat mich überredet, und jetzt gehe ich jede Woche hin. Herr Moser: Ist das nicht viel teurer? Frau Lechner: Manches schon. Aber ich kaufe nur noch so viel, wie ich wirklich brauche. Früher musste ich oft Mehl oder Reis wegwerfen, weil die Packung zu groß war. Herr Moser: Das kenne ich. Bei mir sind es die Gewürze. Die werden nie leer. Frau Lechner: Genau die kann man dort in kleinen Mengen kaufen. Herr Moser: Und wie kommen Sie mit den ganzen Gläsern hin? Die sind doch schwer. Frau Lechner: Ich nehme meinen Einkaufstrolley. Und für große Einkäufe bringt der Laden die Sachen sogar nach Hause. Herr Moser: Das ist praktisch. Vielleicht schaue ich auch einmal vorbei. Frau Lechner: Kommen Sie doch am Samstag mit! Ich gehe um zehn. Herr Moser: Samstag habe ich meine Enkel zu Besuch. Aber nächste Woche gern.',
    items: [
      { q: 'Frau Lechner kauft fast alles im Supermarkt.', ok: false, why: 'Das meiste kauft sie im Unverpacktladen.' },
      { q: 'Herr Moser hielt den Laden zuerst für ein Angebot für Jüngere.', ok: true, why: '„… das ist nur was für junge Leute.“' },
      { q: 'Die Idee, in den Laden zu gehen, kam von Frau Lechners Enkelin.', ok: true, why: 'Die Enkelin hat sie überredet.' },
      { q: 'Frau Lechner wirft heute weniger Lebensmittel weg.', ok: true, why: 'Sie kauft nur so viel, wie sie braucht.' },
      { q: 'Herr Moser hat Probleme mit zu großen Packungen Mehl.', ok: false, why: 'Bei ihm sind es die Gewürze.' },
      { q: 'Frau Lechner trägt ihre Einkäufe immer selbst nach Hause.', ok: false, why: 'Große Einkäufe bringt der Laden nach Hause.' },
      { q: 'Herr Moser geht am Samstag mit Frau Lechner einkaufen.', ok: false, why: 'Am Samstag hat er seine Enkel zu Besuch.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Konsum & Co.“ diskutiert mit der Supermarktleiterin Birgit Haas und dem Umweltberater Stefan Pichler zum Thema „Brauchen wir weniger Verpackung?“.',
    example: { q: 'In Österreich entsteht pro Person viel Plastikmüll.', who: 0 },
    speakers: ['Moderatorin', 'Frau Haas', 'Herr Pichler'],
    audio: 'Moderatorin: Willkommen bei „Konsum & Co.“. Jeder Mensch in Österreich produziert im Jahr rund 35 Kilo Verpackungsmüll aus Plastik. Brauchen wir weniger Verpackung? Bei mir sind Frau Haas, die einen großen Supermarkt in Innsbruck leitet, und Herr Pichler, Umweltberater bei der Stadt. Herr Pichler, wo liegt das Problem? Herr Pichler: Ein großer Teil dieser Verpackungen ist unnötig. Denken Sie an eingepackte Bananen oder an Kekse, bei denen jeder Keks einzeln verpackt ist. Das könnte man sofort ändern. Frau Haas: Ganz so einfach ist es nicht. Verpackungen schützen Lebensmittel. Eine Gurke in Folie bleibt mehrere Tage länger frisch. Wenn wir die Folie weglassen, werfen wir am Ende mehr Lebensmittel weg. Moderatorin: Viele Hörerinnen haben geschrieben, dass sie gern ohne Verpackung einkaufen würden, aber keinen passenden Laden in der Nähe haben. Frau Haas: Wir haben in unserem Markt seit einem Jahr eine Ecke mit Nüssen und Getreide zum Selbstabfüllen. Sie wird aber wenig genutzt. Herr Pichler: Das liegt auch daran, dass die Leute das nicht gewohnt sind. Man muss es ihnen erklären, zum Beispiel mit Mitarbeitern, die am Anfang helfen. Moderatorin: Was kann die Politik tun? Herr Pichler: Sie könnte Firmen, die viel Verpackung benutzen, höhere Gebühren zahlen lassen. Frau Haas: Davon halte ich wenig. Die Kosten zahlen am Ende die Kunden. Ich setze lieber auf Information und gute Angebote. Moderatorin: Danke Ihnen beiden. Die Diskussion geht im Internet weiter.',
    items: [
      { q: 'Viele Verpackungen braucht man eigentlich nicht.', who: 2 },
      { q: 'Ohne Schutz werden manche Lebensmittel schneller schlecht.', who: 1 },
      { q: 'Vielen Zuhörerinnen fehlt ein Geschäft ohne Verpackung in der Nähe.', who: 0 },
      { q: 'In ihrem Geschäft gibt es schon ein Angebot zum Selbstabfüllen.', who: 1 },
      { q: 'Kunden brauchen am Anfang Unterstützung beim neuen Einkaufen.', who: 2 },
      { q: 'Firmen mit viel Verpackung sollten mehr bezahlen.', who: 2 },
      { q: 'Höhere Kosten für Firmen treffen am Ende die Käufer.', who: 1 },
      { q: 'Man kann online weiter über das Thema sprechen.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben zum ersten Mal in einem Laden ohne Verpackung eingekauft. Ihre Freundin Clara wohnt in einer anderen Stadt. Schreiben Sie Clara eine E-Mail.',
      points: ['Beschreiben Sie: Wie funktioniert der Einkauf dort?', 'Begründen Sie: Was hat Ihnen gefallen oder nicht gefallen?', 'Machen Sie Clara einen Vorschlag.'],
      words: 80,
      model: 'Liebe Clara,\n\nstell dir vor, ich war am Samstag zum ersten Mal in einem Unverpacktladen! Man bringt eigene Gläser mit, wiegt sie leer und füllt dann Reis, Nudeln oder Nüsse selbst ab. Mir hat gefallen, dass man genau so viel kaufen kann, wie man braucht. Nicht so toll war, dass manche Sachen teurer sind als im Supermarkt. Gibt es bei dir in der Stadt nicht auch so einen Laden? Probier es doch einmal aus und erzähl mir davon!\n\nLiebe Grüße\nAyşe',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Fernsehen eine Sendung zum Thema „Plastik im Supermarkt“ gesehen. Im Online-Gästebuch der Sendung schreibt Robert: „Ohne Verpackung einkaufen ist mir zu kompliziert. Ich habe keine Zeit, Gläser mitzunehmen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Roberts Meinung.', 'Nennen Sie Vorteile oder Nachteile.', 'Geben Sie ein Beispiel aus Ihrem Alltag.'],
      words: 80,
      model: 'Lieber Robert,\n\nam Anfang ging es mir genauso. Mit etwas Planung ist es aber gar nicht schwer. Ich stelle die leeren Gläser schon am Abend vorher an die Tür, dann vergesse ich sie nicht. Ein großer Vorteil ist, dass viel weniger Müll entsteht. Außerdem kaufe ich nur die Menge, die ich brauche, und werfe weniger weg. Natürlich muss man nicht alles ohne Verpackung kaufen. Ich fange mit Nudeln und Reis an. Probier es doch einfach einmal aus!',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Die Besitzerin des Unverpacktladens, Frau Ortner, hat Sie zu einem Kochabend für Stammkunden eingeladen. Sie können nicht kommen. Schreiben Sie Frau Ortner eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund.'],
      words: 40,
      model: 'Sehr geehrte Frau Ortner,\n\nvielen Dank für die Einladung zum Kochabend. Leider kann ich am Freitag nicht kommen, weil ich an diesem Abend einen Elternabend in der Schule meiner Tochter habe. Ich hoffe, beim nächsten Mal klappt es.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie wohnen in einer Wohngemeinschaft. Zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner möchten Sie den Wocheneinkauf für alle so planen, dass möglichst wenig Müll entsteht.',
    points: ['Wo einkaufen?', 'Was brauchen wir?', 'Welche Behälter und Taschen?', 'Wer kauft was ein?', 'Wie viel Geld?'],
    topics: ['Sollte man ohne Verpackung einkaufen?', 'Wie wichtig sind Lebensmittel aus der Region?'],
    partner: 'Ich spreche über die Frage, wie wichtig Lebensmittel aus der Region sind. Ich kaufe Obst und Gemüse fast immer am Bauernmarkt, weil es frischer schmeckt. In Mexiko, meinem Heimatland, kaufen die meisten Menschen auf großen Märkten, wo die Bauern selbst verkaufen. Ein Vorteil ist, dass die Wege kurz sind. Ein Nachteil ist, dass es im Winter wenig Auswahl gibt. Ich finde regionale Lebensmittel wichtig, aber man muss nicht ganz auf Bananen verzichten. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was tun Sie selbst, um beim Einkaufen Müll zu vermeiden?“',
    model: 'Ich spreche heute über die Frage, ob man ohne Verpackung einkaufen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Seit einem halben Jahr kaufe ich Reis und Nudeln im Unverpacktladen. In Sri Lanka, wo ich herkomme, kauft man auf dem Markt sowieso vieles ohne Verpackung. Ein Vorteil ist, dass man viel weniger Müll hat. Ein Nachteil ist, dass man den Einkauf besser planen muss. Ich finde, jeder sollte es zumindest bei einigen Produkten versuchen. Vielen Dank.',
    alternativeModel: 'Ich spreche über Lebensmittel aus der Region. Zuerst erzähle ich von meinem Alltag, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Ich kaufe Eier und Käse direkt bei einem Bauern in meinem Dorf. In Bulgarien, wo ich herkomme, haben viele Familien einen eigenen Garten. Ein Vorteil ist, dass man weiß, woher das Essen kommt. Ein Nachteil ist, dass es manchmal teurer ist. Ich finde es wichtig, aber nicht immer möglich. Danke.',
  },
});
