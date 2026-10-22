import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 15 (topic and blog idea from Codex's case 15; fictional people and places). */
export const B1_TEST_15 = buildB1({
  number: 15,
  title: 'Die Bibliothek als Treffpunkt',
  photo: { cell: 14, alt: 'Menschen arbeiten in einem hellen Gruppenraum einer Bibliothek' },
  blog: {
    text: `Robins Blog – aus Leipzig

Sonntag, 12. Oktober

Ehrlich gesagt war ich seit meiner Schulzeit in keiner Bibliothek mehr. Ich dachte, dort sitzen nur Leute, die leise lesen, und man darf kein Wort sagen. Letzten Monat brauchten meine Freunde und ich aber einen Ort, an dem wir ein Video für unseren Sportverein schneiden konnten. Bei mir zu Hause ist es zu eng, und im Café ist es zu laut.

Eine Freundin hat mir dann die Stadtbibliothek empfohlen. An der Information hat uns eine Mitarbeiterin einen Gruppenraum gezeigt. Den kann man online für bis zu vier Stunden buchen, man braucht nur einen Bibliotheksausweis. Im Raum gibt es einen großen Bildschirm, und wir durften so viel reden, wie wir wollten.

Auf dem Weg nach draußen habe ich noch mehr entdeckt: Es gibt eine Ecke mit Nähmaschinen und einem 3D-Drucker, jeden Dienstag ein Sprachcafé und sogar Brettspiele zum Ausleihen. Keine Sorge, wer lieber in Ruhe liest: Die Leseplätze im zweiten Stock bleiben ein stiller Bereich.

Ich war wirklich überrascht. Nächste Woche nehme ich die Leute aus meinem Deutschkurs mit und zeige ihnen alles.

Euer Robin`,
    example: { q: 'Robin war lange nicht in einer Bibliothek.', a: 'Richtig' },
    items: [
      { q: 'Robin und seine Freunde brauchten einen Platz zum Arbeiten an einem Film.', ok: true, why: 'Sie wollten ein Video für den Sportverein schneiden.' },
      { q: 'Robin hat zuerst versucht, in einem Café zu arbeiten.', ok: false, why: 'Er sagt nur, dass es im Café zu laut ist.' },
      { q: 'Für den Gruppenraum muss man einen Ausweis der Bibliothek haben.', ok: true, why: 'Man braucht nur einen Bibliotheksausweis.' },
      { q: 'Im Gruppenraum mussten die Freunde leise sein.', ok: false, why: 'Sie durften so viel reden, wie sie wollten.' },
      { q: 'In der Bibliothek kann man auch Spiele mit nach Hause nehmen.', ok: true, why: 'Es gibt Brettspiele zum Ausleihen.' },
      { q: 'Im ganzen Haus darf man jetzt laut sprechen.', ok: false, why: 'Die Leseplätze im zweiten Stock bleiben still.' },
    ],
  },
  articles: [
    {
      text: `Das Wohnzimmer der Stadt

Seit die Stadtbibliothek in Gera vor zwei Jahren umgebaut wurde, kommen fast doppelt so viele Besucher wie vorher. Dabei leihen die Menschen nicht unbedingt mehr Bücher aus. Viele kommen, um sich mit anderen zu treffen, zu arbeiten oder einfach im Warmen zu sitzen, ohne etwas kaufen zu müssen.

„Wir wollen ein Wohnzimmer für alle sein“, sagt die Leiterin Anja Schreiber. Im Erdgeschoss gibt es jetzt bequeme Sofas, einen Kaffeeautomaten und Tische, an denen man mit dem eigenen Laptop arbeiten kann. Abends finden Lesungen, Konzerte und Spieleabende statt.

Nicht alle Besucher sind begeistert. Ältere Stammgäste beschweren sich, dass es zu laut geworden ist. Die Bibliothek hat darauf reagiert: Der dritte Stock ist jetzt eine „Zone der Stille“, in der man nicht telefonieren und nicht sprechen darf.

aus einer thüringischen Tageszeitung`,
      example: { q: 'Seit dem Umbau besuchen die Bibliothek …', a: 'fast doppelt so viele Menschen.' },
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['eine Bibliothek geschlossen werden soll.', 'eine Bibliothek zum Treffpunkt geworden ist.', 'Bücher in der Bibliothek teurer werden.'], a: 1, why: 'Viele kommen, um sich zu treffen und zu arbeiten.' },
        { q: 'Was gibt es jetzt im Erdgeschoss?', o: ['Plätze zum Arbeiten am Computer.', 'Ein Restaurant.', 'Einen Raum für Kinder.'], a: 0, why: 'Tische, an denen man mit dem eigenen Laptop arbeiten kann.' },
        { q: 'Wie hat die Bibliothek auf die Beschwerden reagiert?', o: ['Sie hat die Konzerte abgesagt.', 'Sie ist jetzt weniger Stunden geöffnet.', 'Sie hat einen ruhigen Bereich eingerichtet.'], a: 2, why: 'Der dritte Stock ist eine „Zone der Stille“.' },
      ],
    },
    {
      text: `Bibliothek ohne Personal

In mehreren kleinen Orten in Schleswig-Holstein können Leserinnen und Leser ihre Bibliothek jetzt auch dann benutzen, wenn kein Personal da ist. Mit ihrem Ausweis öffnen sie die Tür, und Bücher leihen sie an einem Automaten aus. Kameras im Eingangsbereich sorgen für Sicherheit.

Das Modell kommt aus Dänemark. Dort sind viele Bibliotheken von morgens um sieben bis abends um zehn geöffnet, aber nur wenige Stunden am Tag ist Personal vor Ort. „Für Menschen, die tagsüber arbeiten, ist das ideal“, sagt Bürgermeister Henning Jensen aus Süderbrarup. Seit dem Start kommen besonders mehr Berufstätige und Schüler am Abend.

Die Gewerkschaft sieht das Projekt kritisch. Sie befürchtet, dass Gemeinden so Personal sparen wollen. Der Bürgermeister widerspricht: Alle Stellen bleiben erhalten, nur die Öffnungszeiten werden länger.

aus einer norddeutschen Zeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['Bibliotheken, die man auch ohne Mitarbeiter nutzen kann.', 'neue Bibliotheken in Dänemark.', 'Probleme mit Kameras.'], a: 0, why: 'Man kann die Bibliothek benutzen, wenn kein Personal da ist.' },
        { q: 'Wer kommt seit dem Start besonders häufiger?', o: ['Rentner am Vormittag.', 'Familien am Wochenende.', 'Menschen mit Arbeit und Schüler am Abend.'], a: 2, why: 'Mehr Berufstätige und Schüler am Abend.' },
        { q: 'Wovor hat die Gewerkschaft Angst?', o: ['Dass Bücher gestohlen werden.', 'Dass Arbeitsplätze verloren gehen.', 'Dass die Gebühren steigen.'], a: 1, why: 'Dass Gemeinden so Personal sparen wollen.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Nachbarinnen und Nachbarn suchen Orte und Angebote für ihre Freizeit in der Stadt.',
    example: { q: 'Frau Kühn möchte am Wochenende mit anderen Leuten Schach spielen.', a: 6 },
    ads: [
      'Sprachcafé international\nJeden Dienstag 18 Uhr in der Stadtbibliothek: Deutsch üben mit Muttersprachlern. Kostenlos, ohne Anmeldung.\nwww.stadtbibliothek-leipzig.de',
      'Coworking „Werkbank“\nSchreibtische für einen Tag, eine Woche oder einen Monat. Schnelles Internet, Drucker, Kaffee inklusive.\nwww.werkbank-leipzig.de',
      'Offene Werkstatt\nNähmaschine, Bohrmaschine, 3D-Drucker: Bei uns können Sie Geräte benutzen und reparieren lernen. Mi und Sa.\nwww.offene-werkstatt-plagwitz.de',
      'Kinderkino am Sonntag\nJeden Sonntag 11 Uhr zeigen wir Filme für Kinder ab 5 Jahren. Eintritt 3 Euro.\nwww.kino-in-der-feinkost.de',
      'Seniorentreff Lindenau\nKaffee, Kuchen und Gespräche – jeden Donnerstag ab 14 Uhr. Wir holen Sie auf Wunsch zu Hause ab.\nTel. 0341 55 82 14',
      'Laufgruppe am Auensee\nWir laufen dreimal pro Woche gemeinsam, Anfänger sind willkommen. Treffpunkt am Bootsverleih.\nlaufen-auensee@web.de',
      'Schachclub Springer\nSamstags und sonntags ab 15 Uhr freies Spiel im Gemeindehaus. Gäste sind herzlich willkommen.\nwww.schach-springer-leipzig.de',
      'Gemeinschaftsgarten\nWir suchen Leute, die mit uns Gemüse pflanzen und ernten. Werkzeug ist da.\nwww.garten-anger.de',
      'Fotokurs für Anfänger\nIn vier Abenden lernen Sie, bessere Fotos mit dem Handy zu machen. Volkshochschule Leipzig.\nwww.vhs-leipzig.de',
      'Musikschule Klangraum\nEinzelunterricht für Gitarre, Klavier und Gesang. Für Erwachsene auch abends.\nTel. 0341 30 77 61',
    ],
    situations: [
      { q: 'Herr Schubert möchte lernen, wie man mit dem Handy schöne Bilder macht.', a: 8, why: 'i) Fotokurs für Anfänger.' },
      { q: 'Amira lernt Deutsch und möchte sich mit Deutschen unterhalten.', a: 0, why: 'a) Sprachcafé.' },
      { q: 'Familie Roth sucht einen Ort, an dem man Hunde ausbilden kann.', a: null, why: 'Keine Anzeige bietet etwas für Hunde an.' },
      { q: 'Frau Lehmann ist 79, lebt allein und möchte andere Menschen treffen.', a: 4, why: 'e) Seniorentreff, auch mit Abholung.' },
      { q: 'Kevin ist selbstständig und sucht einen Arbeitsplatz außerhalb der Wohnung.', a: 1, why: 'b) Coworking.' },
      { q: 'Herr Wolf hat eine kaputte Lampe und möchte sie selbst reparieren.', a: 2, why: 'c) Offene Werkstatt.' },
      { q: 'Sandra möchte nach der Arbeit Klavier spielen lernen.', a: 9, why: 'j) Musikschule, auch abends für Erwachsene.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über den Plan, in der Stadtbibliothek mehr Veranstaltungen und Gruppenangebote zu machen.',
    question: 'Ist die Person für mehr Veranstaltungen in der Bibliothek?',
    example: { name: 'Uwe, 52, Leipzig', yes: false, text: 'Ich gehe in die Bibliothek, weil ich dort meine Ruhe habe. Wenn dort ständig Konzerte und Spieleabende sind, gehe ich nicht mehr hin.' },
    people: [
      { name: 'Jasmin, 19, Leipzig', yes: true, why: 'Junge Leute brauchen Orte ohne Kosten.', text: 'Für junge Leute gibt es kaum Orte, wo man sich treffen kann, ohne Geld auszugeben. Die Bibliothek wäre perfekt dafür.' },
      { name: 'Helga, 74, Markkleeberg', yes: false, why: 'Sie befürchtet, dass Bücher weniger wichtig werden.', text: 'Eine Bibliothek ist für Bücher da. Wenn das Geld für Veranstaltungen ausgegeben wird, kauft man bald keine neuen Romane mehr.' },
      { name: 'Ali, 35, Leipzig', yes: true, why: 'Er hat dort Kontakte gefunden.', text: 'Als ich nach Leipzig kam, kannte ich niemanden. Im Sprachcafé der Bibliothek habe ich meine ersten Freunde gefunden. Davon sollte es viel mehr geben.' },
      { name: 'Clara, 41, Taucha', yes: true, why: 'Gut, wenn es feste ruhige Zeiten gibt.', text: 'Ich finde die Idee gut, solange es feste Ruhezeiten gibt. Zum Beispiel: vormittags still, abends Programm. Dann haben alle etwas davon.' },
      { name: 'Stefan, 29, Leipzig', yes: false, why: 'Er braucht die Bibliothek zum Lernen.', text: 'Ich bereite mich gerade auf eine wichtige Prüfung vor. Zu Hause habe ich keinen Platz, deshalb lerne ich in der Bibliothek. Mehr Lärm kann ich nicht gebrauchen.' },
      { name: 'Nadine, 38, Leipzig', yes: true, why: 'Ihre Kinder lesen dadurch mehr.', text: 'Meine Kinder waren früher nie gern in der Bibliothek. Seit es dort Spielenachmittage gibt, wollen sie jede Woche hin und bringen sogar Bücher mit nach Hause.' },
      { name: 'Bernd, 66, Schkeuditz', yes: false, why: 'Andere Orte bieten das schon an.', text: 'Konzerte und Lesungen gibt es in unserer Stadt schon genug, in Cafés, Kirchen und im Kulturhaus. Die Bibliothek muss das nicht auch noch machen.' },
    ],
  },
  rules: {
    context: 'Sie möchten einen Gruppenraum in der Stadtbibliothek buchen und lesen die Regeln.',
    text: `Stadtbibliothek – Gruppenräume

Buchung
Gruppenräume können Sie online oder an der Information buchen, höchstens zwei Wochen im Voraus. Pro Person und Woche sind zwei Buchungen möglich. Sie brauchen einen gültigen Bibliotheksausweis.

Gruppengröße
Die Räume sind für drei bis acht Personen geeignet. Einzelpersonen nutzen bitte die Arbeitsplätze im Lesesaal.

Wenn Sie nicht kommen
Bitte sagen Sie Ihre Buchung ab, wenn Sie den Raum nicht brauchen. Ist ein Raum 15 Minuten nach Beginn noch leer, kann er an andere vergeben werden.

Im Raum
Essen ist nicht erlaubt, Getränke mit Deckel schon. Den Bildschirm können Sie mit Ihrem Laptop verbinden; die Kabel bekommen Sie an der Information. Bitte verlassen Sie den Raum so, wie Sie ihn vorgefunden haben.`,
    items: [
      { q: 'Wie früh kann man einen Gruppenraum reservieren?', o: ['Bis zu zwei Wochen vorher.', 'Nur am selben Tag.', 'Bis zu einem Monat vorher.'], a: 0, why: 'Höchstens zwei Wochen im Voraus.' },
      { q: 'Wer darf einen Gruppenraum nicht benutzen?', o: ['Eine Gruppe von fünf Leuten.', 'Eine Person, die allein lernen will.', 'Schüler.'], a: 1, why: 'Einzelpersonen nutzen den Lesesaal.' },
      { q: 'Was passiert, wenn eine Gruppe 20 Minuten zu spät kommt?', o: ['Sie muss eine Gebühr bezahlen.', 'Sie bekommt einen anderen Raum.', 'Vielleicht arbeitet dort schon eine andere Gruppe.'], a: 2, why: 'Nach 15 Minuten kann der Raum an andere vergeben werden.' },
      { q: 'Was bekommt man an der Information?', o: ['Kabel für den Bildschirm.', 'Etwas zu trinken.', 'Einen Laptop.'], a: 0, why: 'Die Kabel bekommt man an der Information.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Robin, hier ist Mia aus der Stadtbibliothek. Du hast für Freitag den Gruppenraum 3 gebucht. Leider ist dort der Bildschirm kaputt. Ich habe euch deshalb in Raum 5 umgebucht, das ist im gleichen Stock, gleich neben dem Aufzug. Die Zeit bleibt gleich. Bis Freitag!',
      tf: { q: 'Robins Gruppe bekommt einen anderen Raum.', ok: true, why: 'Sie wurde in Raum 5 umgebucht.' },
      mc: { q: 'Warum gibt es eine Änderung?', o: ['Ein Gerät funktioniert nicht.', 'Der Raum ist zu klein.', 'Die Bibliothek ist am Freitag geschlossen.'], a: 0, why: 'Der Bildschirm ist kaputt.' },
    },
    {
      audio: 'Liebe Besucherinnen und Besucher, in einer Viertelstunde beginnt im Veranstaltungssaal im Erdgeschoss die Lesung mit der Autorin Lena Berg. Es gibt noch freie Plätze. Der Eintritt ist frei. Bitte schalten Sie während der Lesung Ihre Handys aus.',
      tf: { q: 'Für die Lesung muss man bezahlen.', ok: false, why: 'Der Eintritt ist frei.' },
      mc: { q: 'Wann beginnt die Lesung?', o: ['Sofort.', 'In einer Stunde.', 'In fünfzehn Minuten.'], a: 2, why: 'In einer Viertelstunde.' },
    },
    {
      audio: 'Und hier noch ein Tipp für das Wochenende: Am Samstag öffnet die Stadtbibliothek ihre Türen für eine „Nacht der Bibliotheken“. Bis Mitternacht gibt es Führungen durch das Magazin, das man sonst nicht sehen darf, Musik und ein Quiz mit Preisen. Für Kinder gibt es ein eigenes Programm bis 20 Uhr.',
      tf: { q: 'Kinder können bis Mitternacht beim Programm mitmachen.', ok: false, why: 'Das Kinderprogramm geht bis 20 Uhr.' },
      mc: { q: 'Was kann man an diesem Abend besonders sehen?', o: ['Einen neuen Lesesaal.', 'Räume, die sonst nicht offen sind.', 'Eine Ausstellung über Musik.'], a: 1, why: 'Führungen durch das Magazin, das man sonst nicht sehen darf.' },
    },
    {
      audio: 'Hallo, hier ist Paul vom Sprachcafé. Wir brauchen dringend Hilfe! Nächsten Dienstag kommen wahrscheinlich doppelt so viele Leute wie sonst, weil eine neue Integrationsklasse mitmacht. Kannst du vielleicht Kuchen mitbringen oder ein Gespräch an einem Tisch leiten? Sag mir einfach kurz Bescheid.',
      tf: { q: 'Am Dienstag erwartet Paul mehr Gäste als normal.', ok: true, why: 'Doppelt so viele Leute wie sonst.' },
      mc: { q: 'Worum bittet Paul?', o: ['Um Hilfe beim Sprachcafé.', 'Um einen Raum.', 'Um einen Termin für eine Klasse.'], a: 0, why: 'Kuchen mitbringen oder ein Gespräch leiten.' },
    },
    {
      audio: 'Achtung, eine Durchsage: Die Bibliothek schließt in zehn Minuten. Bitte bringen Sie Bücher, die Sie nicht ausleihen möchten, nicht selbst zurück ins Regal, sondern legen Sie sie auf die Wagen an den Treppen. Die Ausleihautomaten im Erdgeschoss sind noch bis zur Schließung in Betrieb.',
      tf: { q: 'Die Besucher sollen die Bücher selbst ins Regal stellen.', ok: false, why: 'Sie sollen sie auf die Wagen an den Treppen legen.' },
      mc: { q: 'Was kann man noch zehn Minuten lang machen?', o: ['Einen Gruppenraum buchen.', 'Bücher am Automaten ausleihen.', 'Im Café etwas trinken.'], a: 1, why: 'Die Ausleihautomaten sind bis zur Schließung in Betrieb.' },
    },
  ],
  guide: {
    context: 'Sie sind in einer Gruppe von neuen Deutschlernenden und machen eine Führung durch die Stadtbibliothek.',
    audio: 'Hallo und herzlich willkommen in der Stadtbibliothek Leipzig! Ich bin Thomas Reuter und arbeite hier im Team für Sprachen und Integration. Heute zeige ich Ihnen, was wir für Menschen anbieten, die Deutsch lernen. Wir beginnen hier im Erdgeschoss. Hinter mir sehen Sie unsere Abteilung „Deutsch lernen“. Dort finden Sie Lehrbücher für alle Niveaus, von A1 bis C1, dazu leichte Romane und Zeitungen in einfacher Sprache. Die Bücher mit den CDs können Sie wie alle anderen vier Wochen ausleihen. Für einen Bibliotheksausweis brauchen Sie nur einen Pass und eine Meldebescheinigung. Bis zum 18. Geburtstag ist er kostenlos, für Erwachsene kostet er 15 Euro im Jahr. Wer einen Leipzig-Pass hat, zahlt nur die Hälfte. Jetzt gehen wir in den ersten Stock. Hier sind die Computer, an denen Sie kostenlos im Internet surfen können, eine Stunde pro Tag. Und zum Schluss mein wichtigster Tipp: Jeden Dienstag um 18 Uhr ist unser Sprachcafé. Da sprechen Sie mit Freiwilligen über alles, was Sie interessiert.',
    items: [
      { q: 'Was findet man in der Abteilung „Deutsch lernen“?', o: ['Nur Wörterbücher.', 'Bücher für Lernende auf verschiedenen Niveaus.', 'Kurse mit einer Lehrerin.'], a: 1, why: 'Lehrbücher für alle Niveaus, leichte Romane und Zeitungen.' },
      { q: 'Was braucht man für einen Ausweis?', o: ['Ein Foto.', 'Eine Bestätigung von der Firma.', 'Den Pass und die Anmeldung der Wohnung.'], a: 2, why: 'Pass und Meldebescheinigung.' },
      { q: 'Wer bezahlt weniger für den Ausweis?', o: ['Menschen mit Leipzig-Pass.', 'Alle Deutschlernenden.', 'Studierende.'], a: 0, why: 'Mit Leipzig-Pass zahlt man die Hälfte.' },
      { q: 'Wie lange kann man täglich die Computer benutzen?', o: ['Eine Stunde.', 'Zwei Stunden.', 'So lange man will.'], a: 0, why: 'Eine Stunde pro Tag.' },
      { q: 'Was empfiehlt Herr Reuter besonders?', o: ['Die Computer im ersten Stock.', 'Die Romane in einfacher Sprache.', 'Ein Treffen, bei dem man Deutsch spricht.'], a: 2, why: 'Das Sprachcafé am Dienstag.' },
    ],
  },
  chat: {
    context: 'Sie sind in der Straßenbahn und hören, wie sich zwei Freunde unterhalten.',
    audio: 'Nora: Robin! Wohin fährst du denn? Robin: Hallo Nora! Zur Stadtbibliothek. Nora: Du? In die Bibliothek? Seit wann liest du denn? Robin: Haha. Ich lese da nicht, ich nähe. Nora: Du nähst? Robin: Ja, in der Bibliothek gibt es eine Ecke mit Nähmaschinen. Ich will die Hose kürzer machen, die ich letzte Woche gekauft habe. Eine Mitarbeiterin erklärt mir heute, wie das geht. Nora: Das ist ja witzig. Kostet das was? Robin: Nein, man braucht nur einen Ausweis. Den hatte ich mir sowieso für den Gruppenraum geholt. Nora: Was für ein Gruppenraum? Robin: Für unser Vereinsvideo. Wir haben da drei Abende gearbeitet. Das war super, viel besser als bei mir in der kleinen Wohnung. Nora: Hm, vielleicht sollte ich da auch mal für meine Prüfung lernen. Zu Hause lenken mich meine Mitbewohner immer ab. Robin: Mach das! Im zweiten Stock ist es ganz still. Aber geh früh hin, am Nachmittag sind die Plätze oft alle weg. Nora: Danke für den Tipp. Ich muss jetzt hier aussteigen. Viel Spaß beim Nähen!',
    items: [
      { q: 'Nora ist überrascht, dass Robin in die Bibliothek fährt.', ok: true, why: '„Du? In die Bibliothek?“' },
      { q: 'Robin möchte in der Bibliothek ein Buch über Mode ausleihen.', ok: false, why: 'Er will dort nähen.' },
      { q: 'Robin möchte eine Hose ändern, die noch ganz neu ist.', ok: true, why: 'Er will die Hose kürzer machen, die er letzte Woche gekauft hat.' },
      { q: 'Für die Nähmaschinen muss man extra bezahlen.', ok: false, why: 'Es kostet nichts, man braucht nur einen Ausweis.' },
      { q: 'Robin hat mit seinen Freunden mehrmals im Gruppenraum gearbeitet.', ok: true, why: 'Drei Abende.' },
      { q: 'Nora kann zu Hause gut lernen.', ok: false, why: 'Ihre Mitbewohner lenken sie ab.' },
      { q: 'Robin rät Nora, am Vormittag in die Bibliothek zu gehen.', ok: true, why: 'Am Nachmittag sind die Plätze oft weg.' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Stadtgespräch“ diskutiert mit der Bibliothekarin Ines Wagner und dem Stadtrat Dieter Busch zum Thema „Brauchen wir noch öffentliche Bibliotheken?“.',
    example: { q: 'Viele Menschen lesen heute Texte vor allem am Bildschirm.', who: 0 },
    speakers: ['Moderatorin', 'Frau Wagner', 'Herr Busch'],
    audio: 'Moderatorin: Herzlich willkommen beim „Stadtgespräch“. Heute lesen viele Menschen Texte vor allem am Bildschirm. Brauchen wir dann überhaupt noch Bibliotheken? Darüber spreche ich mit Ines Wagner, sie leitet die Stadtbibliothek, und mit Dieter Busch, er ist Mitglied im Stadtrat. Herr Busch, in Ihrer Partei gibt es Stimmen, die Geld bei der Bibliothek sparen wollen. Herr Busch: Das stimmt. Die Stadt muss sparen, und wir fragen uns, ob wir wirklich drei Stadtteilbibliotheken brauchen. Viele Bücher kann man heute digital ausleihen. Frau Wagner: Aber gerade die kleinen Bibliotheken in den Stadtteilen sind wichtig. Dorthin kommen ältere Menschen und Kinder, die nicht in die Innenstadt fahren können. Moderatorin: Eine Hörerin hat uns geschrieben, dass sie die Bibliothek vor allem wegen des kostenlosen Internets besucht. Frau Wagner: Das hören wir oft. Nicht jeder hat zu Hause einen Computer. Bei uns kann man zum Beispiel Bewerbungen schreiben und ausdrucken. Herr Busch: Das ist ein guter Punkt, das gebe ich zu. Aber vielleicht könnte man die Bibliotheken mit anderen Einrichtungen zusammenlegen, zum Beispiel mit der Volkshochschule. Frau Wagner: Darüber kann man reden, solange die Öffnungszeiten nicht kürzer werden. Moderatorin: Was wünschen Sie sich für die Zukunft? Herr Busch: Dass die Bibliothek mehr Besucher anzieht, besonders junge Leute. Frau Wagner: Das tun wir schon, mit Spieleabenden und unserer Werkstatt. Ich wünsche mir, dass die Politik das auch sieht. Moderatorin: Vielen Dank. Ihre Meinung können Sie uns gern bis morgen auf unserer Internetseite schreiben.',
    items: [
      { q: 'Die Stadt braucht vielleicht nicht so viele kleine Bibliotheken.', who: 2 },
      { q: 'Für ältere Menschen und Kinder sind Bibliotheken in der Nähe wichtig.', who: 1 },
      { q: 'Eine Zuhörerin nutzt in der Bibliothek vor allem das Internet.', who: 0 },
      { q: 'Manche Menschen haben zu Hause keinen Computer.', who: 1 },
      { q: 'Man könnte die Bibliothek mit einer anderen Einrichtung verbinden.', who: 2 },
      { q: 'Die Bibliothek sollte mehr junge Menschen erreichen.', who: 2 },
      { q: 'Politiker sollten sehen, was die Bibliothek schon anbietet.', who: 1 },
      { q: 'Die Hörer können ihre Meinung im Internet sagen.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie waren gestern bei einer Veranstaltung in der Stadtbibliothek. Ihre Freundin Marta konnte nicht mitkommen. Schreiben Sie Marta eine E-Mail.',
      points: ['Beschreiben Sie: Was war das für eine Veranstaltung?', 'Begründen Sie: Was hat Ihnen besonders gefallen?', 'Machen Sie einen Vorschlag für das nächste Mal.'],
      words: 80,
      model: 'Liebe Marta,\n\nschade, dass du gestern nicht dabei warst! In der Stadtbibliothek gab es einen Spieleabend. Wir haben mit fremden Leuten Brettspiele gespielt, und am Ende gab es ein Quiz über Leipzig. Besonders gefallen hat mir, dass so viele verschiedene Menschen da waren: Studenten, Familien und auch ein paar Rentner. Ich habe viel Deutsch gesprochen und zwei nette Leute kennengelernt. Nächsten Monat gibt es wieder einen Spieleabend. Wollen wir zusammen hingehen?\n\nLiebe Grüße\nTarek',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Forum der Stadt diskutieren Bürger darüber, ob die Stadtbibliothek sonntags geöffnet sein soll. Sie lesen den Beitrag von Frank: „Sonntags sollen die Leute frei haben. Die Bibliothek muss da nicht offen sein.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Franks Meinung.', 'Nennen Sie Gründe für oder gegen die Öffnung am Sonntag.', 'Machen Sie einen Vorschlag.'],
      words: 80,
      model: 'Hallo Frank,\n\nich verstehe, dass die Mitarbeiter auch einen freien Tag brauchen. Trotzdem finde ich eine Öffnung am Sonntag sinnvoll. Viele Menschen arbeiten unter der Woche bis abends und haben nur am Wochenende Zeit. Familien könnten sonntags gemeinsam Bücher aussuchen. Man könnte die Bibliothek zum Beispiel sonntags nur von 12 bis 17 Uhr öffnen und dafür am Montag schließen. So hätten die Mitarbeiter trotzdem zwei freie Tage.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie haben für Samstag einen Gruppenraum in der Bibliothek gebucht. Ihre Gruppe kann aber erst am Sonntag. Schreiben Sie an Frau Becker von der Stadtbibliothek.',
      points: ['Sagen Sie die Buchung ab.', 'Fragen Sie nach einem anderen Termin.'],
      words: 40,
      model: 'Sehr geehrte Frau Becker,\n\nich habe für Samstag von 10 bis 13 Uhr den Gruppenraum 2 gebucht. Leider kann meine Gruppe an diesem Tag nicht kommen. Ist der Raum vielleicht am Sonntag zur gleichen Zeit frei?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner einen Ideenabend in der Stadtbibliothek planen, bei dem Bürger Vorschläge für neue Angebote machen.',
    points: ['Wann und wie lange?', 'Wen laden wir ein?', 'Wie machen wir Werbung?', 'Essen und Getränke?', 'Wer schreibt die Ideen auf?'],
    topics: ['Brauchen wir noch öffentliche Bibliotheken?', 'Sollten öffentliche Bibliotheken auch am Sonntag geöffnet sein?'],
    partner: 'Ich spreche über die Frage, ob Bibliotheken auch am Sonntag geöffnet sein sollten. Ich habe unter der Woche wenig Zeit, deshalb gehe ich am liebsten am Wochenende. In Dänemark, wo mein Bruder wohnt, sind viele Bibliotheken jeden Tag offen. Ein Vorteil ist, dass Familien zusammen hingehen können. Ein Nachteil ist, dass das Personal am Sonntag arbeiten muss. Ich bin für ein paar Stunden am Sonntag. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wann waren Sie zum letzten Mal in einer Bibliothek?“',
    model: 'Ich spreche heute über die Frage, ob wir noch öffentliche Bibliotheken brauchen. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich gehe jede Woche in die Stadtbibliothek, weil ich dort ruhig lernen kann. In Vietnam, wo ich herkomme, gibt es in kleinen Städten oft keine Bibliothek. Ein Vorteil von Bibliotheken ist, dass alle Menschen kostenlos lernen können. Ein Nachteil ist, dass sie für die Stadt teuer sind. Ich finde, wir brauchen sie unbedingt. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Bibliotheken am Sonntag geöffnet sein sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Ich arbeite im Schichtdienst und habe oft nur sonntags frei. In Brasilien sind die Bibliotheken am Sonntag meistens geschlossen. Ein Vorteil wäre, dass mehr Menschen kommen könnten. Ein Nachteil ist, dass es mehr Geld kostet. Ich bin trotzdem dafür. Danke.',
  },
});
