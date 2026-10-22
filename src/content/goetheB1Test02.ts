import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 2 (fictional people and places; format only from the Goethe B1 model). */
export const B1_TEST_02 = buildB1({
  number: 2,
  title: 'Mit dem Fahrrad zur Arbeit',
  photo: { cell: 1, alt: 'Ein Mann fährt mit dem Fahrrad durch die Stadt zur Arbeit' },
  blog: {
    text: `TobiasTirolBlog.at – ein Jahr ohne Auto

Sonntag, 6. Oktober

Vor einem Jahr ist mein altes Auto bei der Pickerl-Überprüfung durchgefallen. Die Reparatur hätte mehr gekostet, als der Wagen noch wert war. Statt ein neues zu kaufen, wollte ich es ein paar Monate ohne versuchen. Meine Eltern hielten das für eine verrückte Idee.

Zur Arbeit fahre ich jetzt mit dem Rad, sechs Kilometer am Inn entlang. Im Sommer ist das wunderbar. Vor dem Winter hatte ich Respekt, aber mit Spikereifen ging es besser, als ich dachte. Nur an drei oder vier Tagen mit viel Neuschnee habe ich den Bus genommen.

Für den Wocheneinkauf habe ich mir einen Anhänger gekauft. Und wenn ich etwas Großes transportieren muss, leihe ich mir über eine App ein Carsharing-Auto. Das brauche ich etwa zweimal im Monat, und es kostet jedes Mal ungefähr zwanzig Euro. Rechne ich alles zusammen, spare ich im Jahr mehrere tausend Euro.

Es gibt aber auch Nachteile. Besuche bei meiner Oma im Zillertal dauern mit Zug und Bus fast doppelt so lange wie früher. Inzwischen nutze ich die Fahrt zum Lesen. Ein eigenes Auto möchte ich trotzdem nicht mehr – auch wenn meine Eltern immer noch fragen, wann ich mir endlich wieder eins kaufe.

Servus und bis bald, euer Tobias`,
    example: { q: 'Tobias lebt seit ungefähr zwölf Monaten ohne eigenes Auto.', a: 'Richtig' },
    items: [
      { q: 'Es hätte sich nicht gelohnt, das alte Auto reparieren zu lassen.', ok: true, why: 'Die Reparatur hätte mehr gekostet, als der Wagen wert war.' },
      { q: 'Tobias’ Eltern unterstützten seinen Plan von Anfang an.', ok: false, why: 'Sie hielten ihn für eine verrückte Idee.' },
      { q: 'Auch im Winter fährt Tobias fast immer mit dem Rad zur Arbeit.', ok: true, why: 'Nur an drei oder vier Tagen mit viel Neuschnee nahm er den Bus.' },
      { q: 'Für größere Transporte bittet Tobias Freunde um Hilfe.', ok: false, why: 'Er leiht sich über eine App ein Carsharing-Auto.' },
      { q: 'Ohne Auto braucht Tobias zu seiner Großmutter länger.', ok: true, why: 'Mit Zug und Bus dauert es fast doppelt so lange.' },
      { q: 'Seine Eltern hoffen weiterhin, dass er wieder ein Auto kauft.', ok: true, why: 'Sie fragen immer noch, wann er sich endlich wieder eins kauft.' },
    ],
  },
  articles: [
    {
      text: `Mit dem Lastenrad zum Baumarkt

Seit Mai können Bürgerinnen und Bürger in Klagenfurt an sechs Stationen Lastenräder ausleihen. Die Räder haben einen Elektromotor und eine große Kiste, in der bis zu 80 Kilo Platz haben – genug für einen Wocheneinkauf oder zwei Kinder. Gebucht wird über eine Internetseite. Die ersten drei Stunden sind kostenlos, danach kostet jede weitere Stunde zwei Euro.

„Die Leute sollen das einfach einmal ausprobieren, bevor sie sich selbst so ein teures Rad kaufen“, sagt Projektleiterin Sandra Moser. Ein neues Lastenrad kostet schnell 5000 Euro oder mehr. Wer eines kauft, kann einen Zuschuss von der Stadt bekommen, allerdings nur, wenn er vorher mindestens einmal ein Leihrad getestet hat.

Bisher sind die Erfahrungen gut. Am Wochenende sind die Räder oft schon Tage im Voraus reserviert. Probleme gab es vor allem mit den Akkus, die bei Kälte schneller leer werden. Die Stadt will deshalb im Winter nur vier der sechs Stationen offen halten.

aus einer Kärntner Tageszeitung`,
      example: { q: 'In einem Lastenrad der Stadt kann man …', a: 'bis zu 80 Kilo transportieren.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein Angebot, mit dem man Fahrräder für schwere Einkäufe testen kann.', 'neue Radwege in Klagenfurt.', 'den Verkauf von gebrauchten Elektrorädern.'], a: 0, why: 'Die Stadt verleiht Lastenräder, damit man sie vor einem Kauf ausprobieren kann.' },
        { q: 'Einen Zuschuss für ein eigenes Lastenrad bekommt man nur, wenn man …', o: ['mehr als 5000 Euro dafür ausgibt.', 'vorher ein Rad der Stadt ausprobiert hat.', 'es länger als drei Stunden ausleiht.'], a: 1, why: '„… nur, wenn er vorher mindestens einmal ein Leihrad getestet hat.“' },
        { q: 'Warum sind im Winter weniger Stationen geöffnet?', o: ['Weil am Wochenende zu wenige Leute buchen.', 'Weil die Stadt neue Räder kaufen will.', 'Weil die Räder bei niedrigen Temperaturen weniger Strom haben.'], a: 2, why: 'Die Akkus werden bei Kälte schneller leer.' },
      ],
    },
    {
      text: `Elterntaxis: Straße vor der Schule gesperrt

Jeden Morgen dasselbe Bild vor der Volksschule am Marktplatz in Dornbirn: Dutzende Autos halten in zweiter Reihe, Kinder steigen zwischen fahrenden Autos aus, Busse kommen nicht durch. Seit diesem Schuljahr ist die Straße vor der Schule deshalb zwischen 7:30 und 8:00 Uhr für Autos gesperrt.

Die Idee kam nicht von der Stadt, sondern vom Elternverein. „Wir haben selbst gezählt: Fast die Hälfte der Kinder wurde mit dem Auto gebracht, obwohl die meisten keinen Kilometer entfernt wohnen“, erzählt die Vorsitzende Petra Wolf. Für Familien, die wirklich auf das Auto angewiesen sind, gibt es zweihundert Meter entfernt einen Platz zum Aussteigen.

Nicht alle Eltern sind zufrieden. Manche müssen jetzt früher losfahren, um pünktlich bei der Arbeit zu sein. Die Lehrerinnen berichten dagegen, dass die Kinder wacher und ruhiger in den Unterricht kommen. Im Frühling soll eine Umfrage zeigen, ob die Sperre bleibt.

aus einer Vorarlberger Zeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Schulkinder nicht mehr mit dem Bus fahren dürfen.', 'die Stadt eine neue Volksschule baut.', 'vor einer Schule morgens keine Autos mehr fahren dürfen.'], a: 2, why: 'Die Straße vor der Schule ist zwischen 7:30 und 8:00 Uhr für Autos gesperrt.' },
        { q: 'Von wem stammt der Vorschlag für die Sperre?', o: ['Von der Stadtverwaltung.', 'Von den Lehrerinnen.', 'Von Müttern und Vätern der Schulkinder.'], a: 2, why: 'Die Idee kam vom Elternverein.' },
        { q: 'Was hat die Zählung gezeigt?', o: ['Viele Kinder wohnen sehr nah und werden trotzdem gefahren.', 'Die meisten Kinder kommen mit dem Bus.', 'Fast alle Familien brauchen unbedingt ein Auto.'], a: 0, why: 'Fast die Hälfte kam mit dem Auto, obwohl die meisten keinen Kilometer entfernt wohnen.' },
      ],
    },
  ],
  ads: {
    context: 'In Ihrer Firma möchten einige Kolleginnen und Kollegen öfter ohne eigenes Auto unterwegs sein und suchen passende Angebote.',
    example: { q: 'Oskar sucht eine Möglichkeit, in der Innenstadt kurze Strecken mit einem Elektroroller zu fahren.', a: 3 },
    ads: [
      'Fahrradwerkstatt Speiche\nReparaturen aller Marken, meist innerhalb von 24 Stunden. Samstags offene Werkstatt: Sie reparieren selbst, Werkzeug gegen 5 € Leihgebühr.\nwww.speiche-innsbruck.at',
      'Radfahren für Erwachsene\nSie haben nie Radfahren gelernt? In kleinen Gruppen üben wir auf einem Parkplatz ohne Verkehr. Räder und Helme stellen wir.\nTel. 0512 33 90 12',
      'Pendlernetz Tirol\nFinden Sie Fahrgemeinschaften für den Weg zur Arbeit. Kostenlose Registrierung; Fahrer und Mitfahrer teilen sich das Benzingeld.\nwww.pendlernetz-tirol.at',
      'CityRoll E-Scooter\nPer App ausleihen und überall in der Innenstadt abstellen. Ab 18 Jahren, kein Führerschein nötig.\nwww.cityroll.at',
      'Gebrauchtradmarkt\nSonntag, 10–14 Uhr, Parkplatz am Messegelände. Hier können Sie gebrauchte Fahrräder kaufen und verkaufen. Die Polizei prüft vor Ort, ob ein Rad gestohlen ist.\nwww.radmarkt-innsbruck.at',
      'Wohnmobil-Vermietung Alpenblick\nFür den Urlaub mit der ganzen Familie: Wohnmobile mit bis zu sechs Schlafplätzen. Mindestmiete eine Woche.\ninfo@alpenblick-mobil.at',
      'Reisebüro Kompass – Nachtzüge\nWir planen Ihre Reise im Nachtzug durch Europa: mit Liegewagen, Schlafabteil oder Sitzplatz.\nTel. 0512 58 44 70',
      'Fahrschule Grünwald\nIntensivkurs in den Sommerferien: Theorie und Praxis in drei Wochen. Unterricht auch auf Englisch und Türkisch.\nwww.fahrschule-gruenwald.at',
      'Kindersitz-Check\nDer Autofahrerclub prüft gratis, ob Ihr Kindersitz richtig eingebaut ist. Jeden ersten Samstag im Monat, ohne Anmeldung.\nwww.autofahrerclub.at/kindersitz',
      'Radtouren mit Genuss\nGeführte Tagestouren am Wochenende, 40–60 km mit Pausen in Gasthäusern. Leihräder auf Anfrage.\ntouren@radgenuss.at',
    ],
    situations: [
      { q: 'Frau Demir ist fünfzig und konnte nie Fahrrad fahren. Jetzt möchte sie es endlich lernen.', a: 1, why: 'b) Kurs für Erwachsene, die nie Radfahren gelernt haben.' },
      { q: 'Stefan und ein Kollege wohnen im selben Ort. Sie möchten gemeinsam mit dem Auto in die Firma fahren und die Kosten aufteilen.', a: 2, why: 'c) Pendlernetz: Fahrgemeinschaften, Benzingeld wird geteilt.' },
      { q: 'Lena braucht ihr altes Fahrrad nicht mehr und möchte noch etwas Geld dafür bekommen.', a: 4, why: 'e) Gebrauchtradmarkt: Räder verkaufen.' },
      { q: 'Bei Marcos Rad ist der Reifen kaputt. Er möchte ihn selbst reparieren, hat aber kein passendes Werkzeug.', a: 0, why: 'a) Samstags offene Werkstatt mit Leihwerkzeug.' },
      { q: 'Herr Berger will nach Rom fahren, aber nicht fliegen, und unterwegs im Liegen schlafen.', a: 6, why: 'g) Reisebüro: Nachtzüge mit Liegewagen.' },
      { q: 'Das Auto von Frau Kaya springt nicht an. Sie braucht jemanden, der es in die Werkstatt schleppt.', a: null, why: 'Keine Anzeige bietet Abschleppen an; i) prüft nur Kindersitze.' },
      { q: 'Jonas möchte am Samstag mit Freunden eine lange Radtour machen. Jemand, der die Gegend kennt, soll die Strecke planen und mitfahren.', a: 9, why: 'j) Geführte Tagestouren am Wochenende.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über den Plan, die Innenstadt für Autos zu sperren.',
    question: 'Ist die Person für eine autofreie Innenstadt?',
    example: { name: 'Elias, 27, Feldkirch', yes: true, text: 'Ich wohne direkt an der Hauptstraße und kann nachts bei offenem Fenster kaum schlafen. Für mich wäre eine Innenstadt ohne Autos ein Traum. Je früher die Stadt das umsetzt, desto besser.' },
    people: [
      { name: 'Gabriele, 78, Bregenz', yes: false, why: 'Sie ist auf das Auto ihres Sohnes angewiesen.', text: 'Ich bin 78 und kann nicht mehr weit gehen. Wenn ich in die Apotheke oder zum Arzt in der Altstadt muss, bringt mich mein Sohn mit dem Auto. Ohne diese Möglichkeit wäre ich ganz auf mich allein gestellt. Wer so etwas fordert, denkt nur an junge, gesunde Menschen.' },
      { name: 'Lukas, 31, Dornbirn', yes: true, why: 'Er wünscht sich die Sperre für die ganze Innenstadt.', text: 'Seit in unserer Straße keine Autos mehr fahren, spielen die Kinder draußen, und die Cafés haben Tische auf den Gehsteig gestellt. Am Anfang haben sich viele Geschäfte beschwert, inzwischen verdienen die meisten sogar mehr. Das wünsche ich mir für die ganze Innenstadt.' },
      { name: 'Hatice, 46, Bludenz', yes: false, why: 'Eine Sperre wäre das Ende für ihren Laden.', text: 'Ich habe einen kleinen Blumenladen im Zentrum. Meine Kundinnen kaufen oft große Pflanzen, die man nicht im Bus transportieren kann. Schon jetzt gibt es kaum Parkplätze. Eine Sperre wäre das Ende für mein Geschäft.' },
      { name: 'Florian, 39, Bregenz', yes: true, why: 'Mit klaren Ausnahmen ist er dafür.', text: 'Natürlich braucht es Ausnahmen, etwa für Lieferwagen am Morgen, für Taxis und für Menschen mit Behinderung. Aber die meisten Autos in der Altstadt suchen nur einen Parkplatz und machen Lärm. Mit klaren Ausnahmen bin ich deshalb klar dafür.' },
      { name: 'Ingrid, 64, Hohenems', yes: false, why: 'Erst müssen die Busse besser werden; bis dahin lehnt sie es ab.', text: 'Ich wohne am Stadtrand, und abends fährt der Bus nur einmal pro Stunde. Wie soll ich nach einem Konzert nach Hause kommen? Zuerst muss die Stadt die Busverbindungen verbessern. Solange das nicht passiert, lehne ich eine Sperre ab.' },
      { name: 'Can, 22, Dornbirn', yes: true, why: 'Ohne Autos wäre die Stadt für Rad- und Fußverkehr sicher.', text: 'Ich fahre jeden Tag mit dem Rad durch die Altstadt, und jeden Tag wird es gefährlich, weil Autos viel zu knapp an mir vorbeifahren. Ohne Autos wäre die Stadt endlich sicher für alle, die zu Fuß oder mit dem Rad unterwegs sind.' },
      { name: 'Marianne, 57, Feldkirch', yes: false, why: 'Sie mag die Idee, glaubt aber nicht, dass sie in ihrer Stadt funktioniert.', text: 'Ich finde die Idee eigentlich sympathisch. Aber in unserer Altstadt wohnen viele ältere Leute, und Handwerker und Pflegedienste müssen ja auch zu ihnen kommen. Ich glaube, bei uns funktioniert das einfach nicht.' },
    ],
  },
  rules: {
    context: 'Sie fahren mit dem Rad zum Bahnhof und informieren sich über die Regeln im Fahrradparkhaus.',
    text: `Fahrradparkhaus am Hauptbahnhof – Benutzungsregeln

Öffnungszeiten und Zugang
Das Parkhaus ist rund um die Uhr geöffnet. Sie kommen mit Ihrer Jahreskarte oder mit einem Tagesticket hinein, das Sie am Automaten beim Eingang kaufen. Der Automat nimmt nur Karten, kein Bargeld.

Abstellen
Stellen Sie Ihr Rad bitte nur in die markierten Ständer. Lastenräder und Räder mit Anhänger gehören in den eigenen Bereich im Erdgeschoss. Fahrräder, die länger als 30 Tage nicht bewegt werden, entfernen wir und bringen sie ins Fundbüro.

Laden von E-Bikes
An den Steckdosen im ersten Stock können Sie Akkus kostenlos laden. Nehmen Sie Ihr Ladegerät danach bitte wieder mit; für vergessene Geräte übernehmen wir keine Haftung.

Sicherheit
Das Parkhaus wird mit Kameras überwacht. Trotzdem empfehlen wir, das Rad immer abzuschließen. Melden Sie Schäden oder verdächtige Personen bitte über die Hotline auf dem Schild beim Ausgang.`,
    items: [
      { q: 'Wie bezahlt man ein Tagesticket?', o: ['Mit Münzen am Eingang.', 'Mit einer Bank- oder Kreditkarte.', 'Mit einer App auf dem Handy.'], a: 1, why: '„Der Automat nimmt nur Karten, kein Bargeld.“' },
      { q: 'Wo stellt man ein Rad mit Kinderanhänger ab?', o: ['In einem extra Bereich unten.', 'Im ersten Stock bei den Steckdosen.', 'Vor dem Eingang.'], a: 0, why: 'Räder mit Anhänger gehören in den eigenen Bereich im Erdgeschoss.' },
      { q: 'Was passiert mit einem Rad, das über einen Monat nicht benutzt wird?', o: ['Der Besitzer muss eine Strafe zahlen.', 'Es wird verkauft.', 'Es landet beim Fundbüro.'], a: 2, why: 'Nach 30 Tagen ohne Bewegung kommt es ins Fundbüro.' },
      { q: 'Was wird zum Thema Sicherheit gesagt?', o: ['Wegen der Kameras braucht man kein Schloss.', 'Man soll das Rad trotz Kameras mit einem Schloss sichern.', 'Schäden meldet man am Automaten.'], a: 1, why: '„Trotzdem empfehlen wir, das Rad immer abzuschließen.“' },
    ],
  },
  clips: [
    {
      audio: 'Grüß Gott, Herr Novak, hier ist die Radwerkstatt Speiche. Ihr Fahrrad ist fertig. Wir haben die Bremsen und das Licht repariert, wie besprochen. Den hinteren Reifen mussten wir leider auch wechseln, der war ganz abgefahren. Deshalb kostet die Reparatur jetzt 85 Euro statt 60. Sie können das Rad ab morgen um neun abholen, aber bitte nicht am Montag, da haben wir Ruhetag.',
      tf: { q: 'An Herrn Novaks Rad wurde mehr repariert als geplant.', ok: true, why: 'Zusätzlich wurde der hintere Reifen gewechselt.' },
      mc: { q: 'Wann kann Herr Novak sein Fahrrad nicht abholen?', o: ['Morgen Vormittag.', 'Am Samstag.', 'Am Montag.'], a: 2, why: 'Am Montag ist Ruhetag.' },
    },
    {
      audio: 'Und jetzt das Wetter für morgen, Samstag. Am Vormittag ist es in ganz Tirol sonnig und mild, mit bis zu 22 Grad. Ab Mittag ziehen von Westen Wolken auf, und am Nachmittag kann es in den Bergen kräftige Gewitter geben. Wer eine Wanderung oder eine Radtour plant, sollte früh starten und spätestens um 14 Uhr wieder im Tal sein. Am Sonntag wird es deutlich kühler und regnerisch.',
      tf: { q: 'Für Samstagnachmittag wird in den Bergen schlechtes Wetter mit Blitz und Donner erwartet.', ok: true, why: 'Am Nachmittag kann es kräftige Gewitter geben.' },
      mc: { q: 'Was wird für Ausflüge empfohlen?', o: ['Erst am Sonntag losgehen.', 'Am frühen Morgen losfahren.', 'Den ganzen Tag im Tal bleiben.'], a: 1, why: 'Früh starten und um 14 Uhr zurück im Tal sein.' },
    },
    {
      audio: 'Sehr geehrte Fahrgäste, wegen eines Festumzugs in der Altstadt wird die Linie 3 heute ab 13 Uhr umgeleitet. Die Haltestellen Marktplatz und Domplatz werden nicht angefahren. Fahrgäste in Richtung Altstadt steigen bitte an der Haltestelle Theater aus und gehen von dort etwa fünf Minuten zu Fuß. Ab 19 Uhr fährt die Linie wieder wie gewohnt.',
      tf: { q: 'Die Linie 3 hält heute Nachmittag am Marktplatz.', ok: false, why: 'Marktplatz und Domplatz werden nicht angefahren.' },
      mc: { q: 'Was sollen Fahrgäste in Richtung Altstadt tun?', o: ['Früher aussteigen und das letzte Stück laufen.', 'Ein Taxi nehmen.', 'Bis zum Abend warten.'], a: 0, why: 'An der Haltestelle Theater aussteigen und fünf Minuten zu Fuß gehen.' },
    },
    {
      audio: 'Hi Lea, hier ist Ahmed. Hast du Lust, am Sonntag mit mir zum Achensee zu radeln? Ich weiß, letztes Mal war dir die Strecke zu lang. Diesmal fahren wir mit dem Zug bis Jenbach und erst von dort mit dem Rad, das sind nur noch fünfzehn Kilometer. Für dein Rad brauchst du im Zug eine eigene Fahrkarte, die kaufst du am besten schon online. Ruf mich an, wenn du dabei bist.',
      tf: { q: 'Lea fand die Tour beim letzten Mal zu weit.', ok: true, why: '„… letztes Mal war dir die Strecke zu lang.“' },
      mc: { q: 'Was soll Lea vorher erledigen?', o: ['Ein Ticket für ihr Fahrrad besorgen.', 'Plätze im Zug für alle reservieren.', 'Ihr Rad reparieren lassen.'], a: 0, why: 'Für das Rad braucht sie eine eigene Fahrkarte.' },
    },
    {
      audio: 'Liebe Kolleginnen und Kollegen, ab nächstem Monat unterstützt unsere Firma alle, die mit dem Rad zur Arbeit kommen. Wer mindestens drei Tage pro Woche radelt, bekommt einmal im Jahr einen kostenlosen Fahrradservice. Außerdem gibt es ab Montag im Keller Duschen und abschließbare Spinde. Die Schlüssel für die Spinde bekommen Sie bei Frau Koller in der Personalabteilung. Für E-Bikes gibt es leider noch keine Ladestation.',
      tf: { q: 'In der Firma kann man jetzt sein E-Bike aufladen.', ok: false, why: 'Es gibt noch keine Ladestation.' },
      mc: { q: 'Was bekommt man bei Frau Koller?', o: ['Einen Gutschein für den Fahrradservice.', 'Ein Ladegerät.', 'Einen Schlüssel für einen Schrank.'], a: 2, why: 'Bei ihr gibt es die Schlüssel für die Spinde.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer geführten Radtour durch Salzburg teil.',
    audio: 'Hallo und herzlich willkommen zu unserer Radtour durch Salzburg! Ich bin Florian und begleite euch die nächsten zweieinhalb Stunden. Bevor wir losfahren, ein paar wichtige Dinge. Die Räder habt ihr ja schon bekommen. Stellt bitte jetzt noch den Sattel richtig ein, das ist auf längeren Strecken wichtig. Helme liegen in der Kiste neben der Tür. Die sind nicht Pflicht, ich empfehle sie euch aber sehr. Wir fahren zuerst an der Salzach entlang bis zum Schlosspark. Dort machen wir zwanzig Minuten Pause. Wer will, kann sich die Wasserspiele ansehen, dafür zahlt man aber eigenen Eintritt. Danach geht es zurück in die Altstadt. In der engen Marktgasse müssen wir schieben, weil dort zu viele Fußgänger unterwegs sind. Unsere Tour endet am Mozartplatz, nicht hier beim Verleih. Die Räder bringe ich danach selbst zurück, ihr müsst euch also um nichts kümmern. Noch eine Bitte: Fahrt immer hintereinander und nie nebeneinander, die Wege sind am Wochenende sehr voll. Wer eine Panne hat, klingelt einfach zweimal laut. Also, alle bereit? Dann los!',
    items: [
      { q: 'Was sollen die Teilnehmer vor der Abfahrt tun?', o: ['Den Sitz an ihre Größe anpassen.', 'Einen Helm ausleihen und bezahlen.', 'Die Räder beim Verleih abholen.'], a: 0, why: '„Stellt bitte jetzt noch den Sattel richtig ein …“' },
      { q: 'Die Helme …', o: ['muss jeder tragen.', 'werden vom Tourführer empfohlen.', 'kosten eine Gebühr.'], a: 1, why: 'Sie sind nicht Pflicht, aber er empfiehlt sie sehr.' },
      { q: 'Was gilt für die Wasserspiele?', o: ['Sie sind im Preis der Tour enthalten.', 'Sie sind am Wochenende geschlossen.', 'Man muss dafür zusätzlich bezahlen.'], a: 2, why: 'Dafür zahlt man eigenen Eintritt.' },
      { q: 'Wo endet die Tour?', o: ['Beim Fahrradverleih.', 'Am Mozartplatz.', 'Im Schlosspark.'], a: 1, why: '„Unsere Tour endet am Mozartplatz, nicht hier beim Verleih.“' },
      { q: 'Was soll man bei einem technischen Problem tun?', o: ['Den Tourführer anrufen.', 'Allein zum Verleih zurückfahren.', 'Mit der Fahrradglocke ein Zeichen geben.'], a: 2, why: '„Wer eine Panne hat, klingelt einfach zweimal laut.“' },
    ],
  },
  chat: {
    context: 'Sie sind in der Kantine und hören, wie sich zwei Kollegen über ein neues Fahrrad unterhalten.',
    audio: 'Petra: Sag mal, Oliver, ist das dein neues Fahrrad draußen? Oliver: Ja, ein E-Bike. Seit zwei Wochen fahre ich damit zur Arbeit. Petra: Echt? Du wohnst doch in Hall, das sind über zehn Kilometer! Oliver: Zwölf. Mit dem Auto habe ich wegen des Staus oft vierzig Minuten gebraucht. Mit dem E-Bike sind es fünfunddreißig. Petra: Und du kommst nicht total verschwitzt an? Oliver: Nein, der Motor hilft ja am Berg. Umziehen tu ich mich trotzdem hier, im Keller gibt es jetzt Duschen. Petra: War das nicht wahnsinnig teuer? Oliver: Schon. Aber die Firma zahlt einen Teil über das Dienstrad-Leasing. Ich zahle jeden Monat einen kleinen Betrag vom Gehalt, und nach drei Jahren gehört das Rad mir. Petra: Interessant. Ich überlege auch schon lange. Aber ich hätte Angst, dass es gestohlen wird. Oliver: Das Rad ist versichert, das gehört zum Vertrag. Und zu Hause steht es in der Garage. Petra: Und im Winter? Oliver: Mal sehen. Bei Schnee nehme ich wahrscheinlich doch wieder das Auto. Petra: Kannst du mir die Unterlagen von der Personalabteilung schicken? Oliver: Klar, mache ich heute Nachmittag.',
    items: [
      { q: 'Oliver fährt erst seit Kurzem mit dem E-Bike zur Arbeit.', ok: true, why: 'Seit zwei Wochen.' },
      { q: 'Mit dem Rad braucht Oliver länger als früher mit dem Auto.', ok: false, why: 'Mit dem Auto oft 40 Minuten, mit dem E-Bike 35.' },
      { q: 'Oliver schwitzt nach der Fahrt meistens stark.', ok: false, why: 'Nein, der Motor hilft am Berg.' },
      { q: 'Oliver hat das Rad ganz allein bezahlt.', ok: false, why: 'Die Firma zahlt einen Teil über das Leasing.' },
      { q: 'Petra fürchtet, dass jemand ein teures Rad stehlen könnte.', ok: true, why: '„… ich hätte Angst, dass es gestohlen wird.“' },
      { q: 'Oliver will auch bei Schnee mit dem Rad fahren.', ok: false, why: 'Bei Schnee nimmt er wahrscheinlich wieder das Auto.' },
      { q: 'Oliver schickt Petra noch heute Informationen zum Leasing.', ok: true, why: '„Klar, mache ich heute Nachmittag.“' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Stadtgespräch“ diskutiert mit der Verkehrsplanerin Dr. Ulrike Berger und dem Taxiunternehmer Josef Lechner zum Thema „Soll in der ganzen Stadt Tempo 30 gelten?“.',
    example: { q: 'Bei niedrigerem Tempo ist es an großen Straßen ruhiger.', who: 1 },
    speakers: ['Moderator', 'Frau Berger', 'Herr Lechner'],
    audio: 'Moderator: Guten Abend und willkommen beim „Stadtgespräch“. Unser Thema heute: Soll in der ganzen Stadt Tempo 30 gelten? Viele Hörerinnen und Hörer haben uns geschrieben, weil sie sich Sorgen um ihre Kinder auf dem Schulweg machen. Bei mir sind die Verkehrsplanerin Frau Doktor Berger und Herr Lechner, der seit dreißig Jahren ein Taxiunternehmen führt. Frau Berger, warum sind Sie für Tempo 30? Frau Berger: Der wichtigste Grund ist die Sicherheit. Bei einem Unfall mit 30 statt 50 Stundenkilometern überleben Fußgänger viel häufiger. Außerdem ist es leiser, und das merken vor allem die Menschen, die an großen Straßen wohnen. Moderator: Herr Lechner, Sie sehen das kritisch. Herr Lechner: Ja. Meine Fahrer brauchen schon jetzt zu lange durch die Stadt. Wenn überall 30 gilt, warten die Kunden noch länger auf ihr Taxi, und die Fahrt wird teurer. In Wohngebieten habe ich nichts gegen 30, aber auf den großen Straßen soll es bei 50 bleiben. Moderator: Eine Studie aus Graz sagt, dass man mit Tempo 30 im Durchschnitt nur eine Minute länger unterwegs ist. Herr Lechner: Das mag im Durchschnitt stimmen. Aber eine Minute pro Fahrt, das sind bei uns am Tag ein paar Stunden. Frau Berger: Man muss auch sehen, dass der Verkehr gleichmäßiger fließt, wenn alle langsamer fahren. Es gibt weniger Bremsen und Anfahren, also oft auch weniger Stau. Moderator: Und die Busse? Die sollen ja schnell sein. Frau Berger: Dafür brauchen wir eigene Busspuren. Dann sind Busse trotz Tempo 30 schnell. Herr Lechner: Wenn Taxis diese Spuren auch benutzen dürfen, wäre das für mich ein Kompromiss. Moderator: Vielen Dank Ihnen beiden für das Gespräch.',
    items: [
      { q: 'Viele Zuhörer haben Angst um die Sicherheit ihrer Kinder.', who: 0 },
      { q: 'Mit niedrigerem Tempo sind Menschen zu Fuß bei Unfällen besser geschützt.', who: 1 },
      { q: 'Langsamere Fahrten machen Taxifahrten für Kunden teurer.', who: 2 },
      { q: 'In Wohnvierteln wäre eine niedrigere Geschwindigkeit in Ordnung.', who: 2 },
      { q: 'Laut einer Untersuchung verliert man durch Tempo 30 kaum Zeit.', who: 0 },
      { q: 'Wenn alle langsamer fahren, kann es weniger Staus geben.', who: 1 },
      { q: 'Busse brauchen eigene Fahrstreifen.', who: 1 },
      { q: 'Wenn auch Taxis die Busspuren benutzen dürften, wäre das ein Kompromiss.', who: 2 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben letzte Woche an einer geführten Radtour teilgenommen. Ihre Freundin Sophie konnte nicht mitkommen. Schreiben Sie Sophie eine E-Mail.',
      points: ['Beschreiben Sie: Wie war die Tour?', 'Begründen Sie: Was hat Ihnen am besten gefallen?', 'Machen Sie einen Vorschlag für eine gemeinsame Tour.'],
      words: 80,
      model: 'Liebe Sophie,\n\nschade, dass du letzten Samstag nicht dabei warst! Wir waren zwölf Leute und sind fast fünfzig Kilometer am Fluss entlang gefahren. Unterwegs haben wir zweimal in einem Gasthaus Pause gemacht. Am besten hat mir gefallen, dass unser Führer so viel über die Gegend erzählt hat. Ich wusste vorher gar nicht, wie alt manche Dörfer sind. Hast du Lust, im Mai mit mir eine kürzere Tour zum See zu machen? Ich kann dir mein zweites Rad leihen.\n\nLiebe Grüße\nMehmet',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einer Online-Diskussion zum Thema „Autofreie Innenstadt“ schreibt Markus: „Ohne Auto kann ich in der Stadt nicht einkaufen. Eine Sperre wäre eine Katastrophe.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Markus’ Meinung.', 'Nennen Sie Vorteile oder Nachteile einer autofreien Innenstadt.', 'Geben Sie ein Beispiel aus Ihrer Stadt.'],
      words: 80,
      model: 'Hallo Markus,\n\nich kann deine Sorge verstehen, denn schwere Einkäufe sind ohne Auto wirklich anstrengend. Trotzdem bin ich für eine autofreie Innenstadt. Es wäre ruhiger, die Luft wäre besser, und man könnte sicherer mit dem Rad fahren. In meiner Stadt gibt es seit zwei Jahren eine Fußgängerzone. Zuerst haben alle geschimpft, aber heute sitzen dort viele Leute im Café. Für große Einkäufe könnte es Lieferdienste oder Parkhäuser am Rand der Innenstadt geben.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie haben sich für einen Fahrradreparaturkurs angemeldet. Der Kursleiter, Herr Baumann, hat Ihnen den Termin geschickt. Sie können an diesem Termin nicht kommen. Schreiben Sie Herrn Baumann eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Bitten Sie um einen anderen Termin.'],
      words: 40,
      model: 'Sehr geehrter Herr Baumann,\n\nvielen Dank für die Information zum Kurs. Leider kann ich am 14. Mai nicht kommen, weil ich an diesem Tag arbeiten muss. Gibt es vielleicht noch einen anderen Termin? Ich würde sehr gern teilnehmen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs ist bald zu Ende. Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner einen Ausflug für die ganze Gruppe planen.',
    points: ['Wohin fahren?', 'Wann?', 'Wie hinkommen?', 'Essen und Trinken?', 'Was kostet es?'],
    topics: ['Sollte man in der Stadt auf das Auto verzichten?', 'Sollten Kinder allein zur Schule gehen?'],
    partner: 'Mein Thema ist die Frage, ob Kinder allein zur Schule gehen sollten. Als ich klein war, bin ich ab der zweiten Klasse allein gegangen, zusammen mit Nachbarskindern. In Bosnien, wo ich aufgewachsen bin, war das ganz normal. Heute bringen viele Eltern ihre Kinder mit dem Auto, weil sie Angst vor dem Verkehr haben. Ein Vorteil vom Alleingehen ist, dass Kinder selbstständig werden. Ein Nachteil ist, dass manche Wege wirklich gefährlich sind. Ich finde, Kinder sollten in kleinen Gruppen gehen, wenn der Weg sicher ist. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wie kommen Sie selbst normalerweise zur Arbeit oder zum Kurs?“',
    model: 'Ich spreche heute darüber, ob man in der Stadt auf das Auto verzichten sollte. Ich erzähle zuerst von mir, dann von meinem Heimatland, und danach nenne ich Vor- und Nachteile und meine Meinung. Ich habe seit zwei Jahren kein Auto mehr und fahre mit dem Rad oder der Straßenbahn. In Rumänien, meinem Heimatland, fahren in den Städten noch sehr viele Leute Auto. Ein Vorteil ohne Auto ist, dass man Geld spart und sich mehr bewegt. Ein Nachteil ist, dass Ausflüge aufs Land schwieriger sind. Ich finde, in der Stadt geht es gut ohne Auto. Danke fürs Zuhören.',
    alternativeModel: 'Ich spreche über die Frage, ob Kinder allein zur Schule gehen sollten. Zuerst erzähle ich von meiner Familie, dann vom Heimatland, und zum Schluss sage ich meine Meinung. Mein Sohn ist neun und geht seit diesem Jahr allein, der Weg dauert zehn Minuten. In Ägypten, wo ich herkomme, gehen Kinder meistens mit Geschwistern zur Schule. Ein Vorteil ist, dass Kinder lernen, auf sich aufzupassen. Ein Nachteil ist die Angst der Eltern vor dem Verkehr. Ich finde, man sollte den Weg zuerst gemeinsam üben. Danke.',
  },
});
