import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 5 (topic and blog idea from Codex's case 5; fictional people and places). */
export const B1_TEST_05 = buildB1({
  number: 5,
  title: 'Reparieren statt wegwerfen',
  photo: { cell: 4, alt: 'Helfer reparieren in einem Reparaturcafé einen Toaster' },
  blog: {
    text: `MilasMorgenkaffee.de – kleine Geschichten aus dem Alltag

Samstag, 8. März

An einem Montagmorgen blieb mein Toaster einfach kalt. Ich hatte ihn vor acht Jahren von meiner Oma bekommen, und ehrlich gesagt hänge ich an dem alten Ding. Im Elektrogeschäft um die Ecke gab es gerade ein neues Modell für 19 Euro im Angebot. Trotzdem wollte ich meinen Toaster nicht sofort aufgeben. Ein Kollege hat mir dann vom Reparaturtreff im Stadtteilhaus erzählt.

Ich dachte, ich gebe dort den Toaster ab und hole ihn eine Woche später repariert wieder ab – so wie in einer Werkstatt. Aber so funktioniert das nicht. Man setzt sich mit seinem Gerät an einen Tisch, und ein Helfer zeigt einem, was man machen muss. Schrauben musste ich selbst. Die Helferinnen und Helfer bekommen übrigens kein Geld, sie machen das in ihrer Freizeit. Viele sind Rentner, die früher als Elektriker oder Mechaniker gearbeitet haben.

Bei meinem Toaster war schnell klar, wo das Problem lag: Das Kabel war innen gebrochen. Ein neues Kabel kostete vier Euro. Material muss man nämlich selbst bezahlen, nur die Hilfe ist kostenlos. Nach einer Stunde hat mein Toaster wieder funktioniert, und ich war richtig stolz.

Beim Rausgehen habe ich gesehen, wie viele Leute im Flur warten mussten, weil niemand die Anmeldung organisiert hat. Ich habe angeboten, beim nächsten Mal dort zu helfen. Mit Technik kenne ich mich nicht aus, aber Listen schreiben kann ich!

Bis bald, eure Mila`,
    example: { q: 'Milas Toaster ging an einem Montag kaputt.', a: 'Richtig' },
    items: [
      { q: 'Mila hat sich den Toaster vor acht Jahren selbst gekauft.', ok: false, why: 'Sie hat ihn von ihrer Oma bekommen.' },
      { q: 'Mila wusste schon vorher genau, wie der Reparaturtreff funktioniert.', ok: false, why: 'Sie dachte, es sei wie in einer Werkstatt.' },
      { q: 'Die Helfer werden für ihre Arbeit bezahlt.', ok: false, why: 'Sie bekommen kein Geld, sie helfen in ihrer Freizeit.' },
      { q: 'Das Material für die Reparatur war für Mila nicht gratis.', ok: true, why: 'Das neue Kabel kostete vier Euro; Material zahlt man selbst.' },
      { q: 'Am Ende war Mila mit dem Ergebnis zufrieden.', ok: true, why: 'Der Toaster funktionierte wieder, und sie war richtig stolz.' },
      { q: 'Mila möchte beim nächsten Treffen die Organisation am Eingang unterstützen.', ok: true, why: 'Sie hat angeboten, bei der Anmeldung zu helfen.' },
    ],
  },
  articles: [
    {
      text: `Geld zurück für die Reparatur

Ein kaputter Staubsauger, ein Handy mit gebrochenem Bildschirm, eine Waschmaschine, die nicht mehr richtig läuft: Bisher landeten solche Geräte in Bergheim oft im Müll. Seit Januar zahlt die Stadt deshalb einen Zuschuss, wenn Bürgerinnen und Bürger ein elektrisches Gerät reparieren lassen, statt ein neues zu kaufen. Übernommen wird die Hälfte der Kosten, höchstens aber 75 Euro pro Gerät.

Um das Geld zu bekommen, muss man die Rechnung eines Fachbetriebs aus der Region vorlegen. Reparaturen, die man selbst macht, werden nicht unterstützt. „Wir wollen nicht nur Müll vermeiden, sondern auch die kleinen Werkstätten in der Stadt stärken“, erklärt Anja Brück, die im Rathaus für Umweltfragen zuständig ist.

In den ersten drei Monaten wurden fast 900 Anträge gestellt, die meisten für Handys und Kaffeemaschinen. Weil das Geld für dieses Jahr schon zur Hälfte verbraucht ist, überlegt der Stadtrat, den Zuschuss im Sommer zu senken.

aus einer deutschen Tageszeitung`,
      example: { q: 'Den Zuschuss gibt es seit …', a: 'Anfang des Jahres.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Elektromarkt in Bergheim.', 'Geld von der Stadt für reparierte Geräte.', 'die Müllabfuhr in Bergheim.'], a: 1, why: 'Die Stadt zahlt einen Zuschuss, wenn man Geräte reparieren lässt.' },
        { q: 'Wer bekommt Geld?', o: ['Wer ein Gerät selbst repariert.', 'Wer ein neues Gerät kauft.', 'Wer sein Gerät von einer Werkstatt aus der Gegend reparieren lässt.'], a: 2, why: 'Man braucht die Rechnung eines Fachbetriebs aus der Region.' },
        { q: 'Was plant der Stadtrat vielleicht?', o: ['In Zukunft weniger Geld pro Reparatur zu zahlen.', 'Das Angebot nur noch für Handys zu machen.', 'Mehr Werkstätten zu eröffnen.'], a: 0, why: 'Er überlegt, den Zuschuss im Sommer zu senken.' },
      ],
    },
    {
      text: `Lehrlinge als Reparaturprofis

Einmal im Monat wird die Werkstatt der Berufsschule in Wels zu einem kleinen Reparaturzentrum. Dann bringen Bürgerinnen und Bürger ihre kaputten Radios, Lampen und Mixer, und Lehrlinge im zweiten und dritten Lehrjahr versuchen, sie wieder zum Laufen zu bringen. Ein Lehrer ist immer dabei und kontrolliert jede Reparatur, bevor das Gerät zurückgegeben wird.

Für die Jugendlichen ist das eine wertvolle Übung. „Im Unterricht arbeiten wir mit Übungsgeräten. Hier kommt jedes Mal etwas Neues, und die Leute warten darauf“, erzählt die 17-jährige Lena. Bezahlen müssen die Kunden nichts, eine Spende für die Klassenkasse ist aber willkommen.

Nicht jedes Gerät kann gerettet werden. Etwa ein Drittel ist so alt, dass es keine Ersatzteile mehr gibt. Die Schule möchte deshalb mit einem 3D-Drucker experimentieren, um einfache Teile aus Plastik selbst herzustellen.

aus einer österreichischen Zeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['junge Menschen in der Ausbildung Geräte von Bürgern reparieren.', 'eine Schule neue Lehrer sucht.', 'Jugendliche einen 3D-Drucker gebaut haben.'], a: 0, why: 'Lehrlinge reparieren in der Berufsschule kaputte Geräte von Bürgern.' },
        { q: 'Warum ist das Angebot für Lena wichtig?', o: ['Weil sie dabei Geld verdient.', 'Weil sie keine Übungsgeräte mag.', 'Weil sie mit echten Aufträgen üben kann.'], a: 2, why: 'Hier kommt jedes Mal etwas Neues, und die Leute warten darauf.' },
        { q: 'Was ist ein Problem?', o: ['Die Kunden spenden zu wenig.', 'Für manche Geräte findet man keine Ersatzteile mehr.', 'Die Lehrer haben zu wenig Zeit.'], a: 1, why: 'Etwa ein Drittel ist so alt, dass es keine Ersatzteile mehr gibt.' },
      ],
    },
  ],
  ads: {
    context: 'Freunde von Ihnen möchten kaputte Dinge reparieren lassen oder Gebrauchtes kaufen.',
    example: { q: 'Die Armbanduhr von Herrn Schulz bleibt immer wieder stehen.', a: 7 },
    ads: [
      'Schuhmacherei Krämer\nNeue Absätze, Sohlen und Reißverschlüsse – meist in zwei Tagen. Auch Taschen und Gürtel.\nTel. 0431 55 21 08',
      'Handy-Doktor\nDisplay kaputt? Akku schwach? Wir reparieren alle gängigen Smartphones in einer Stunde. Ohne Termin.\nwww.handy-doktor-kiel.de',
      'Fahrradreparatur mobil\nWir kommen mit unserem Werkstattwagen zu Ihnen nach Hause oder ins Büro. Termine online buchen.\nwww.radmobil-kiel.de',
      'Nähcafé\nJeden Mittwoch 17–20 Uhr: Nähmaschinen benutzen, Kleidung flicken, Tipps bekommen. 3 € pro Abend.\nwww.naehcafe-kiel.de',
      'Gebrauchte Laptops mit Garantie\nGeprüfte Geräte aus Firmen, gereinigt und mit neuem Betriebssystem. 12 Monate Garantie.\nwww.refurb-kiel.de',
      'Möbel wie neu\nWir machen Ihre alten Holzmöbel wieder schön: schleifen, lackieren, neu beziehen. Kostenvoranschlag gratis.\nTel. 0431 66 30 12',
      'Spielzeug-Tausch\nAm ersten Sonntag im Monat im Familienzentrum: Spielsachen mitbringen und andere mitnehmen. Kein Geld nötig.\nwww.familienzentrum-gaarden.de',
      'Uhrmacher Petersen\nBatteriewechsel sofort, Reparatur mechanischer Uhren in zwei Wochen. Seit 1962 in Kiel.\nTel. 0431 21 88 40',
      'Computerhilfe zu Hause\nVirus, langsamer PC, Drucker druckt nicht? Wir kommen zu Ihnen. Abrechnung nach Minuten.\nwww.pc-notdienst-nord.de',
      'Kleidertausch-Party\nFreitag, 19 Uhr, im Jugendzentrum: Bring bis zu fünf gut erhaltene Kleidungsstücke mit und nimm neue mit! Nur für Frauen.\nwww.tauschparty-kiel.de',
    ],
    situations: [
      { q: 'Die Waschmaschine von Herrn Ahrens ist kaputt. Er sucht jemanden, der sie bei ihm zu Hause repariert.', a: null, why: 'c) kommt nur für Fahrräder, i) nur für Computer. Keine Anzeige passt.' },
      { q: 'Bei Svetlanas Handy ist das Glas gebrochen. Sie möchte heute noch ohne Anmeldung vorbeigehen.', a: 1, why: 'b) Handy-Doktor: Display, ohne Termin.' },
      { q: 'Der Sohn von Herrn Lund braucht für die Schule einen Computer, der nicht neu, aber zuverlässig ist.', a: 4, why: 'e) Gebrauchte Laptops mit Garantie.' },
      { q: 'Frau Möller hat von ihrer Großmutter einen alten Holzschrank bekommen, der nicht mehr gut aussieht.', a: 5, why: 'f) Holzmöbel werden wieder schön gemacht.' },
      { q: 'An Jonas’ Lieblingsstiefeln ist der Absatz abgegangen.', a: 0, why: 'a) Schuhmacherei: neue Absätze.' },
      { q: 'Familie Petrović hat viele Spielsachen, mit denen die Kinder nicht mehr spielen, und möchte andere dafür bekommen.', a: 6, why: 'g) Spielzeug-Tausch ohne Geld.' },
      { q: 'Carla möchte lernen, wie man ein Loch in einer Hose selbst schließt.', a: 3, why: 'd) Nähcafé: Kleidung flicken, Tipps bekommen.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über den Vorschlag, dass Hersteller zehn Jahre lang Ersatzteile anbieten müssen.',
    question: 'Ist die Person für eine solche Pflicht?',
    example: { name: 'Werner, 66, Lübeck', yes: true, text: 'Mein Kühlschrank war erst sechs Jahre alt, als die Tür nicht mehr richtig schloss. Ein Ersatzteil gab es nicht mehr. Das darf doch nicht sein! Die Hersteller müssen endlich Verantwortung übernehmen.' },
    people: [
      { name: 'Jasmin, 29, Kiel', yes: true, why: 'Sie findet eine Pflicht für die Firmen sehr gut.', text: 'Ich repariere in meiner Freizeit gern Geräte. Das Schlimmste ist, wenn man den Fehler gefunden hat und das passende Teil nirgends bekommt. Eine Pflicht für die Firmen wäre eine sehr gute Idee.' },
      { name: 'Bernd, 55, Hamburg', yes: false, why: 'Die Produkte würden teurer; er hält nichts davon.', text: 'Ich führe eine kleine Firma, die Küchengeräte herstellt. Wenn wir jedes Teil zehn Jahre lang lagern müssen, werden unsere Produkte viel teurer. Das zahlen am Ende die Kunden. Ich halte nichts von so einer Regel.' },
      { name: 'Aylin, 41, Bremen', yes: true, why: 'Für die Umwelt wäre die Regel ein großer Schritt.', text: 'Jedes Jahr werfen wir tonnenweise Elektrogeräte weg, nur weil ein kleines Teil fehlt. Für die Umwelt wäre so eine Regel ein großer Schritt. Ich unterstütze das voll.' },
      { name: 'Moritz, 24, Flensburg', yes: false, why: 'Teile für so alte Geräte braucht kaum jemand.', text: 'Die Technik ändert sich so schnell. Wer will in zehn Jahren noch ein Handy von heute benutzen? Ich glaube, Ersatzteile für so alte Geräte braucht kaum jemand. Eine Pflicht ist unnötig.' },
      { name: 'Gisela, 71, Rostock', yes: true, why: 'Sie wünscht sich Gesetze für langlebige Produkte mit Ersatzteilen.', text: 'Früher hielt eine Waschmaschine zwanzig Jahre. Heute ist man froh, wenn sie fünf schafft. Ich wünsche mir Gesetze, die die Firmen zwingen, wieder Produkte zu bauen, die lange halten – und dazu gehören Ersatzteile.' },
      { name: 'Kevin, 35, Hannover', yes: false, why: 'Statt einer Pflicht soll die Reparatur billiger werden.', text: 'Die Idee klingt gut, aber wer kontrolliert das? Am Ende gibt es die Teile zwar, aber sie kosten so viel wie ein neues Gerät. Statt einer Pflicht sollte man lieber die Reparatur billiger machen.' },
      { name: 'Petra, 48, Schwerin', yes: true, why: 'Eine klare Regel würde Kunden helfen.', text: 'Ich kaufe nur noch Geräte, bei denen ich weiß, dass es Ersatzteile gibt. Leider ist das oft schwer herauszufinden. Eine klare Regel für alle Hersteller würde uns Kunden sehr helfen.' },
    ],
  },
  rules: {
    context: 'Sie möchten zum ersten Mal ein Gerät zum Reparaturtreff im Stadtteilhaus bringen und lesen die Hinweise.',
    text: `Reparaturtreff im Stadtteilhaus Gaarden – Hinweise für Besucher

Anmeldung
Wir sind jeden zweiten Samstag von 14 bis 17 Uhr für Sie da. Melden Sie sich bitte am Eingang an. Pro Person nehmen wir höchstens zwei Gegenstände an. Neue Gäste werden nur bis 16 Uhr angenommen.

Ablauf
Unsere Helferinnen und Helfer reparieren mit Ihnen gemeinsam, nicht für Sie. Bitte bleiben Sie die ganze Zeit bei Ihrem Gerät. Geräte, die über Nacht hierbleiben sollen, können wir nicht annehmen.

Sicherheit
Geräte mit Gas sowie Mikrowellen reparieren wir aus Sicherheitsgründen nicht. Elektrische Geräte werden nach der Reparatur geprüft, bevor Sie sie wieder einschalten dürfen.

Kosten
Die Reparaturhilfe ist kostenlos. Ersatzteile bezahlen Sie selbst. Über eine Spende für Werkzeug und Kaffee freuen wir uns.`,
    items: [
      { q: 'Wie viele Dinge darf man mitbringen?', o: ['Nur eines.', 'Bis zu zwei.', 'So viele, wie man will.'], a: 1, why: '„Pro Person nehmen wir höchstens zwei Gegenstände an.“' },
      { q: 'Was müssen Besucher während der Reparatur tun?', o: ['Am Eingang warten.', 'Ihr Gerät bis zum nächsten Tag dort lassen.', 'Selbst dabei sein und mithelfen.'], a: 2, why: 'Es wird gemeinsam repariert; man bleibt bei seinem Gerät.' },
      { q: 'Was wird im Reparaturtreff nicht repariert?', o: ['Mikrowellen.', 'Elektrische Geräte.', 'Lampen.'], a: 0, why: 'Geräte mit Gas und Mikrowellen werden nicht repariert.' },
      { q: 'Wofür muss man bezahlen?', o: ['Für die Hilfe.', 'Für den Kaffee.', 'Für neue Teile.'], a: 2, why: 'Ersatzteile bezahlt man selbst.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Herr Brandt, hier ist Elektro Hansen. Ihre Kaffeemaschine ist aus der Werkstatt zurück. Leider konnten wir sie nicht reparieren, weil der Hersteller das nötige Teil nicht mehr liefert. Da Sie noch Garantie haben, bekommen Sie aber ein neues Gerät. Sie können es ab Donnerstag bei uns im Geschäft abholen. Bitte bringen Sie den Kassenzettel mit.',
      tf: { q: 'Die Kaffeemaschine von Herrn Brandt wurde repariert.', ok: false, why: 'Sie konnte nicht repariert werden; er bekommt ein neues Gerät.' },
      mc: { q: 'Was soll Herr Brandt mitbringen?', o: ['Die alte Maschine.', 'Den Beleg vom Kauf.', 'Ein neues Teil.'], a: 1, why: 'Den Kassenzettel.' },
    },
    {
      audio: 'Und hier ein Veranstaltungstipp: Am Sonntag findet auf dem Marktplatz der erste Kieler Reparaturtag statt. Von 11 bis 17 Uhr helfen Fachleute kostenlos bei Fahrrädern, Elektrogeräten und Kleidung. Außerdem gibt es einen Flohmarkt und Musik. Bitte bringen Sie nur Geräte mit, die man tragen kann, also keine Waschmaschinen oder Kühlschränke.',
      tf: { q: 'Sie hören eine Information über einen Tag, an dem man Dinge reparieren lassen kann.', ok: true, why: 'Erster Kieler Reparaturtag am Sonntag.' },
      mc: { q: 'Welche Geräte soll man nicht mitbringen?', o: ['Große, schwere Geräte.', 'Fahrräder.', 'Kleidung.'], a: 0, why: 'Keine Waschmaschinen oder Kühlschränke.' },
    },
    {
      audio: 'Liebe Kundinnen und Kunden, unsere Reparaturannahme im ersten Stock ist heute wegen Krankheit geschlossen. Geräte können Sie aber an der Kasse im Erdgeschoss abgeben. Bitte füllen Sie dort ein Formular aus und schreiben Sie Ihre Telefonnummer dazu. Wir melden uns, sobald Ihr Gerät fertig ist.',
      tf: { q: 'Man kann heute keine Geräte zur Reparatur abgeben.', ok: false, why: 'Man kann sie an der Kasse im Erdgeschoss abgeben.' },
      mc: { q: 'Was müssen Kunden tun?', o: ['Morgen wiederkommen.', 'In den ersten Stock gehen.', 'Ein Formular mit ihren Kontaktdaten ausfüllen.'], a: 2, why: 'Formular ausfüllen und die Telefonnummer dazuschreiben.' },
    },
    {
      audio: 'Hey Mila, hier ist Jakob. Danke noch mal für den Tipp mit dem Reparaturtreff! Ich war am Samstag mit meinem alten Radio dort, und es funktioniert wieder, stell dir vor! Ich wollte dich fragen, ob du nächste Woche mitkommst. Ich möchte meine Nachttischlampe hinbringen, und du wolltest doch bei der Anmeldung helfen. Ich hole dich um halb zwei mit dem Auto ab, wenn du willst.',
      tf: { q: 'Jakob war mit einem Gerät beim Reparaturtreff.', ok: true, why: 'Er war mit seinem alten Radio dort.' },
      mc: { q: 'Was bietet Jakob an?', o: ['Mila mit dem Auto mitzunehmen.', 'Mila eine Lampe zu schenken.', 'Mila bei der Arbeit am Eingang zu helfen.'], a: 0, why: 'Er holt sie um halb zwei mit dem Auto ab.' },
    },
    {
      audio: 'Und nun das Wetter. Heute bleibt es im ganzen Norden bewölkt, an der Küste regnet es immer wieder. Morgen wird es freundlicher: Von Westen kommt die Sonne durch, und die Temperaturen steigen auf 18 Grad. Am Wochenende wird es dann sommerlich warm mit bis zu 25 Grad, nur in Schleswig-Holstein sind am Sonntagabend Gewitter möglich.',
      tf: { q: 'Heute regnet es an der Küste mehrmals.', ok: true, why: '„… an der Küste regnet es immer wieder.“' },
      mc: { q: 'Was wird für das Wochenende vorhergesagt?', o: ['Kühles Wetter mit Regen.', 'Warme Temperaturen.', 'Schnee an der Küste.'], a: 1, why: 'Sommerlich warm mit bis zu 25 Grad.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch einen Wertstoffhof teil.',
    audio: 'Guten Tag und willkommen im Wertstoffhof Nord! Ich bin Herr Lorenzen und zeige Ihnen in der nächsten Stunde, was mit den Sachen passiert, die Sie hier abgeben. Bitte tragen Sie die ganze Zeit die gelben Westen, die Sie am Eingang bekommen haben, denn hier fahren ständig Lastwagen. Wir beginnen bei den Containern für Elektrogeräte. Viele Geräte, die hier landen, sind gar nicht richtig kaputt. Deshalb sortieren zwei Mitarbeiter jeden Morgen die besten Geräte aus. Sie werden geprüft und dann in unserem Gebrauchtwarenladen günstig verkauft. Danach gehen wir zur Halle für Möbel. Dort dürfen Sie leider nicht hinein, weil gerade umgebaut wird. Sie können aber durch das Fenster schauen. Zum Schluss sehen wir die Sortieranlage für Verpackungen. Dort ist es sehr laut. Ohrstöpsel liegen bereit, nehmen Sie sich bitte welche. Nach der Führung bekommt jeder einen Gutschein über fünf Euro für unseren Laden.',
    items: [
      { q: 'Warum müssen die Besucher Westen tragen?', o: ['Wegen der vielen Fahrzeuge auf dem Gelände.', 'Weil es kalt ist.', 'Damit man die Gruppe nicht verliert.'], a: 0, why: '„… denn hier fahren ständig Lastwagen.“' },
      { q: 'Was passiert mit manchen Elektrogeräten?', o: ['Sie werden sofort zerstört.', 'Sie werden ins Ausland geschickt.', 'Sie werden wieder verkauft.'], a: 2, why: 'Die besten werden geprüft und im Gebrauchtwarenladen verkauft.' },
      { q: 'Die Halle für Möbel …', o: ['ist heute zu, weil es dort laut ist.', 'kann man nur von außen ansehen.', 'ist das Ende der Führung.'], a: 1, why: 'Man darf nicht hinein, kann aber durch das Fenster schauen.' },
      { q: 'Was sollen die Besucher bei der Sortieranlage benutzen?', o: ['Handschuhe.', 'Etwas für die Ohren.', 'Eine Maske.'], a: 1, why: 'Ohrstöpsel, weil es sehr laut ist.' },
      { q: 'Was bekommen die Besucher am Ende?', o: ['Ein gebrauchtes Gerät.', 'Eine gelbe Weste.', 'Einen Gutschein für den Laden.'], a: 2, why: 'Einen Gutschein über fünf Euro.' },
    ],
  },
  chat: {
    context: 'Sie sind in einem Café und hören, wie sich zwei Freundinnen über ein kaputtes Handy unterhalten.',
    audio: 'Nora: Was ist denn mit deinem Handy passiert? Das Display ist ja total kaputt! Ivana: Ach, frag nicht. Es ist mir gestern im Bus aus der Tasche gefallen. Ich kann noch telefonieren, aber lesen kann ich fast nichts mehr. Nora: Kaufst du dir jetzt ein neues? Ivana: Eigentlich wollte ich das. Aber im Handyladen hat man mir gesagt, dass eine Reparatur nur achtzig Euro kostet. Das gleiche Modell neu kostet über vierhundert. Nora: Dann ist die Entscheidung doch einfach. Ivana: Schon, aber das Handy ist schon vier Jahre alt, und der Akku hält auch nicht mehr so lange. Nora: Den kann man doch auch tauschen lassen. Mein Bruder hat das letztes Jahr gemacht. Er hat online ein Set bestellt und es selbst eingebaut. Ivana: Selbst? Das traue ich mich nicht. Nora: Musst du ja auch nicht. Im Laden kostet das ungefähr dreißig Euro extra. Dann hast du für ungefähr hundertzehn Euro ein fast neues Handy. Ivana: Stimmt eigentlich. Und meine Fotos muss ich dann auch nicht übertragen, das dauert bei mir immer ewig. Nora: Siehst du! Wann bringst du es hin? Ivana: Der Laden hat montags zu. Ich gehe am Dienstag in der Mittagspause. Nora: Und bis dahin? Ivana: Bis dahin schreibe ich eben keine Nachrichten. Vielleicht ist das auch mal ganz schön.',
    items: [
      { q: 'Ivana hat ihr Handy im Bus verloren.', ok: false, why: 'Es ist ihr aus der Tasche gefallen und kaputtgegangen.' },
      { q: 'Mit dem kaputten Handy kann Ivana noch Gespräche führen.', ok: true, why: '„Ich kann noch telefonieren …“' },
      { q: 'Eine Reparatur ist viel billiger als ein neues Gerät.', ok: true, why: '80 Euro statt über 400 Euro.' },
      { q: 'Noras Bruder hat seinen Akku in einem Geschäft wechseln lassen.', ok: false, why: 'Er hat ihn selbst eingebaut.' },
      { q: 'Ivana möchte ihren Akku selbst wechseln.', ok: false, why: '„Das traue ich mich nicht.“' },
      { q: 'Ivana bringt ihr Handy am Montag in den Laden.', ok: false, why: 'Der Laden hat montags zu; sie geht am Dienstag.' },
      { q: 'Ivana findet es nicht schlimm, ein paar Tage keine Nachrichten zu schreiben.', ok: true, why: '„Vielleicht ist das auch mal ganz schön.“' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Verbraucher aktuell“ diskutiert mit der Elektrikermeisterin Sabine Holm und dem Händler Thomas Kühn zum Thema „Lohnt sich Reparieren noch?“.',
    example: { q: 'Nur wenige Menschen haben im letzten Jahr ein Gerät reparieren lassen.', who: 0 },
    speakers: ['Moderatorin', 'Frau Holm', 'Herr Kühn'],
    audio: 'Moderatorin: Willkommen bei „Verbraucher aktuell“. Laut einer Umfrage hat nur jeder fünfte Deutsche im letzten Jahr ein Elektrogerät reparieren lassen. Lohnt sich Reparieren überhaupt noch? Darüber spreche ich mit Frau Holm, Elektrikermeisterin mit eigener Werkstatt, und mit Herrn Kühn, der ein großes Elektrogeschäft leitet. Frau Holm, warum lassen so wenige Menschen reparieren? Frau Holm: Viele glauben, dass eine Reparatur teurer ist als ein neues Gerät. Manchmal stimmt das, aber oft nicht. Ein neuer Schalter oder ein Kabel kostet ein paar Euro. Die Leute fragen einfach nicht nach. Herr Kühn: Da muss ich widersprechen. Bei billigen Geräten, zum Beispiel bei einem Föhn für fünfzehn Euro, lohnt sich keine Reparatur. Allein die Arbeitszeit kostet mehr. Moderatorin: Aber ist es nicht schlecht für die Umwelt, so viel wegzuwerfen? Herr Kühn: Natürlich. Deshalb nehmen wir alte Geräte zurück und sorgen dafür, dass sie richtig recycelt werden. Frau Holm: Recyceln ist gut, aber Reparieren ist besser. Beim Recyceln geht viel Material verloren. Moderatorin: Viele Hörerinnen und Hörer haben uns geschrieben, dass sie gern reparieren würden, aber keine Werkstatt finden. Frau Holm: Es gibt immer weniger junge Leute, die diesen Beruf lernen wollen. Wir brauchen dringend mehr Lehrlinge. Herr Kühn: Das mag sein. Viel wichtiger finde ich aber: Die Hersteller sollten ihre Geräte so bauen, dass man sie leichter öffnen kann. Moderatorin: Vielen Dank Ihnen beiden für das Gespräch. Nächste Woche geht es bei „Verbraucher aktuell“ um Rechte beim Einkaufen im Internet.',
    items: [
      { q: 'Kunden informieren sich zu selten über die Kosten einer Reparatur.', who: 1 },
      { q: 'Bei sehr günstigen Geräten ist eine Reparatur zu teuer.', who: 2 },
      { q: 'Die nächste Sendung beschäftigt sich mit dem Kaufen im Internet.', who: 0 },
      { q: 'Alte Geräte werden im Geschäft zurückgenommen, damit sie richtig recycelt werden.', who: 2 },
      { q: 'Wenn man alte Geräte zu neuem Material macht, geht viel davon verloren.', who: 1 },
      { q: 'Viele Zuhörer finden keinen Betrieb, der ihre Geräte repariert.', who: 0 },
      { q: 'Zu wenige junge Menschen wollen Elektriker werden.', who: 1 },
      { q: 'Geräte sollten sich einfacher aufmachen lassen.', who: 2 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie waren zum ersten Mal in einem Reparaturcafé. Ihre Freundin Emma interessiert sich auch dafür. Schreiben Sie Emma eine E-Mail.',
      points: ['Beschreiben Sie: Was haben Sie dort gemacht?', 'Begründen Sie: Was hat Ihnen gefallen und warum?', 'Machen Sie einen Vorschlag für einen gemeinsamen Besuch.'],
      words: 80,
      model: 'Liebe Emma,\n\nstell dir vor, ich war am Samstag im Reparaturcafé! Ich hatte meine alte Lampe dabei, die seit Monaten nicht mehr ging. Ein netter Rentner hat mir gezeigt, wie man den Schalter austauscht, und ich habe alles selbst gemacht. Am besten hat mir gefallen, dass alle so geduldig waren und niemand gelacht hat, obwohl ich keine Ahnung von Technik habe. Du wolltest doch deinen Mixer reparieren. Komm am nächsten Samstag mit! Wir könnten danach zusammen Kaffee trinken.\n\nLiebe Grüße\nHana',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Fernsehen eine Sendung zum Thema „Wegwerfen oder reparieren?“ gesehen. Im Online-Gästebuch der Sendung schreibt Markus: „Reparieren ist doch Zeitverschwendung. Neue Geräte sind billig und besser.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Markus’ Meinung.', 'Nennen Sie Vorteile oder Nachteile des Reparierens.', 'Geben Sie ein Beispiel aus Ihrem Alltag.'],
      words: 80,
      model: 'Hallo Markus,\n\nich sehe das anders. Natürlich sind manche Geräte heute sehr billig. Aber wenn wir alles wegwerfen, entsteht sehr viel Müll, und für jedes neue Gerät braucht man wieder Rohstoffe. Außerdem ist eine Reparatur oft gar nicht teuer. Mein Staubsauger war letztes Jahr kaputt. Im Geschäft wollte man mir sofort einen neuen verkaufen. Im Reparaturcafé haben wir dann gemeinsam einen neuen Schlauch eingebaut, und das hat nur sieben Euro gekostet. Seitdem frage ich immer zuerst nach einer Reparatur.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Die Leiterin des Reparaturtreffs, Frau Jensen, hat Sie gefragt, ob Sie am Samstag als Helfer mitarbeiten können. Sie haben an diesem Tag keine Zeit. Schreiben Sie Frau Jensen eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund und schlagen Sie einen anderen Termin vor.'],
      words: 40,
      model: 'Sehr geehrte Frau Jensen,\n\nvielen Dank für Ihre Anfrage. Leider kann ich am Samstag nicht helfen, weil meine Schwester an diesem Tag heiratet. Beim nächsten Treffen im April bin ich aber gern dabei.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs möchte einen Flohmarkt organisieren, um Geld für einen gemeinsamen Ausflug zu sammeln. Sie planen ihn zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Wann und wo?', 'Was verkaufen?', 'Wie Werbung machen?', 'Wer macht welche Aufgabe?', 'Was mit den Sachen, die übrig bleiben?'],
    topics: ['Reparieren oder neu kaufen?', 'Sind billige Produkte wirklich günstiger?'],
    partner: 'Mein Thema ist die Frage, ob billige Produkte wirklich günstiger sind. Ich habe früher immer die billigsten Schuhe gekauft, aber sie waren nach einem Winter kaputt. In Albanien, meinem Heimatland, kaufen viele Menschen billig, weil sie wenig Geld haben. Ein Vorteil von billigen Produkten ist, dass sich jeder etwas leisten kann. Ein Nachteil ist, dass man oft zweimal kaufen muss. Ich finde, bei Dingen, die man jeden Tag benutzt, lohnt sich Qualität. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was haben Sie schon einmal selbst repariert?“',
    model: 'Ich spreche heute über das Thema „Reparieren oder neu kaufen?“. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Letzten Monat ist meine Waschmaschine kaputtgegangen, und ein Techniker hat sie für sechzig Euro repariert. In Marokko, wo ich herkomme, repariert man fast alles, weil es überall kleine Werkstätten gibt. Ein Vorteil ist, dass man Geld und Rohstoffe spart. Ein Nachteil ist, dass man manchmal lange auf Ersatzteile warten muss. Ich repariere lieber, wenn es möglich ist. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob billige Produkte wirklich günstiger sind. Zuerst erzähle ich von mir, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Ich habe einmal einen sehr billigen Wasserkocher gekauft, der nach drei Monaten kaputt war. In Vietnam, wo ich herkomme, gibt es viele billige Produkte, aber auch viele Reparaturläden. Ein Vorteil ist der niedrige Preis, ein Nachteil die kurze Lebensdauer. Ich kaufe heute lieber etwas teurer und dafür seltener. Danke.',
  },
});
