import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 20 (topic and blog idea from Codex's case 20; fictional people and places). */
export const B1_TEST_20 = buildB1({
  number: 20,
  title: 'Wandern mit guter Vorbereitung',
  photo: { cell: 19, alt: 'Eine Wandergruppe studiert eine Karte auf einem Bergweg' },
  blog: {
    text: `Maras Bergblog – unterwegs im Allgäu

Sonntag, 15. Juni

Letzten Monat wollten meine Freundinnen und ich eine Tour auf einen Berg bei Oberstdorf machen. Auf den Fotos im Internet sah der Weg ganz einfach aus: grüne Wiesen, ein kleiner See, eine Hütte. Was die Fotos nicht gezeigt haben: Nach der Hütte wurde der Weg steil, voller Steine und nach dem Regen sehr rutschig. Nach zwanzig Minuten haben wir umgedreht. Schade, aber richtig.

Für die nächste Wanderung wollte ich es besser machen. Diesmal habe ich nicht nur Bilder angesehen, sondern auf der Karte geprüft, wie viele Höhenmeter es sind und wie lange man ungefähr braucht. Außerdem habe ich eine Regel aufgeschrieben: Die langsamste Person geht vorne und bestimmt das Tempo. So bleibt niemand allein zurück.

Am Abend vorher schaue ich jetzt immer den Wetterbericht für die Berge an. Wenn Gewitter angesagt sind, verschieben wir die Tour. Und jede muss selbst genug Wasser und feste Schuhe mitbringen. Turnschuhe reichen in den Bergen nicht.

Nächsten Samstag gehen wir zu acht. Am Donnerstag treffen sich alle bei mir, und ich erkläre die Strecke mit der Karte.

Eure Mara`,
    example: { q: 'Mara wandert in einer Region im Süden Deutschlands.', a: 'Richtig' },
    items: [
      { q: 'Die Fotos im Internet zeigten den schwierigsten Teil des Weges nicht.', ok: true, why: 'Was die Fotos nicht gezeigt haben: Der Weg wurde steil und rutschig.' },
      { q: 'Die Freundinnen sind trotz der Probleme bis oben gegangen.', ok: false, why: 'Nach zwanzig Minuten haben sie umgedreht.' },
      { q: 'Für die neue Tour hat Mara die Strecke auf einer Karte genau geprüft.', ok: true, why: 'Sie hat Höhenmeter und Zeit auf der Karte geprüft.' },
      { q: 'Die schnellste Person soll vorne gehen.', ok: false, why: 'Die langsamste Person geht vorne.' },
      { q: 'Bei schlechtem Wetter findet die Wanderung an einem anderen Tag statt.', ok: true, why: 'Wenn Gewitter angesagt sind, wird die Tour verschoben.' },
      { q: 'Mara bringt Wasser für die ganze Gruppe mit.', ok: false, why: 'Jede muss selbst genug Wasser mitbringen.' },
    ],
  },
  articles: [
    {
      text: `Immer mehr Einsätze in den Bergen

Die Bergwacht im Allgäu musste im letzten Sommer so oft helfen wie noch nie. Über 600 Mal wurden die Retterinnen und Retter gerufen. Der Grund sind nicht nur Unfälle. Immer häufiger sind Wanderer einfach zu müde, um weiterzugehen, oder sie finden den Weg nicht mehr.

„Viele unterschätzen die Berge“, sagt Bergwacht-Sprecher Thomas Rauch. „Sie sehen ein Foto in den sozialen Medien und denken, das ist ein Spaziergang.“ Manche gehen mit Turnschuhen los oder starten erst am Nachmittag, sodass sie in die Dunkelheit kommen.

Die Bergwacht rät deshalb, die Tour gut zu planen und auch einen Plan B zu haben. Außerdem sollte man immer jemandem sagen, wohin man geht und wann man zurück sein will. Im Notfall erreicht man die Bergwacht über die Notrufnummer 112.

aus einer bayerischen Zeitung`,
      example: { q: 'Im letzten Sommer wurde die Bergwacht …', a: 'öfter gerufen als in allen Jahren davor.' },
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Retter in den Bergen sehr viel zu tun haben.', 'neue Wanderwege gebaut werden.', 'es in den Bergen weniger Unfälle gibt.'], a: 0, why: 'Die Bergwacht musste so oft helfen wie noch nie.' },
        { q: 'Warum brauchen viele Wanderer Hilfe?', o: ['Sie haben keinen Ausweis dabei.', 'Sie haben keine Kraft mehr oder haben sich verlaufen.', 'Sie wollen nicht mehr bezahlen.'], a: 1, why: 'Sie sind zu müde oder finden den Weg nicht mehr.' },
        { q: 'Was rät die Bergwacht?', o: ['Nur in Gruppen zu wandern.', 'Am Nachmittag zu starten.', 'Anderen von der geplanten Tour zu erzählen.'], a: 2, why: 'Jemandem sagen, wohin man geht und wann man zurück sein will.' },
      ],
    },
    {
      text: `Zu viele Besucher am Bergsee

Der Kesselsee im Oberallgäu ist eines der beliebtesten Fotomotive der Region. An schönen Wochenenden kommen inzwischen bis zu 5.000 Menschen am Tag. Die Folgen sind deutlich: Müll am Ufer, zerstörte Pflanzen und Autos, die an der Straße parken, weil die Parkplätze voll sind.

Die Gemeinde hat jetzt reagiert. Seit diesem Sommer muss man am Wochenende einen Parkplatz im Tal online reservieren. Wer keinen Platz hat, kann mit einem Bus fahren, der alle 20 Minuten fährt. Außerdem kontrollieren Ranger, ob die Besucher auf den Wegen bleiben.

Nicht alle finden das gut. Einige Gastwirte befürchten, dass weniger Gäste kommen. Naturschützer dagegen fordern noch strengere Regeln, zum Beispiel eine feste Zahl von Besuchern pro Tag. Nach dem Sommer will die Gemeinde prüfen, ob die neuen Regeln funktionieren.

aus einer süddeutschen Tageszeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Parkplatz in den Bergen.', 'Probleme durch viele Touristen an einem See.', 'Fotos von einem See.'], a: 1, why: 'Zu viele Besucher am Bergsee.' },
        { q: 'Was müssen Autofahrer am Wochenende jetzt tun?', o: ['Vorher einen Parkplatz buchen.', 'Mehr für das Parken bezahlen.', 'An der Straße parken.'], a: 0, why: 'Einen Parkplatz im Tal online reservieren.' },
        { q: 'Was wollen die Naturschützer?', o: ['Dass es wieder keine Regeln gibt.', 'Mehr Busse.', 'Eine Grenze für die Zahl der Besucher.'], a: 2, why: 'Eine feste Zahl von Besuchern pro Tag.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Freundinnen und Freunde möchten in den Ferien etwas in der Natur unternehmen.',
    example: { q: 'Herr Seidl möchte mit seinen Enkeln eine leichte Wanderung mit einem Führer machen.', a: 8 },
    ads: [
      'Kletterkurs für Anfänger\nAn zwei Tagen lernen Sie Knoten, Sichern und die ersten Schritte am Felsen. Ausrüstung kann geliehen werden.\nwww.alpenschule-oberstdorf.de',
      'Berghütte Edelweiß\nÜbernachtung im Lager oder Zimmer, Halbpension. Von Mai bis Oktober geöffnet, Reservierung erforderlich.\nTel. 08322 47 91',
      'Fahrradverleih Allgäu\nE-Bikes und Mountainbikes für einen Tag oder eine Woche. Mit Tourenkarten.\nwww.radverleih-kempten.de',
      'Outdoor-Laden Gipfelstürmer\nWanderschuhe, Rucksäcke und Regenjacken. Jetzt im Sommerschlussverkauf bis zu 40 % günstiger.\nwww.gipfelstuermer-kempten.de',
      'Erste Hilfe am Berg\nKurs der Bergwacht: Was tun bei Verletzungen, wenn der Rettungswagen nicht kommen kann? Samstag, 9–17 Uhr.\nwww.bergwacht-allgaeu.de',
      'Kanutour auf der Iller\nGeführte Tour für Familien, ca. 3 Stunden. Kinder ab 8 Jahren.\nwww.kanu-iller.de',
      'Kräuterwanderung\nMit einer Biologin entdecken Sie essbare Pflanzen am Wegrand. Mit kleinem Kochkurs am Ende.\nTel. 0831 52 66 30',
      'Sternwarte Kempten\nJeden Freitag bei klarem Himmel: Planeten und Sterne durch das große Teleskop beobachten.\nwww.sternwarte-kempten.de',
      'Familienwanderungen\nLeichte Touren mit Bergführer, auch mit Kindern ab 5. Jeden Mittwoch und Sonntag.\nwww.allgaeu-wandern.de',
      'Yoga auf der Alm\nWochenende mit Yoga, Wandern und gesundem Essen auf 1.400 Metern Höhe.\nwww.almyoga-allgaeu.de',
    ],
    situations: [
      { q: 'Familie Kraus möchte einen Ausflug mit dem Pferd in die Berge machen.', a: null, why: 'Keine Anzeige bietet Reiten an.' },
      { q: 'Lea möchte lernen, wie man an einem Felsen klettert.', a: 0, why: 'a) Kletterkurs für Anfänger.' },
      { q: 'Tom und Sarah wollen bei einer Bergtour eine Nacht oben auf dem Berg schlafen.', a: 1, why: 'b) Berghütte mit Übernachtung.' },
      { q: 'Herr Bauer braucht neue Schuhe für seine Wanderung und möchte nicht viel ausgeben.', a: 3, why: 'd) Outdoor-Laden mit Rabatt.' },
      { q: 'Frau Wiedemann möchte wissen, wie man bei einem Unfall in den Bergen hilft.', a: 4, why: 'e) Erste Hilfe am Berg.' },
      { q: 'Familie Öztürk möchte mit den Kindern in einem Boot auf dem Fluss fahren.', a: 5, why: 'f) Kanutour auf der Iller.' },
      { q: 'Nadine interessiert sich für Pflanzen, die man essen kann.', a: 6, why: 'g) Kräuterwanderung.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über die Frage, ob beliebte Naturgebiete weniger Besucher zulassen sollten.',
    question: 'Ist die Person dafür, die Zahl der Besucher zu begrenzen?',
    example: { name: 'Herbert, 64, Sonthofen', yes: true, text: 'Ich wandere seit fünfzig Jahren im Allgäu. Früher war es an den Seen ruhig, heute ist es wie im Freibad. Ohne eine Grenze geht die Natur kaputt.' },
    people: [
      { name: 'Nina, 27, München', yes: false, why: 'Die Natur soll für alle offen sein.', text: 'Die Berge gehören allen Menschen, nicht nur denen, die in der Nähe wohnen. Ich möchte nicht Wochen vorher ein Ticket für einen Spaziergang buchen müssen.' },
      { name: 'Klaus, 51, Oberstdorf', yes: true, why: 'Die Natur wird beschädigt.', text: 'Als Förster sehe ich jeden Tag, was passiert: Pflanzen werden zertreten, Tiere haben keine Ruhe mehr. Weniger Besucher wären besser für alle.' },
      { name: 'Sabine, 44, Kempten', yes: false, why: 'Sie lebt vom Tourismus.', text: 'Ich habe ein kleines Café im Tal. Wenn weniger Wanderer kommen dürfen, kann ich mein Geschäft schließen. Man sollte lieber mehr Mülleimer aufstellen.' },
      { name: 'Jonas, 33, Augsburg', yes: true, why: 'Er genießt die Ruhe.', text: 'Ich gehe in die Berge, weil ich Ruhe suche. An manchen Tagen muss man am Gipfel aber in einer Schlange stehen. Eine Grenze wäre eine gute Lösung.' },
      { name: 'Erika, 70, Immenstadt', yes: false, why: 'Bessere Verteilung statt Verbote.', text: 'Es gibt im Allgäu hunderte schöne Wege, aber alle gehen auf dieselben drei. Man sollte die Leute besser informieren, dann verteilen sie sich von selbst.' },
      { name: 'Tobias, 38, Füssen', yes: true, why: 'Andere Länder machen es auch.', text: 'In vielen Nationalparks in den USA muss man sich vorher anmelden. Das funktioniert dort sehr gut. Warum sollte das bei uns nicht gehen?' },
      { name: 'Melanie, 29, Kaufbeuren', yes: false, why: 'Kontrollen sind zu teuer.', text: 'Wer soll das denn kontrollieren? Dafür bräuchte man sehr viel Personal, und das kostet Geld. Ich glaube, eine Begrenzung funktioniert in der Praxis nicht.' },
    ],
  },
  rules: {
    context: 'Sie möchten auf einer Berghütte übernachten und lesen die Hüttenordnung.',
    text: `Berghütte Edelweiß – Hüttenordnung

Reservierung
Bitte reservieren Sie Ihren Platz rechtzeitig online oder per Telefon. Wenn Sie nicht kommen können, sagen Sie bitte bis 18 Uhr am Vortag ab. Sonst müssen wir Ihnen die Übernachtung berechnen.

Ruhezeiten
Ab 22 Uhr ist Hüttenruhe. Bitte denken Sie an Gäste, die früh am Morgen auf eine Tour gehen möchten.

Schlafen
Im Lager bringen Sie bitte einen eigenen Hüttenschlafsack mit. Decken und Kissen sind vorhanden. Schuhe bleiben im Schuhraum im Erdgeschoss.

Bezahlen
Auf der Hütte gibt es keinen Geldautomaten und nur selten Internet. Bitte bezahlen Sie deshalb in bar.

Müll
Nehmen Sie bitte Ihren Müll wieder mit ins Tal.`,
    items: [
      { q: 'Was passiert, wenn man erst am Anreisetag absagt?', o: ['Man muss trotzdem bezahlen.', 'Man bekommt einen anderen Termin.', 'Nichts.'], a: 0, why: 'Absagen bis 18 Uhr am Vortag, sonst wird die Übernachtung berechnet.' },
      { q: 'Was müssen Gäste im Lager selbst mitbringen?', o: ['Ein Kissen.', 'Einen Schlafsack.', 'Eine Decke.'], a: 1, why: 'Einen eigenen Hüttenschlafsack.' },
      { q: 'Wie bezahlt man auf der Hütte?', o: ['Mit der Karte.', 'Online.', 'Mit Bargeld.'], a: 2, why: 'In bar, weil es keinen Automaten und selten Internet gibt.' },
      { q: 'Was sollen die Gäste mit ihrem Müll machen?', o: ['Wieder mit nach unten nehmen.', 'In den Mülleimer vor der Hütte werfen.', 'Im Schuhraum lassen.'], a: 0, why: 'Den Müll wieder mit ins Tal nehmen.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Mara, hier ist Jule. Ich habe gerade den Wetterbericht gesehen. Für Samstag sind ab Mittag Gewitter angesagt. Sollen wir die Tour lieber auf Sonntag verschieben? Da soll es den ganzen Tag sonnig sein. Ich habe schon mit Anna gesprochen, sie kann auch am Sonntag. Sag mir bitte bis heute Abend Bescheid.',
      tf: { q: 'Am Samstag wird schlechtes Wetter erwartet.', ok: true, why: 'Ab Mittag sind Gewitter angesagt.' },
      mc: { q: 'Was schlägt Jule vor?', o: ['Die Tour abzusagen.', 'Einen Tag später zu wandern.', 'Am Samstag früher zu starten.'], a: 1, why: 'Die Tour auf Sonntag verschieben.' },
    },
    {
      audio: 'Liebe Fahrgäste, wegen eines Steinschlags ist die Straße zwischen Hinterstein und dem Giebelhaus heute gesperrt. Der Bergbus fährt deshalb nur bis Hinterstein. Von dort gehen Sie bitte zu Fuß weiter, der Weg dauert etwa eine Stunde. Wir bitten um Ihr Verständnis.',
      tf: { q: 'Der Bus fährt heute bis zum Giebelhaus.', ok: false, why: 'Er fährt nur bis Hinterstein.' },
      mc: { q: 'Was müssen die Fahrgäste machen?', o: ['Auf den nächsten Bus warten.', 'Den letzten Teil zu Fuß gehen.', 'Ein Taxi nehmen.'], a: 1, why: 'Von Hinterstein zu Fuß weitergehen.' },
    },
    {
      audio: 'Und jetzt der Bergwetterbericht für das Allgäu: Am Vormittag ist es meist sonnig, ab 14 Uhr steigt das Risiko für Gewitter, besonders in den Bergen. Auf den Gipfeln kann es windig werden. Die Temperatur liegt in 2.000 Metern Höhe bei 8 Grad. Planen Sie Ihre Tour so, dass Sie am frühen Nachmittag wieder unten sind.',
      tf: { q: 'Am Nachmittag ist das Wetter in den Bergen sicherer.', ok: false, why: 'Ab 14 Uhr steigt das Risiko für Gewitter.' },
      mc: { q: 'Was wird den Wanderern geraten?', o: ['Erst am Nachmittag loszugehen.', 'Eine Jacke gegen den Regen mitzunehmen.', 'Früh mit der Tour fertig zu sein.'], a: 2, why: 'Am frühen Nachmittag wieder unten sein.' },
    },
    {
      audio: 'Hallo, hier ist die Berghütte Edelweiß. Wir rufen wegen Ihrer Reservierung für Samstag für acht Personen an. Leider ist bei uns die Wasserleitung kaputt, und die Duschen funktionieren nicht. Sie können trotzdem kommen, aber wir können Ihnen nur kaltes Wasser zum Waschen anbieten. Deshalb bekommen Sie zehn Prozent Rabatt.',
      tf: { q: 'Die Gruppe kann nicht auf der Hütte übernachten.', ok: false, why: 'Sie können trotzdem kommen.' },
      mc: { q: 'Was bietet die Hütte an?', o: ['Eine andere Hütte.', 'Einen günstigeren Preis.', 'Ein kostenloses Frühstück.'], a: 1, why: 'Zehn Prozent Rabatt.' },
    },
    {
      audio: 'Hier ist der Tourismusverband Allgäu mit einem Tipp: Ab diesem Wochenende gibt es eine neue App, die zeigt, wie voll beliebte Parkplätze und Wanderwege gerade sind. So können Sie sehen, wo es ruhiger ist. Die App ist kostenlos und funktioniert auch ohne Internet, wenn Sie die Karten vorher herunterladen.',
      tf: { q: 'Für die App muss man bezahlen.', ok: false, why: 'Die App ist kostenlos.' },
      mc: { q: 'Was zeigt die neue App?', o: ['Wo gerade viele Menschen unterwegs sind.', 'Wie das Wetter wird.', 'Wo es gute Restaurants gibt.'], a: 0, why: 'Wie voll Parkplätze und Wanderwege gerade sind.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer geführten Wanderung im Allgäu teil.',
    audio: 'Grüß Gott und herzlich willkommen! Ich bin Andreas Wiedemann, Bergführer, und begleite Sie heute zur Alpe Wiesbach. Bevor wir losgehen, ein paar wichtige Informationen. Die Tour dauert insgesamt etwa fünf Stunden, mit zwei Pausen. Wir gehen 600 Höhenmeter nach oben, das ist für alle hier gut zu schaffen. Ich gehe vorne, und meine Kollegin Lisa geht als Letzte. So geht niemand verloren. Wenn jemand eine Pause braucht, sagen Sie es bitte sofort, das ist kein Problem. Unterwegs gibt es keinen Brunnen, haben Sie alle mindestens einen Liter Wasser dabei? Gut. Auf der Alpe können Sie Käse und Milch direkt vom Bauern kaufen. Bitte bezahlen Sie dort bar. Und noch eine Bitte: Auf der Weide stehen Kühe mit ihren Kälbern. Gehen Sie bitte nicht zu nah heran und halten Sie Hunde an der Leine. Kühe mit Kälbern können gefährlich werden. So, und jetzt los!',
    items: [
      { q: 'Wie lange dauert die Wanderung ungefähr?', o: ['Zwei Stunden.', 'Fünf Stunden.', 'Den ganzen Tag.'], a: 1, why: 'Etwa fünf Stunden.' },
      { q: 'Warum geht Lisa am Ende der Gruppe?', o: ['Damit niemand allein hinten bleibt.', 'Weil sie langsam ist.', 'Weil sie den Weg nicht kennt.'], a: 0, why: 'So geht niemand verloren.' },
      { q: 'Was sollen die Teilnehmer mitnehmen?', o: ['Etwas zum Essen.', 'Eine Karte.', 'Genug zum Trinken.'], a: 2, why: 'Mindestens einen Liter Wasser.' },
      { q: 'Was kann man auf der Alpe kaufen?', o: ['Wasser.', 'Produkte vom Bauernhof.', 'Postkarten.'], a: 1, why: 'Käse und Milch direkt vom Bauern.' },
      { q: 'Was sollen die Wanderer bei den Kühen beachten?', o: ['Sie füttern.', 'Leise sein.', 'Weit genug weg bleiben.'], a: 2, why: 'Nicht zu nah herangehen.' },
    ],
  },
  chat: {
    context: 'Sie sitzen im Zug und hören, wie sich zwei Freundinnen unterhalten.',
    audio: 'Mara: Hey Jule! Fährst du auch nach Kempten? Jule: Ja, ich war bei meinen Eltern in Ulm. Und du? Mara: Ich war in München und habe mir neue Wanderschuhe gekauft. Jule: Schon wieder? Du hattest doch letztes Jahr neue. Mara: Die waren zu klein. Bergab haben mir immer die Zehen wehgetan. Diesmal habe ich mich im Geschäft lange beraten lassen. Jule: Gute Idee. Freust du dich auf Samstag? Mara: Sehr! Aber ich habe auch ein bisschen Sorge. Paul kommt zum ersten Mal mit, und er war noch nie in den Bergen. Jule: Ach, das wird schon. Er ist doch sportlich, er spielt Fußball. Mara: Das stimmt, aber Bergwandern ist etwas anderes. Deshalb habe ich eine leichtere Tour ausgesucht als geplant. Jule: Wie lange ist sie denn? Mara: Etwa vier Stunden mit Pausen. Und es gibt eine Hütte in der Mitte, wo wir etwas essen können. Jule: Super. Dann nehme ich nur ein paar Müsliriegel mit. Mara: Aber vergiss nicht genug Wasser! Auf der Hütte ist alles ziemlich teuer. Jule: Keine Sorge. Ach, wir sind gleich da. Bis Donnerstag beim Treffen!',
    items: [
      { q: 'Jule hat ihre Familie besucht.', ok: true, why: 'Sie war bei ihren Eltern in Ulm.' },
      { q: 'Mara hat zum ersten Mal Wanderschuhe gekauft.', ok: false, why: 'Sie hatte letztes Jahr schon welche.' },
      { q: 'Maras alte Schuhe hatten die falsche Größe.', ok: true, why: 'Sie waren zu klein.' },
      { q: 'Paul hat schon viele Bergtouren gemacht.', ok: false, why: 'Er war noch nie in den Bergen.' },
      { q: 'Wegen Paul hat Mara den Plan geändert.', ok: true, why: 'Sie hat eine leichtere Tour ausgesucht.' },
      { q: 'Unterwegs kann man in einer Hütte essen.', ok: true, why: 'Es gibt eine Hütte in der Mitte.' },
      { q: 'Mara findet die Preise auf der Hütte günstig.', ok: false, why: 'Auf der Hütte ist alles ziemlich teuer.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Natur und Freizeit“ diskutiert mit dem Bergführer Andreas Wiedemann und der Bürgermeisterin Claudia Lechner zum Thema „Sollten beliebte Naturgebiete weniger Besucher zulassen?“.',
    example: { q: 'Seit einigen Jahren kommen viel mehr Menschen in die Berge.', who: 0 },
    speakers: ['Moderatorin', 'Herr Wiedemann', 'Frau Lechner'],
    audio: 'Moderatorin: Herzlich willkommen zu „Natur und Freizeit“. Seit einigen Jahren kommen viel mehr Menschen in die Berge als früher. An manchen Orten gibt es an schönen Tagen Staus auf den Wegen. Sollte man die Zahl der Besucher begrenzen? Darüber spreche ich mit Andreas Wiedemann, Bergführer im Allgäu, und mit Claudia Lechner, Bürgermeisterin einer kleinen Gemeinde in den Alpen. Herr Wiedemann, was erleben Sie? Herr Wiedemann: Viele Menschen kommen, weil sie ein Foto im Internet gesehen haben. Sie wollen genau an diesen einen Ort, und alle zur gleichen Zeit. Andere Wege sind dagegen fast leer. Frau Lechner: Für unsere Gemeinde ist das ein großes Problem. An Sommerwochenenden kommen Tausende Autos, und unsere Straßen sind dafür nicht gebaut. Die Einwohner beschweren sich. Moderatorin: Ein Hörer hat geschrieben, dass er Angst hat, bald für jeden Ausflug ein Ticket zu brauchen. Frau Lechner: Das will niemand. Aber für die Parkplätze haben wir jetzt ein Reservierungssystem. Das hat schon viel gebracht. Herr Wiedemann: Ich finde es wichtiger, die Leute zu informieren. Wenn man zeigt, dass es auch andere schöne Ziele gibt, verteilen sie sich besser. Frau Lechner: Da gebe ich Ihnen recht. Wir arbeiten deshalb mit einer App, die zeigt, wo gerade wenig los ist. Herr Wiedemann: Und man muss den Menschen erklären, wie man sich in der Natur verhält. Viele wissen zum Beispiel nicht, dass sie auf den Wegen bleiben sollen. Moderatorin: Vielen Dank Ihnen beiden. Nächste Woche geht es bei uns um Radtouren mit Kindern.',
    items: [
      { q: 'Viele Wanderer wollen wegen Bildern im Internet an dieselben Orte.', who: 1 },
      { q: 'Der Verkehr am Wochenende ist zu viel für die Gemeinde.', who: 2 },
      { q: 'Ein Hörer möchte nicht für jeden Ausflug bezahlen müssen.', who: 0 },
      { q: 'Wer parken möchte, muss vorher einen Platz buchen.', who: 2 },
      { q: 'Besser informierte Besucher verteilen sich auf mehr Orte.', who: 1 },
      { q: 'Eine App hilft dabei, ruhigere Ziele zu finden.', who: 2 },
      { q: 'Viele Besucher kennen die Regeln für die Natur nicht.', who: 1 },
      { q: 'In der nächsten Sendung geht es um Familien auf dem Fahrrad.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben am Wochenende eine Wanderung gemacht. Ihr Freund Kai wollte mitkommen, war aber krank. Schreiben Sie Kai eine E-Mail.',
      points: ['Beschreiben Sie: Wo waren Sie und wie war der Weg?', 'Begründen Sie: Was war der schönste Moment?', 'Machen Sie einen Vorschlag für eine gemeinsame Tour.'],
      words: 80,
      model: 'Lieber Kai,\n\nschade, dass du am Samstag krank warst! Wir sind von Oberstdorf zu einem kleinen Bergsee gewandert. Der Weg war am Anfang leicht, aber am Ende ziemlich steil. Nach drei Stunden waren wir oben. Der schönste Moment war, als wir am See gesessen und unser Picknick gegessen haben. Das Wasser war ganz klar, und wir haben sogar Gämsen gesehen. Wenn es dir wieder besser geht, könnten wir im September zusammen eine Tour machen. Hast du Lust?\n\nViele Grüße\nEmre',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Online-Forum für Wanderer lesen Sie den Beitrag von Laura: „Ich gehe am liebsten allein in die Berge. In einer Gruppe muss man immer auf die anderen warten.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Lauras Meinung.', 'Nennen Sie Vor- und Nachteile vom Wandern in einer Gruppe.', 'Schreiben Sie, wie Sie selbst am liebsten wandern.'],
      words: 80,
      model: 'Hallo Laura,\n\nich verstehe, dass du deine Ruhe haben möchtest. Allein kann man sein eigenes Tempo gehen. Trotzdem finde ich es gefährlich, allein in den Bergen zu sein. Wenn man sich verletzt, ist niemand da, der helfen kann. In einer Gruppe ist man sicherer, und es macht mehr Spaß, zusammen zu essen und zu reden. Ein Nachteil ist, dass man manchmal warten muss. Ich wandere am liebsten mit zwei oder drei guten Freunden. Das ist für mich die beste Lösung.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie haben für Ihre Wandergruppe Plätze auf der Berghütte Edelweiß reserviert. Jetzt kommen zwei Personen weniger. Schreiben Sie an Herrn Bader von der Hütte.',
      points: ['Ändern Sie Ihre Reservierung.', 'Fragen Sie, ob das Frühstück im Preis inklusive ist.'],
      words: 40,
      model: 'Sehr geehrter Herr Bader,\n\nich habe für Samstag, den 21. Juni, acht Plätze im Lager reserviert. Leider kommen nur sechs Personen. Können Sie die Reservierung bitte ändern? Außerdem möchte ich fragen, ob das Frühstück im Preis inklusive ist.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine Wanderung für Ihren Deutschkurs planen. Nicht alle haben Erfahrung in den Bergen.',
    points: ['Wann und wohin?', 'Wie kommen wir hin?', 'Wie lang und wie schwer soll die Tour sein?', 'Was muss jeder mitbringen?', 'Was machen wir bei schlechtem Wetter?'],
    topics: ['Sollten beliebte Naturgebiete weniger Besucher zulassen?', 'Wandern allein oder in der Gruppe?'],
    partner: 'Ich spreche über die Frage, ob man lieber allein oder in der Gruppe wandern sollte. Ich wandere fast immer mit meinem Bruder. In Nepal, wo ich herkomme, geht kaum jemand allein in die Berge, man nimmt oft einen Führer mit. Ein Vorteil der Gruppe ist die Sicherheit. Ein Nachteil ist, dass man nicht sein eigenes Tempo gehen kann. Ich finde eine kleine Gruppe am besten. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Welcher Ort in der Natur gefällt Ihnen am besten?“',
    model: 'Ich spreche heute über die Frage, ob beliebte Naturgebiete weniger Besucher zulassen sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Letzten Sommer war ich an einem bekannten Bergsee, und es waren so viele Leute dort, dass ich keinen Platz zum Sitzen gefunden habe. In Peru, wo ich herkomme, darf nur eine bestimmte Zahl von Menschen pro Tag zu manchen alten Ruinen. Ein Vorteil ist, dass die Natur geschützt wird. Ein Nachteil ist, dass manche Menschen nicht mehr hinkommen. Ich bin für eine Grenze an sehr vollen Orten. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob man allein oder in der Gruppe wandern sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Ich gehe gern allein spazieren, aber in den Bergen nur mit anderen. In Georgien wandern viele Menschen mit der ganzen Familie. Ein Vorteil allein ist die Ruhe. Ein Nachteil ist, dass niemand hilft, wenn etwas passiert. Ich wandere lieber in der Gruppe. Danke.',
  },
});
