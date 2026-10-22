import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 4 (topic and blog idea from Codex's case 4; fictional people and places). */
export const B1_TEST_04 = buildB1({
  number: 4,
  title: 'Lernen unterwegs',
  photo: { cell: 3, alt: 'Ein Mann lernt im Zug mit einem Heft Deutsch' },
  blog: {
    text: `KeremLerntDeutsch.at – Notizen eines Pendlers

Freitag, 15. November

Zwischen Hallein, wo ich wohne, und Salzburg, wo ich in einem Hotel arbeite, liegen jeden Tag zweimal vierzig Minuten Zugfahrt. Früher habe ich in dieser Zeit fast nur kurze Videos auf dem Handy angeschaut. Nach meinem B1-Kurs an der Volkshochschule wollte ich das ändern: Die Fahrt sollte meine tägliche Deutschstunde werden.

Am Anfang war ich viel zu ehrgeizig. Ich wollte die ganze Fahrt lernen, hin und zurück. Nach einer Woche war ich so müde, dass ich gar keine Lust mehr hatte. Heute mache ich es anders: Auf dem Hinweg lerne ich eine Viertelstunde, auf dem Rückweg ruhe ich mich aus oder schaue aus dem Fenster.

Die neuen Wörter schreibe ich in ein kleines Heft, das immer in meiner Jackentasche steckt. Eine App habe ich auch ausprobiert, aber im Heft merke ich mir die Wörter besser. Für Hörübungen nehme ich meine Kopfhörer. Wenn eine Schulklasse im Zug sitzt, hat das allerdings keinen Sinn – dann lese ich lieber.

Allein lernen ist auf Dauer langweilig. Deshalb treffe ich mich jeden Dienstag nach der Arbeit mit Sofia aus meinem alten Kurs. Wir trinken einen Kaffee und reden eine Stunde nur Deutsch. Und am Ende jedes Monats mache ich einen kleinen Test: Ich gehe mein Heft durch und streiche alle Wörter, die ich schon wirklich im Gespräch benutzt habe. Letzten Monat waren es 43!

Bis zum nächsten Mal, euer Kerem`,
    example: { q: 'Kerem fährt jeden Tag mit dem Zug zur Arbeit.', a: 'Richtig' },
    items: [
      { q: 'Früher hat Kerem die Zeit im Zug zum Lernen genutzt.', ok: false, why: 'Früher hat er fast nur kurze Videos angeschaut.' },
      { q: 'Kerems erster Plan war zu anstrengend.', ok: true, why: 'Nach einer Woche war er so müde, dass er keine Lust mehr hatte.' },
      { q: 'Kerem lernt inzwischen auf beiden Fahrten.', ok: false, why: 'Nur auf dem Hinweg; auf dem Rückweg ruht er sich aus.' },
      { q: 'Kerem notiert neue Wörter lieber auf Papier als in einer App.', ok: true, why: 'Im Heft merkt er sich die Wörter besser.' },
      { q: 'Wenn es im Zug laut ist, macht Kerem keine Hörübungen.', ok: true, why: 'Wenn eine Schulklasse im Zug sitzt, liest er lieber.' },
      { q: 'Kerem trifft Sofia jeden Tag nach der Arbeit.', ok: false, why: 'Er trifft sie jeden Dienstag.' },
    ],
  },
  articles: [
    {
      text: `Deutschstunde im Regionalzug

Für viele Menschen, die in Kärnten pendeln, ist ein Abendkurs nach der Arbeit kaum möglich. Deshalb bietet die Volkshochschule seit März einen ungewöhnlichen Deutschkurs an: Jeden Dienstag und Donnerstag sitzen eine Lehrerin und bis zu zehn Teilnehmende morgens im Regionalzug zwischen Villach und Klagenfurt. Die Bahn hat für sie einen Teil eines Wagens reserviert.

Die Fahrt dauert eine halbe Stunde, genug für eine kurze Lektion. „Wir üben vor allem Sprechen und Hören, denn zum Schreiben wackelt der Zug zu sehr“, erklärt Kursleiterin Johanna Mair. Die Hausaufgaben bekommen die Teilnehmenden über eine Lernplattform im Internet. Der Kurs kostet 90 Euro für zehn Wochen; das Zugticket muss jeder selbst bezahlen.

Die ersten Rückmeldungen sind positiv. Manche Fahrgäste, die nicht im Kurs sind, hören inzwischen neugierig zu, und eine Pensionistin hat sogar angeboten, als Gesprächspartnerin mitzufahren. Ob es ab Herbst weitere Kurse gibt, hängt davon ab, ob die Bahn wieder einen Wagenteil zur Verfügung stellt.

aus einer österreichischen Tageszeitung`,
      example: { q: 'Der Kurs findet …', a: 'zweimal pro Woche am Morgen statt.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['eine neue Bahnstrecke in Kärnten.', 'Sprachunterricht auf dem Weg zur Arbeit.', 'Hausaufgaben im Internet.'], a: 1, why: 'Die Volkshochschule bietet einen Deutschkurs im Pendlerzug an.' },
        { q: 'Im Kurs …', o: ['schreiben die Teilnehmenden viele Texte.', 'ist die Fahrkarte schon im Preis enthalten.', 'wird vor allem mündlich gearbeitet.'], a: 2, why: 'Sie üben vor allem Sprechen und Hören.' },
        { q: 'Weitere Kurse gibt es nur, wenn …', o: ['die Bahn wieder Plätze freihält.', 'mehr Pensionisten mitfahren.', 'die Teilnehmenden mehr zahlen.'], a: 0, why: 'Es hängt davon ab, ob die Bahn wieder einen Wagenteil zur Verfügung stellt.' },
      ],
    },
    {
      text: `Fünf Minuten am Tag – reicht das?

Millionen Menschen lernen inzwischen mit Apps auf dem Handy Sprachen. Die Programme versprechen schnelle Erfolge mit nur wenigen Minuten pro Tag. Eine Untersuchung der Universität Graz hat jetzt geprüft, was diese Versprechen wert sind. Zweihundert Erwachsene haben dafür ein halbes Jahr lang Italienisch gelernt: die Hälfte nur mit einer App, die andere Hälfte mit App und einem Kurs pro Woche.

Das Ergebnis überrascht kaum: Beim Wortschatz waren beide Gruppen ähnlich gut. Beim freien Sprechen lag die Gruppe mit Kurs aber deutlich vorne. „Eine App kann Vokabeln trainieren, aber kein Gespräch ersetzen“, sagt die Leiterin der Studie, Dr. Petra Lang. Außerdem hörten viele Teilnehmende aus der App-Gruppe nach einigen Wochen ganz auf.

Ganz gegen Apps ist die Forscherin trotzdem nicht. Sie empfiehlt, die Programme zusätzlich zu nutzen, etwa für Wiederholungen unterwegs. Wichtig sei, sich feste Zeiten zu setzen und regelmäßig mit echten Menschen zu sprechen, zum Beispiel in einem Sprachcafé oder mit einem Tandempartner.

aus einem österreichischen Wochenmagazin`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['eine neue App aus Graz.', 'einen Italienischkurs an der Universität.', 'die Frage, wie viel man mit Programmen auf dem Handy lernt.'], a: 2, why: 'Eine Studie prüft, was Sprach-Apps wirklich bringen.' },
        { q: 'Was hat die Untersuchung gezeigt?', o: ['Beim Sprechen waren die Leute mit Kurs besser.', 'Die App-Gruppe kannte mehr Wörter.', 'Beide Gruppen sprachen gleich gut.'], a: 0, why: 'Beim freien Sprechen lag die Gruppe mit Kurs deutlich vorne.' },
        { q: 'Was rät Frau Dr. Lang?', o: ['Ganz auf Apps zu verzichten.', 'Apps als Hilfe zu nutzen und mit Menschen zu üben.', 'Nur noch unterwegs zu lernen.'], a: 1, why: 'Programme zusätzlich nutzen, feste Zeiten und Gespräche mit echten Menschen.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen im Hotel möchten sich in ihrer Freizeit weiterbilden.',
    example: { q: 'Frau Huber möchte einmal pro Woche ohne Bezahlung mit Kindern arbeiten.', a: 9 },
    ads: [
      'Abendgymnasium Salzburg\nMatura nachholen – berufsbegleitend an drei Abenden pro Woche. Beginn im September und im Februar.\nwww.abendgymnasium-sbg.at',
      'Sprachcafé International\nJeden Freitag ab 18 Uhr im Café Lisa: Deutsch, Englisch und Spanisch sprechen in lockerer Runde. Ohne Anmeldung, ein Getränk genügt.\nwww.sprachcafe-salzburg.at',
      'Hörbuch-Abo\nJeden Monat ein neues Hörbuch auf Ihr Handy: Krimis, Romane, Sachbücher – auch in einfachem Deutsch. Der erste Monat ist gratis.\nwww.hoerwelt.at',
      'Computerkurs für Einsteiger\nE-Mails schreiben, Dateien speichern, sicher im Internet: vier Vormittage im Seniorenzentrum. Für Menschen ab 60.\nTel. 0662 80 44 21',
      'Barista-Workshop\nAn einem Tag lernen Sie, perfekten Espresso und Cappuccino zuzubereiten. Für Profis und Kaffeeliebhaber. Samstag, 9–17 Uhr.\nwww.roesterei-mueller.at',
      'Prüfungstraining B2\nIntensive Vorbereitung auf die B2-Prüfung: Modelltests, Schreibtraining, Sprechübungen. Sechs Wochen, Montag bis Donnerstag am Abend.\nwww.sprachinstitut-alpen.at',
      'Fernlehrgang Hotelmanagement\nNeben dem Beruf online studieren, Prüfungen in Salzburg. Voraussetzung: zwei Jahre Berufserfahrung in der Hotellerie.\nwww.tourismusakademie.at',
      'Erste-Hilfe-Grundkurs\n16 Stunden an zwei Wochenenden. Pflicht für die Führerscheinprüfung, aber auch für alle anderen sinnvoll.\nTel. 0662 81 44 00',
      'Gitarre für Erwachsene\nSie wollten immer schon ein Instrument lernen? Unterricht in kleinen Gruppen, dienstags 19 Uhr. Leihgitarren vorhanden.\nwww.musikschule-hallein.at',
      'Lesepaten gesucht\nLesen Sie Kindern in der Volksschule einmal pro Woche vor! Ehrenamtlich, gute Deutschkenntnisse erforderlich.\nlesepaten@schule-gneis.at',
    ],
    situations: [
      { q: 'Ana arbeitet an der Rezeption und will nach Feierabend mit anderen locker Deutsch reden, ohne einen Kurs zu buchen.', a: 1, why: 'b) Sprachcafé ohne Anmeldung am Freitagabend.' },
      { q: 'Herr Kovač arbeitet seit fünf Jahren in der Hotelküche und möchte Hotelmanager werden, ohne seine Stelle aufzugeben.', a: 6, why: 'g) Fernlehrgang neben dem Beruf; zwei Jahre Erfahrung in der Hotellerie.' },
      { q: 'Lukas hat die Schule ohne Matura verlassen und möchte sie jetzt neben der Arbeit machen.', a: 0, why: 'a) Abendgymnasium: Matura nachholen, berufsbegleitend.' },
      { q: 'Elena möchte auf dem Weg zur Arbeit Geschichten auf Deutsch hören.', a: 2, why: 'c) Hörbücher auf dem Handy, auch in einfachem Deutsch.' },
      { q: 'Mohammed will bald den Führerschein machen und braucht dafür noch einen Kurs.', a: 7, why: 'h) Erste-Hilfe-Kurs, Pflicht für die Führerscheinprüfung.' },
      { q: 'Jana hat im Sommer eine B2-Prüfung und kann nur abends lernen.', a: 5, why: 'f) Prüfungstraining B2 am Abend.' },
      { q: 'Herr Stadler möchte lernen, wie man Cocktails mixt.', a: null, why: 'e) zeigt nur Kaffee. Keine Anzeige passt.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über Schulen, in denen Kinder im Unterricht mit dem Handy lernen.',
    question: 'Ist die Person für Handys im Unterricht?',
    example: { name: 'Martin, 44, Hallein', yes: true, text: 'Meine Tochter lernt mit einer Vokabel-App für Englisch, und ihre Noten sind besser geworden. Warum sollte man so etwas nicht auch im Unterricht verwenden?' },
    people: [
      { name: 'Ursula, 63, Salzburg', yes: false, why: 'Die Geräte sollten in der Schule in der Tasche bleiben.', text: 'Ich war vierzig Jahre Lehrerin. Kinder können sich heute ohnehin kaum noch konzentrieren. Wenn auch im Unterricht das Handy auf dem Tisch liegt, schauen sie doch nur, wer ihnen geschrieben hat. In der Schule sollten die Geräte in der Tasche bleiben.' },
      { name: 'Tarik, 17, Wels', yes: true, why: 'Mit Lernvideos und Quiz-Apps macht ihm Mathe Spaß.', text: 'Wir benutzen im Unterricht Lernvideos und Quiz-Apps, und ehrlich gesagt macht mir Mathe so zum ersten Mal Spaß. Wer Handys verbietet, lebt in der Vergangenheit.' },
      { name: 'Claudia, 39, Bad Ischl', yes: false, why: 'Kinder ohne teures Handy würden sich ausgeschlossen fühlen.', text: 'Nicht alle Familien können ihren Kindern ein teures Smartphone kaufen. Wenn die Schule damit arbeitet, fühlen sich diese Kinder ausgeschlossen. Ich bin deshalb dagegen.' },
      { name: 'Peter, 51, Linz', yes: true, why: 'Mit klaren Regeln ist er dafür.', text: 'Natürlich gibt es Risiken. Aber unsere Kinder müssen lernen, sinnvoll mit dem Handy umzugehen – und wo sollen sie das lernen, wenn nicht in der Schule? Mit klaren Regeln bin ich dafür.' },
      { name: 'Selma, 28, Wien', yes: false, why: 'Mit der Hand geschriebene Wörter merkt man sich besser.', text: 'Ich unterrichte Deutsch für Erwachsene und merke immer wieder, dass man sich Wörter besser merkt, wenn man sie mit der Hand schreibt. Das Handy gehört für mich nicht in den Unterricht.' },
      { name: 'Robert, 70, Gmunden', yes: true, why: 'Die Schule muss sich wie die Welt ändern.', text: 'Mein Enkel hat mir gezeigt, wie er mit dem Handy für die Schule lernt. Ich war überrascht, wie gut das funktioniert. Die Welt ändert sich, und die Schule muss sich auch ändern.' },
      { name: 'Vanessa, 35, Braunau', yes: true, why: 'Sie sieht mehr Vorteile als Nachteile, wenn Lehrer aufpassen.', text: 'Ich fürchte zwar, dass manche Kinder zu viel Zeit am Bildschirm verbringen. Wenn die Lehrer aber gut aufpassen, sehe ich mehr Vorteile als Nachteile, vor allem für Kinder, die mit Büchern Schwierigkeiten haben.' },
    ],
  },
  rules: {
    context: 'Sie möchten im Lernzentrum der Stadtbibliothek lernen und lesen die Benutzungsordnung.',
    text: `Lernzentrum der Stadtbibliothek – Benutzungsordnung

Arbeitsplätze
Die 60 Arbeitsplätze stehen allen Personen mit gültigem Bibliotheksausweis zur Verfügung. Plätze können nicht reserviert werden. Wer seinen Platz länger als 30 Minuten verlässt, muss ihn für andere freimachen.

Gruppenräume
Die vier Gruppenräume sind für Gruppen von drei bis acht Personen gedacht. Sie können online für höchstens drei Stunden pro Tag gebucht werden. Kommt die Gruppe nicht innerhalb von 15 Minuten, wird der Raum wieder freigegeben.

Essen und Trinken
Im Lernzentrum sind Getränke in verschließbaren Flaschen erlaubt. Essen ist nur in der Cafeteria im Erdgeschoss gestattet.

Technik
Das WLAN ist kostenlos; den Zugangscode erhalten Sie an der Information. Drucken und Kopieren ist mit der Bibliothekskarte möglich, eine Seite kostet 10 Cent.`,
    items: [
      { q: 'Einen Arbeitsplatz im Lernzentrum …', o: ['kann man am Vortag reservieren.', 'muss man abgeben, wenn man länger weg ist.', 'bekommt man nur gegen eine Gebühr.'], a: 1, why: 'Wer länger als 30 Minuten weg ist, muss den Platz freimachen.' },
      { q: 'Was gilt für die Gruppenräume?', o: ['Man kann sie auch allein benutzen.', 'Man darf sie den ganzen Tag benutzen.', 'Wer zu spät kommt, kann den Raum verlieren.'], a: 2, why: 'Kommt die Gruppe nicht innerhalb von 15 Minuten, wird der Raum freigegeben.' },
      { q: 'Im Lernzentrum darf man …', o: ['eine Wasserflasche mit Deckel dabeihaben.', 'ein Brot essen.', 'Kaffee aus offenen Bechern trinken.'], a: 0, why: 'Getränke in verschließbaren Flaschen sind erlaubt.' },
      { q: 'Wie bekommt man Internet?', o: ['Man bezahlt an der Information.', 'Man fragt an der Information nach einem Code.', 'Man braucht dafür die Bibliothekskarte.'], a: 1, why: 'Den Zugangscode bekommt man an der Information.' },
    ],
  },
  clips: [
    {
      audio: 'Grüß Gott, Herr Aydın, hier ist Sandra Moser von der Volkshochschule. Sie haben sich für den Deutschkurs B1 am Montagabend angemeldet. Leider haben sich zu wenige Personen für diesen Termin angemeldet. Wir können Ihnen aber denselben Kurs am Mittwochabend anbieten, zur gleichen Uhrzeit und im gleichen Raum. Bitte sagen Sie uns bis Freitag Bescheid, ob Ihnen das passt. Sonst bekommen Sie die Kursgebühr zurück.',
      tf: { q: 'Der Kurs am Montag findet nicht statt.', ok: true, why: 'Es haben sich zu wenige Personen angemeldet.' },
      mc: { q: 'Was passiert, wenn Herr Aydın nicht wechseln möchte?', o: ['Er kommt auf eine Warteliste.', 'Er bekommt sein Geld zurück.', 'Er muss bis Freitag zahlen.'], a: 1, why: '„Sonst bekommen Sie die Kursgebühr zurück.“' },
    },
    {
      audio: 'Sehr geehrte Fahrgäste, in wenigen Minuten erreichen wir Salzburg Hauptbahnhof. Wegen Bauarbeiten endet dieser Zug heute in Salzburg. Reisende nach München steigen bitte in den Schienenersatzverkehr um. Die Busse fahren vor dem Bahnhof am Südtiroler Platz ab. Bitte rechnen Sie mit einer Verspätung von etwa vierzig Minuten. Ihre Fahrkarten bleiben gültig.',
      tf: { q: 'Der Zug fährt heute weiter bis München.', ok: false, why: 'Er endet heute in Salzburg.' },
      mc: { q: 'Wie kommen Reisende nach München?', o: ['Mit einem Bus.', 'Mit einem späteren Zug.', 'Mit dem Taxi.'], a: 0, why: 'Schienenersatzverkehr: Busse vor dem Bahnhof.' },
    },
    {
      audio: 'Sie hören den Lerntipp der Woche. Viele Menschen glauben, dass man nur am Schreibtisch richtig lernen kann. Studien zeigen aber: Wer seine Lernzeit in kleine Stücke teilt, merkt sich mehr. Zehn Minuten im Bus, zehn Minuten in der Mittagspause – das bringt oft mehr als eine Stunde am Abend. Wichtig ist nur, dass man den Stoff am nächsten Tag wiederholt. Unser Tipp: Schreiben Sie die Wörter auf kleine Karten und tragen Sie sie immer bei sich.',
      tf: { q: 'Laut Studien merkt man sich mehr, wenn man oft und kurz lernt.', ok: true, why: 'Wer seine Lernzeit in kleine Stücke teilt, merkt sich mehr.' },
      mc: { q: 'Was soll man laut dem Tipp tun?', o: ['Abends eine Stunde lernen.', 'Immer am Schreibtisch lernen.', 'Das Gelernte am folgenden Tag noch einmal anschauen.'], a: 2, why: 'Den Stoff am nächsten Tag wiederholen.' },
    },
    {
      audio: 'Hi Kerem, hier ist Sofia. Du, am Dienstag kann ich leider nicht ins Café kommen, ich muss für eine Kollegin länger arbeiten. Können wir uns stattdessen am Mittwoch treffen? Und ich habe noch einen Vorschlag: Wir könnten auch mal zusammen ins Sprachcafé am Freitag gehen. Da sind noch andere Leute, mit denen wir Deutsch sprechen können. Schreib mir einfach, was dir lieber ist.',
      tf: { q: 'Sofia hat am Dienstag keine Zeit.', ok: true, why: 'Sie muss für eine Kollegin länger arbeiten.' },
      mc: { q: 'Was schlägt Sofia außerdem vor?', o: ['Zusammen einen neuen Kurs zu machen.', 'Mit mehreren Menschen gemeinsam zu üben.', 'Sich nur noch online zu treffen.'], a: 1, why: 'Im Sprachcafé gibt es andere Leute zum Deutschsprechen.' },
    },
    {
      audio: 'Liebe Besucherinnen und Besucher, die Stadtbibliothek ist wegen einer Veranstaltung heute ab 17 Uhr geschlossen. Bücher können Sie trotzdem jederzeit am Rückgabeautomaten neben dem Eingang abgeben. Ab morgen gelten wieder die normalen Öffnungszeiten. Wir danken für Ihr Verständnis.',
      tf: { q: 'Die Bibliothek ist heute Abend geöffnet.', ok: false, why: 'Sie ist heute ab 17 Uhr geschlossen.' },
      mc: { q: 'Wie kann man heute Abend Bücher zurückgeben?', o: ['Gar nicht, erst morgen.', 'Bei der Veranstaltung.', 'An einem Gerät beim Eingang.'], a: 2, why: 'Am Rückgabeautomaten neben dem Eingang.' },
    },
  ],
  guide: {
    context: 'Sie machen einen Ausflug mit Ihrem Deutschkurs und nehmen an einer Führung durch ein Freilichtmuseum teil.',
    audio: 'Liebe Gäste, herzlich willkommen im Freilichtmuseum! Mein Name ist Andreas, und ich begleite Sie heute zwei Stunden durch unser Gelände. Bei uns stehen über hundert alte Bauernhäuser aus dem ganzen Land Salzburg. Sie wurden an ihrem alten Ort abgebaut und hier Stück für Stück wieder aufgebaut. Das Gelände ist sehr groß, deshalb fahren wir zuerst mit unserer kleinen Museumsbahn bis zum oberen Ende und gehen dann zu Fuß zurück. Unterwegs zeige ich Ihnen, wie die Menschen früher gekocht, geschlafen und gearbeitet haben. Im ältesten Haus, aus dem Jahr 1450, müssen Sie aufpassen: Die Türen sind sehr niedrig, weil die Menschen damals kleiner waren. Fotografieren dürfen Sie überall, in den Häusern aber bitte ohne Blitz. Um zwölf Uhr machen wir Pause im Gasthaus beim Eingang. Dort gibt es ein Menü mit typischen Gerichten; das ist im Gruppenpreis aber nicht enthalten. Und noch etwas: Am Nachmittag zeigt eine Bäckerin, wie man Brot im Holzofen backt. Wer möchte, darf mitmachen.',
    items: [
      { q: 'Was erfahren die Besucher über die Häuser?', o: ['Sie wurden alle neu gebaut.', 'Sie wurden von anderen Orten hierher gebracht.', 'Sie gehören noch heute Bauernfamilien.'], a: 1, why: 'Sie wurden an ihrem alten Ort abgebaut und hier wieder aufgebaut.' },
      { q: 'Wie beginnt die Führung?', o: ['Mit einer Fahrt nach oben.', 'Mit einem Essen im Gasthaus.', 'Mit einem Spaziergang bis zum Ende.'], a: 0, why: 'Zuerst mit der Museumsbahn zum oberen Ende.' },
      { q: 'Im ältesten Haus soll man …', o: ['nicht fotografieren.', 'leise sprechen.', 'vorsichtig mit dem Kopf sein.'], a: 2, why: 'Die Türen sind sehr niedrig.' },
      { q: 'Das Mittagessen …', o: ['kostet extra.', 'ist im Preis enthalten.', 'gibt es im ältesten Haus.'], a: 0, why: 'Es ist im Gruppenpreis nicht enthalten.' },
      { q: 'Was können die Besucher am Nachmittag machen?', o: ['Im Museum übernachten.', 'Beim Backen helfen.', 'Einen Kochkurs buchen.'], a: 1, why: 'Wer möchte, darf beim Brotbacken mitmachen.' },
    ],
  },
  chat: {
    context: 'Sie sind in der Straßenbahn und hören, wie sich zwei frühere Kursteilnehmer über das Lernen unterhalten.',
    audio: 'Teresa: Hallo Malik! Du hier? Fährst du auch jeden Tag diese Strecke? Malik: Seit zwei Monaten, ja. Ich habe eine neue Stelle in der Stadt, in einer Autowerkstatt. Teresa: Glückwunsch! Und wie läuft es mit Deutsch? Machst du noch den Kurs? Malik: Leider nicht mehr. Die Kurszeiten passen nicht zu meinen Arbeitszeiten. Ich lerne jetzt allein, hier in der Straßenbahn, mit Hörbüchern. Teresa: Und, funktioniert das? Malik: Beim Verstehen schon. Am Anfang habe ich nur die Hälfte verstanden, jetzt fast alles. Aber Sprechen übe ich so natürlich nicht. Teresa: Das kenne ich. Ich habe deshalb eine Tandempartnerin gefunden, eine Österreicherin, die Spanisch lernen will. Wir treffen uns einmal pro Woche. Malik: Klingt gut. Wo hast du sie gefunden? Teresa: Über eine Internetseite der Uni. Das ist kostenlos, und man muss nicht studieren, um mitzumachen. Malik: Super, das schaue ich mir an. Ich spreche Arabisch und Französisch, vielleicht sucht das jemand. Teresa: Bestimmt! Ach, und im Mai mache ich übrigens die B1-Prüfung. Malik: Echt? Ich wollte auch, aber ich habe die Anmeldung verpasst. Jetzt muss ich bis Oktober warten. Teresa: Dann hast du mehr Zeit zum Üben. Oh, ich muss hier aussteigen. Bis bald!',
    items: [
      { q: 'Malik arbeitet seit Kurzem in der Stadt.', ok: true, why: 'Seit zwei Monaten hat er eine neue Stelle in einer Autowerkstatt.' },
      { q: 'Malik besucht weiterhin einen Deutschkurs.', ok: false, why: 'Die Kurszeiten passen nicht zu seinen Arbeitszeiten.' },
      { q: 'Malik versteht die Hörbücher noch immer nur zur Hälfte.', ok: false, why: 'Am Anfang die Hälfte, jetzt fast alles.' },
      { q: 'Teresas Tandempartnerin möchte Deutsch lernen.', ok: false, why: 'Sie ist Österreicherin und will Spanisch lernen.' },
      { q: 'Bei dem Angebot der Uni dürfen auch Leute mitmachen, die nicht studieren.', ok: true, why: '„… man muss nicht studieren, um mitzumachen.“' },
      { q: 'Malik macht im Mai auch die B1-Prüfung.', ok: false, why: 'Er muss bis Oktober warten.' },
      { q: 'Malik konnte sich nicht mehr rechtzeitig für die Prüfung anmelden.', ok: true, why: '„… ich habe die Anmeldung verpasst.“' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Bildung heute“ diskutiert mit der Deutschlehrerin Monika Gruber und dem App-Entwickler Daniel Steiner zum Thema „Können Apps den Sprachkurs ersetzen?“.',
    example: { q: 'Viele Erwachsene haben schon mit einer App eine Sprache gelernt.', who: 0 },
    speakers: ['Moderator', 'Frau Gruber', 'Herr Steiner'],
    audio: 'Moderator: Guten Abend und willkommen zu „Bildung heute“. Fast jeder dritte Erwachsene in Österreich hat schon einmal mit einer App eine Sprache gelernt. Unsere Frage heute: Können Apps den Sprachkurs ersetzen? Bei mir sind Frau Gruber, die seit zwanzig Jahren Deutsch als Fremdsprache unterrichtet, und Herr Steiner, der selbst eine Lern-App entwickelt hat. Herr Steiner, was können Apps besser als ein Kurs? Herr Steiner: Sie sind immer dabei. Man kann im Bus lernen, in der Mittagspause oder abends im Bett. Und die App merkt sich, welche Wörter man oft vergisst, und zeigt genau diese öfter. Das kann kein Lehrer für zwanzig Leute gleichzeitig. Frau Gruber: Das stimmt, beim Wortschatz sind Apps eine gute Hilfe. Aber eine Sprache besteht nicht nur aus Wörtern. Im Kurs muss man spontan reagieren, wenn jemand etwas Unerwartetes sagt. Das lernt man mit keiner App. Moderator: Viele Hörer haben uns geschrieben, dass sie mit einer App nach ein paar Wochen aufgehört haben. Herr Steiner: Das ist leider ein bekanntes Problem. Deshalb arbeiten wir mit kleinen Belohnungen und Erinnerungen. Aber ich gebe zu: Am Ende braucht man trotzdem Disziplin. Frau Gruber: Im Kurs hilft die Gruppe. Wenn die anderen auf einen warten, bleibt man eher dabei. Moderator: Und die Kosten? Ein Kurs ist ja deutlich teurer. Frau Gruber: Das ist richtig, und deshalb sollten Gemeinden mehr günstige Kurse anbieten, gerade für Menschen, die neu im Land sind. Herr Steiner: Ich glaube, die beste Lösung ist eine Mischung: im Kurs sprechen, mit der App wiederholen. Moderator: Ein schönes Schlusswort. Vielen Dank Ihnen beiden.',
    items: [
      { q: 'Mit einer App kann man an verschiedenen Orten lernen.', who: 2 },
      { q: 'Das Programm zeigt schwierige Wörter von selbst häufiger.', who: 2 },
      { q: 'Im Unterricht lernt man, schnell auf Überraschendes zu antworten.', who: 1 },
      { q: 'Viele Zuhörer haben nach kurzer Zeit mit dem Lernen am Handy aufgehört.', who: 0 },
      { q: 'Auch mit Hilfen der App braucht man einen starken Willen.', who: 2 },
      { q: 'Andere Kursteilnehmer helfen einem, nicht aufzuhören.', who: 1 },
      { q: 'Ein Kurs kostet mehr als eine App.', who: 0 },
      { q: 'Gemeinden sollten mehr billige Kurse für Menschen aus dem Ausland anbieten.', who: 1 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben letzte Woche Ihre Deutschprüfung bestanden. Ihr Freund Paul hat Ihnen beim Lernen geholfen. Schreiben Sie Paul eine E-Mail.',
      points: ['Beschreiben Sie: Wie war die Prüfung?', 'Begründen Sie: Was hat Ihnen beim Lernen am meisten geholfen?', 'Machen Sie einen Vorschlag, wie Sie zusammen feiern.'],
      words: 80,
      model: 'Lieber Paul,\n\nich habe tolle Neuigkeiten: Ich habe die B1-Prüfung bestanden! Das Lesen war ziemlich schwer, aber beim Sprechen war ich ganz ruhig. Am meisten haben mir unsere Gespräche am Samstag geholfen. Du hast mich immer korrigiert, und so habe ich keine Angst mehr vor Fehlern. Vielen Dank dafür! Ich möchte das gern mit dir feiern. Hast du nächsten Freitag Zeit? Ich lade dich in das neue italienische Restaurant am Bahnhof ein.\n\nLiebe Grüße\nKerem',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Lernen mit dem Handy“ gehört. Im Online-Gästebuch der Sendung schreibt Sandra: „Mit Apps lernt man nur Wörter, aber keine Sprache. Ich halte nichts davon.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Sandras Meinung.', 'Nennen Sie Vorteile oder Nachteile von Lern-Apps.', 'Geben Sie ein Beispiel aus Ihrer Erfahrung.'],
      words: 80,
      model: 'Hallo Sandra,\n\nich gebe dir teilweise recht. Mit einer App allein lernt man nicht, frei zu sprechen. Trotzdem finde ich Apps sehr nützlich. Man kann überall üben, zum Beispiel im Bus oder in der Mittagspause, und die App wiederholt die Wörter, die man vergessen hat. Ich habe so in einem halben Jahr viele neue Wörter gelernt. Zum Sprechen gehe ich aber jede Woche ins Sprachcafé. Ich glaube, die Mischung aus beidem ist am besten.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihr Kursleiter, Herr Hofer, hat Sie zu einem Einstufungstest eingeladen. Zu dem Termin können Sie nicht kommen. Schreiben Sie Herrn Hofer eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Bitten Sie um einen neuen Termin.'],
      words: 40,
      model: 'Sehr geehrter Herr Hofer,\n\nvielen Dank für die Einladung zum Einstufungstest. Leider kann ich am Montag nicht kommen, weil ich an diesem Tag Frühdienst im Hotel habe. Wäre auch ein Termin am Nachmittag möglich?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Eine Kollegin aus Ihrem Deutschkurs hat ihre Prüfung bestanden und zieht in eine andere Stadt. Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine kleine Überraschung für sie organisieren.',
    points: ['Was machen?', 'Wann und wo?', 'Wer kommt mit?', 'Welches Geschenk?', 'Wer organisiert was?'],
    topics: ['Können Apps einen Sprachkurs ersetzen?', 'Sollte man im Urlaub einen Sprachkurs machen?'],
    partner: 'Ich spreche über die Frage, ob man im Urlaub einen Sprachkurs machen sollte. Letzten Sommer habe ich zwei Wochen in Malta einen Englischkurs besucht, vormittags Unterricht und nachmittags Strand. In Kolumbien, meinem Heimatland, machen das vor allem junge Leute. Ein Vorteil ist, dass man die Sprache sofort im Alltag benutzt. Ein Nachteil ist der hohe Preis. Ich finde, wer es sich leisten kann, sollte es einmal ausprobieren. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wie lernen Sie selbst am liebsten neue Wörter?“',
    model: 'Ich spreche heute über die Frage, ob Apps einen Sprachkurs ersetzen können. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich lerne jeden Tag zehn Minuten mit einer App im Zug. In der Ukraine, wo ich herkomme, lernen viele junge Leute so Englisch. Ein Vorteil ist, dass man überall lernen kann. Ein Nachteil ist, dass man mit einer App kaum spricht. Deshalb glaube ich nicht, dass Apps einen Kurs ersetzen können. Vielen Dank.',
    alternativeModel: 'Mein Thema ist, ob man im Urlaub einen Sprachkurs machen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Ich habe noch nie einen Kurs im Urlaub gemacht, aber eine Freundin war in Wien und war begeistert. In Indien, wo ich herkomme, ist so etwas eher selten, weil es teuer ist. Ein Vorteil ist, dass man viel spricht. Ein Nachteil ist, dass man weniger Erholung hat. Ich finde es eine gute Idee für ein paar Tage. Danke.',
  },
});
