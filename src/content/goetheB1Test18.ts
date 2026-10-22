import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 18 (topic and blog idea from Codex's case 18; fictional people and places). */
export const B1_TEST_18 = buildB1({
  number: 18,
  title: 'Faire Dienstpläne im Team',
  photo: { cell: 17, alt: 'Ein Hotelteam bespricht einen Dienstplan an einer Wand' },
  blog: {
    text: `Sofias Blog – Arbeiten im Hotel an der Ostsee

Dienstag, 4. März

Seit sechs Jahren arbeite ich an der Rezeption eines Hotels in Rostock. Ich liebe meinen Job, aber eine Sache hat uns im Team immer wieder Ärger gebracht: der Dienstplan. Besonders die Wochenenden. Manche Kollegen mussten fast jeden Samstag arbeiten, andere fast nie. Wer zuerst bei der Chefin war, hatte gewonnen.

Im Januar ist mir der Kragen geplatzt. Ich wollte aber nicht einfach für mich selbst kämpfen. Deshalb habe ich vorgeschlagen, dass wir uns alle zusammensetzen. Bei dem Treffen durfte jeder erzählen, welche Termine ihm wirklich wichtig sind. Anna hat zwei kleine Kinder, Tim spielt Fußball im Verein, und Herr Krause besucht jeden Sonntag seine Mutter im Pflegeheim.

Jetzt haben wir neue Regeln: Wünsche für freie Tage tragen wir bis zum 15. des Vormonats in eine Liste ein. Jeder arbeitet höchstens zwei Wochenenden im Monat. Natürlich kann die Chefin nicht jeden Wunsch erfüllen, aber sie erklärt dann, warum. Wer einen Dienst tauschen will, darf das tun, muss es aber vorher der Chefin sagen.

Im Juni wollen wir uns wieder treffen und schauen, ob das System funktioniert. Bis jetzt bin ich sehr zufrieden.

Eure Sofia`,
    example: { q: 'Sofia arbeitet seit mehreren Jahren im selben Hotel.', a: 'Richtig' },
    items: [
      { q: 'Die Dienste am Wochenende waren früher nicht gerecht verteilt.', ok: true, why: 'Manche mussten fast jeden Samstag arbeiten, andere fast nie.' },
      { q: 'Sofia wollte zuerst nur an sich selbst denken.', ok: false, why: 'Sie wollte nicht für sich allein kämpfen und schlug ein Treffen vor.' },
      { q: 'Beim Treffen konnten alle über ihre privaten Termine sprechen.', ok: true, why: 'Jeder durfte erzählen, welche Termine ihm wichtig sind.' },
      { q: 'Man muss seine Wünsche im selben Monat abgeben.', ok: false, why: 'Bis zum 15. des Vormonats.' },
      { q: 'Die Chefin muss erklären, wenn sie einen Wunsch nicht erfüllen kann.', ok: true, why: 'Sie erklärt dann, warum.' },
      { q: 'Kollegen dürfen Dienste ohne Information der Chefin tauschen.', ok: false, why: 'Man muss es vorher der Chefin sagen.' },
    ],
  },
  articles: [
    {
      text: `Mitarbeiter planen ihre Schichten selbst

In einem Krankenhaus in Greifswald dürfen die Pflegekräfte seit einem Jahr ihre Dienstpläne selbst gestalten. Über eine App tragen sie ein, wann sie arbeiten können und wann nicht. Das Programm macht daraus einen Plan, der am Ende noch von der Stationsleitung geprüft wird.

Das Ergebnis ist positiv: Die Zahl der Krankmeldungen ist um fast ein Viertel gesunken. Außerdem haben im letzten Jahr deutlich weniger Pflegekräfte gekündigt. „Früher habe ich meinen Plan erst zwei Wochen vorher bekommen“, erzählt die Krankenpflegerin Jana Wolter. „Jetzt kann ich endlich meinen Urlaub und die Termine meiner Kinder planen.“

Ganz ohne Probleme läuft es aber nicht. Für die Nachtdienste und die Feiertage melden sich immer zu wenige Freiwillige. Wer solche Dienste übernimmt, bekommt deshalb seit Kurzem einen extra freien Tag.

aus einer Zeitung aus Mecklenburg-Vorpommern`,
      example: { q: 'Die Pflegekräfte tragen ihre Wünsche …', a: 'in eine App ein.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein neues Krankenhaus in Greifswald.', 'eine neue Art, Arbeitszeiten zu planen.', 'eine App für Patienten.'], a: 1, why: 'Pflegekräfte gestalten ihre Dienstpläne selbst.' },
        { q: 'Was hat sich seit der Einführung verbessert?', o: ['Weniger Mitarbeiter sind krank.', 'Die Pflegekräfte verdienen mehr.', 'Es gibt mehr Nachtdienste.'], a: 0, why: 'Die Krankmeldungen sind um fast ein Viertel gesunken.' },
        { q: 'Was bekommen Mitarbeiter, die an Feiertagen arbeiten?', o: ['Mehr Geld.', 'Einen Platz im Kindergarten.', 'Zusätzliche Freizeit.'], a: 2, why: 'Einen extra freien Tag.' },
      ],
    },
    {
      text: `Vier Tage arbeiten – aber welche?

Immer mehr Betriebe in Deutschland testen die Vier-Tage-Woche. Eine Bäckerei-Kette in Schwerin mit 14 Filialen hat dabei eine besondere Lösung gefunden: Die Mitarbeiterinnen und Mitarbeiter dürfen ihren freien Tag selbst wählen. Einzige Regel: In jeder Filiale müssen jeden Tag mindestens drei Personen arbeiten.

„Am Anfang wollten natürlich alle den Freitag oder den Montag“, lacht Geschäftsführer Uwe Brockmann. Die Teams in den Filialen haben dann selbst eine Lösung gefunden. In einigen Filialen wechselt der freie Tag jeden Monat, in anderen wird gelost.

Nach einem halben Jahr ist Brockmann zufrieden. Die Bäckerei findet jetzt leichter neue Mitarbeiter, obwohl in der Branche viele Stellen frei sind. Nur die Kunden merken keinen Unterschied, denn die Öffnungszeiten sind gleich geblieben.

aus einer norddeutschen Wirtschaftszeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['eine Firma, deren Mitarbeiter ihren freien Tag aussuchen dürfen.', 'neue Brote einer Bäckerei.', 'kürzere Öffnungszeiten.'], a: 0, why: 'Die Mitarbeiter dürfen ihren freien Tag selbst wählen.' },
        { q: 'Was war am Anfang ein Problem?', o: ['Niemand wollte weniger arbeiten.', 'Viele wollten am selben Tag frei haben.', 'Die Kunden haben sich beschwert.'], a: 1, why: 'Alle wollten den Freitag oder den Montag.' },
        { q: 'Was ist seit der Änderung leichter?', o: ['Brot zu backen.', 'Die Filialen zu öffnen.', 'Personal zu finden.'], a: 2, why: 'Die Bäckerei findet leichter neue Mitarbeiter.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen im Hotel suchen eine neue Stelle oder eine Weiterbildung.',
    example: { q: 'Herr Petersen sucht eine Stelle als Koch in einem Restaurant an der Ostsee.', a: 5 },
    ads: [
      'Rezeptionist/in gesucht\nHotel am Hafen sucht Verstärkung, nur Frühdienst von 6 bis 14 Uhr. Englisch erforderlich.\nwww.hotel-am-hafen-rostock.de',
      'Weiterbildung Hotelmanagement\nBerufsbegleitend in 18 Monaten, Unterricht freitags und samstags. Abschluss mit Prüfung bei der IHK.\nwww.hotelakademie-nord.de',
      'Englisch für den Beruf\nKurs für Mitarbeiter in Hotel und Gastronomie: Telefonieren, Beschwerden, Small Talk. Abends.\nwww.vhs-rostock.de',
      'Saisonkräfte Sommer\nFerienpark auf Rügen sucht für Juni bis September Mitarbeiter für Service und Reinigung. Unterkunft möglich.\nTel. 038393 44 12 0',
      'Teilzeitstelle Housekeeping\n20 Stunden pro Woche, nur an Werktagen. Ideal für Eltern.\nwww.strandhotel-warnemuende.de',
      'Koch/Köchin gesucht\nFischrestaurant am Strand von Kühlungsborn sucht erfahrene Köche. Faire Bezahlung, geregelte Arbeitszeiten.\nwww.fischkueche-kuehlungsborn.de',
      'Erste-Hilfe-Kurs für Betriebe\nFür Ersthelfer in Hotels und Gaststätten, auch als Inhouse-Schulung.\nwww.drk-rostock.de',
      'Ausbildung zur Hotelfachfrau / zum Hotelfachmann\nStart im August, drei Jahre, auch für Menschen über 25.\nwww.ihk-rostock.de',
      'Nachtportier/in\nKleines Hotel in der Altstadt sucht Nachtportier, 4 Nächte pro Woche. Gute Deutschkenntnisse nötig.\nhotel-altstadt-rostock@web.de',
      'Barista-Kurs\nAn einem Wochenende lernen Sie, perfekten Kaffee zuzubereiten. Mit Zertifikat.\nwww.kaffeeschule-rostock.de',
    ],
    situations: [
      { q: 'Frau Lange hat zwei Schulkinder und möchte nur noch montags bis freitags arbeiten.', a: 4, why: 'e) Teilzeitstelle, nur an Werktagen.' },
      { q: 'Jonas möchte sich um den Garten und die Pflanzen eines Hotels kümmern.', a: null, why: 'Keine Anzeige sucht einen Gärtner.' },
      { q: 'Herr Nowak möchte neben seiner Arbeit eine Ausbildung zum Hotelmanager machen.', a: 1, why: 'b) Berufsbegleitende Weiterbildung.' },
      { q: 'Mia ist Studentin und sucht einen Job für die Sommerferien.', a: 3, why: 'd) Saisonkräfte von Juni bis September.' },
      { q: 'Tarek arbeitet gern in der Nacht, wenn es im Hotel ruhig ist.', a: 8, why: 'i) Nachtportier.' },
      { q: 'Frau Berg möchte mit ausländischen Gästen besser sprechen können.', a: 2, why: 'c) Englisch für Hotel und Gastronomie.' },
      { q: 'Lena ist 27 und möchte noch einen richtigen Beruf im Hotel lernen.', a: 7, why: 'h) Ausbildung, auch für Menschen über 25.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über die Frage, ob Mitarbeiter ihre Arbeitszeiten selbst wählen sollten.',
    question: 'Ist die Person dafür, dass Mitarbeiter ihre Arbeitszeiten selbst wählen?',
    example: { name: 'Katrin, 36, Rostock', yes: true, text: 'Seit ich selbst entscheiden kann, wann ich anfange, kann ich meine Kinder morgens zur Schule bringen. Ich bin viel entspannter und arbeite dadurch besser.' },
    people: [
      { name: 'Holger, 58, Wismar', yes: false, why: 'Im Handwerk muss man zusammen arbeiten.', text: 'Ich habe einen kleinen Handwerksbetrieb. Auf der Baustelle müssen alle zur gleichen Zeit da sein. Wenn jeder kommt, wann er will, funktioniert gar nichts.' },
      { name: 'Merle, 27, Rostock', yes: true, why: 'Sie arbeitet morgens am besten.', text: 'Ich bin ein Morgenmensch. Um sechs Uhr kann ich mich am besten konzentrieren, nachmittags bin ich müde. Warum soll ich dann bis fünf im Büro sitzen?' },
      { name: 'Dirk, 44, Güstrow', yes: false, why: 'Dann ist niemand erreichbar.', text: 'In unserer Abteilung durfte jeder seine Zeiten selbst bestimmen. Das Ergebnis: Kunden haben angerufen, und keiner war da. Inzwischen haben wir wieder feste Zeiten.' },
      { name: 'Ayla, 31, Rostock', yes: true, why: 'Mitarbeiter bleiben länger in der Firma.', text: 'In meiner Firma können alle ihre Zeiten frei wählen. Seitdem kündigt kaum noch jemand. Für die Firma lohnt sich das also auch.' },
      { name: 'Gisela, 62, Bad Doberan', yes: false, why: 'Sie braucht eine klare Ordnung.', text: 'Ich brauche feste Zeiten. Wenn ich selbst entscheiden müsste, würde ich wahrscheinlich viel zu lange arbeiten. Klare Regeln schützen die Mitarbeiter auch.' },
      { name: 'Tom, 23, Rostock', yes: true, why: 'Er kann so studieren und arbeiten.', text: 'Ich studiere und arbeite nebenbei in einem Café. Weil ich meine Schichten selbst eintragen kann, passt das perfekt zu meinem Stundenplan.' },
      { name: 'Birgit, 49, Stralsund', yes: false, why: 'Im Krankenhaus geht das nicht.', text: 'Ich bin Krankenschwester. Patienten brauchen uns rund um die Uhr. Wer soll die Nächte und die Wochenenden machen, wenn jeder frei wählen darf?' },
    ],
  },
  rules: {
    context: 'Sie haben eine neue Stelle in einem Hotel und lesen die Regeln zum Dienstplan.',
    text: `Hotel Warnowblick – Regeln zum Dienstplan

Wünsche
Wünsche für freie Tage tragen Sie bitte bis zum 15. des Vormonats in die Liste im Personalraum ein. Der Plan für den nächsten Monat hängt ab dem 20. aus.

Wochenenden
Jede Mitarbeiterin und jeder Mitarbeiter hat mindestens zwei freie Wochenenden im Monat. Wer mehr Wochenenden arbeitet, bekommt dafür einen freien Tag in der Woche.

Dienste tauschen
Sie dürfen Dienste mit Kolleginnen und Kollegen tauschen. Bitte informieren Sie spätestens zwei Tage vorher die Abteilungsleitung, damit der Plan geändert werden kann.

Krankheit
Wenn Sie krank sind, rufen Sie bitte vor Dienstbeginn an der Rezeption an, nicht per E-Mail. Ab dem dritten Tag brauchen wir eine Bescheinigung vom Arzt.`,
    items: [
      { q: 'Ab wann können die Mitarbeiter den neuen Plan sehen?', o: ['Ab dem 15. des Monats.', 'Ab dem 20. des Monats.', 'Am Ersten des neuen Monats.'], a: 1, why: 'Der Plan hängt ab dem 20. aus.' },
      { q: 'Was bekommt man, wenn man an mehr als zwei Wochenenden arbeitet?', o: ['Einen freien Tag unter der Woche.', 'Mehr Geld.', 'Einen längeren Urlaub.'], a: 0, why: 'Einen freien Tag in der Woche.' },
      { q: 'Was muss man beim Tauschen beachten?', o: ['Man braucht eine Unterschrift.', 'Man darf nur am Wochenende tauschen.', 'Die Leitung muss rechtzeitig Bescheid wissen.'], a: 2, why: 'Spätestens zwei Tage vorher die Abteilungsleitung informieren.' },
      { q: 'Wie meldet man sich krank?', o: ['Per Telefon.', 'Per E-Mail.', 'Mit einem Brief.'], a: 0, why: 'An der Rezeption anrufen, nicht per E-Mail.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Sofia, hier ist Frau Hansen. Ich habe eine Bitte: Anna ist krank, und für Samstag fehlt uns jemand an der Rezeption. Ich weiß, dass du eigentlich frei hast. Könntest du vielleicht von 14 bis 22 Uhr einspringen? Dafür bekommst du nächste Woche den Mittwoch frei. Bitte ruf mich bis heute Abend zurück.',
      tf: { q: 'Frau Hansen fragt Sofia, ob sie einen zusätzlichen Dienst übernimmt.', ok: true, why: 'Sie soll am Samstag einspringen.' },
      mc: { q: 'Was bekommt Sofia dafür?', o: ['Mehr Geld.', 'Einen anderen freien Tag.', 'Ein Wochenende frei.'], a: 1, why: 'Den Mittwoch in der nächsten Woche.' },
    },
    {
      audio: 'Liebe Mitarbeiterinnen und Mitarbeiter, die Teamsitzung am Donnerstag beginnt nicht um 15 Uhr, sondern schon um 14:30 Uhr, weil anschließend die neuen Auszubildenden vorgestellt werden. Die Sitzung findet wie immer im Konferenzraum 2 statt. Kaffee und Kuchen gibt es danach im Personalraum.',
      tf: { q: 'Die Sitzung findet an einem anderen Ort statt.', ok: false, why: 'Wie immer im Konferenzraum 2.' },
      mc: { q: 'Warum beginnt die Sitzung früher?', o: ['Weil danach neue Kollegen vorgestellt werden.', 'Weil es Kaffee und Kuchen gibt.', 'Weil der Raum später belegt ist.'], a: 0, why: 'Anschließend werden die Auszubildenden vorgestellt.' },
    },
    {
      audio: 'Und nun zum Wetter und Verkehr: Wegen des Sturms fahren heute keine Fähren zwischen Rostock und Gedser. Auch die Züge nach Warnemünde fahren nur jede Stunde. Wer zur Arbeit muss, sollte heute mehr Zeit einplanen. Ab morgen Mittag soll sich das Wetter beruhigen.',
      tf: { q: 'Heute fahren keine Züge nach Warnemünde.', ok: false, why: 'Sie fahren nur jede Stunde.' },
      mc: { q: 'Was wird den Hörern geraten?', o: ['Zu Hause zu bleiben.', 'Früher von zu Hause wegzufahren.', 'Mit der Fähre zu fahren.'], a: 1, why: 'Mehr Zeit einplanen.' },
    },
    {
      audio: 'Hi Sofia, hier ist Tim. Du, ich habe gesehen, dass ich am 12. arbeiten soll. Da habe ich aber ein wichtiges Spiel mit meinem Verein. Du hast am 19. Dienst, oder? Wollen wir tauschen? Wenn ja, sage ich es heute noch der Chefin. Schreib mir einfach kurz.',
      tf: { q: 'Tim möchte mit Sofia einen Dienst tauschen.', ok: true, why: '„Wollen wir tauschen?“' },
      mc: { q: 'Wer informiert die Chefin?', o: ['Sofia.', 'Tim.', 'Beide zusammen.'], a: 1, why: 'Tim sagt es heute noch der Chefin.' },
    },
    {
      audio: 'Hier ist das Radio für Mecklenburg-Vorpommern mit einem Hinweis für das lange Wochenende: Am Freitag ist Reformationstag, in unserem Bundesland ein Feiertag. Die Geschäfte bleiben geschlossen, und Busse und Bahnen fahren wie an einem Sonntag. Wer an diesem Tag arbeiten muss, fragt am besten in der Personalabteilung, ob es dafür einen Zuschlag gibt.',
      tf: { q: 'Am Freitag kann man normal einkaufen gehen.', ok: false, why: 'Die Geschäfte bleiben geschlossen.' },
      mc: { q: 'Was wird Menschen geraten, die am Freitag arbeiten?', o: ['Sich in der Firma nach mehr Geld zu erkundigen.', 'Mit dem Auto zu fahren.', 'Einen anderen Tag frei zu nehmen.'], a: 0, why: 'In der Personalabteilung nach einem Zuschlag fragen.' },
    },
  ],
  guide: {
    context: 'Sie fangen in einem Hotel an zu arbeiten und haben Ihren ersten Arbeitstag.',
    audio: 'Herzlich willkommen im Hotel Warnowblick! Ich bin Frank Möller, der Leiter der Personalabteilung. Ich zeige Ihnen heute das Haus und erkläre die wichtigsten Dinge. Wir beginnen hier im Keller. Hier sind die Umkleideräume. Jeder bekommt einen eigenen Schrank, den Schlüssel gebe ich Ihnen gleich. Ihre Arbeitskleidung wird zweimal pro Woche gewaschen, bitte legen Sie sie montags und donnerstags in den Korb neben der Tür. Gleich daneben ist der Personalraum mit der Kaffeemaschine. Das Mittagessen in unserer Kantine ist für Mitarbeiter kostenlos. Den Dienstplan finden Sie an der Wand im Personalraum und zusätzlich in unserer App. In den ersten zwei Wochen arbeiten Sie immer zusammen mit einer erfahrenen Kollegin. Ihre Patin ist Sofia von der Rezeption. Sie beantwortet Ihnen alle Fragen. Und noch etwas Wichtiges: Im Erdgeschoss und auf den Fluren tragen wir immer das Namensschild. Das liegt auch in Ihrem Schrank.',
    items: [
      { q: 'Was gibt Herr Möller den neuen Mitarbeitern gleich im Keller?', o: ['Einen Schlüssel für einen Schrank.', 'Eine Karte für die Kantine.', 'Einen Plan des Hotels.'], a: 0, why: 'Den Schlüssel für den eigenen Schrank.' },
      { q: 'Was passiert mit der Kleidung für die Arbeit?', o: ['Man wäscht sie zu Hause.', 'Das Hotel wäscht sie zweimal pro Woche.', 'Man bekommt jeden Tag neue.'], a: 1, why: 'Sie wird zweimal pro Woche gewaschen.' },
      { q: 'Was müssen die Mitarbeiter für das Mittagessen bezahlen?', o: ['Den halben Preis.', 'Einen kleinen Betrag.', 'Nichts.'], a: 2, why: 'Das Mittagessen ist kostenlos.' },
      { q: 'Wo kann man den Dienstplan lesen?', o: ['Nur in der App.', 'Im Personalraum und in der App.', 'An der Rezeption.'], a: 1, why: 'An der Wand im Personalraum und in der App.' },
      { q: 'Was ist Sofias Aufgabe?', o: ['Sie hilft den Neuen am Anfang.', 'Sie schreibt den Dienstplan.', 'Sie leitet die Küche.'], a: 0, why: 'Sie ist die Patin und beantwortet alle Fragen.' },
    ],
  },
  chat: {
    context: 'Sie sitzen im Personalraum eines Hotels und hören, wie sich zwei Kolleginnen unterhalten.',
    audio: 'Anna: Hallo Sofia! Danke noch mal, dass du am Samstag für mich eingesprungen bist. Sofia: Kein Problem. Geht es dir wieder besser? Anna: Ja, viel besser. Es war nur eine Erkältung. Sag mal, hast du den neuen Plan für April schon gesehen? Sofia: Ja, gerade eben. Am Ostersonntag habe ich frei, das ist super. Anna: Ich leider nicht. Ich muss am Ostersonntag arbeiten, und gerade da wollte ich mit den Kindern zu meinen Eltern fahren. Sofia: Hast du deinen Wunsch nicht in die Liste eingetragen? Anna: Doch, aber zu spät. Ich war ja krank. Sofia: Dann sprich doch mit Frau Hansen. Vielleicht findet sie eine Lösung. Anna: Ich weiß nicht. Sie hat schon gesagt, dass an Ostern sehr viele Gäste kommen. Sofia: Weißt du was? Ich habe am Ostermontag Spätdienst. Wenn du willst, tausche ich mit dir. Dann kannst du Sonntag zu deinen Eltern. Anna: Wirklich? Aber dann hast du ja kein freies Wochenende mehr. Sofia: Das ist schon okay. Mein Freund muss an Ostern sowieso arbeiten. Anna: Du bist ein Schatz! Ich sage gleich Frau Hansen Bescheid.',
    items: [
      { q: 'Anna war am Wochenende krank.', ok: true, why: 'Sofia ist für sie eingesprungen; Anna hatte eine Erkältung.' },
      { q: 'Laut dem neuen Plan muss Sofia am Ostersonntag arbeiten.', ok: false, why: 'Am Ostersonntag hat sie frei; Dienst hat sie erst am Ostermontag.' },
      { q: 'Anna möchte an Ostern ihre Eltern besuchen.', ok: true, why: 'Sie wollte mit den Kindern zu ihren Eltern fahren.' },
      { q: 'Anna hat vergessen, dass es eine Liste für Wünsche gibt.', ok: false, why: 'Sie hat den Wunsch eingetragen, aber zu spät.' },
      { q: 'An Ostern erwartet das Hotel viele Besucher.', ok: true, why: 'Es kommen sehr viele Gäste.' },
      { q: 'Sofia bietet Anna einen Tausch an.', ok: true, why: '„Wenn du willst, tausche ich mit dir.“' },
      { q: 'Sofia möchte Ostern mit ihrem Freund verreisen.', ok: false, why: 'Ihr Freund muss an Ostern arbeiten.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Arbeitswelt“ diskutiert mit der Hoteldirektorin Kerstin Lüders und dem Gewerkschafter Ralf Okonkwo zum Thema „Sollten Mitarbeiter ihre Arbeitszeiten selbst wählen?“.',
    example: { q: 'In vielen Branchen fehlen heute Mitarbeiter.', who: 0 },
    speakers: ['Moderatorin', 'Frau Lüders', 'Herr Okonkwo'],
    audio: 'Moderatorin: Guten Abend und willkommen bei „Arbeitswelt“. In vielen Branchen fehlen heute Mitarbeiter, besonders in Hotels, Restaurants und Krankenhäusern. Könnten flexible Arbeitszeiten helfen? Darüber spreche ich mit Kerstin Lüders, Direktorin eines Hotels in Rostock, und mit Ralf Okonkwo von der Gewerkschaft. Frau Lüders, dürfen Ihre Mitarbeiter ihre Zeiten selbst wählen? Frau Lüders: Teilweise. Sie dürfen Wünsche äußern, und wir versuchen, möglichst viele zu erfüllen. Aber ein Hotel ist rund um die Uhr geöffnet. Irgendjemand muss auch nachts und am Wochenende arbeiten. Herr Okonkwo: Das ist klar. Aber oft trifft es immer dieselben, meistens die Jüngeren oder die Neuen. Das ist ungerecht. Moderatorin: Eine Hörerin hat uns geschrieben, dass sie ihren Dienstplan oft erst ein paar Tage vorher bekommt. Herr Okonkwo: Das hören wir leider sehr oft. So kann niemand sein Privatleben planen. Wir fordern, dass der Plan mindestens vier Wochen vorher feststeht. Frau Lüders: Bei uns hängt er drei Wochen vorher aus. Aber wenn jemand krank wird, müssen wir natürlich kurzfristig etwas ändern. Moderatorin: Was ist Ihrer Meinung nach die beste Lösung? Frau Lüders: Ein gutes Gespräch im Team. Seit wir die Wochenenden gemeinsam verteilen, gibt es viel weniger Streit. Herr Okonkwo: Und die Mitarbeiter sollten etwas dafür bekommen, wenn sie nachts oder am Feiertag arbeiten, mehr Geld oder mehr Freizeit. Frau Lüders: Da bin ich einverstanden, das machen wir schon. Moderatorin: Vielen Dank Ihnen beiden. Nächste Woche geht es bei „Arbeitswelt“ um das Thema Homeoffice.',
    items: [
      { q: 'Ein Hotel braucht auch in der Nacht Personal.', who: 1 },
      { q: 'Dienste, die niemand machen will, bekommen oft junge oder neue Mitarbeiter.', who: 2 },
      { q: 'Eine Zuhörerin erfährt ihre Arbeitszeiten oft sehr spät.', who: 0 },
      { q: 'Der Dienstplan sollte einen Monat vorher fertig sein.', who: 2 },
      { q: 'Bei Krankheit muss man den Plan manchmal schnell ändern.', who: 1 },
      { q: 'Seit das Team gemeinsam plant, gibt es weniger Konflikte.', who: 1 },
      { q: 'Für Arbeit in der Nacht und an Feiertagen sollte es etwas extra geben.', who: 2 },
      { q: 'In der nächsten Sendung geht es um das Arbeiten von zu Hause.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben eine neue Arbeitsstelle mit Schichtdienst. Ihre Freundin Nina möchte wissen, wie es Ihnen geht. Schreiben Sie Nina eine E-Mail.',
      points: ['Beschreiben Sie: Wie sind Ihre Arbeitszeiten?', 'Begründen Sie: Was gefällt Ihnen daran und was nicht?', 'Machen Sie einen Vorschlag für ein Treffen.'],
      words: 80,
      model: 'Liebe Nina,\n\ndanke für deine Nachricht! Seit vier Wochen arbeite ich jetzt im Hotel an der Rezeption. Ich habe Frühdienst von sechs bis zwei oder Spätdienst von zwei bis zehn, und zwei Wochenenden im Monat muss ich arbeiten. Am Frühdienst gefällt mir, dass ich nachmittags frei habe. Der Spätdienst ist anstrengend, weil ich erst spät nach Hause komme. Nächste Woche habe ich am Dienstag frei. Wollen wir zusammen frühstücken gehen?\n\nViele Grüße\nOlga',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Online-Forum diskutieren Leute über Arbeit am Wochenende. Sie lesen den Beitrag von Patrick: „Wer am Wochenende arbeitet, sollte doppelt so viel Geld bekommen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Patricks Meinung.', 'Nennen Sie Vor- und Nachteile von Arbeit am Wochenende.', 'Machen Sie einen anderen Vorschlag.'],
      words: 80,
      model: 'Hallo Patrick,\n\nich finde auch, dass Arbeit am Wochenende besser bezahlt werden sollte. Doppelt so viel Geld ist für kleine Firmen aber wahrscheinlich zu teuer. Ein Vorteil der Wochenendarbeit ist, dass man unter der Woche frei hat und Termine leichter erledigen kann. Ein Nachteil ist, dass man weniger Zeit mit Familie und Freunden verbringt. Ich schlage vor, dass man für jedes Wochenende einen zusätzlichen freien Tag bekommt. Das wäre fair.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihre Chefin, Frau Hansen, hat den Dienstplan für den nächsten Monat veröffentlicht. Sie sollen an einem Tag arbeiten, an dem Sie einen wichtigen Termin haben. Schreiben Sie Frau Hansen eine E-Mail.',
      points: ['Erklären Sie das Problem.', 'Schlagen Sie eine Lösung vor.'],
      words: 40,
      model: 'Sehr geehrte Frau Hansen,\n\nim neuen Dienstplan bin ich für den 14. Mai eingetragen. An diesem Tag habe ich aber einen Termin bei der Ausländerbehörde, den ich nicht verschieben kann. Mein Kollege Tim könnte mit mir tauschen. Wäre das möglich?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie arbeiten in einem Team. Bereiten Sie zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner ein Teamgespräch über den nächsten Dienstplan vor.',
    points: ['Wann und wo treffen wir uns?', 'Wer wird eingeladen?', 'Welche Probleme gibt es?', 'Wie sammeln wir die Wünsche?', 'Wer schreibt das Ergebnis auf?'],
    topics: ['Sollten Mitarbeiter ihre Arbeitszeiten selbst wählen?', 'Sollten Geschäfte auch am Sonntag geöffnet sein?'],
    partner: 'Ich spreche über die Frage, ob Geschäfte auch am Sonntag geöffnet sein sollten. Ich gehe sonntags gern spazieren und brauche keine Geschäfte. In den USA, wo meine Schwester wohnt, sind die meisten Geschäfte jeden Tag offen. Ein Vorteil ist, dass Berufstätige mehr Zeit zum Einkaufen haben. Ein Nachteil ist, dass die Verkäuferinnen am Sonntag arbeiten müssen. Ich bin dagegen. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wann arbeiten Sie am liebsten?“',
    model: 'Ich spreche heute über die Frage, ob Mitarbeiter ihre Arbeitszeiten selbst wählen sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich arbeite in einer Pflegeeinrichtung und habe feste Schichten. In Rumänien, wo ich herkomme, haben viele Menschen auch feste Arbeitszeiten. Ein Vorteil von freien Zeiten ist, dass man Familie und Beruf besser verbinden kann. Ein Nachteil ist, dass manche Dienste niemand machen will. Ich bin für Wünsche, aber mit klaren Regeln. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Geschäfte am Sonntag geöffnet sein sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Ich arbeite unter der Woche lange und kaufe meistens am Samstag ein. In der Türkei sind viele Geschäfte auch sonntags geöffnet. Ein Vorteil ist, dass man mehr Zeit zum Einkaufen hat. Ein Nachteil ist, dass die Familien der Verkäufer leiden. Ich finde, ein Tag sollte frei bleiben. Danke.',
  },
});
