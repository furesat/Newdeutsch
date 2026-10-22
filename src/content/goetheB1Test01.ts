import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 1 (fictional people and places; format only from the Goethe B1 model). */
export const B1_TEST_01 = buildB1({
  number: 1,
  title: 'Arbeiten von zu Hause',
  photo: { cell: 0, alt: 'Eine Frau arbeitet zu Hause am Laptop' },
  blog: {
    text: `SelinsAlltag.at – zwischen Küchentisch und Büro

Dienstag, 14. Mai

Als meine Abteilung vor zwei Jahren nach Hause geschickt wurde, habe ich mich zuerst gefreut. Kein Wecker mehr um halb sechs, keine volle Straßenbahn. Nach ein paar Wochen merkte ich aber, dass mir etwas fehlte: die kurzen Gespräche in der Kaffeeküche. Dort erfährt man oft Dinge, die in keiner E-Mail stehen.

Mein Arbeitsplatz war am Anfang der Küchentisch. Das ging nicht lange gut, denn nach einem Monat tat mir der Rücken weh. Mein Chef hat mir dann erlaubt, meinen Bürostuhl aus der Firma mit nach Hause zu nehmen. Einen zweiten Bildschirm habe ich mir selbst gekauft – das war die beste Ausgabe des Jahres.

Am schwierigsten war für mich der Feierabend. Weil der Laptop immer auf dem Tisch stand, habe ich abends „nur kurz“ noch Nachrichten gelesen, und aus fünf Minuten wurde oft eine Stunde. Heute klappe ich ihn um 17 Uhr zu und stelle ihn in den Schrank. Meine Mitbewohnerin lacht darüber, aber es hilft.

Inzwischen bin ich nur noch montags und freitags zu Hause. Von Dienstag bis Donnerstag fahre ich ins Büro, weil wir an diesen Tagen unsere Teambesprechungen haben. Ehrlich gesagt freue ich mich mittlerweile auf diese Tage. Ob das so bleibt, entscheidet die Geschäftsleitung im Herbst. Bis dahin genieße ich die Mischung.

Bis bald, eure Selin`,
    example: { q: 'Selins Abteilung arbeitet seit zwei Jahren auch von zu Hause aus.', a: 'Richtig' },
    items: [
      { q: 'Am Anfang fand Selin die Arbeit zu Hause angenehm.', ok: true, why: '„… habe ich mich zuerst gefreut. Kein Wecker mehr um halb sechs …“' },
      { q: 'Selin vermisste den lockeren Austausch mit den Kollegen.', ok: true, why: '„… dass mir etwas fehlte: die kurzen Gespräche in der Kaffeeküche.“' },
      { q: 'Die Firma hat Selin einen zusätzlichen Bildschirm geschenkt.', ok: false, why: 'Den Bürostuhl durfte sie mitnehmen; den Bildschirm hat sie selbst gekauft.' },
      { q: 'Es fiel Selin schwer, abends mit der Arbeit aufzuhören.', ok: true, why: '„Am schwierigsten war für mich der Feierabend.“' },
      { q: 'Selins Team bespricht sich nur noch per Video.', ok: false, why: 'Die Teambesprechungen sind von Dienstag bis Donnerstag im Büro.' },
      { q: 'Es ist schon entschieden, wie Selin ab Herbst arbeitet.', ok: false, why: 'Die Geschäftsleitung entscheidet erst im Herbst.' },
    ],
  },
  articles: [
    {
      text: `Arbeiten, wo andere Urlaub machen

In Altenmarkt stand das alte Postgebäude jahrelang leer. Seit März ist dort wieder Leben: Die Gemeinde hat im Erdgeschoss ein Gemeinschaftsbüro eingerichtet. Zwölf Schreibtische, schnelles Internet und eine kleine Küche können Menschen mieten, die nicht jeden Tag in die Stadt pendeln wollen.

„In den letzten Jahren sind viele junge Familien weggezogen, weil es hier keine Büroarbeit gibt“, erklärt Bürgermeisterin Gerda Holzer. „Wir wollen zeigen, dass man auch von hier aus für eine Firma in Salzburg oder Wien arbeiten kann.“ Ein fester Platz kostet 120 Euro im Monat; wer nur einzelne Tage braucht, zahlt 12 Euro pro Tag. Wer in Altenmarkt gemeldet ist, bekommt im ersten Jahr ein Drittel Rabatt.

Nicht alle sind begeistert. Einige Gemeinderäte finden das Projekt zu teuer, weil das Gebäude zuerst renoviert werden musste. Die Bürgermeisterin antwortet, dass das Land den größten Teil der Renovierung bezahlt hat. Nach den ersten Monaten sind acht der zwölf Plätze fest vermietet. Unter den Mietern ist auch ein Grafiker aus Deutschland, der eigentlich nur zum Skifahren gekommen war – und geblieben ist.

aus einer österreichischen Regionalzeitung`,
      example: { q: 'Das Gemeinschaftsbüro befindet sich …', a: 'in einem früheren Postamt.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['Urlaub mit Arbeit in den Bergen.', 'einen Ort, an dem man auf dem Land im Büro arbeiten kann.', 'die Wiedereröffnung einer Post.'], a: 1, why: 'Die Gemeinde vermietet Schreibtische, damit Menschen nicht in die Stadt pendeln müssen und junge Familien bleiben.' },
        { q: 'Wer zahlt weniger?', o: ['Wer das Büro nur an einzelnen Tagen nutzt.', 'Wer länger als ein Jahr einen Platz mietet.', 'Wer seinen Wohnsitz in Altenmarkt hat.'], a: 2, why: '„Wer in Altenmarkt gemeldet ist, bekommt im ersten Jahr ein Drittel Rabatt.“' },
        { q: 'Die Kritik einiger Gemeinderäte betrifft …', o: ['die Kosten für den Umbau des Hauses.', 'die geringe Zahl der Mieter.', 'den Mieter aus Deutschland.'], a: 0, why: 'Sie finden das Projekt zu teuer, weil das Gebäude renoviert werden musste.' },
      ],
    },
    {
      text: `Wenn das Wohnzimmer zum Büro wird

Seit immer mehr Menschen zu Hause arbeiten, bekommen Hausverwaltungen neue Arten von Beschwerden. „Früher ging es fast immer um laute Partys am Wochenende“, sagt Markus Brandl, der in Graz rund 400 Wohnungen verwaltet. „Heute rufen Mieter an, weil der Nachbar den ganzen Tag laut telefoniert oder weil jemand genau während einer Videokonferenz die Bohrmaschine einschaltet.“

Rechtlich ist die Lage meistens einfach: Wer in seiner Wohnung am Computer arbeitet, braucht dafür normalerweise keine Erlaubnis. Anders ist es, wenn regelmäßig Kunden in die Wohnung kommen, zum Beispiel zu einer Fußpflegerin oder einem Steuerberater. Dann sollte man vorher mit der Hausverwaltung sprechen.

Brandl empfiehlt, Konflikte zuerst persönlich zu klären. In einem seiner Häuser haben die Bewohner gemeinsam eine Liste an die Haustür gehängt: Wer Handwerker bestellt, trägt den Termin dort ein. „Das kostet nichts und verhindert viel Ärger“, sagt er. Erst wenn ein Gespräch nicht hilft, sollte man sich schriftlich an die Verwaltung wenden.

aus einer Grazer Wochenzeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['das Arbeiten in der Wohnung zu neuem Streit im Haus führen kann.', 'Hausverwaltungen das Homeoffice verbieten wollen.', 'Handwerker in Graz zu wenig Aufträge haben.'], a: 0, why: 'Hausverwaltungen bekommen neue Arten von Beschwerden, seit viele zu Hause arbeiten.' },
        { q: 'Mit der Hausverwaltung sprechen sollte man, wenn …', o: ['man zu Hause am Laptop arbeitet.', 'man Möbel für ein Arbeitszimmer kauft.', 'oft Kunden zu einem in die Wohnung kommen.'], a: 2, why: '„Anders ist es, wenn regelmäßig Kunden in die Wohnung kommen …“' },
        { q: 'Was rät Herr Brandl?', o: ['Erst miteinander reden und Termine für Lärm bekannt machen.', 'Sofort einen Brief an die Verwaltung schicken.', 'Handwerker nur am Wochenende bestellen.'], a: 0, why: 'Konflikte persönlich klären; Handwerkertermine auf einer Liste an der Haustür.' },
      ],
    },
  ],
  ads: {
    context: 'Mehrere Ihrer Kolleginnen und Kollegen arbeiten seit Kurzem oft von zu Hause und suchen passende Angebote.',
    example: { q: 'Sevgi möchte vor der Arbeit zusammen mit anderen joggen gehen.', a: 8 },
    ads: [
      'Rückenfit im Büroalltag\nKurs im Gesundheitszentrum Süd, dienstags 18:30–19:30. Übungen für alle, die viel sitzen. Keine Vorkenntnisse nötig. 8 Termine, 64 €.\nwww.gesundheitszentrum-sued.at',
      'Möbelbörse Süd\nGebrauchte Büromöbel aus Firmenauflösungen: Schreibtische, Stühle, Regale zu kleinen Preisen. Lieferung gegen Aufpreis. Geöffnet Do–Sa.\nTel. 0732 44 18 20',
      'Laptop-Sprechstunde\nEhrenamtliche helfen bei Problemen mit Programmen, Handy und WLAN. Jeden Mittwoch 15–17 Uhr in der Stadtbibliothek. Kostenlos, ohne Anmeldung.\nwww.stadtbibliothek-linz.at/hilfe',
      'Spielgruppe Zwergenland\nBetreuung für Kinder von 2 bis 5 Jahren, stundenweise buchbar, Mo–Fr 8–13 Uhr. Bitte spätestens am Vortag anmelden.\nzwergenland@kinderwelt.at',
      'Englisch für Videokonferenzen\nOnline-Abendkurs auf Niveau B1. Sie üben Präsentieren und Diskutieren in Gruppen mit höchstens sechs Personen.\nwww.sprachraum-online.at',
      'Ruhige Arbeitsplätze zu mieten\nEinzelbüros mit eigener Tür, monatlich kündbar. Drucker und Besprechungsraum inklusive. Zwei Minuten vom Hauptbahnhof.\nwww.werkbank-buero.at',
      'Steuerberatung für Angestellte\nWir helfen bei der Arbeitnehmerveranlagung und erklären, was Sie für Ihr Homeoffice absetzen können. Termine nach Vereinbarung.\nTel. 0662 87 33 01',
      'Mittagstisch zum Mitnehmen\nTäglich zwei warme Gerichte, eines davon vegetarisch. Bestellung bis 10 Uhr, Abholung ab 11:30 Uhr.\nwww.kuechenfenster.at',
      'Lauftreff für Berufstätige\nMontags und donnerstags um 7 Uhr im Stadtpark. Jedes Tempo willkommen. Treffpunkt beim Musikpavillon.\nlauftreff@sportunion-linz.at',
      'Schallschutz für Ihr Zuhause\nWir beraten Sie zu Vorhängen, Teppichen und Wandplatten gegen Lärm. Der erste Besuch mit Messung ist kostenlos.\nwww.ruhe-zuhause.at',
    ],
    situations: [
      { q: 'Herr Wagner bekommt vom langen Sitzen Schmerzen und möchte nach der Arbeit etwas dagegen tun.', a: 0, why: 'a) Rückenfit: Übungen für Menschen, die viel sitzen, am Abend.' },
      { q: 'Maja sucht für ihr Arbeitszimmer einen günstigen Schreibtisch; er muss nicht neu sein.', a: 1, why: 'b) Möbelbörse: gebrauchte Schreibtische zu kleinen Preisen.' },
      { q: 'Bei Herrn Hofer zu Hause geht das Internet nicht. Er ist Rentner und möchte für Hilfe nichts bezahlen.', a: 2, why: 'c) Laptop-Sprechstunde: kostenlose Hilfe bei WLAN-Problemen.' },
      { q: 'Leyla sucht für ihre Kinder, sieben und neun Jahre alt, eine Betreuung am Nachmittag.', a: null, why: 'd) betreut nur Kinder bis 5 Jahre und nur vormittags. Keine Anzeige passt.' },
      { q: 'Paul möchte wissen, welche Kosten für seinen Arbeitsplatz in der Wohnung er bei der Steuer angeben darf.', a: 6, why: 'g) Steuerberatung: was man für das Homeoffice absetzen kann.' },
      { q: 'In Svenjas Wohnung ist es tagsüber zu laut. Sie will deshalb an einem anderen Ort arbeiten.', a: 5, why: 'f) Einzelbüros zu mieten. j) hilft gegen Lärm in der Wohnung, aber Svenja will woanders arbeiten.' },
      { q: 'Frau Novak hat keine Zeit zum Kochen und möchte mittags ein warmes Essen ohne Fleisch abholen.', a: 7, why: 'h) Mittagstisch mit vegetarischem Gericht zum Mitnehmen.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über Firmen, in denen Angestellte nur noch von zu Hause arbeiten.',
    question: 'Ist die Person dafür, dass Angestellte ganz von zu Hause arbeiten dürfen?',
    example: { name: 'Thomas, 45, Wels', yes: true, text: 'Ich arbeite im Kundenservice und sitze seit einem Jahr nur noch an meinem Schreibtisch zu Hause. Meine Kunden merken keinen Unterschied, und ich bin viel entspannter. Jede Firma, in der das geht, sollte es allen Mitarbeitern erlauben.' },
    people: [
      { name: 'Bettina, 38, Linz', yes: true, why: 'Sie spart Fahrzeit, arbeitet konzentrierter und will freie Wahl für alle mit guten Ergebnissen.', text: 'Ich habe zwei kleine Kinder und spare jeden Tag eine Stunde Fahrzeit. Diese Stunde gehört jetzt meiner Familie. Meine Arbeit ist dadurch nicht schlechter geworden, im Gegenteil: Zu Hause kann ich mich viel besser konzentrieren. Wer gute Ergebnisse bringt, sollte selbst wählen dürfen, wo er arbeitet.' },
      { name: 'Kurt, 61, Steyr', yes: false, why: 'Ein oder zwei Tage sind für ihn in Ordnung, dauerhaft nicht.', text: 'Ich leite seit zwanzig Jahren ein Team. Neue Kolleginnen und Kollegen lernen am meisten, wenn sie neben erfahrenen Leuten sitzen und einfach zuhören. Am Bildschirm fragt niemand nach, weil man nicht stören will. Ein oder zwei Tage zu Hause sind in Ordnung, aber auf Dauer? Das schadet am Ende allen.' },
      { name: 'Aylin, 29, Wien', yes: true, why: 'Sie ist dafür, mit klaren Regeln zur Erreichbarkeit.', text: 'Viele glauben, dass man zu Hause weniger arbeitet. Bei mir ist es umgekehrt. Trotzdem finde ich, dass jeder diese Möglichkeit bekommen sollte – allerdings mit klaren Regeln, wann man erreichbar sein muss und wann nicht.' },
      { name: 'Dominik, 24, Graz', yes: false, why: 'Er hat keinen Platz zu Hause und will seinen Arbeitsplatz im Büro behalten.', text: 'In meiner kleinen Wohnung gibt es keinen Platz für einen Schreibtisch, und so geht es vielen jungen Leuten. Wenn Firmen ihre Büros verkleinern, sind am Ende wir die Verlierer. Ich möchte, dass mein Arbeitsplatz im Büro bleibt.' },
      { name: 'Renate, 52, Villach', yes: false, why: 'Sie findet es ungerecht gegenüber Berufen, in denen das nicht geht.', text: 'Ich arbeite in einer Bäckerei und könnte nie von zu Hause arbeiten. Wenn Büroangestellte jetzt auch noch diesen Vorteil bekommen, wird der Unterschied zwischen den Berufen noch größer. Das finde ich nicht gerecht.' },
      { name: 'Jan, 33, Salzburg', yes: true, why: 'Weniger Autos im Stau – Firmen sollen es großzügig anbieten.', text: 'In unserer Stadt steht man jeden Morgen im Stau. Jeder Mensch, der zu Hause bleibt, ist ein Auto weniger auf der Straße. Schon deshalb sollten Firmen diese Möglichkeit großzügig anbieten.' },
      { name: 'Mirela, 41, Innsbruck', yes: true, why: 'Sie war skeptisch, möchte aber nicht zurück und findet, jede Firma sollte es versuchen.', text: 'Am Anfang war ich skeptisch, weil ich allein lebe und Angst hatte, einsam zu werden. Inzwischen treffe ich mich mittags mit Nachbarn, die auch zu Hause arbeiten. Ich würde nicht mehr zurückwollen, und jede Firma sollte es wenigstens ausprobieren.' },
    ],
  },
  rules: {
    context: 'Sie haben in einem Gemeinschaftsbüro einen Arbeitsplatz gemietet und lesen die Nutzungsbedingungen.',
    text: `Nutzungsbedingungen – Gemeinschaftsbüro „Werkbank“

1. Zugang
Alle Mieterinnen und Mieter erhalten eine Chipkarte. Sie öffnet die Eingangstür täglich von 6 bis 22 Uhr. Eine verlorene Karte muss sofort gemeldet werden; für eine neue Karte berechnen wir 25 Euro.

2. Telefonieren
Im offenen Arbeitsbereich bitten wir um Ruhe. Längere Telefonate und Videokonferenzen führen Sie bitte in einer der beiden Telefonkabinen. Diese können für höchstens eine Stunde am Stück reserviert werden.

3. Gäste
Sie dürfen Besucherinnen und Besucher mitbringen, wenn Sie sie vorher am Empfang anmelden. Gäste dürfen den Besprechungsraum nutzen, aber nicht allein im Haus bleiben.

4. Küche
Kaffee und Tee sind im Mietpreis enthalten. Bitte stellen Sie benutztes Geschirr in die Spülmaschine. Lebensmittel im Kühlschrank müssen mit Namen und Datum beschriftet sein; alles ohne Beschriftung wird am Freitag entsorgt.`,
    items: [
      { q: 'Was passiert, wenn man seine Karte verliert?', o: ['Man bekommt gratis eine neue Karte.', 'Man muss für den Ersatz bezahlen.', 'Man kann nur noch bis 22 Uhr hinein.'], a: 1, why: '„… für eine neue Karte berechnen wir 25 Euro.“' },
      { q: 'Wo führt man ein langes Videogespräch mit einem Kunden?', o: ['Im offenen Bereich, wenn es gerade leise ist.', 'Im Besprechungsraum mit den Gästen.', 'In einer Kabine, die man für maximal 60 Minuten bucht.'], a: 2, why: 'Videokonferenzen in der Telefonkabine, höchstens eine Stunde am Stück.' },
      { q: 'Besuch …', o: ['muss vorher beim Empfang angekündigt werden.', 'darf den Besprechungsraum nicht betreten.', 'kann im Haus warten, bis man zurückkommt.'], a: 0, why: '„… wenn Sie sie vorher am Empfang anmelden.“ Gäste dürfen nicht allein bleiben.' },
      { q: 'Was gilt für den Kühlschrank?', o: ['Getränke daraus kosten extra.', 'Er wird jeden Freitag ganz geleert.', 'Eigene Lebensmittel brauchen einen Zettel mit Namen und Datum.'], a: 2, why: 'Nur unbeschriftete Lebensmittel werden am Freitag entsorgt.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Frau Petrović, hier ist die Praxis Doktor Weber. Sie haben morgen um neun Uhr einen Termin zur Blutabnahme. Leider ist unser Labor morgen früh geschlossen, weil ein Gerät repariert wird. Wir können Ihnen Donnerstag um halb acht oder Freitag um zehn anbieten. Bitte kommen Sie wie immer nüchtern, also ohne Frühstück. Rufen Sie uns bitte bis heute Abend zurück, damit wir den Termin eintragen können. Danke und auf Wiederhören.',
      tf: { q: 'Frau Petrović kann morgen wie geplant zur Blutabnahme kommen.', ok: false, why: 'Das Labor ist morgen früh geschlossen; der Termin muss verschoben werden.' },
      mc: { q: 'Was soll Frau Petrović vor dem neuen Termin beachten?', o: ['Sie soll an dem Morgen nichts essen.', 'Sie soll ihre Versicherungskarte mitbringen.', 'Sie soll eine halbe Stunde früher kommen.'], a: 0, why: '„Bitte kommen Sie wie immer nüchtern, also ohne Frühstück.“' },
    },
    {
      audio: 'Und nun die Verkehrsmeldungen. Auf der A1 zwischen Salzburg und Linz staut es sich nach einem Unfall auf rund acht Kilometern. Die Polizei rät, bei Mondsee abzufahren und über die Bundesstraße auszuweichen. In Linz ist außerdem die Nibelungenbrücke wegen Bauarbeiten noch bis Sonntag nur einspurig befahrbar. Wer heute in die Innenstadt möchte, fährt besser mit der Straßenbahn.',
      tf: { q: 'Auf der Autobahn gibt es nach einem Unfall einen langen Stau.', ok: true, why: '„… staut es sich nach einem Unfall auf rund acht Kilometern.“' },
      mc: { q: 'Was wird für Fahrten in die Linzer Innenstadt empfohlen?', o: ['Über die Nibelungenbrücke fahren.', 'Öffentliche Verkehrsmittel nehmen.', 'Bis Sonntag zu Hause bleiben.'], a: 1, why: '„… fährt besser mit der Straßenbahn.“' },
    },
    {
      audio: 'Liebe Fahrgäste, wegen einer Signalstörung fährt der Regionalzug nach Wels heute nicht von Gleis 3, sondern von Gleis 7 ab. Die Abfahrt verzögert sich um etwa fünfzehn Minuten. Reisende mit Anschluss an den Bus nach Gmunden: Der Bus wartet auf diesen Zug. Wir bitten um Ihr Verständnis.',
      tf: { q: 'Der Zug nach Wels fährt pünktlich ab.', ok: false, why: 'Die Abfahrt verzögert sich um etwa fünfzehn Minuten.' },
      mc: { q: 'Was erfahren Reisende nach Gmunden?', o: ['Sie müssen einen späteren Bus nehmen.', 'Sie sollen zu Gleis 3 gehen.', 'Ihr Bus fährt erst, wenn der Zug da ist.'], a: 2, why: '„Der Bus wartet auf diesen Zug.“' },
    },
    {
      audio: 'Hallo Tarek, hier ist Jana. Du, wegen Samstag: Das Grillen im Park fällt leider ins Wasser, es soll den ganzen Tag regnen. Wir feiern stattdessen bei mir in der Wohnung. Bring bitte nichts zu essen mit, Paul kocht für alle. Aber wenn du magst, nimm deine Gitarre mit. Wir fangen um sieben an. Bis dann!',
      tf: { q: 'Wegen des Wetters wird drinnen gefeiert.', ok: true, why: 'Es soll regnen; sie feiern in Janas Wohnung.' },
      mc: { q: 'Was soll Tarek mitbringen?', o: ['Fleisch und Würstchen.', 'Getränke für alle.', 'Ein Instrument, wenn er Lust hat.'], a: 2, why: '„… wenn du magst, nimm deine Gitarre mit.“' },
    },
    {
      audio: 'Eine Information für alle Mitarbeiterinnen und Mitarbeiter: Am Freitag wird in unserem Gebäude das Computernetz erneuert. Von 12 bis 16 Uhr gibt es deshalb kein Internet und keinen Zugang zu den Servern. Wer kann, arbeitet an diesem Nachmittag bitte von zu Hause. Wer im Haus bleiben muss, lädt wichtige Dateien am besten schon am Donnerstag auf den Laptop. Die Kantine ist normal geöffnet.',
      tf: { q: 'Am Freitagnachmittag kann man im Gebäude nicht online arbeiten.', ok: true, why: 'Von 12 bis 16 Uhr gibt es kein Internet.' },
      mc: { q: 'Was sollen Mitarbeiter tun, die am Freitag im Büro sind?', o: ['Die nötigen Unterlagen vorher speichern.', 'Mittags in der Kantine essen.', 'Um 12 Uhr nach Hause gehen.'], a: 0, why: 'Wichtige Dateien schon am Donnerstag auf den Laptop laden.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch die Alte Spinnerei teil, ein früheres Fabrikgebäude.',
    audio: 'Guten Morgen und herzlich willkommen in der Alten Spinnerei! Mein Name ist Claudia Rainer, und ich führe Sie heute etwa eine Stunde durch das Gebäude. Hier wurde bis 1985 Garn produziert. Heute arbeiten in den alten Hallen über sechzig kleine Firmen, von Architekturbüros bis zu einer Kaffeerösterei. Wir beginnen gleich hier im Erdgeschoss mit der Ausstellung über die Geschichte der Fabrik. Danach fahren wir mit dem Lift in den dritten Stock. Dort sehen Sie, wie aus einer Produktionshalle ein Großraumbüro geworden ist. Bitte sprechen Sie dort leise, denn die Leute arbeiten ganz normal. Fotografieren ist in den Büros leider nicht erlaubt. Auf der Dachterrasse dürfen Sie aber so viele Bilder machen, wie Sie wollen – sie ist unsere letzte Station. Zum Schluss lädt Sie die Rösterei im Hof zu einer Tasse Kaffee ein; die ist im Preis der Führung schon enthalten. Ihre Jacken und Taschen können Sie in der Garderobe neben dem Eingang lassen. Die ist allerdings nicht bewacht, nehmen Sie Wertsachen also bitte mit. So, wenn es keine Fragen gibt, gehen wir los.',
    items: [
      { q: 'Wofür wird das Gebäude heute genutzt?', o: ['Dort wird weiter Garn hergestellt.', 'Viele verschiedene Firmen haben dort ihre Räume.', 'Es ist nur noch ein Museum.'], a: 1, why: 'Heute arbeiten dort über sechzig kleine Firmen.' },
      { q: 'Womit beginnt die Führung?', o: ['Mit einer Ausstellung über die Vergangenheit des Hauses.', 'Mit einem Besuch im Großraumbüro.', 'Mit einem Kaffee im Hof.'], a: 0, why: 'Zuerst die Ausstellung über die Geschichte der Fabrik im Erdgeschoss.' },
      { q: 'Was sollen die Besucher im dritten Stock beachten?', o: ['Sie sollen die Treppe nehmen.', 'Sie sollen dort nur Fragen stellen.', 'Sie sollen die Menschen bei der Arbeit nicht stören.'], a: 2, why: '„Bitte sprechen Sie dort leise, denn die Leute arbeiten ganz normal.“' },
      { q: 'Wo darf man fotografieren?', o: ['Nur in der Ausstellung.', 'Überall im Gebäude.', 'Oben auf dem Dach.'], a: 2, why: 'In den Büros nicht, auf der Dachterrasse schon.' },
      { q: 'Was gilt für die Garderobe?', o: ['Niemand passt dort auf die Sachen auf.', 'Sie kostet extra.', 'Man muss dort alle Taschen abgeben.'], a: 0, why: '„Die ist allerdings nicht bewacht …“' },
    ],
  },
  chat: {
    context: 'Sie sind an einer Bushaltestelle und hören, wie sich eine Frau und ein Mann über ihre Arbeit unterhalten.',
    audio: 'Sabine: Hey, Murat! Lange nicht gesehen. Wie geht es dir im neuen Job? Murat: Danke, ganz gut. Ich bin jetzt seit drei Monaten bei der Versicherung. Am Anfang war ich jeden Tag im Büro, weil ich alles lernen musste. Jetzt darf ich zwei Tage pro Woche von zu Hause arbeiten. Sabine: Super, das wolltest du doch immer. Murat: Ja, schon. Aber weißt du, was komisch ist? Zu Hause bin ich viel früher müde. Ich glaube, ich bewege mich da zu wenig. Im Büro gehe ich wenigstens in die Kantine und die Treppen rauf und runter. Sabine: Das kenne ich. Ich gehe deshalb in der Mittagspause immer eine Runde um den Block, ohne Handy. Murat: Gute Idee. Und du? Bist du noch im Krankenhaus? Sabine: Ja, aber nicht mehr auf der Station. Ich arbeite jetzt vormittags in der Verwaltung, und nachmittags mache ich eine Weiterbildung zur Praxisanleiterin. Murat: Klingt anstrengend. Sabine: Geht so. Die Kurse laufen online, das ist praktisch. Nur die Prüfung im Juni muss ich in Innsbruck machen. Murat: Dann drücke ich dir die Daumen. Sag mal, hast du am Samstag Zeit? Mein Bruder hat Geburtstag, und ich brauche Hilfe beim Kuchenbacken. Sabine: Samstag arbeite ich leider, aber am Sonntag könnte ich kommen. Murat: Da ist die Feier schon vorbei. Egal, dann kaufe ich eben einen. Oh, da kommt mein Bus. Ciao!',
    items: [
      { q: 'Murat hat vor Kurzem eine neue Stelle angefangen.', ok: true, why: 'Er ist seit drei Monaten bei der Versicherung.' },
      { q: 'Murat arbeitet inzwischen jeden Tag zu Hause.', ok: false, why: 'Er darf zwei Tage pro Woche zu Hause arbeiten.' },
      { q: 'Murat meint, dass er im Homeoffice zu wenig Bewegung hat.', ok: true, why: '„Ich glaube, ich bewege mich da zu wenig.“' },
      { q: 'Sabine pflegt weiterhin Patienten auf einer Station.', ok: false, why: 'Sie arbeitet jetzt in der Verwaltung.' },
      { q: 'Einen Teil ihrer Weiterbildung macht Sabine im Internet.', ok: true, why: 'Die Kurse laufen online; nur die Prüfung ist in Innsbruck.' },
      { q: 'Sabine kann Murat am Samstag beim Backen helfen.', ok: false, why: 'Sie arbeitet am Samstag.' },
      { q: 'Murat will den Kuchen jetzt doch selbst backen.', ok: false, why: '„… dann kaufe ich eben einen.“' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Thema am Abend“ diskutiert mit Gabriele Huber vom Verein „Arbeit fair“ und dem Tischler Branko Ilić zum Thema „Soll es ein Recht auf Homeoffice geben?“.',
    example: { q: 'In manchen Berufen kann man gar nicht zu Hause arbeiten.', who: 2 },
    speakers: ['Moderatorin', 'Frau Huber', 'Herr Ilić'],
    audio: 'Moderatorin: Willkommen zu „Thema am Abend“. Heute fragen wir: Soll es ein Recht auf Homeoffice geben? Bei mir im Studio sind Frau Huber vom Verein „Arbeit fair“ und Herr Ilić, der eine Tischlerei mit fünfzehn Angestellten führt. Frau Huber, warum fordern Sie so ein Recht? Frau Huber: Weil es im Moment vom Glück abhängt. In manchen Firmen darf man, in anderen nicht, obwohl die Arbeit genau gleich ist. Das kann man niemandem erklären. Wir wollen nicht, dass alle zu Hause arbeiten müssen. Wir wollen, dass man fragen darf und eine Begründung bekommt, wenn es nicht geht. Moderatorin: Herr Ilić, Sie schütteln den Kopf. Herr Ilić: In meiner Werkstatt kann niemand Tische von zu Hause bauen, das ist klar. Aber ich habe zwei Leute im Büro. Wenn die daheim bleiben, muss ich die Gespräche mit den Kunden selbst führen. Für einen kleinen Betrieb bedeutet so ein Gesetz einfach zu viel Bürokratie. Moderatorin: Es gibt Studien, nach denen Menschen zu Hause sogar mehr arbeiten. Wäre das nicht auch für Sie ein Vorteil? Herr Ilić: Vielleicht in großen Firmen. Bei uns zählt der direkte Kontakt mehr als ein paar Minuten zusätzlich am Computer. Frau Huber: Genau da liegt das Problem, finde ich. Viele arbeiten zu Hause mehr, weil sie nicht abschalten können. Deshalb gehört zum Recht auf Homeoffice auch das Recht, abends nicht ans Telefon zu gehen. Moderatorin: Eine Hörerin schreibt uns, dass sie ohne Homeoffice ihre Mutter nicht pflegen könnte. Wäre eine Regel nur für solche Fälle ein Kompromiss? Herr Ilić: Damit könnte ich leben. Wenn jemand Angehörige pflegt, finden wir bei uns immer eine Lösung, auch ohne Gesetz. Frau Huber: Das reicht mir nicht. Warum soll man erst seine privaten Gründe erzählen müssen? Moderatorin: Leider ist unsere Zeit um. Vielen Dank Ihnen beiden.',
    items: [
      { q: 'Ob man zu Hause arbeiten darf, hängt heute vom Arbeitgeber ab.', who: 1 },
      { q: 'Für kleine Betriebe wäre eine neue Regel zu kompliziert.', who: 2 },
      { q: 'Laut Untersuchungen arbeiten manche Menschen daheim länger.', who: 0 },
      { q: 'Persönliche Gespräche mit Kunden sind wichtiger als zusätzliche Arbeitszeit.', who: 2 },
      { q: 'Nach Feierabend sollte niemand erreichbar sein müssen.', who: 1 },
      { q: 'Homeoffice nur für Menschen, die Familienmitglieder pflegen, könnte ein Mittelweg sein.', who: 0 },
      { q: 'Für Mitarbeiter, die Angehörige pflegen, gibt es im eigenen Betrieb schon Lösungen.', who: 2 },
      { q: 'Niemand sollte private Gründe nennen müssen, um zu Hause zu arbeiten.', who: 1 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie arbeiten seit Kurzem zwei Tage pro Woche von zu Hause. Ihr Freund Daniel möchte das auch ausprobieren und fragt nach Ihren Erfahrungen. Schreiben Sie Daniel eine E-Mail.',
      points: ['Beschreiben Sie: Wie sieht ein Arbeitstag zu Hause bei Ihnen aus?', 'Begründen Sie: Was gefällt Ihnen, was nicht?', 'Machen Sie einen Vorschlag: Was sollte Daniel beachten?'],
      words: 80,
      model: 'Lieber Daniel,\n\ndanke für deine Nachricht! Seit einem Monat arbeite ich dienstags und donnerstags zu Hause. Ich fange um acht an und mache mittags eine kurze Pause im Park. Mir gefällt, dass ich nicht mehr im Stau stehe und mich besser konzentrieren kann. Was mir fehlt, sind die Gespräche mit meinen Kollegen. Mein Tipp: Richte dir einen festen Arbeitsplatz ein und hör immer zur gleichen Zeit auf. Sonst arbeitest du bis in die Nacht.\n\nViele Grüße\nHakan',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Recht auf Homeoffice“ gehört. Im Online-Gästebuch der Sendung schreibt Lena: „Wer zu Hause arbeitet, verliert den Kontakt zu den Kollegen. Ich bin dagegen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Lenas Meinung.', 'Nennen Sie Vorteile oder Nachteile.', 'Geben Sie ein Beispiel aus Ihrem Alltag.'],
      words: 80,
      model: 'Liebe Lena,\n\nich verstehe deine Sorge, aber ich sehe das anders. Natürlich ist der Kontakt zu den Kollegen wichtig. Man muss aber nicht jeden Tag im Büro sitzen, um ein gutes Team zu sein. In meiner Firma arbeiten wir drei Tage im Büro und zwei Tage zu Hause. An den Bürotagen haben wir unsere Besprechungen und essen oft zusammen. Zu Hause kann ich dafür ruhig an meinen Texten arbeiten. Ich finde, die Mischung ist die beste Lösung.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihre Teamleiterin, Frau Schneider, hat Sie zu einem Workshop „Gesund im Homeoffice“ am Donnerstag eingeladen. Sie können nicht teilnehmen. Schreiben Sie Frau Schneider eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund und fragen Sie nach den Unterlagen.'],
      words: 40,
      model: 'Sehr geehrte Frau Schneider,\n\nvielen Dank für die Einladung zum Workshop. Leider kann ich am Donnerstag nicht teilnehmen, weil ich an diesem Tag einen Termin beim Facharzt habe. Könnten Sie mir bitte die Unterlagen schicken?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ein Kollege aus Ihrem Team geht in Rente. Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine kleine Abschiedsfeier organisieren.',
    points: ['Wann und wo feiern?', 'Wen einladen?', 'Essen und Getränke?', 'Geschenk?', 'Wer übernimmt welche Aufgabe?'],
    topics: ['Sollten alle Firmen Homeoffice anbieten?', 'Ist die Vier-Tage-Woche eine gute Idee?'],
    partner: 'Ich spreche über die Frage, ob alle Firmen eine Vier-Tage-Woche einführen sollten. In meiner Firma haben wir das letztes Jahr ein halbes Jahr lang ausprobiert. Ich hatte jeden Freitag frei und war am Montag viel erholter. In der Türkei, meinem Heimatland, gibt es das bisher kaum. Ein Vorteil ist, dass man mehr Zeit für die Familie hat. Ein Nachteil ist, dass die anderen Tage länger und anstrengender werden. Ich finde, man sollte es ausprobieren, aber nicht in jedem Beruf ist es möglich. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was machen Sie selbst gegen Stress bei der Arbeit?“',
    model: 'Ich spreche heute über die Frage, ob alle Firmen Homeoffice anbieten sollten. Zuerst erzähle ich von meiner eigenen Erfahrung, dann von der Situation in meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich arbeite seit einem Jahr zwei Tage pro Woche zu Hause. In Syrien, wo ich herkomme, war das früher kaum bekannt. Ein Vorteil ist, dass man keine Zeit im Verkehr verliert. Ein Nachteil ist, dass man weniger mit den Kollegen spricht. Ich finde, Firmen sollten es anbieten, wenn die Arbeit es erlaubt. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Vier-Tage-Woche. Zuerst berichte ich, was ich selbst darüber weiß, dann erzähle ich von meinem Heimatland, und zum Schluss sage ich meine Meinung. Eine Freundin von mir arbeitet seit einem Jahr nur noch vier Tage, aber dafür länger. Sie sagt, sie ist am Wochenende viel erholter. In Polen, meinem Heimatland, diskutiert man gerade darüber. Ein Vorteil ist mehr Freizeit, ein Nachteil sind die langen Arbeitstage. In Krankenhäusern oder Geschäften ist es außerdem schwer umzusetzen. Ich finde die Idee gut, aber man sollte selbst wählen dürfen. Danke.',
  },
});
