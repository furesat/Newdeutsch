import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 3 (topic and blog idea from Codex's case 3; fictional people and places). */
export const B1_TEST_03 = buildB1({
  number: 3,
  title: 'Dinge in der Nachbarschaft teilen',
  photo: { cell: 2, alt: 'Zwei Nachbarn geben sich im Treppenhaus eine Bohrmaschine' },
  blog: {
    text: `LeasHausgeschichten.at – Leben in der Wiener Straße 12

Mittwoch, 3. April

Letzten Monat wollte ich in meinem Wohnzimmer endlich ein Regal aufhängen. Leider hatte ich keine Bohrmaschine. Ich stand schon im Baumarkt vor den Geräten, als mir einfiel: So ein Ding brauche ich vielleicht zweimal im Jahr. Also bin ich ohne Einkauf nach Hause gegangen und habe bei meiner Nachbarin, Frau Strasser, geklingelt. Sie hat mir ihre Maschine sofort gegeben, mit dem Kommentar: „Die liegt sowieso nur im Keller.“

Beim Zurückgeben kamen wir ins Gespräch. Wie viele Sachen stehen in unseren Kellern herum, die fast nie jemand benutzt? Leitern, Zelte, eine Nähmaschine, ein Fondue-Set … Zwei Wochen später saßen acht Leute aus unserem Haus in meiner Küche und haben eine Tabelle angelegt. Jeder hat eingetragen, was er verleihen möchte. Die Tabelle hängt jetzt neben den Briefkästen, und online gibt es sie auch.

Geld nehmen wir keines: Wer im Haus wohnt, darf alles gratis benutzen. Wir haben nur zwei Regeln. Nach spätestens drei Tagen bringt man die Sachen zurück, und wenn etwas kaputtgeht, sagt man es sofort. Das Gerät wird dann so lange nicht mehr verliehen, bis es repariert ist.

Genau da gab es letzte Woche die erste Diskussion: Beim Rasenmäher von Herrn Yıldız ist ein Teil gebrochen. War er schon alt, oder hat der Nachbar etwas falsch gemacht? Wir haben uns ohne Streit geeinigt, aber beim nächsten Treffen wollen wir aufschreiben, wer in so einem Fall wie viel bezahlt. Ich bin gespannt!

Liebe Grüße
eure Lea`,
    example: { q: 'Lea wollte in ihrer Wohnung ein Regal an die Wand bringen.', a: 'Richtig' },
    items: [
      { q: 'Lea hat im Baumarkt eine Bohrmaschine gekauft.', ok: false, why: 'Sie ist ohne Einkauf nach Hause gegangen und hat sich die Maschine bei der Nachbarin geliehen.' },
      { q: 'Frau Strasser hat Lea ihr Gerät gern gegeben.', ok: true, why: 'Sie hat es sofort gegeben: „Die liegt sowieso nur im Keller.“' },
      { q: 'Die Liste mit den Sachen kann man an zwei Orten ansehen.', ok: true, why: 'Sie hängt neben den Briefkästen und ist auch online.' },
      { q: 'Wer im Haus wohnt, zahlt für das Ausleihen eine kleine Gebühr.', ok: false, why: '„Geld nehmen wir keines …“' },
      { q: 'Ein beschädigtes Gerät gibt es erst nach der Reparatur wieder.', ok: true, why: 'Es wird nicht verliehen, bis es repariert ist.' },
      { q: 'Es ist schon festgelegt, wer bei Schäden bezahlt.', ok: false, why: 'Das wollen sie erst beim nächsten Treffen aufschreiben.' },
    ],
  },
  articles: [
    {
      text: `Werkzeug statt Bücher

Wer in der Stadtbücherei von St. Pölten ein Buch zurückbringt, kann seit dem Herbst gleich eine Nähmaschine, einen Beamer oder ein Raclette-Gerät mitnehmen. In einem Raum neben dem Lesesaal stehen inzwischen über 150 Gegenstände, die man mit dem normalen Büchereiausweis ausleihen kann. Die Idee stammt von einer Bibliothekarin, die in Skandinavien ähnliche Angebote kennengelernt hatte.

„Viele Menschen kaufen Dinge, die sie nur ein- oder zweimal benutzen“, sagt Büchereileiterin Monika Haas. „Das kostet Geld und Platz.“ Die meisten Gegenstände haben Bürgerinnen und Bürger gespendet; einige teure Geräte, etwa eine große Werkzeugkiste, hat die Stadt gekauft. Die Ausleihe ist für eine Woche kostenlos. Wer ein Gerät zu spät zurückbringt, zahlt wie bei Büchern eine kleine Gebühr.

Am beliebtesten sind bisher Spiele und Partyzubehör, zum Beispiel Zelte für Gartenfeste. Weniger gefragt sind überraschenderweise die Werkzeuge. Haas vermutet, dass viele Menschen gar nicht wissen, dass es sie gibt. Deshalb sollen im Frühjahr Kurse stattfinden, in denen Freiwillige zeigen, wie man die Geräte richtig benutzt.

aus einer niederösterreichischen Zeitung`,
      example: { q: 'Für die Ausleihe der Gegenstände braucht man …', a: 'den normalen Büchereiausweis.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Lesesaal in St. Pölten.', 'eine Bücherei, die auch Dinge für den Alltag verleiht.', 'eine Reise nach Skandinavien.'], a: 1, why: 'In der Stadtbücherei kann man jetzt auch Nähmaschinen, Beamer und andere Gegenstände ausleihen.' },
        { q: 'Woher kommen die meisten Gegenstände?', o: ['Einwohner der Stadt haben sie geschenkt.', 'Die Stadt hat sie gekauft.', 'Sie kommen aus Skandinavien.'], a: 0, why: '„Die meisten Gegenstände haben Bürgerinnen und Bürger gespendet …“' },
        { q: 'Warum soll es im Frühjahr Kurse geben?', o: ['Weil Spiele zu oft kaputtgehen.', 'Weil die Bücherei Geld für neue Geräte braucht.', 'Weil das Werkzeug bisher kaum genutzt wird.'], a: 2, why: 'Werkzeuge sind wenig gefragt; Freiwillige sollen zeigen, wie man sie benutzt.' },
      ],
    },
    {
      text: `Das Auto vom Nachbarn

Ein privates Auto steht im Durchschnitt 23 Stunden am Tag still. Diese Zahl hat Martina Egger aus Leonding auf eine Idee gebracht: Seit einem Jahr teilt sie ihren Kleinwagen mit drei Familien aus ihrer Siedlung. Gebucht wird über einen gemeinsamen Online-Kalender, bezahlt wird nach Kilometern. „So trage ich nicht mehr alle Kosten allein, und die anderen brauchen kein zweites Auto“, sagt Egger.

Ganz ohne Probleme läuft das private Teilen allerdings nicht. Bei einem kleinen Unfall auf einem Parkplatz war zuerst unklar, wessen Versicherung zahlen muss. Der Autofahrerclub rät deshalb, vor dem Teilen mit der eigenen Versicherung zu sprechen und einen schriftlichen Vertrag zu machen, auch wenn man sich gut kennt.

Inzwischen gibt es auch Plattformen im Internet, die diese Fragen für ihre Mitglieder regeln. Sie verlangen dafür aber einen Anteil an jeder Fahrt. Martina Egger bleibt lieber bei ihrer Lösung mit den Nachbarn: „Wir kennen uns, und Probleme lösen wir am Gartenzaun.“

aus einer oberösterreichischen Zeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Autos in Leonding zu lange parken.', 'eine Versicherung neue Verträge anbietet.', 'mehrere Familien zusammen ein Auto benutzen.'], a: 2, why: 'Frau Egger teilt ihren Kleinwagen mit drei Familien aus der Siedlung.' },
        { q: 'Was empfiehlt der Autofahrerclub?', o: ['Vorher die Versicherung fragen und Regeln aufschreiben.', 'Das Auto nur mit Fremden teilen.', 'Nur noch über eine Plattform teilen.'], a: 0, why: 'Mit der Versicherung sprechen und einen schriftlichen Vertrag machen.' },
        { q: 'Warum nutzt Frau Egger keine Plattform?', o: ['Weil sie dort keine Mitglieder findet.', 'Weil sie mit der Lösung unter Bekannten zufrieden ist.', 'Weil Plattformen keine Versicherung haben.'], a: 1, why: '„Wir kennen uns, und Probleme lösen wir am Gartenzaun.“' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Nachbarinnen und Nachbarn suchen Angebote rund um Haus, Garten und Familie.',
    example: { q: 'Tom zieht nächsten Monat um und braucht noch Kisten für seine Bücher.', a: 5 },
    ads: [
      'Repair Café Urfahr\nJeden ersten Samstag im Monat reparieren Freiwillige mit Ihnen kaputte Lampen, Toaster und Kleidung. Eintritt frei, Spenden willkommen.\nwww.repaircafe-urfahr.at',
      'Profi-Geräte mieten\nBohrhammer, Fliesenschneider, Hochdruckreiniger: tageweise ab 15 €, Kaution nötig. Abholung im Gewerbepark Süd.\nTel. 0732 66 12 40',
      'Kinderkleiderbörse\nGut erhaltene Kinderkleidung und Spielsachen kaufen und verkaufen. Samstag 9–12 Uhr im Pfarrsaal. Verkäufer bitte vorher anmelden.\nboerse@pfarre-st-martin.at',
      'Gemeinschaftsgarten Grüne Insel\nWir haben noch freie Beete für diese Saison! 30 € im Jahr, Wasser und Werkzeug inklusive. Gemeinsame Gartenarbeit jeden Donnerstag.\nwww.grueneinsel-linz.at',
      'Hundesitter gesucht\nWir suchen eine zuverlässige Person, die an Werktagen mittags mit unserem Hund (Labrador, 5 Jahre) spazieren geht. Gute Bezahlung.\nTel. 0699 123 45 67',
      'Umzugskartons gratis\nNach unserem Umzug haben wir 40 stabile Kartons übrig. Abholung in Linz-Urfahr, nur noch diese Woche.\nkartons.linz@gmx.at',
      'Foodsharing Linz\nLebensmittel teilen statt wegwerfen: In unseren offenen Kühlschränken kann jeder Lebensmittel abgeben oder mitnehmen. Alle Standorte auf unserer Karte.\nwww.foodsharing-linz.at',
      'Nähen für Anfänger\nHosen kürzen, Knöpfe annähen, Reißverschluss tauschen: An vier Abenden lernen Sie die wichtigsten Handgriffe. Nähmaschinen sind vorhanden.\nwww.vhs-linz.at',
      'Mieterberatung\nProbleme mit der Betriebskostenabrechnung oder der Kaution? Unsere Juristinnen beraten Sie kostenlos. Termine Di und Do.\nTel. 0732 77 90 10',
      'Babysitter-Kurs\nFür Jugendliche ab 14: Erste Hilfe am Kind, Spiele, Sicherheit. Am Ende gibt es eine Bestätigung für die Eltern.\nwww.familienzentrum-linz.at',
    ],
    situations: [
      { q: 'Herr Leitner möchte am Wochenende seine schmutzige Terrasse mit einem starken Wasserstrahl sauber machen. Kaufen will er dafür kein Gerät.', a: 1, why: 'b) Hochdruckreiniger kann man tageweise mieten.' },
      { q: 'Frau Bauer sucht jemanden, der während ihres Urlaubs ihre Katze füttert.', a: null, why: 'e) sucht selbst jemanden für einen Hund. Keine Anzeige bietet Hilfe für Tiere an.' },
      { q: 'Die Stehlampe von Jasmin funktioniert nicht mehr. Sie will sie nicht wegwerfen und hat am Samstag Zeit.', a: 0, why: 'a) Repair Café: Freiwillige reparieren Lampen, am Samstag.' },
      { q: 'Familie Huber hat zu viel Gemüse aus dem Garten und möchte es anderen Menschen schenken.', a: 6, why: 'g) Foodsharing: Lebensmittel abgeben statt wegwerfen.' },
      { q: 'Daniela wohnt in einer Wohnung ohne Balkon und möchte selbst Tomaten anbauen.', a: 3, why: 'd) Gemeinschaftsgarten mit freien Beeten.' },
      { q: 'Herr Öztürk möchte lernen, wie man die Hosen seiner Kinder selbst kürzer macht.', a: 7, why: 'h) Nähkurs: Hosen kürzen.' },
      { q: 'Melanie ist 15 und möchte bei Nachbarn auf kleine Kinder aufpassen. Die Eltern wollen einen Nachweis sehen.', a: 9, why: 'j) Babysitter-Kurs ab 14 mit Bestätigung für die Eltern.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über Nachbarn, die Werkzeug, Autos und andere Dinge miteinander teilen.',
    question: 'Ist die Person dafür, Dinge mit Nachbarn zu teilen?',
    example: { name: 'Gerhard, 58, Wels', yes: true, text: 'Seit unsere Siedlung einen gemeinsamen Anhänger hat, muss nicht jede Familie einen eigenen kaufen. Das spart Geld und Platz. Ich kann so etwas jedem nur empfehlen.' },
    people: [
      { name: 'Sabrina, 34, Linz', yes: false, why: 'Nach einer schlechten Erfahrung verleiht sie nichts mehr.', text: 'Ich habe einmal meinem Nachbarn meine teure Kamera geliehen. Zurück kam sie mit einem Kratzer, und er meinte, der sei schon vorher da gewesen. Seitdem verleihe ich nichts mehr. Die Freundschaft war danach auch vorbei.' },
      { name: 'Achim, 67, Freistadt', yes: true, why: 'Er hilft gern mit seiner Werkstatt; so sollte Nachbarschaft sein.', text: 'Als Rentner habe ich Zeit und eine gut ausgestattete Werkstatt. Junge Familien aus der Straße kommen oft vorbei, und ich helfe gern. Dafür bringen sie mir manchmal einen Kuchen. Ich finde, so sollte Nachbarschaft sein.' },
      { name: 'Nina, 26, Wien', yes: true, why: 'Ohne das Teilen im Haus käme sie in ihrer kleinen Wohnung nicht zurecht.', text: 'In meiner kleinen Wohnung habe ich keinen Platz für eine Bohrmaschine oder einen Teppichreiniger, den ich nur selten brauche. Ohne das Teilen im Haus wüsste ich gar nicht, wie ich zurechtkommen sollte.' },
      { name: 'Rudolf, 49, Enns', yes: false, why: 'Er kauft lieber alles selbst.', text: 'Teilen klingt schön, aber am Ende ist das Werkzeug nie da, wenn man es selbst braucht. Ich kaufe mir lieber alles selbst, auch wenn es mehr kostet. Dann weiß ich wenigstens, dass es funktioniert.' },
      { name: 'Elif, 31, Traun', yes: true, why: 'Für sie überwiegen die Vorteile, trotz mancher Streitigkeiten.', text: 'Meine Nachbarn und ich haben eine Chatgruppe. Wer etwas braucht, fragt dort. Es gab schon Streit, aber wir haben immer eine Lösung gefunden. Für mich überwiegen die Vorteile ganz klar.' },
      { name: 'Herbert, 72, Linz', yes: false, why: 'Solange unklar ist, wer bei Unfällen zahlt, ist es ihm zu riskant.', text: 'Wer bezahlt, wenn sich jemand mit einer geliehenen Leiter verletzt? Solange solche Fragen nicht geklärt sind, halte ich das Ganze für zu riskant. Ich bleibe bei meinen eigenen Sachen.' },
      { name: 'Katharina, 40, Steyr', yes: true, why: 'Sie war skeptisch, gibt heute aber selbst Sachen weiter.', text: 'Ich war lange skeptisch, weil ich nicht gern um Hilfe bitte. Aber als unser Kinderwagen kaputt war, hat uns eine Nachbarin ihren alten geschenkt. Heute gebe ich selbst Sachen weiter und finde, dass alle etwas davon haben.' },
    ],
  },
  rules: {
    context: 'Sie wohnen in einer neuen Wohnanlage und lesen die Regeln für die Gemeinschaftsräume.',
    text: `Wohnanlage Sonnenhof – Regeln für die Gemeinschaftsräume

Waschküche
Die Waschmaschinen können täglich von 7 bis 21 Uhr benutzt werden. Tragen Sie sich bitte in den Plan an der Tür ein; eine Buchung gilt für höchstens drei Stunden. Sonntags bleibt die Waschküche geschlossen.

Gemeinschaftsraum
Für private Feiern kann der Raum bei der Hausverwaltung reserviert werden. Wir verlangen dafür keine Miete, aber eine Kaution von 100 Euro, die Sie nach der Kontrolle des Raumes zurückbekommen. Ab 22 Uhr muss die Musik so leise sein, dass man sie in den Wohnungen nicht mehr hört.

Fahrräder und Kinderwagen
Fahrräder dürfen nur im Fahrradraum im Keller abgestellt werden. Kinderwagen dürfen ausnahmsweise im Hausflur stehen, wenn sie den Weg zum Ausgang nicht versperren.

Müll
Bitte trennen Sie Papier, Glas, Plastik und Restmüll. Sperrmüll wie alte Möbel darf nicht in den Müllraum gestellt werden; die Gemeinde holt ihn nach Anmeldung kostenlos ab.`,
    items: [
      { q: 'Wann kann man die Waschmaschinen nicht benutzen?', o: ['Am Sonntag.', 'Am Abend nach 19 Uhr.', 'Länger als eine Stunde am Stück.'], a: 0, why: '„Sonntags bleibt die Waschküche geschlossen.“' },
      { q: 'Wer im Gemeinschaftsraum feiern möchte, …', o: ['zahlt eine Miete an die Hausverwaltung.', 'muss vorher Geld bezahlen, das er später zurückbekommt.', 'darf nur bis 22 Uhr bleiben.'], a: 1, why: 'Keine Miete, aber 100 Euro Kaution.' },
      { q: 'Kinderwagen …', o: ['gehören immer in den Keller.', 'dürfen nicht ins Haus.', 'können im Flur stehen, wenn niemand dadurch behindert wird.'], a: 2, why: 'Im Hausflur erlaubt, wenn sie den Weg zum Ausgang nicht versperren.' },
      { q: 'Was macht man mit einem alten Schrank?', o: ['Man stellt ihn in den Müllraum.', 'Man meldet ihn bei der Gemeinde an, die ihn dann holt.', 'Man zahlt für die Abholung.'], a: 1, why: 'Sperrmüll holt die Gemeinde nach Anmeldung kostenlos ab.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Frau Lindner, hier spricht Herr Pichler von der Hausverwaltung. Am Donnerstag kommt der Techniker, um in allen Wohnungen die Heizung zu kontrollieren. Er ist zwischen acht und zwölf Uhr im Haus. Wenn Sie an diesem Vormittag nicht zu Hause sind, können Sie Ihren Schlüssel bis Mittwochabend bei mir im Büro abgeben. Sonst müssen wir einen neuen Termin ausmachen, und der kostet leider extra. Vielen Dank.',
      tf: { q: 'Bei Frau Lindner wird etwas repariert, weil sie einen Schaden gemeldet hat.', ok: false, why: 'Der Techniker kontrolliert die Heizung in allen Wohnungen.' },
      mc: { q: 'Was kann Frau Lindner tun, wenn sie am Donnerstag nicht da ist?', o: ['Den Techniker für den Nachmittag bestellen.', 'Ihren Schlüssel vorher abgeben.', 'Eine Nachbarin bitten, die Tür zu öffnen.'], a: 1, why: 'Schlüssel bis Mittwochabend im Büro abgeben.' },
    },
    {
      audio: 'Und hier noch ein Tipp fürs Wochenende: Am Samstag findet im Linzer Volksgarten der große Flohmarkt für Kinderkleidung und Spielzeug statt. Von 8 bis 14 Uhr können Familien gebrauchte Sachen kaufen und verkaufen. Wer selbst einen Stand haben möchte, muss sich bis Donnerstag online anmelden; ein Stand kostet zehn Euro. Bei Regen findet der Markt in der Turnhalle der Volksschule nebenan statt.',
      tf: { q: 'Sie hören einen Tipp für einen Markt mit Sachen für Kinder.', ok: true, why: 'Flohmarkt für Kinderkleidung und Spielzeug.' },
      mc: { q: 'Was passiert bei schlechtem Wetter?', o: ['Der Markt wird abgesagt.', 'Der Markt wird auf Sonntag verschoben.', 'Der Markt findet drinnen statt.'], a: 2, why: 'Bei Regen in der Turnhalle der Volksschule.' },
    },
    {
      audio: 'Liebe Kundinnen und Kunden, nur noch heute: Beim Kauf eines Akkuschraubers bekommen Sie einen zweiten Akku gratis dazu. Außerdem möchten wir Sie auf unseren neuen Mietservice hinweisen: Größere Geräte wie Rasenmäher oder Teppichreiniger können Sie ab sofort an der Information für einen oder mehrere Tage mieten. Bitte beachten Sie, dass unser Markt heute schon um 18 Uhr schließt.',
      tf: { q: 'Heute bekommt man zu einem Gerät ein zusätzliches Teil gratis.', ok: true, why: 'Zum Akkuschrauber gibt es einen zweiten Akku gratis.' },
      mc: { q: 'Was ist neu im Baumarkt?', o: ['Manche Geräte kann man für einige Tage ausleihen.', 'Akkus sind ab jetzt immer kostenlos.', 'Die Information ist länger geöffnet.'], a: 0, why: 'Neuer Mietservice für größere Geräte.' },
    },
    {
      audio: 'Hallo Felix, hier ist Clara. Danke noch mal für die Leiter! Ich wollte sie dir heute zurückbringen, aber du warst nicht da. Ich habe sie bei deinem Nachbarn im Erdgeschoss, bei Herrn Weiß, abgegeben. Ach ja, und am Freitag machen wir bei uns im Hof ein kleines Grillfest für alle aus dem Haus. Wenn du Lust hast, komm doch auch! Du musst nichts mitbringen.',
      tf: { q: 'Clara hat die Leiter in Felix’ Wohnung gestellt.', ok: false, why: 'Sie hat sie bei Herrn Weiß im Erdgeschoss abgegeben.' },
      mc: { q: 'Wozu lädt Clara Felix ein?', o: ['Zum Essen in ein Restaurant.', 'Zu einem Fest mit den Leuten aus ihrem Haus.', 'Zur Hilfe beim Renovieren.'], a: 1, why: 'Grillfest im Hof für alle aus dem Haus.' },
    },
    {
      audio: 'Und nun die Nachrichten aus der Region. In Wels hat die Stadt ihr Projekt „Leihladen“ verlängert. Im ehemaligen Schuhgeschäft am Stadtplatz können Bürgerinnen und Bürger seit einem Jahr Werkzeuge, Spiele und Campingsachen ausleihen. Weil das Angebot so gut angenommen wurde, bleibt der Laden mindestens zwei weitere Jahre offen. Gesucht werden jetzt noch Freiwillige, die samstags im Laden mitarbeiten.',
      tf: { q: 'Den Leihladen in Wels gibt es länger als ursprünglich geplant.', ok: true, why: 'Das Projekt wurde um mindestens zwei Jahre verlängert.' },
      mc: { q: 'Wen sucht der Leihladen?', o: ['Neue Kunden für den Sonntag.', 'Einen neuen Besitzer für das Geschäft.', 'Leute, die am Wochenende ohne Lohn helfen.'], a: 2, why: 'Freiwillige für den Samstag.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch das neue Nachbarschaftszentrum „Mitanand“ teil.',
    audio: 'Hallo zusammen, schön, dass Sie da sind! Ich bin Verena und arbeite hier im Nachbarschaftszentrum „Mitanand“. Ich zeige Ihnen jetzt in etwa dreißig Minuten unser Haus. Wir stehen hier im Erdgeschoss, im offenen Café. Das Café wird von Freiwilligen betrieben, deshalb ist es nur am Nachmittag geöffnet. Die Preise sind niedrig, und wer wenig Geld hat, zahlt, so viel er kann. Gleich hinter dem Café ist unser Leihladen. Dort finden Sie über zweihundert Dinge, vom Bohrer bis zum Zelt. Ausleihen kann jeder, der Mitglied ist; die Mitgliedschaft kostet zwanzig Euro im Jahr. Im ersten Stock haben wir eine Werkstatt. Dort dürfen Sie aus Sicherheitsgründen nur arbeiten, wenn jemand vom Team dabei ist. Und ganz oben, im Dachgeschoss, ist ein Raum für Kurse und Feiern. Den können Gruppen aus dem Viertel kostenlos nutzen, sie müssen ihn aber zwei Wochen vorher reservieren. Zum Schluss noch etwas: Wir suchen immer Menschen mit Ideen. Wenn Sie selbst einen Kurs anbieten möchten, sprechen Sie mich nach der Führung einfach an.',
    items: [
      { q: 'Das Café …', o: ['ist den ganzen Tag geöffnet.', 'hat feste, hohe Preise.', 'wird von Menschen ohne Lohn geführt.'], a: 2, why: 'Es wird von Freiwilligen betrieben.' },
      { q: 'Wer kann Dinge aus dem Leihladen ausleihen?', o: ['Alle, die Mitglied sind und dafür bezahlt haben.', 'Nur Menschen mit wenig Geld.', 'Nur Leute, die selbst etwas spenden.'], a: 0, why: 'Mitglieder; die Mitgliedschaft kostet zwanzig Euro im Jahr.' },
      { q: 'In der Werkstatt …', o: ['kann man Werkzeug kaufen.', 'darf man nicht allein arbeiten.', 'finden Feiern statt.'], a: 1, why: 'Nur, wenn jemand vom Team dabei ist.' },
      { q: 'Den Raum im Dachgeschoss …', o: ['muss man bezahlen.', 'darf man nur für Kurse nutzen.', 'muss man 14 Tage im Voraus buchen.'], a: 2, why: 'Kostenlos, aber zwei Wochen vorher reservieren.' },
      { q: 'Was sagt Verena am Ende?', o: ['Man soll ihr eigene Kursideen sagen.', 'Man soll sofort Mitglied werden.', 'Man soll im Café helfen.'], a: 0, why: 'Wer einen Kurs anbieten möchte, soll sie ansprechen.' },
    ],
  },
  chat: {
    context: 'Sie sind im Treppenhaus und hören, wie sich zwei Nachbarn unterhalten.',
    audio: 'Frau Strasser: Guten Morgen, Daniel! Na, ziehst du um? Daniel: Nein, nein. Ich räume nur meinen Keller auf. Da steht so viel Zeug, das ich seit Jahren nicht mehr gebraucht habe. Frau Strasser: Und was machst du damit? Wegwerfen? Daniel: Eigentlich wollte ich alles zum Altstoffsammelzentrum bringen. Aber dann hat mir Lea von unserer Liste im Haus erzählt. Jetzt trage ich die Sachen dort ein, vielleicht kann sie noch jemand brauchen. Frau Strasser: Gute Idee. Ist das da ein Zelt? Daniel: Ja, für vier Personen. Ich war seit der Uni nicht mehr campen. Frau Strasser: Meine Enkel fahren im Sommer an den Attersee und suchen genau so eins. Darf ich es für sie ausleihen? Daniel: Du kannst es haben, ich brauche es wirklich nicht mehr. Frau Strasser: Das ist lieb, aber dann zahle ich dir wenigstens etwas dafür. Daniel: Auf keinen Fall. Lad mich lieber einmal auf einen Kaffee ein. Frau Strasser: Abgemacht. Und was ist mit dem alten Fernseher? Daniel: Der ist leider kaputt. Den bringe ich am Samstag ins Repair Café. Wenn man ihn dort nicht reparieren kann, kommt er zum Elektroschrott. Frau Strasser: Sag Bescheid, wenn du Hilfe beim Tragen brauchst. Mein Sohn kommt am Samstag vorbei.',
    items: [
      { q: 'Daniel zieht bald in eine andere Wohnung.', ok: false, why: 'Er räumt nur seinen Keller auf.' },
      { q: 'Daniel will die Sachen aus dem Keller verkaufen.', ok: false, why: 'Er trägt sie in die Liste im Haus ein, damit andere sie brauchen können.' },
      { q: 'Durch eine Nachbarin hat Daniel von der Liste im Haus erfahren.', ok: true, why: 'Lea hat ihm davon erzählt.' },
      { q: 'Frau Strasser will mit dem Zelt selbst campen gehen.', ok: false, why: 'Es ist für ihre Enkel.' },
      { q: 'Daniel möchte für das Zelt kein Geld.', ok: true, why: '„Auf keinen Fall. Lad mich lieber einmal auf einen Kaffee ein.“' },
      { q: 'Der Fernseher funktioniert noch, Daniel will ihn nur nicht mehr.', ok: false, why: 'Der Fernseher ist kaputt.' },
      { q: 'Frau Strassers Sohn könnte Daniel am Samstag helfen.', ok: true, why: 'Ihr Sohn kommt am Samstag vorbei und kann beim Tragen helfen.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Treffpunkt Gesellschaft“ diskutiert mit dem Soziologen Dr. Martin Kofler und der Geschäftsfrau Sandra Reiter zum Thema „Teilen statt kaufen – ist das die Zukunft?“.',
    example: { q: 'Viele Zuhörer sparen durch das Teilen Geld.', who: 0 },
    speakers: ['Moderatorin', 'Herr Kofler', 'Frau Reiter'],
    audio: 'Moderatorin: Willkommen bei „Treffpunkt Gesellschaft“. Leihläden, Tauschbörsen, Carsharing: Immer mehr Menschen teilen Dinge, statt sie zu kaufen. Viele Hörerinnen und Hörer haben uns erzählt, dass sie so jeden Monat Geld sparen. Allein in unserer Stadt gibt es inzwischen fünf Leihläden. Ist das die Zukunft? Bei mir sind Herr Doktor Kofler, Soziologe an der Universität Linz, und Frau Reiter, die ein Geschäft für Haushaltswaren führt. Herr Kofler, warum ist Teilen gerade so beliebt? Herr Kofler: Es gibt mehrere Gründe. Viele Menschen haben in ihren Wohnungen weniger Platz, und die Preise sind gestiegen. Aber noch wichtiger finde ich: Wer teilt, lernt seine Nachbarn kennen. In vielen Städten fühlen sich Menschen einsam, und gemeinsame Projekte helfen dagegen. Moderatorin: Frau Reiter, für Sie als Händlerin klingt das wahrscheinlich nicht so gut. Frau Reiter: Ehrlich gesagt hatte ich zuerst Angst, dass ich weniger verkaufe. Das ist aber kaum passiert. Die Leute probieren ein Gerät im Leihladen aus, und wenn es ihnen gefällt, kaufen sie dann doch ein eigenes, oft ein besseres. Moderatorin: Gibt es auch Nachteile? Eine Hörerin hat uns geschrieben, dass sie ein geliehenes Zelt kaputt zurückbekommen hat. Herr Kofler: Das kommt vor. Geteilte Dinge gehen schneller kaputt, weil sich niemand richtig verantwortlich fühlt. Deshalb braucht jedes Projekt klare Regeln. Frau Reiter: Und jemand muss sich um die Reparaturen kümmern. Ich biete in meinem Geschäft inzwischen einen Reparaturservice für Leihläden an. Das ist für mich ein neues Geschäft geworden. Moderatorin: Sollte die Stadt solche Projekte bezahlen? Herr Kofler: Am Anfang ja, zum Beispiel mit günstigen Räumen. Auf Dauer sollten sich die Projekte aber selbst finanzieren. Frau Reiter: Da bin ich anderer Meinung. Wenn die Stadt Geld für Parks und Büchereien ausgibt, warum nicht auch für Leihläden? Moderatorin: Vielen Dank Ihnen beiden. Das Thema wird uns sicher weiter beschäftigen.',
    items: [
      { q: 'In der Stadt gibt es bereits mehrere Orte, an denen man Dinge ausleihen kann.', who: 0 },
      { q: 'In vielen Wohnungen fehlt der Platz für eigene Geräte.', who: 1 },
      { q: 'Gemeinsame Projekte können Menschen helfen, die sich allein fühlen.', who: 1 },
      { q: 'Wer etwas ausprobiert hat, kauft danach manchmal ein eigenes Modell.', who: 2 },
      { q: 'Eine Zuhörerin hat mit einem geliehenen Gegenstand schlechte Erfahrungen gemacht.', who: 0 },
      { q: 'Wenn Sachen allen gehören, passt niemand richtig auf sie auf.', who: 1 },
      { q: 'Mit Reparaturen für Leihläden verdient ein Geschäft zusätzlich Geld.', who: 2 },
      { q: 'Leihläden sollten wie Büchereien dauerhaft öffentliches Geld bekommen.', who: 2 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Ihre Nachbarin Ines hat während Ihres Urlaubs Ihre Blumen gegossen und Ihre Post aus dem Briefkasten genommen. Schreiben Sie Ines eine E-Mail.',
      points: ['Beschreiben Sie: Wie war Ihr Urlaub?', 'Begründen Sie: Warum war ihre Hilfe für Sie wichtig?', 'Machen Sie einen Vorschlag, wie Sie sich bedanken möchten.'],
      words: 80,
      model: 'Liebe Ines,\n\nich bin seit gestern wieder zu Hause. Wir waren zwei Wochen in Kroatien am Meer. Das Wetter war wunderbar, und wir haben jeden Tag gebadet. Vielen Dank, dass du dich um meine Blumen und die Post gekümmert hast! Ohne dich wären meine Pflanzen bestimmt vertrocknet, und ich hätte im Urlaub immer an den vollen Briefkasten gedacht. Darf ich dich am Sonntag zum Mittagessen einladen? Ich koche etwas Kroatisches für uns.\n\nLiebe Grüße\nAna',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Fernsehen eine Sendung zum Thema „Teilen in der Nachbarschaft“ gesehen. Im Online-Gästebuch der Sendung schreibt Jürgen: „Ich verleihe nichts mehr. Wer Dinge ausleiht, passt nicht so gut darauf auf wie auf seine eigenen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Jürgens Meinung.', 'Nennen Sie Vorteile oder Nachteile des Teilens.', 'Geben Sie ein Beispiel aus Ihrer Erfahrung.'],
      words: 80,
      model: 'Lieber Jürgen,\n\nich verstehe, dass du schlechte Erfahrungen gemacht hast. Trotzdem finde ich das Teilen eine gute Sache. Man spart Geld, braucht weniger Platz und lernt seine Nachbarn besser kennen. Natürlich kann etwas kaputtgehen. Deshalb sollte man vorher klare Regeln vereinbaren, zum Beispiel, wer eine Reparatur bezahlt. In meinem Haus leihen wir uns seit einem Jahr Werkzeug und Spiele. Bis jetzt hat das gut funktioniert, und einmal haben wir eine kaputte Leiter zusammen ersetzt.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihre Hausverwaltung, Frau Pichler, hat alle Mieterinnen und Mieter zu einer Versammlung eingeladen. Sie können nicht kommen. Schreiben Sie Frau Pichler eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund.'],
      words: 40,
      model: 'Sehr geehrte Frau Pichler,\n\nvielen Dank für die Einladung zur Versammlung am Dienstag. Leider kann ich nicht kommen, weil ich an diesem Abend Spätdienst im Krankenhaus habe. Ich bitte Sie, das zu entschuldigen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'In Ihrem Haus soll im Juni ein Nachbarschaftsfest stattfinden. Sie organisieren es zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Wann und wo feiern?', 'Wie die Nachbarn einladen?', 'Essen und Getränke?', 'Programm für Kinder?', 'Wer räumt danach auf?'],
    topics: ['Sollte man Dinge mit Nachbarn teilen?', 'Second-Hand-Kleidung kaufen – ja oder nein?'],
    partner: 'Ich spreche über die Frage, ob man gebrauchte Kleidung kaufen sollte. Ich kaufe selbst seit drei Jahren fast nur noch Second-Hand, meistens im Internet. In Serbien, meinem Heimatland, gibt es viele Märkte mit gebrauchter Kleidung, aber viele Leute schämen sich ein bisschen dafür. Ein Vorteil ist, dass es billiger und besser für die Umwelt ist. Ein Nachteil ist, dass man nicht immer die richtige Größe findet. Ich finde, man sollte es einfach ausprobieren. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was haben Sie schon einmal von Nachbarn ausgeliehen?“',
    model: 'Mein Thema ist, ob man Dinge mit Nachbarn teilen sollte. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. In meinem Haus haben wir eine Liste, auf der jeder einträgt, was er verleiht. Ich habe mir schon eine Leiter und eine Nähmaschine geliehen. In Nigeria, wo ich herkomme, ist Teilen unter Nachbarn ganz normal. Ein Vorteil ist, dass man Geld und Platz spart. Ein Nachteil ist, dass es Streit geben kann, wenn etwas kaputtgeht. Ich bin dafür, aber mit klaren Regeln. Vielen Dank.',
    alternativeModel: 'Ich spreche über Second-Hand-Kleidung. Zuerst sage ich, wie ich selbst einkaufe, dann erzähle ich von meinem Heimatland, und am Ende sage ich meine Meinung. Meine Kinderkleidung kaufe ich fast immer gebraucht, weil Kinder so schnell wachsen. In Afghanistan, wo ich herkomme, bekommen jüngere Kinder oft die Kleidung der älteren Geschwister. Ein Vorteil ist der niedrige Preis, ein Nachteil ist, dass man länger suchen muss. Ich finde, für Kinder ist Second-Hand ideal, für Arbeitskleidung kaufe ich lieber neu. Danke.',
  },
});
