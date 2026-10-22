import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 8 (topic and blog idea from Codex's case 8; fictional people and places). */
export const B1_TEST_08 = buildB1({
  number: 8,
  title: 'Digitale Hilfe zwischen Generationen',
  photo: { cell: 7, alt: 'Ein junger Mann zeigt einem älteren Mann etwas am Computer' },
  blog: {
    text: `HassansNachbarschaft.de – Geschichten aus unserem Haus

Sonntag, 19. Januar

Vor ein paar Wochen hat mein Nachbar, Herr Wendt, bei mir geklingelt. Er ist 79 und wollte online einen Termin beim Bürgeramt buchen, weil man dort telefonisch kaum noch durchkommt. Mit dem Formular kam er aber nicht zurecht. Wir saßen fast eine Stunde zusammen an seinem Laptop, bis der Termin endlich gebucht war.

Ein paar Tage später hat er mich gefragt, ob ich auch seinen Freunden helfen könnte. Allein schaffe ich das natürlich nicht, ich arbeite ja Vollzeit. Also habe ich bei der Hochschule nachgefragt, und zwei Studentinnen haben sich sofort gemeldet. Seit Dezember treffen wir uns jeden Mittwochnachmittag im Gemeinschaftsraum unseres Hauses.

Jeder bringt sein eigenes Gerät mit, also Handy, Tablet oder Laptop. Das ist wichtig, denn die Leute sollen ja zu Hause allein weitermachen können. Eine Regel haben wir von Anfang an aufgestellt: Wir schreiben keine Passwörter auf und fragen auch nicht danach. Jeder notiert seine Passwörter selbst an einem sicheren Ort.

Beim letzten Treffen hat Frau Kühn erzählt, dass sie eine SMS bekommen hat, angeblich von ihrer Bank. Sie sollte auf einen Link klicken. Zum Glück hat sie es nicht getan. Deshalb wollen wir beim nächsten Mal üben, wie man solche falschen Nachrichten erkennt. Ich glaube, da können auch wir Jüngeren noch etwas lernen.

Euer Hassan`,
    example: { q: 'Herr Wendt brauchte Hilfe bei einem Online-Formular.', a: 'Richtig' },
    items: [
      { q: 'Herr Wendt wollte einen Termin beim Arzt buchen.', ok: false, why: 'Er wollte einen Termin beim Bürgeramt.' },
      { q: 'Am Anfang hat Hassan seinem Nachbarn selbst geholfen.', ok: true, why: 'Sie saßen fast eine Stunde zusammen am Laptop.' },
      { q: 'Hassan leitet den Treff ganz allein.', ok: false, why: 'Zwei Studentinnen helfen mit.' },
      { q: 'Die Teilnehmer lernen an Geräten, die ihnen gehören.', ok: true, why: 'Jeder bringt sein eigenes Gerät mit.' },
      { q: 'Die Helfer schreiben die Passwörter der Teilnehmer auf eine Liste.', ok: false, why: 'Sie schreiben keine Passwörter auf und fragen nicht danach.' },
      { q: 'Frau Kühn hat auf eine falsche Nachricht reagiert.', ok: false, why: 'Sie hat nicht auf den Link geklickt.' },
    ],
  },
  articles: [
    {
      text: `Wenn Schüler zu Lehrern werden

Am Gymnasium in Weimar läuft seit einem Jahr ein ungewöhnliches Projekt: Schülerinnen und Schüler der zehnten Klasse geben älteren Menschen aus der Stadt Unterricht am Handy und am Computer. Jeden Donnerstag nach der sechsten Stunde kommen etwa fünfzehn Seniorinnen und Senioren in die Schule. Jeder bekommt einen eigenen jungen „Lehrer“.

Gelernt wird, was die Teilnehmenden brauchen: Fotos an die Enkel schicken, eine Fahrkarte im Internet kaufen oder mit dem Arzt per Video sprechen. „Am Anfang hatten viele Angst, etwas kaputtzumachen“, erzählt Lehrerin Sabine Engel, die das Projekt leitet. „Die Jugendlichen sind da sehr geduldig.“

Für die Schüler ist das Projekt freiwillig. Sie bekommen dafür keine Noten, aber eine Bestätigung, die sie später bei Bewerbungen nutzen können. Viele sagen, sie hätten selbst viel gelernt – vor allem, Dinge einfach zu erklären.

aus einer Thüringer Zeitung`,
      example: { q: 'Die älteren Menschen kommen …', a: 'einmal pro Woche in die Schule.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['eine neue Schule in Weimar.', 'Handys im Unterricht.', 'Jugendliche, die älteren Menschen bei der Technik helfen.'], a: 2, why: 'Schüler geben Senioren Unterricht am Handy und am Computer.' },
        { q: 'Was lernen die Senioren?', o: ['Dinge, die sie in ihrem Alltag brauchen.', 'Programmieren.', 'Nur Fotos machen.'], a: 0, why: 'Fotos schicken, Fahrkarten kaufen, mit dem Arzt per Video sprechen.' },
        { q: 'Was bekommen die Schüler für ihre Hilfe?', o: ['Bessere Noten.', 'Ein Schreiben, das ihnen bei der Jobsuche hilft.', 'Geld.'], a: 1, why: 'Eine Bestätigung für spätere Bewerbungen.' },
      ],
    },
    {
      text: `Termin nur noch online?

Seit Anfang des Jahres vergibt das Bürgeramt in Gera Termine fast nur noch über das Internet. Wer einen neuen Personalausweis braucht oder umgezogen ist, soll seinen Termin auf der Internetseite der Stadt buchen. Die Telefonnummer gibt es zwar noch, sie ist aber nur zwei Stunden am Tag besetzt.

Der Seniorenbeirat der Stadt kritisiert die Änderung. „Viele ältere Menschen haben keinen Computer oder kommen mit den Formularen nicht zurecht“, sagt der Vorsitzende Horst Bauer. Er fordert, dass man mindestens an einem Tag pro Woche auch ohne Termin ins Amt kommen kann.

Die Stadt verteidigt das neue System. Die Wartezeiten seien deutlich kürzer geworden, weil die Mitarbeiter ihre Arbeit besser planen können. Für Menschen ohne Internet gibt es außerdem Hilfe in den Stadtteilbüros: Dort buchen Mitarbeiter den Termin gemeinsam mit den Bürgern.

aus einer deutschen Regionalzeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['man für das Bürgeramt jetzt meistens im Internet einen Termin braucht.', 'das Bürgeramt geschlossen wird.', 'Personalausweise teurer werden.'], a: 0, why: 'Das Amt vergibt Termine fast nur noch online.' },
        { q: 'Was fordert Herr Bauer?', o: ['Mehr Computer für Senioren.', 'Längere Zeiten am Telefon.', 'Einen Tag, an dem man ohne Termin kommen kann.'], a: 2, why: 'Mindestens einen Tag pro Woche ohne Termin.' },
        { q: 'Was sagt die Stadt?', o: ['Man muss jetzt länger warten.', 'Wer kein Internet hat, bekommt in Büros im Stadtteil Hilfe.', 'Das System wird wieder geändert.'], a: 1, why: 'In den Stadtteilbüros buchen Mitarbeiter den Termin mit den Bürgern.' },
      ],
    },
  ],
  ads: {
    context: 'Ältere Menschen aus Ihrer Nachbarschaft und ihre Familien suchen Hilfe und Angebote.',
    example: { q: 'Herr Böhm möchte in seinem Bad Griffe zum Festhalten anbringen lassen.', a: 9 },
    ads: [
      'Tablet-Kurs 60+\nFünf Vormittage in kleiner Gruppe: E-Mails, Fotos, Videoanrufe. Geräte zum Ausleihen sind vorhanden.\nwww.vhs-erfurt.de',
      'Fahrdienst „Mobil im Alter“\nWir bringen Sie zum Arzt, zum Einkaufen oder zu Freunden. Auch mit Rollstuhl möglich. Bitte zwei Tage vorher anrufen.\nTel. 0361 55 20 18',
      'Hausnotruf\nEin Knopf am Handgelenk – und im Notfall ist sofort jemand da. Rund um die Uhr. Erster Monat kostenlos.\nwww.hausnotruf-thueringen.de',
      'Smartphone-Sprechstunde\nJeden Dienstag 14–16 Uhr im Café Miteinander: Jugendliche helfen bei Fragen rund ums Handy. Ohne Anmeldung, kostenlos.\nwww.cafe-miteinander.de',
      'Essen auf Rädern\nWarmes Mittagessen täglich nach Hause geliefert, auch am Wochenende. Drei Menüs zur Auswahl.\nTel. 0361 42 11 90',
      'Seniorentanz\nJeden Freitag um 15 Uhr im Bürgerhaus. Keine Vorkenntnisse nötig, auch ohne Partner.\nwww.buergerhaus-erfurt.de',
      'Vorlesepaten\nEhrenamtliche lesen Menschen, die schlecht sehen, die Zeitung oder Briefe vor. Besuche zu Hause nach Absprache.\nvorlesen@nachbarschaft-erfurt.de',
      'Computer-Reparatur\nIhr PC ist langsam oder startet nicht? Wir reparieren alle Marken, auch Laptops. Wir holen das Gerät auch ab.\nwww.pc-werkstatt-erfurt.de',
      'Gedächtnistraining\nSpielerisch fit im Kopf: Übungen in der Gruppe, mittwochs um 10 Uhr in der Stadtbibliothek.\nwww.stadtbibliothek-erfurt.de',
      'Sicher wohnen im Alter\nWir beraten Sie, wie Ihre Wohnung sicherer wird: Haltegriffe, Rampen, Dusche ohne Stufe.\nTel. 0361 66 70 25',
    ],
    situations: [
      { q: 'Frau Lorenz möchte lernen, mit ihren Enkeln in Australien per Video zu telefonieren. Sie hat noch kein eigenes Gerät.', a: 0, why: 'a) Tablet-Kurs mit Leihgeräten.' },
      { q: 'Herr Peters kann nicht mehr Auto fahren und braucht nächste Woche eine Fahrt zur Augenärztin.', a: 1, why: 'b) Fahrdienst zum Arzt, zwei Tage vorher anrufen.' },
      { q: 'Die Tochter von Frau Scholz macht sich Sorgen, weil ihre Mutter allein lebt und nachts stürzen könnte.', a: 2, why: 'c) Hausnotruf rund um die Uhr.' },
      { q: 'Herr Frank hat eine Frage zu seinem neuen Handy und möchte einfach ohne Termin vorbeikommen.', a: 3, why: 'd) Smartphone-Sprechstunde ohne Anmeldung.' },
      { q: 'Frau Albrecht kocht nicht mehr gern und möchte jeden Tag ein warmes Essen bekommen.', a: 4, why: 'e) Essen auf Rädern.' },
      { q: 'Herr Krause sucht jemanden, der einmal pro Woche seine Wohnung putzt.', a: null, why: 'Keine Anzeige bietet Hilfe beim Putzen an.' },
      { q: 'Frau Dietrich sieht schlecht und braucht jemanden, der ihr ihre Post vorliest.', a: 6, why: 'g) Vorlesepaten lesen Briefe vor.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel darüber, dass Banken auf dem Land ihre Filialen schließen und nur noch Online-Banking anbieten wollen.',
    question: 'Ist die Person dafür, die Bankfilialen zu schließen?',
    example: { name: 'Helga, 81, Gotha', yes: false, text: 'Ich gehe jeden Monat zur Bank und hebe meine Rente ab. Dort kennt man mich, und man hilft mir. Mit einem Computer kann ich nicht umgehen. Die Filialen müssen bleiben!' },
    people: [
      { name: 'Lukas, 26, Erfurt', yes: true, why: 'Online geht alles schneller; teure Gebäude braucht man nicht.', text: 'Ich war seit Jahren nicht mehr in einer Filiale. Alles geht online, schneller und rund um die Uhr. Warum sollten wir alle für teure Gebäude bezahlen, die kaum jemand nutzt?' },
      { name: 'Brigitte, 63, Arnstadt', yes: false, why: 'Ohne Bank verliert das Dorf einen Treffpunkt.', text: 'Bei uns im Dorf war die Bank der letzte Ort, an dem man sich getroffen hat. Jetzt gibt es keinen Laden mehr, keine Post und bald auch keine Bank. Das macht das Leben auf dem Land kaputt.' },
      { name: 'Mehmet, 45, Jena', yes: true, why: 'Mit einer mobilen Bank im Dorf ist er einverstanden.', text: 'Ich verstehe die Sorgen der Älteren. Aber die Banken können nicht ewig Filialen bezahlen, die sich nicht lohnen. Wenn dafür einmal pro Woche ein Bus als mobile Bank ins Dorf kommt, bin ich einverstanden.' },
      { name: 'Ursula, 72, Ilmenau', yes: false, why: 'Online-Banking ist ihr zu unsicher.', text: 'Online-Banking ist mir zu unsicher. Ständig liest man von Betrügern im Internet. Ich will mit einem Menschen sprechen, wenn es um mein Geld geht.' },
      { name: 'Jonas, 31, Weimar', yes: true, why: 'Statt Filialen sollen Banken Kurse für Senioren anbieten.', text: 'Meine Oma hat mit 80 Jahren Online-Banking gelernt, mit etwas Hilfe von mir. Es geht also, wenn man will. Statt Filialen sollten die Banken lieber Kurse für Senioren anbieten.' },
      { name: 'Karl, 58, Sömmerda', yes: false, why: 'Er braucht eine Möglichkeit, Bargeld einzuzahlen.', text: 'Ich bin Handwerker und bekomme oft Bargeld von Kunden. Das muss ich irgendwo einzahlen. Der nächste Automat, der Geld annimmt, ist schon jetzt 20 Kilometer entfernt.' },
      { name: 'Sophie, 22, Erfurt', yes: true, why: 'Für sie ist die Zukunft digital.', text: 'Für mich ist eine Filiale wie ein Museum. Ich mache alles mit dem Handy. Die Zukunft ist digital, und je schneller wir uns daran gewöhnen, desto besser.' },
    ],
  },
  rules: {
    context: 'Sie möchten im Stadtteilzentrum einen Computer benutzen und lesen die Regeln.',
    text: `Offener Computerraum im Stadtteilzentrum – Nutzungsregeln

Öffnungszeiten
Der Computerraum ist montags bis freitags von 10 bis 18 Uhr geöffnet. Am Dienstagvormittag finden dort Kurse statt; für andere Besucher ist der Raum dann geschlossen.

Nutzung
Jeder darf einen Computer bis zu einer Stunde nutzen. Wenn niemand wartet, können Sie länger bleiben. Melden Sie sich bitte am Empfang an; Sie brauchen dafür keinen Ausweis.

Drucken
Ausdrucke kosten 10 Cent pro Seite. Bewerbungsunterlagen drucken wir für Arbeitssuchende kostenlos, bis zu 20 Seiten im Monat.

Datenschutz
Melden Sie sich nach der Nutzung bitte von allen Konten ab. Speichern Sie keine Dateien auf dem Computer; alle Daten werden beim Ausschalten gelöscht. Bei Fragen hilft Ihnen unser Team gern.`,
    items: [
      { q: 'Wann kann man den Computerraum nicht frei benutzen?', o: ['Am Dienstagmorgen.', 'Am Freitagnachmittag.', 'Am Montag.'], a: 0, why: 'Am Dienstagvormittag finden Kurse statt.' },
      { q: 'Wie lange darf man an einem Computer arbeiten?', o: ['Immer nur eine Stunde.', 'Länger als eine Stunde, wenn kein anderer warten muss.', 'So lange man will.'], a: 1, why: 'Bis zu einer Stunde, länger, wenn niemand wartet.' },
      { q: 'Wer kann kostenlos drucken?', o: ['Alle Besucher bis 20 Seiten.', 'Nur Teilnehmer der Kurse.', 'Menschen, die eine Stelle suchen, für ihre Bewerbung.'], a: 2, why: 'Bewerbungsunterlagen für Arbeitssuchende, bis zu 20 Seiten im Monat.' },
      { q: 'Was passiert mit gespeicherten Dateien?', o: ['Sie werden gelöscht.', 'Das Team schickt sie per E-Mail.', 'Sie bleiben einen Tag gespeichert.'], a: 0, why: 'Alle Daten werden beim Ausschalten gelöscht.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Frau Kühn, hier spricht Herr Schmidt von der Sparkasse. Wir haben gehört, dass Sie eine verdächtige Nachricht bekommen haben. Ganz wichtig: Wir fragen Sie niemals per SMS oder E-Mail nach Ihrem Passwort. Bitte kommen Sie in den nächsten Tagen in unsere Filiale am Anger, dann prüfen wir gemeinsam Ihr Konto. Bringen Sie bitte Ihren Ausweis mit.',
      tf: { q: 'Die Bank bittet Frau Kühn, ihr Passwort per SMS zu schicken.', ok: false, why: 'Die Bank fragt niemals per SMS nach dem Passwort.' },
      mc: { q: 'Was soll Frau Kühn tun?', o: ['Persönlich in die Bank kommen.', 'Zurückrufen.', 'Ihr Konto schließen.'], a: 0, why: 'In die Filiale kommen und das Konto gemeinsam prüfen.' },
    },
    {
      audio: 'Und jetzt ein Tipp für Seniorinnen und Senioren: Die Stadtbibliothek bietet ab nächster Woche eine kostenlose Handysprechstunde an. Jeden Montag von 10 bis 12 Uhr beantworten Mitarbeiterinnen Fragen rund um Smartphone und Tablet. Eine Anmeldung ist nicht nötig. Wer kein eigenes Gerät hat, kann eines vor Ort ausprobieren.',
      tf: { q: 'Die Sprechstunde kostet nichts.', ok: true, why: 'Es ist eine kostenlose Handysprechstunde.' },
      mc: { q: 'Was können Menschen ohne Handy machen?', o: ['Ein Gerät kaufen.', 'In der Bibliothek ein Gerät testen.', 'Ein Handy ausleihen und mitnehmen.'], a: 1, why: 'Man kann vor Ort eines ausprobieren.' },
    },
    {
      audio: 'Achtung, eine Information für alle Reisenden: Der Fahrkartenautomat an Gleis 2 ist zurzeit außer Betrieb. Bitte benutzen Sie den Automaten in der Bahnhofshalle oder kaufen Sie Ihre Fahrkarte mit der App. Im Reisezentrum hilft man Ihnen gern, auch beim Herunterladen der App. Das Reisezentrum ist heute bis 20 Uhr geöffnet.',
      tf: { q: 'Ein Automat am Bahnhof funktioniert gerade nicht.', ok: true, why: 'Der Automat an Gleis 2 ist außer Betrieb.' },
      mc: { q: 'Wobei hilft das Reisezentrum außerdem?', o: ['Bei der Reparatur des Automaten.', 'Beim Tragen des Gepäcks.', 'Bei Fragen zur Fahrkarten-App.'], a: 2, why: 'Auch beim Herunterladen der App.' },
    },
    {
      audio: 'Hallo Hassan, hier ist Lea, eine der Studentinnen. Ich bin am Mittwoch leider krank und kann nicht zum Treff kommen. Meine Mitbewohnerin Nora würde mich aber vertreten. Sie studiert Informatik und kennt sich gut mit Handys aus. Ist das in Ordnung für dich? Dann schicke ich ihr die Adresse. Schreib mir einfach kurz zurück.',
      tf: { q: 'Lea kommt am Mittwoch zum Treff.', ok: false, why: 'Sie ist krank.' },
      mc: { q: 'Was schlägt Lea vor?', o: ['Den Treff zu verschieben.', 'Dass eine andere Person für sie kommt.', 'Über das Internet zu helfen.'], a: 1, why: 'Ihre Mitbewohnerin Nora würde sie vertreten.' },
    },
    {
      audio: 'Und nun das Wetter für Thüringen. In der Nacht kann es auf den Straßen glatt werden, die Temperaturen sinken bis auf minus fünf Grad. Morgen früh gibt es im Thüringer Wald Schnee. Im Laufe des Tages wird es sonniger, aber kalt bleibt es mit höchstens zwei Grad. Ältere Menschen sollten morgen früh besonders vorsichtig sein, wenn sie zu Fuß unterwegs sind.',
      tf: { q: 'In der Nacht wird es sehr kalt.', ok: true, why: 'Bis auf minus fünf Grad.' },
      mc: { q: 'Was wird für den Morgen gesagt?', o: ['Wer zu Fuß geht, sollte gut aufpassen.', 'Es regnet stark.', 'Die Sonne scheint den ganzen Tag.'], a: 0, why: 'Ältere Menschen sollen zu Fuß besonders vorsichtig sein.' },
    },
  ],
  guide: {
    context: 'Sie besuchen mit einer Seniorengruppe ein Computermuseum und nehmen an einer Führung teil.',
    audio: 'Guten Tag, meine Damen und Herren, herzlich willkommen im Computermuseum! Ich bin Tobias Wagner und begleite Sie heute etwa eine Stunde durch unsere Ausstellung. Wir beginnen im Erdgeschoss mit den ersten Rechenmaschinen. Sie sind über hundert Jahre alt und funktionierten noch ganz ohne Strom. Im ersten Stock sehen Sie dann Computer aus den Siebziger- und Achtzigerjahren. Einige von Ihnen haben vielleicht noch selbst mit solchen Geräten gearbeitet. An vielen Computern dürfen Sie selbst etwas ausprobieren und sogar alte Spiele spielen. Nur die Geräte hinter Glas bitte nicht berühren. Im zweiten Stock zeigen wir, wie Handys entstanden sind. Dort gibt es auch eine kleine Ecke, in der Ihnen unsere jungen Mitarbeiter Ihr eigenes Smartphone erklären, wenn Sie Fragen haben. Der Aufzug ist leider gerade kaputt, deshalb müssen wir die Treppe nehmen. Wer nicht gut gehen kann, sagt mir bitte Bescheid, dann finden wir eine Lösung. Am Ende gibt es im Café für alle Kaffee und Kuchen, das ist im Eintritt enthalten.',
    items: [
      { q: 'Was ist besonders an den ersten Rechenmaschinen?', o: ['Sie brauchten keinen Strom.', 'Sie kommen aus den Achtzigerjahren.', 'Man darf sie benutzen.'], a: 0, why: 'Sie funktionierten ganz ohne Strom.' },
      { q: 'Im ersten Stock dürfen die Besucher …', o: ['nur schauen.', 'an manchen Geräten spielen.', 'Computer kaufen.'], a: 1, why: 'An vielen Computern darf man alte Spiele spielen.' },
      { q: 'Was bietet das Museum im zweiten Stock an?', o: ['Einen Handyverkauf.', 'Einen Kurs für Kinder.', 'Hilfe beim eigenen Handy.'], a: 2, why: 'Junge Mitarbeiter erklären das eigene Smartphone.' },
      { q: 'Warum muss die Gruppe zu Fuß nach oben gehen?', o: ['Weil Treppensteigen gesund ist.', 'Weil der Lift nicht funktioniert.', 'Weil der Lift nur für Mitarbeiter ist.'], a: 1, why: 'Der Aufzug ist gerade kaputt.' },
      { q: 'Was gibt es am Ende?', o: ['Ein Geschenk.', 'Einen Film.', 'Kaffee und Kuchen ohne zusätzliche Kosten.'], a: 2, why: 'Das ist im Eintritt enthalten.' },
    ],
  },
  chat: {
    context: 'Sie sind in der Straßenbahn und hören, wie sich eine Großmutter und ihr Enkel unterhalten.',
    audio: 'Enkel: Oma, du hast ja ein neues Handy! Seit wann? Oma: Seit letzter Woche. Dein Vater hat es mir zum Geburtstag geschenkt. Ich wollte eigentlich keins, aber er hat gesagt, dann können wir uns öfter sehen, mit diesen Videoanrufen. Enkel: Und, hast du es schon ausprobiert? Oma: Einmal, mit deiner Tante in München. Aber ich habe nur ihre Stirn gesehen, sie hat das Handy falsch gehalten. Enkel: Typisch Tante Gabi. Kommst du mit den Tasten zurecht? Oma: Es gibt ja keine Tasten mehr! Alles mit dem Finger. Die Schrift war mir zu klein, aber im Computertreff hat mir eine junge Frau gezeigt, wie man sie größer macht. Enkel: Du gehst in einen Computertreff? Oma: Jeden Mittwoch, im Haus von meiner Freundin Erika. Da sind wir zehn Leute, und zwei Studentinnen helfen uns. Enkel: Das ist toll, Oma. Soll ich dir am Wochenende auch etwas zeigen? Oma: Gern. Ich möchte lernen, wie man Fotos verschickt. Dann schicke ich dir Bilder von meinem Garten. Enkel: Abgemacht. Ich komme am Samstag nach dem Fußball. Oma: Dann backe ich einen Kuchen.',
    items: [
      { q: 'Die Großmutter hat sich das Handy selbst gekauft.', ok: false, why: 'Ihr Sohn hat es ihr geschenkt.' },
      { q: 'Die Oma wollte zuerst kein Smartphone.', ok: true, why: '„Ich wollte eigentlich keins …“' },
      { q: 'Beim ersten Videoanruf hat alles gut funktioniert.', ok: false, why: 'Sie hat nur die Stirn der Tante gesehen.' },
      { q: 'Im Computertreff hat die Oma gelernt, die Buchstaben größer zu machen.', ok: true, why: 'Eine junge Frau hat es ihr gezeigt.' },
      { q: 'Beim Treff helfen junge Leute.', ok: true, why: 'Zwei Studentinnen helfen.' },
      { q: 'Die Oma möchte lernen, Bilder zu verschicken.', ok: true, why: 'Sie möchte Fotos von ihrem Garten schicken.' },
      { q: 'Der Enkel besucht die Oma am Sonntag.', ok: false, why: 'Er kommt am Samstag.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Thüringen im Dialog“ diskutiert mit der Seniorenberaterin Renate Fischer und dem IT-Unternehmer Jan Möller zum Thema „Lassen wir ältere Menschen in der digitalen Welt allein?“.',
    example: { q: 'Viele sehr alte Menschen sind nie online.', who: 0 },
    speakers: ['Moderator', 'Frau Fischer', 'Herr Möller'],
    audio: 'Moderator: Guten Abend und willkommen zu „Thüringen im Dialog“. Fast jeder dritte Mensch über 75 in Deutschland nutzt das Internet nie. Gleichzeitig gibt es immer mehr Dinge nur noch online: Termine, Fahrkarten, Bankgeschäfte. Lassen wir die Älteren allein? Bei mir sind Frau Fischer, die seit zwanzig Jahren ältere Menschen berät, und Herr Möller, der eine IT-Firma in Erfurt leitet. Frau Fischer, was erleben Sie in Ihrer Beratung? Frau Fischer: Viele ältere Menschen schämen sich, weil sie mit dem Handy nicht zurechtkommen. Sie trauen sich nicht, ihre Kinder schon wieder zu fragen. Manche verzichten dann lieber auf Hilfen, die ihnen eigentlich zustehen. Herr Möller: Das verstehe ich. Aber ich erlebe auch das Gegenteil. Unter unseren Kunden sind viele Rentner, die sehr gern mit Technik arbeiten, wenn man ihnen genug Zeit gibt. Moderator: Ein Hörer hat uns geschrieben, dass er seit Monaten auf einen Termin beim Amt wartet, weil er keinen Computer hat. Frau Fischer: Solche Fälle kenne ich viele. Ich finde, jede Behörde muss auch ohne Internet erreichbar sein, per Telefon oder persönlich. Herr Möller: Da stimme ich zu. Aber die Programme müssen auch einfacher werden. Viele Seiten sind so kompliziert, dass selbst ich manchmal nicht weiterkomme. Moderator: Wer sollte Kurse für Ältere anbieten? Herr Möller: Firmen wie meine könnten Mitarbeiter einen Tag im Monat freistellen, damit sie in Kursen helfen. Bei uns machen das schon drei Kollegen. Frau Fischer: Das ist schön, aber es reicht nicht. Die Gemeinden müssen feste Angebote schaffen, nicht nur Projekte für ein Jahr. Moderator: Vielen Dank Ihnen beiden für das Gespräch.',
    items: [
      { q: 'Für viele Dinge im Alltag braucht man heute das Internet.', who: 0 },
      { q: 'Manche Ältere fühlen sich schlecht, weil sie das Handy nicht verstehen.', who: 1 },
      { q: 'Viele Rentner lernen gern Neues am Computer, wenn sie genug Zeit haben.', who: 2 },
      { q: 'Ein Zuhörer bekommt ohne Computer keinen Termin.', who: 0 },
      { q: 'Ämter sollten auch telefonisch oder vor Ort zu erreichen sein.', who: 1 },
      { q: 'Manche Internetseiten sind sogar für Fachleute schwierig.', who: 2 },
      { q: 'Firmen könnten Mitarbeitern Zeit geben, um in Kursen zu helfen.', who: 2 },
      { q: 'Gemeinden sollten Kurse anbieten, die es immer gibt.', who: 1 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben am Wochenende Ihrer Großmutter gezeigt, wie man mit dem Handy Videoanrufe macht. Ihr Freund Tim möchte wissen, wie es war. Schreiben Sie Tim eine E-Mail.',
      points: ['Beschreiben Sie: Was haben Sie gemacht?', 'Begründen Sie: Was war schwierig und warum?', 'Machen Sie Tim einen Vorschlag.'],
      words: 80,
      model: 'Hallo Tim,\n\nam Samstag war ich bei meiner Oma und habe ihr gezeigt, wie Videoanrufe funktionieren. Zuerst haben wir ein Programm installiert, dann haben wir meine Tante in Köln angerufen. Schwierig war, dass meine Oma die kleinen Zeichen auf dem Bildschirm kaum sehen konnte. Wir haben die Schrift größer gemacht, und dann ging es besser. Am Ende hat sie sich sehr gefreut. Deine Großeltern wohnen doch auch weit weg. Willst du es mit ihnen nicht auch ausprobieren?\n\nViele Grüße\nMustafa',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Ältere Menschen und das Internet“ gehört. Im Online-Gästebuch der Sendung schreibt Gerhard: „Wer heute kein Internet benutzt, ist selbst schuld. Jeder kann das lernen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Gerhards Meinung.', 'Nennen Sie Gründe, warum manche Menschen kein Internet nutzen.', 'Geben Sie ein Beispiel aus Ihrem Umfeld.'],
      words: 80,
      model: 'Hallo Gerhard,\n\nich finde deine Meinung zu hart. Natürlich kann man auch im Alter noch viel lernen. Aber nicht jeder hat jemanden, der ihm hilft, und manche können schlecht sehen oder ihre Finger nicht gut bewegen. Außerdem kostet ein gutes Handy viel Geld. Mein Nachbar ist 85 und hat Angst, im Internet betrogen zu werden. Ich finde, man sollte solchen Menschen helfen, statt ihnen die Schuld zu geben. Und Ämter müssen auch ohne Internet erreichbar bleiben.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Die Leiterin des Seniorentreffs, Frau Krüger, hat Sie gebeten, am Freitag einen Handykurs zu leiten. Sie können nicht. Schreiben Sie Frau Krüger eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund und schlagen Sie eine andere Person vor.'],
      words: 40,
      model: 'Sehr geehrte Frau Krüger,\n\nvielen Dank für Ihre Anfrage. Leider kann ich am Freitag nicht, weil ich an diesem Tag eine Prüfung habe. Meine Kollegin Frau Yıldız würde den Kurs aber gern übernehmen.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'In Ihrem Haus wohnen viele ältere Menschen. Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner einen Nachmittag mit Hilfe rund ums Handy organisieren.',
    points: ['Wann und wo?', 'Wie die Nachbarn informieren?', 'Welche Themen?', 'Wer hilft mit?', 'Kaffee und Kuchen?'],
    topics: ['Sollten ältere Menschen das Internet lernen?', 'Sollte jede Behörde auch ohne Internet erreichbar sein?'],
    partner: 'Mein Thema ist die Frage, ob jede Behörde auch ohne Internet erreichbar sein sollte. Letztes Jahr wollte ich einen Termin beim Ausländeramt und habe drei Wochen gewartet, weil das Online-System nicht funktioniert hat. In Tunesien, meinem Heimatland, geht man meistens einfach persönlich zum Amt. Ein Vorteil von Online-Terminen ist, dass man nicht lange warten muss. Ein Nachteil ist, dass manche Menschen ausgeschlossen sind. Ich finde, es muss immer auch einen anderen Weg geben. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wem haben Sie schon einmal bei Technik geholfen?“',
    model: 'Ich spreche heute über die Frage, ob ältere Menschen das Internet lernen sollten. Zuerst erzähle ich von meiner Familie, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Mein Vater ist 70 und schreibt mir jeden Tag Nachrichten mit dem Handy. In Polen, wo ich herkomme, haben viele Großeltern Smartphones, damit sie mit ihren Kindern im Ausland sprechen können. Ein Vorteil ist, dass man selbstständiger ist. Ein Nachteil ist, dass es auch Betrüger im Internet gibt. Ich finde, man sollte es lernen, aber mit Hilfe. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Behörden auch ohne Internet erreichbar sein sollten. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Meine Mutter hat keinen Computer und musste für einen neuen Pass meine Hilfe holen. In Kenia, wo ich herkomme, geht man meistens selbst zum Amt. Ein Vorteil von Online-Diensten ist, dass sie schnell sind. Ein Nachteil ist, dass nicht alle sie benutzen können. Ich finde, beides muss möglich sein. Danke.',
  },
});
