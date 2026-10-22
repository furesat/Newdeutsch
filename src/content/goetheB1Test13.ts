import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 13 (topic and blog idea from Codex's case 13; fictional people and places). */
export const B1_TEST_13 = buildB1({
  number: 13,
  title: 'Erste Hilfe im Alltag',
  photo: { cell: 12, alt: 'Teilnehmer üben Erste Hilfe an einer Puppe' },
  blog: {
    text: `DenizErzählt.de – Alltag in Hannover

Montag, 18. November

Letzten Monat ist im Bus vor mir ein älterer Mann plötzlich zusammengebrochen. Ich stand da und wusste nicht, was ich tun sollte. Zum Glück war eine junge Frau schneller: Sie kniete sich sofort neben ihn und prüfte, ob er atmet. Mich bat sie, den Notruf zu wählen. Das habe ich gemacht, und ich war froh, dass ich wenigstens eine Aufgabe hatte.

Der Mann kam ins Krankenhaus, und ich habe später erfahren, dass es ihm wieder gut geht. Aber mich hat der Tag nicht losgelassen. Meinen letzten Erste-Hilfe-Kurs hatte ich vor zwölf Jahren für den Führerschein gemacht, und ich hatte fast alles vergessen.

Also habe ich mich beim Roten Kreuz für einen Auffrischungskurs angemeldet. Eine alte Bescheinigung musste ich nicht vorzeigen, man konnte einfach mitmachen. Wir haben an einer Puppe geübt, wie man das Herz drückt, und gelernt, wie man einen Menschen in die stabile Seitenlage bringt. Der Kursleiter hat immer wieder gesagt: Zuerst auf die eigene Sicherheit achten! Wer auf einer Straße hilft, muss zuerst an den Verkehr denken.

Am meisten hat mich überrascht, wie wenig man falsch machen kann. Das Schlimmste ist, gar nichts zu tun. In meinem Fußballverein habe ich davon erzählt, und jetzt planen wir im Frühling einen Übungsabend für alle Mitglieder.

Euer Deniz`,
    example: { q: 'Deniz war in einem Bus, als ein Mann zusammenbrach.', a: 'Richtig' },
    items: [
      { q: 'Deniz hat dem Mann zuerst selbst geholfen.', ok: false, why: 'Eine junge Frau war schneller; er hat nur den Notruf gewählt.' },
      { q: 'Deniz hat Hilfe am Telefon gerufen.', ok: true, why: 'Er hat den Notruf gewählt.' },
      { q: 'Deniz hatte noch nie einen Kurs in Erster Hilfe gemacht.', ok: false, why: 'Er hatte vor zwölf Jahren einen Kurs für den Führerschein gemacht.' },
      { q: 'Für den neuen Kurs brauchte Deniz kein Dokument von früher.', ok: true, why: 'Eine alte Bescheinigung musste er nicht vorzeigen.' },
      { q: 'Der Kursleiter sagte mehrmals, dass man an die eigene Sicherheit denken soll.', ok: true, why: '„Zuerst auf die eigene Sicherheit achten!“' },
      { q: 'Im Verein soll es bald ein Training für Erste Hilfe geben.', ok: true, why: 'Im Frühling ist ein Übungsabend geplant.' },
    ],
  },
  articles: [
    {
      text: `Leben retten lernen – schon in der Schule

An allen weiterführenden Schulen im Landkreis Hameln-Pyrmont lernen Jugendliche ab der siebten Klasse seit diesem Jahr einmal im Jahr, wie man bei einem Herzstillstand hilft. Zwei Unterrichtsstunden pro Schuljahr sind dafür vorgesehen. Lehrkräfte, die dafür eine Weiterbildung gemacht haben, üben mit den Schülerinnen und Schülern an Puppen.

Die Idee kommt aus Skandinavien. Dort lernen Kinder das schon seit vielen Jahren, und dort helfen auch deutlich mehr Menschen auf der Straße, wenn jemand zusammenbricht. „Jugendliche haben weniger Angst als Erwachsene“, sagt Notarzt Dr. Peter Hansen, der das Projekt begleitet. „Sie tragen das Wissen außerdem in ihre Familien.“

Nicht alle Schulen sind begeistert. Einige Schulleiter klagen, dass es nicht genug ausgebildete Lehrkräfte gibt. Der Landkreis hat deshalb angekündigt, in den nächsten zwei Jahren 300 Lehrerinnen und Lehrer kostenlos zu schulen.

aus einer niedersächsischen Zeitung`,
      example: { q: 'Die Jugendlichen üben …', a: 'an Puppen.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Beruf für Lehrer.', 'Unterricht in Erster Hilfe für Jugendliche.', 'einen Austausch mit Schulen in Skandinavien.'], a: 1, why: 'Jugendliche lernen in der Schule, bei einem Herzstillstand zu helfen.' },
        { q: 'Was sagt Dr. Hansen über Jugendliche?', o: ['Sie geben ihr Wissen zu Hause weiter.', 'Sie haben mehr Angst als Erwachsene.', 'Sie sollten erst ab 18 helfen.'], a: 0, why: 'Sie tragen das Wissen in ihre Familien.' },
        { q: 'Was ist das Problem an manchen Schulen?', o: ['Die Puppen sind zu teuer.', 'Die Schüler haben keine Zeit.', 'Es fehlen Lehrkräfte mit der passenden Ausbildung.'], a: 2, why: 'Es gibt nicht genug ausgebildete Lehrkräfte.' },
      ],
    },
    {
      text: `Wenn das Handy zum Lebensretter wird

In der Region Celle gibt es seit einem Jahr eine besondere App: Wenn jemand den Notruf wählt, weil ein Mensch nicht mehr atmet, alarmiert die Leitstelle nicht nur den Rettungswagen, sondern auch freiwillige Helfer in der Nähe. Sie bekommen eine Nachricht aufs Handy und können oft schon vor dem Rettungsdienst am Ort sein.

Mitmachen dürfen nur Menschen mit einer medizinischen Ausbildung, zum Beispiel Pflegekräfte, Feuerwehrleute oder Ärztinnen. Im ersten Jahr haben sich über 400 Helfer registriert. In rund 80 Fällen waren sie schneller als der Rettungswagen, im Durchschnitt um vier Minuten.

„Bei einem Herzstillstand zählt jede Minute“, erklärt der Leiter der Rettungsleitstelle, Jan Petersen. Ein Problem gibt es aber noch: Auf dem Land wohnen weniger Helfer, und dort sind die Wege für den Rettungswagen gleichzeitig am längsten. Die Region sucht deshalb besonders in den Dörfern neue Freiwillige.

aus einer deutschen Tageszeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Helfer in der Nähe per Handy zu Notfällen gerufen werden.', 'Rettungswagen schneller fahren dürfen.', 'man den Notruf jetzt mit einer App wählt.'], a: 0, why: 'Die Leitstelle alarmiert auch freiwillige Helfer in der Nähe.' },
        { q: 'Wer darf bei der App mitmachen?', o: ['Jeder, der ein Handy hat.', 'Nur Menschen mit einer Ausbildung im medizinischen Bereich.', 'Nur Ärzte.'], a: 1, why: 'Pflegekräfte, Feuerwehrleute oder Ärztinnen.' },
        { q: 'Wo werden besonders Helfer gesucht?', o: ['In der Stadt Celle.', 'In Krankenhäusern.', 'In Orten auf dem Land.'], a: 2, why: 'Besonders in den Dörfern.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen möchten etwas für ihre Gesundheit und Sicherheit tun.',
    example: { q: 'Herr Albers möchte lernen, wie man auf glatter Straße sicher Auto fährt.', a: 9 },
    ads: [
      'Erste Hilfe für Eltern\nNotfälle bei Babys und Kleinkindern: Was tun bei Fieber, Stürzen oder Verschlucken? Samstag 9–16 Uhr.\nwww.familienbildung-hannover.de',
      'Selbstverteidigung für Frauen\nIn sechs Terminen lernen Sie, sich in gefährlichen Situationen zu wehren. Montags 19 Uhr.\nwww.sportverein-linden.de',
      'Rückenschule\nÜbungen gegen Rückenschmerzen, auch für Anfänger. Die Krankenkasse zahlt oft einen Teil.\nTel. 0511 33 20 41',
      'Nichtraucher in 6 Wochen\nGruppenkurs mit einer Ärztin. Mittwochs 18 Uhr im Gesundheitszentrum.\nwww.rauchfrei-hannover.de',
      'Ausbildung zum Brandschutzhelfer\nFür Betriebe: In einem halben Tag lernen Ihre Mitarbeiter, Feuerlöscher richtig zu benutzen.\nwww.brandschutz-nord.de',
      'Schwimmkurs für Erwachsene\nSie haben nie schwimmen gelernt? Kleine Gruppen, warmes Wasser, viel Geduld. Freitags 20 Uhr.\nwww.baeder-hannover.de',
      'Erste-Hilfe-Grundkurs\nFür Führerschein und Beruf: Samstag 8–16 Uhr. Bescheinigung inklusive.\nwww.drk-hannover.de',
      'Weniger Stress im Alltag\nWochenendseminar: Techniken für mehr Ruhe im Alltag und im Beruf.\nwww.vhs-hannover.de',
      'Blutspende\nJeden ersten Dienstag im Monat im Rathaus. Bitte Ausweis mitbringen.\nwww.blutspende-nord.de',
      'Fahrsicherheitstraining\nBremsen auf glatter Straße, Ausweichen bei Hindernissen: ein Tag auf dem Übungsplatz.\nTel. 0511 66 71 05',
    ],
    situations: [
      { q: 'Herr Möller sucht einen Kurs, in dem er lernt, einem verletzten Hund zu helfen.', a: null, why: 'Keine Anzeige bietet Erste Hilfe für Tiere an.' },
      { q: 'Frau Yilmaz hat ein kleines Kind und möchte wissen, was sie bei Unfällen zu Hause tun kann.', a: 0, why: 'a) Erste Hilfe für Eltern von Babys und Kleinkindern.' },
      { q: 'Tim braucht für den Führerschein einen Nachweis über einen Erste-Hilfe-Kurs.', a: 6, why: 'g) Grundkurs mit Bescheinigung.' },
      { q: 'Svenja möchte endlich mit dem Rauchen aufhören und sucht Unterstützung.', a: 3, why: 'd) Nichtraucherkurs.' },
      { q: 'Eine Firma möchte, dass einige Mitarbeiter lernen, was man bei einem Feuer tut.', a: 4, why: 'e) Brandschutzhelfer für Betriebe.' },
      { q: 'Herr Becker hat oft Schmerzen im Rücken und möchte etwas dagegen tun.', a: 2, why: 'c) Rückenschule.' },
      { q: 'Lena ist 30 und kann nicht schwimmen. Sie möchte es endlich lernen.', a: 5, why: 'f) Schwimmkurs für Erwachsene.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über den Vorschlag, dass alle Erwachsenen alle fünf Jahre einen Erste-Hilfe-Kurs machen müssen.',
    question: 'Ist die Person für einen Pflichtkurs?',
    example: { name: 'Gisela, 63, Celle', yes: true, text: 'Mein Mann hatte einen Herzinfarkt, und ein Nachbar hat ihm das Leben gerettet, weil er gerade einen Kurs gemacht hatte. Ich bin unbedingt dafür.' },
    people: [
      { name: 'Torsten, 45, Hannover', yes: false, why: 'Freiwillige Angebote reichen ihm.', text: 'Ich finde Erste Hilfe wichtig, aber eine Pflicht? Wer soll das kontrollieren? Und wer bezahlt die Kurse für alle Menschen? Freiwillige Angebote reichen.' },
      { name: 'Merve, 27, Hildesheim', yes: true, why: 'Mehr Menschen würden überleben.', text: 'Als Krankenschwester sehe ich, wie viel ein paar Minuten bedeuten. Wenn mehr Menschen helfen könnten, würden mehr überleben. Eine Pflicht wäre ein großer Fortschritt.' },
      { name: 'Wolfgang, 71, Peine', yes: false, why: 'Für ältere Menschen sollte es keine Pflicht geben.', text: 'In meinem Alter kann ich mich nicht mehr auf den Boden knien. Was soll ich dann in so einem Kurs? Für ältere Menschen sollte es keine Pflicht geben.' },
      { name: 'Lisa, 34, Hannover', yes: true, why: 'Sie ist froh über jeden, der helfen kann.', text: 'Ich habe zwei kleine Kinder. Man weiß nie, wann etwas passiert. Ich bin froh über jeden Menschen, der weiß, was zu tun ist.' },
      { name: 'Kai, 22, Wolfsburg', yes: false, why: 'Besser in der Schule unterrichten als eine Pflicht.', text: 'Viele Leute würden den Kurs nur machen, weil sie müssen, und alles sofort wieder vergessen. Besser wäre es, Erste Hilfe in den Schulen gut zu unterrichten.' },
      { name: 'Andrea, 49, Celle', yes: true, why: 'Grundsätzlich ist sie dafür, nur seltener.', text: 'Ein Kurs alle fünf Jahre ist vielleicht zu viel. Aber alle zehn Jahre einen kurzen Auffrischungskurs fände ich richtig. Grundsätzlich bin ich also dafür.' },
      { name: 'Murat, 38, Hannover', yes: true, why: 'Er hat erlebt, dass niemand geholfen hat.', text: 'Ich habe einmal erlebt, wie zehn Leute um einen Verletzten herumstanden und niemand etwas getan hat. Das darf nicht mehr passieren. Deshalb sollte jeder einen Kurs machen müssen.' },
    ],
  },
  rules: {
    context: 'Sie haben sich für einen Erste-Hilfe-Kurs angemeldet und lesen die Teilnahmebedingungen.',
    text: `Erste-Hilfe-Kurs – Teilnahmebedingungen

Anmeldung und Bezahlung
Die Kursgebühr von 45 Euro bezahlen Sie bitte bis eine Woche vor Kursbeginn per Überweisung. Für Studierende und Arbeitssuchende kostet der Kurs 30 Euro; bitte zeigen Sie am Kurstag einen Nachweis.

Absage
Wenn Sie bis drei Tage vor dem Kurs absagen, bekommen Sie das Geld vollständig zurück. Bei einer späteren Absage behalten wir 15 Euro ein. Sie können aber auch eine andere Person schicken.

Kurstag
Bitte kommen Sie in bequemer Kleidung, da wir viele Übungen auf dem Boden machen. Getränke sind kostenlos, für das Mittagessen sorgen Sie bitte selbst.

Bescheinigung
Die Bescheinigung erhalten Sie am Ende des Kurses, wenn Sie den ganzen Tag teilgenommen haben. Wer früher gehen muss, bekommt keine Bescheinigung.`,
    items: [
      { q: 'Wer bezahlt weniger?', o: ['Alle, die sich früh anmelden.', 'Studierende, die einen Nachweis zeigen.', 'Wer bar bezahlt.'], a: 1, why: 'Studierende und Arbeitssuchende zahlen 30 Euro.' },
      { q: 'Was passiert, wenn man zwei Tage vor dem Kurs absagt?', o: ['Man bekommt nichts zurück.', 'Man bekommt alles zurück.', 'Man bekommt einen Teil zurück.'], a: 2, why: 'Bei einer späteren Absage behält man 15 Euro ein.' },
      { q: 'Was soll man zum Kurs mitbringen?', o: ['Etwas zum Essen.', 'Getränke.', 'Eine Decke.'], a: 0, why: 'Für das Mittagessen sorgt man selbst.' },
      { q: 'Eine Bescheinigung bekommt man nur, wenn man …', o: ['eine Prüfung besteht.', 'bis zum Ende bleibt.', 'pünktlich bezahlt.'], a: 1, why: 'Nur wer den ganzen Tag teilgenommen hat.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Herr Aksoy, hier ist das Rote Kreuz Hannover. Ihr Erste-Hilfe-Kurs am Samstag findet leider nicht in unserer Geschäftsstelle statt, sondern in der Grundschule in der Lindener Straße, Raum 4. Der Grund: In unseren Räumen wird gerade renoviert. Die Uhrzeit bleibt gleich, von 8 bis 16 Uhr. Parkplätze gibt es auf dem Schulhof.',
      tf: { q: 'Der Kurs findet an einem anderen Ort statt.', ok: true, why: 'In der Grundschule statt in der Geschäftsstelle.' },
      mc: { q: 'Was ändert sich nicht?', o: ['Die Zeit.', 'Der Raum.', 'Der Ort.'], a: 0, why: 'Die Uhrzeit bleibt gleich.' },
    },
    {
      audio: 'Und nun ein Hinweis der Polizei: Wegen eines Unfalls ist die Autobahn A2 zwischen Hannover-Ost und Lehrte in Richtung Berlin gesperrt. Ein Rettungshubschrauber ist im Einsatz. Die Polizei bittet alle Autofahrer, eine Rettungsgasse zu bilden und die Gegend weiträumig zu umfahren. Die Sperrung dauert voraussichtlich bis 18 Uhr.',
      tf: { q: 'Die Autobahn ist in beide Richtungen gesperrt.', ok: false, why: 'Nur in Richtung Berlin.' },
      mc: { q: 'Was sollen Autofahrer tun?', o: ['Langsam an der Unfallstelle vorbeifahren.', 'Einen anderen Weg nehmen.', 'Bis 18 Uhr warten.'], a: 1, why: 'Die Gegend weiträumig umfahren.' },
    },
    {
      audio: 'Achtung, eine Durchsage für alle Badegäste: Wegen eines medizinischen Notfalls wird das große Becken für etwa 20 Minuten geschlossen. Bitte verlassen Sie das Wasser und folgen Sie den Anweisungen der Bademeister. Das Kinderbecken und die Sauna sind weiter geöffnet. Wir danken für Ihr Verständnis.',
      tf: { q: 'Alle Bereiche des Schwimmbads werden geschlossen.', ok: false, why: 'Nur das große Becken.' },
      mc: { q: 'Was können die Gäste weiter benutzen?', o: ['Das große Becken.', 'Nur den Ausgang.', 'Das Becken für Kinder.'], a: 2, why: 'Das Kinderbecken und die Sauna sind offen.' },
    },
    {
      audio: 'Hi Deniz, hier ist Ole vom Fußballverein. Super Idee mit dem Erste-Hilfe-Abend! Ich habe mit dem Vorstand gesprochen: Der Verein bezahlt den Trainer vom Roten Kreuz. Wir müssen nur einen Termin finden. Wie wäre es mit dem 15. März? Das ist ein Freitag, da ist kein Training. Gib mir bis Ende der Woche Bescheid.',
      tf: { q: 'Die Mitglieder müssen den Trainer selbst bezahlen.', ok: false, why: 'Der Verein bezahlt ihn.' },
      mc: { q: 'Warum schlägt Ole den 15. März vor?', o: ['Weil dann kein Training ist.', 'Weil der Vorstand dann Zeit hat.', 'Weil der Trainer nur dann kann.'], a: 0, why: 'An diesem Freitag ist kein Training.' },
    },
    {
      audio: 'Und jetzt der Gesundheitstipp für die heißen Tage: Trinken Sie mindestens zwei Liter Wasser am Tag, auch wenn Sie keinen Durst haben. Ältere Menschen merken oft nicht, dass sie zu wenig getrunken haben. Bleiben Sie in der Mittagszeit möglichst im Schatten. Und lassen Sie Kinder und Tiere nie im Auto, auch nicht für ein paar Minuten.',
      tf: { q: 'Sie hören Tipps für das Verhalten bei großer Hitze.', ok: true, why: 'Gesundheitstipp für die heißen Tage.' },
      mc: { q: 'Was wird über ältere Menschen gesagt?', o: ['Sie sollen nicht nach draußen gehen.', 'Sie bemerken oft nicht, dass ihnen Wasser fehlt.', 'Sie brauchen weniger Wasser.'], a: 1, why: 'Sie merken oft nicht, dass sie zu wenig getrunken haben.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einem Tag der offenen Tür bei der Feuerwehr teil.',
    audio: 'Hallo und herzlich willkommen bei der Feuerwache Süd! Ich bin Björn Tesch und arbeite seit fünfzehn Jahren als Feuerwehrmann. Heute zeige ich Ihnen, wie unser Alltag aussieht. Wir beginnen in der Fahrzeughalle. Hier stehen unsere vier großen Löschfahrzeuge und ein Rettungswagen. Wenn ein Alarm kommt, müssen wir innerhalb von einer Minute losfahren können. Die Kinder dürfen sich gleich in das kleinere Fahrzeug setzen, aber bitte nichts anfassen, was rot markiert ist. Danach gehen wir in den ersten Stock. Dort ist unser Aufenthaltsraum, wo wir essen und schlafen, denn eine Schicht dauert 24 Stunden. Um 15 Uhr zeigen wir draußen auf dem Hof, wie man ein brennendes Auto löscht. Bitte bleiben Sie dabei hinter der gelben Linie. Und zum Schluss: Am Stand neben dem Eingang können Erwachsene einen kurzen Erste-Hilfe-Test machen. Wer mitmacht, bekommt einen kleinen Feuerlöscher für die Küche geschenkt.',
    items: [
      { q: 'Was steht in der Fahrzeughalle?', o: ['Nur Rettungswagen.', 'Mehrere Fahrzeuge zum Löschen und ein Rettungswagen.', 'Ein Hubschrauber.'], a: 1, why: 'Vier Löschfahrzeuge und ein Rettungswagen.' },
      { q: 'Was dürfen die Kinder?', o: ['In einem Fahrzeug sitzen.', 'Die rot markierte Technik benutzen.', 'Die Sirene einschalten.'], a: 0, why: 'Sie dürfen sich in das kleinere Fahrzeug setzen.' },
      { q: 'Wie lange arbeiten die Feuerwehrleute am Stück?', o: ['Acht Stunden.', 'Zwölf Stunden.', 'Einen ganzen Tag und eine Nacht.'], a: 2, why: 'Eine Schicht dauert 24 Stunden.' },
      { q: 'Was sollen die Besucher beachten, wenn das Auto gelöscht wird?', o: ['Fotos ohne Blitz machen.', 'Leise sein.', 'Hinter einer Linie stehen.'], a: 2, why: 'Hinter der gelben Linie bleiben.' },
      { q: 'Was bekommen Erwachsene, die den Test machen?', o: ['Ein Geschenk für die Küche.', 'Eine Bescheinigung.', 'Einen Rabatt für einen Kurs.'], a: 0, why: 'Einen kleinen Feuerlöscher für die Küche.' },
    ],
  },
  chat: {
    context: 'Sie sind im Wartezimmer einer Arztpraxis und hören, wie sich zwei Patienten unterhalten.',
    audio: 'Frau Brandt: Entschuldigung, ist hier noch frei? Herr Yıldız: Ja, bitte. Was ist denn mit Ihrer Hand passiert? Frau Brandt: Ach, ich habe mich gestern beim Kochen geschnitten. Es hat ziemlich geblutet. Herr Yıldız: Oje. Haben Sie das selbst verbunden? Frau Brandt: Ja, ich hatte zum Glück einen Verbandskasten in der Küche. Den hat mir meine Tochter letztes Jahr geschenkt. Ich habe zuerst gelacht, aber jetzt bin ich ihr dankbar. Herr Yıldız: Das ist gut. Ich habe so etwas nur im Auto. Frau Brandt: Und Sie? Warum sind Sie hier? Herr Yıldız: Nur zur Kontrolle. Letzte Woche bin ich beim Joggen umgeknickt. Der Fuß war ganz dick. Frau Brandt: Haben Sie ihn gekühlt? Herr Yıldız: Ja, sofort, mit gefrorenen Erbsen. Das hat mir meine Nachbarin geraten. Sie ist Krankenschwester. Frau Brandt: Gute Nachbarin! Ich glaube, ich sollte mal wieder einen Erste-Hilfe-Kurs machen. Mein letzter ist dreißig Jahre her. Herr Yıldız: Mein Verein bietet im Frühling einen Abend an. Der ist auch für Leute offen, die nicht Mitglied sind. Frau Brandt: Wirklich? Schreiben Sie mir den Termin auf? Herr Yıldız: Gern. Ach, ich glaube, Sie werden aufgerufen.',
    items: [
      { q: 'Frau Brandt hat sich bei der Arbeit verletzt.', ok: false, why: 'Sie hat sich beim Kochen geschnitten.' },
      { q: 'Frau Brandt hat sich zu Hause selbst geholfen.', ok: true, why: 'Sie hat sie mit dem Verbandskasten selbst verbunden.' },
      { q: 'Frau Brandt fand das Geschenk ihrer Tochter zuerst nicht nötig.', ok: true, why: 'Sie hat zuerst darüber gelacht.' },
      { q: 'Herr Yıldız hat einen Verbandskasten in der Küche.', ok: false, why: 'Er hat so etwas nur im Auto.' },
      { q: 'Herr Yıldız hat seinen Fuß beim Sport verletzt.', ok: true, why: 'Beim Joggen.' },
      { q: 'Ein Arzt hat Herrn Yıldız geraten, den Fuß zu kühlen.', ok: false, why: 'Das hat ihm seine Nachbarin geraten.' },
      { q: 'Auch Leute, die nicht im Verein sind, können zum Kursabend kommen.', ok: true, why: 'Der Abend ist auch für Nicht-Mitglieder offen.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Gesundheit aktuell“ diskutiert mit dem Notarzt Dr. Peter Hansen und der Lehrerin Claudia Wenzel zum Thema „Warum helfen so wenige Menschen bei Notfällen?“.',
    example: { q: 'In Deutschland helfen bei Notfällen weniger Menschen als in anderen Ländern.', who: 0 },
    speakers: ['Moderatorin', 'Herr Hansen', 'Frau Wenzel'],
    audio: 'Moderatorin: Willkommen bei „Gesundheit aktuell“. Wenn auf der Straße jemand zusammenbricht, helfen in Deutschland nur etwa vier von zehn Menschen, bevor der Rettungsdienst kommt. In anderen Ländern sind es deutlich mehr. Warum ist das so? Bei mir sind Herr Doktor Hansen, Notarzt, und Frau Wenzel, Lehrerin an einer Gesamtschule. Herr Hansen, was ist der Grund? Herr Hansen: Der wichtigste Grund ist Angst. Viele Menschen glauben, sie könnten etwas falsch machen und dem Verletzten schaden. Dabei ist das Schlimmste, gar nichts zu tun. Frau Wenzel: Das erlebe ich auch bei Erwachsenen. Bei meinen Schülern ist es anders. Seit wir jedes Jahr üben, sind sie viel mutiger. Ein Schüler hat letztes Jahr sogar seiner Oma geholfen. Moderatorin: Ein Hörer hat uns geschrieben, dass er Angst hat, vor Gericht zu landen, wenn bei der Hilfe etwas passiert. Herr Hansen: Diese Angst höre ich oft, aber sie ist unbegründet. Wer mit gutem Willen hilft, muss keine Strafe fürchten. Bestraft werden kann man eher, wenn man nicht hilft. Frau Wenzel: Das wissen viele nicht. Ich finde, das sollte man in den Kursen viel deutlicher sagen. Moderatorin: Was könnte noch helfen? Herr Hansen: Mehr Defibrillatoren an öffentlichen Orten, zum Beispiel in Bahnhöfen und Supermärkten. Die Geräte erklären sich selbst, man muss nur den Anweisungen folgen. Frau Wenzel: Und die Kurse müssten kürzer und billiger sein. Viele Leute haben keine Zeit für einen ganzen Samstag. Moderatorin: Vielen Dank Ihnen beiden. Auf unserer Internetseite finden Sie eine Liste mit Kursen in Ihrer Nähe.',
    items: [
      { q: 'Viele Menschen helfen nicht, weil sie Angst vor Fehlern haben.', who: 1 },
      { q: 'Durch regelmäßiges Üben haben junge Leute mehr Mut.', who: 2 },
      { q: 'Ein Zuhörer fürchtet rechtliche Probleme, wenn er hilft.', who: 0 },
      { q: 'Wer nicht hilft, bekommt eher Ärger als jemand, der hilft.', who: 1 },
      { q: 'In Kursen sollte man besser über die rechtliche Lage informieren.', who: 2 },
      { q: 'In Bahnhöfen und Geschäften sollte es mehr Geräte für Notfälle geben.', who: 1 },
      { q: 'Kurse sollten weniger Zeit kosten.', who: 2 },
      { q: 'Im Internet gibt es Informationen zu Kursen in der Umgebung.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben am Wochenende einen Erste-Hilfe-Kurs gemacht. Ihre Freundin Carla überlegt, auch einen Kurs zu machen. Schreiben Sie Carla eine E-Mail.',
      points: ['Beschreiben Sie: Was haben Sie im Kurs gemacht?', 'Begründen Sie: Was war für Sie am wichtigsten?', 'Machen Sie einen Vorschlag.'],
      words: 80,
      model: 'Liebe Carla,\n\nam Samstag habe ich endlich einen Erste-Hilfe-Kurs beim Roten Kreuz gemacht. Wir haben an Puppen geübt, wie man bei einem Herzstillstand hilft, und wie man jemanden in die stabile Seitenlage bringt. Am wichtigsten war für mich, dass man fast nichts falsch machen kann. Nur gar nichts zu tun ist falsch. Jetzt habe ich keine Angst mehr. Im nächsten Monat gibt es noch einen Kurs. Melde dich doch an, dann bekommst du sogar eine Bescheinigung für den Führerschein.\n\nViele Grüße\nYusuf',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Fernsehen eine Sendung zum Thema „Hilfe im Notfall“ gesehen. Im Online-Gästebuch der Sendung schreibt Bernd: „Bei einem Unfall helfe ich nicht. Ich habe Angst, etwas falsch zu machen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Bernds Meinung.', 'Nennen Sie Gründe, warum man helfen sollte.', 'Geben Sie ein Beispiel.'],
      words: 80,
      model: 'Hallo Bernd,\n\nich kann deine Angst verstehen. Aber wenn niemand hilft, kann ein Mensch sterben. Schon den Notruf zu wählen ist eine wichtige Hilfe. Außerdem bekommt man keine Strafe, wenn man mit gutem Willen hilft. Letztes Jahr ist eine ältere Frau vor meinem Haus gestürzt. Ich habe den Rettungsdienst gerufen und bei ihr gewartet, bis er kam. Sie hat sich später bei mir bedankt. Ich empfehle dir einen Erste-Hilfe-Kurs. Dann fühlst du dich sicherer.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Der Kursleiter beim Roten Kreuz, Herr Schulz, hat Ihnen den Termin für Ihren Erste-Hilfe-Kurs geschickt. Sie sind an diesem Tag krank. Schreiben Sie Herrn Schulz eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Bitten Sie um einen neuen Termin.'],
      words: 40,
      model: 'Sehr geehrter Herr Schulz,\n\nleider kann ich am Samstag nicht zum Kurs kommen, weil ich krank bin und der Arzt mir eine Woche Ruhe verordnet hat. Gibt es einen anderen Termin im nächsten Monat?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs möchte zusammen einen Erste-Hilfe-Kurs besuchen. Sie organisieren das mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Wo und wann?', 'Wie viele Personen?', 'Was kostet es und wer zahlt?', 'Wie kommen wir hin?', 'Was machen wir in der Mittagspause?'],
    topics: ['Sollte jeder regelmäßig einen Erste-Hilfe-Kurs machen?', 'Sollte Erste Hilfe ein Fach in der Schule sein?'],
    partner: 'Ich spreche über die Frage, ob Erste Hilfe ein Fach in der Schule sein sollte. Ich habe in der Schule nie etwas darüber gelernt. In Norwegen, wo ich zwei Jahre gelebt habe, üben schon Kinder jedes Jahr. Ein Vorteil ist, dass Jugendliche weniger Angst haben. Ein Nachteil ist, dass dafür andere Stunden wegfallen. Ich finde, zwei Stunden pro Jahr sind genug und sehr sinnvoll. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Haben Sie schon einmal bei einem Notfall geholfen?“',
    model: 'Ich spreche heute über die Frage, ob jeder regelmäßig einen Erste-Hilfe-Kurs machen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich habe für meinen Führerschein einen Kurs gemacht, aber das ist acht Jahre her. In Afghanistan, wo ich herkomme, machen nur wenige Menschen so einen Kurs. Ein Vorteil ist, dass mehr Menschen im Notfall helfen können. Ein Nachteil ist, dass die Kurse Zeit und Geld kosten. Ich finde, alle fünf oder zehn Jahre wäre gut. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Erste Hilfe ein Schulfach sein sollte. Zuerst erzähle ich von meiner Schulzeit, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Bei uns gab es in der Schule nur einmal einen Vortrag. In Kolumbien, wo ich herkomme, lernen viele Schüler Erste Hilfe bei den Pfadfindern. Ein Vorteil ist, dass alle es lernen, nicht nur wenige. Ein Nachteil ist, dass man Lehrer dafür ausbilden muss. Ich bin dafür. Danke.',
  },
});
