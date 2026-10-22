import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 6 (topic and blog idea from Codex's case 6; fictional people, findings and places). */
export const B1_TEST_06 = buildB1({
  number: 6,
  title: 'Saubere Flüsse und gemeinsame Verantwortung',
  photo: { cell: 5, alt: 'Freiwillige sammeln am Flussufer Müll' },
  blog: {
    text: `PassauerPerspektiven.de – Gedanken vom Fluss

Montag, 22. April

Ich wohne seit meiner Kindheit am Inn und gehe fast jeden Abend am Ufer spazieren. Im letzten Herbst ist mir dabei zum ersten Mal richtig aufgefallen, wie viel Müll zwischen den Steinen liegt: Flaschen, Verpackungen, sogar ein alter Schuh. Zuerst habe ich mich nur geärgert. Dann habe ich zwei Freunden aus dem Ruderverein geschrieben, ob wir nicht etwas tun könnten.

Wir haben zuerst bei der Stadt angerufen, um zu fragen, ob wir einfach sammeln dürfen. Die Mitarbeiterin war sofort begeistert. Sie hat uns nicht nur die Erlaubnis gegeben, sondern auch Handschuhe, Zangen und Müllsäcke organisiert. Den vollen Müll holt die Stadtreinigung am nächsten Morgen ab.

Zur ersten Aktion im März kamen statt der erwarteten fünf Leute über zwanzig! Darunter waren auch Familien mit Kindern. Für die Kinder haben wir eine Regel gemacht: Sie sammeln nur auf der Wiese, nicht direkt am Wasser, und immer zusammen mit einem Erwachsenen. Spritzen oder Glasscherben fasst bei uns niemand an. Solche Stellen markieren wir, und die Stadt schickt jemanden.

Nach drei Stunden hatten wir 34 Säcke voll. Ein schönes Ergebnis, aber auch ein trauriges. Uns ist klar geworden, dass eine einzige Aktion nicht reicht. Deshalb treffen wir uns ab jetzt an jedem ersten Samstag im Monat. Wer mitmachen will, ist herzlich willkommen!

Euer Benedikt`,
    example: { q: 'Benedikt geht oft am Fluss spazieren.', a: 'Richtig' },
    items: [
      { q: 'Benedikt hat zuerst Freunde um Unterstützung gebeten.', ok: true, why: 'Er hat zwei Freunden aus dem Ruderverein geschrieben.' },
      { q: 'Die Stadt war am Anfang gegen die Aktion.', ok: false, why: 'Die Mitarbeiterin war sofort begeistert.' },
      { q: 'Das Material für die Aktion musste die Gruppe selbst kaufen.', ok: false, why: 'Die Stadt hat Handschuhe, Zangen und Säcke organisiert.' },
      { q: 'Zur ersten Aktion kamen mehr Leute als geplant.', ok: true, why: 'Über zwanzig statt fünf.' },
      { q: 'Kinder durften allein am Ufer sammeln.', ok: false, why: 'Nur auf der Wiese und immer mit einem Erwachsenen.' },
      { q: 'Die Gruppe möchte ab jetzt regelmäßig sammeln.', ok: true, why: 'Jeden ersten Samstag im Monat.' },
    ],
  },
  articles: [
    {
      text: `Wie viel Plastik schwimmt in der Donau?

Forscherinnen einer Wiener Universität haben ein Jahr lang an zehn Stellen der Donau Wasserproben genommen. Das Ergebnis: Jeden Tag fließen mehrere Kilo kleinster Plastikteile flussabwärts – so klein, dass man sie mit bloßem Auge nicht sieht. Ein großer Teil davon stammt nicht aus weggeworfenem Müll, sondern von Autoreifen und aus Kleidung, die beim Waschen Fasern verliert.

„Das bedeutet nicht, dass Müllsammelaktionen sinnlos sind“, sagt die Leiterin des Projekts, Dr. Eva Schober. „Große Plastikteile zerfallen mit der Zeit in kleine. Wer heute eine Flasche aus dem Wasser holt, verhindert das Mikroplastik von morgen.“

Die Forscherinnen empfehlen außerdem, Kleidung aus Kunstfasern seltener und bei niedrigerer Temperatur zu waschen. Ab nächstem Jahr soll eine zweite Studie untersuchen, ob die Plastikteile auch in Fischen zu finden sind.

aus einer österreichischen Wissenschaftszeitschrift`,
      example: { q: 'Die Proben wurden …', a: 'ein Jahr lang an zehn Orten genommen.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['eine Müllsammelaktion an der Donau.', 'neue Kleidung aus Kunstfasern.', 'eine Untersuchung zu sehr kleinen Plastikteilen im Fluss.'], a: 2, why: 'Forscherinnen haben gemessen, wie viel Mikroplastik in der Donau ist.' },
        { q: 'Woher kommt ein großer Teil des Plastiks?', o: ['Von Reifen und Kleidung.', 'Von Flaschen am Ufer.', 'Von Fischen.'], a: 0, why: 'Von Autoreifen und aus Kleidung, die beim Waschen Fasern verliert.' },
        { q: 'Was sagt Dr. Schober über Sammelaktionen?', o: ['Sie bringen nichts gegen Mikroplastik.', 'Sie helfen, weil aus großem Müll später kleiner wird.', 'Sie sollten nur im Winter stattfinden.'], a: 1, why: 'Große Teile zerfallen in kleine; wer sie heute sammelt, verhindert Mikroplastik.' },
      ],
    },
    {
      text: `Baden mitten in der Stadt

Lange Zeit war es undenkbar, in der Salzach zu baden: Das Wasser galt als schmutzig, die Strömung als gefährlich. Jetzt plant die Stadt Burghausen an einer ruhigen Stelle eine offizielle Badestelle mit Holzsteg, Umkleiden und Rettungsschwimmern. Möglich wurde das, weil die Wasserqualität in den letzten zwanzig Jahren deutlich besser geworden ist. Regelmäßige Messungen zeigen inzwischen Werte wie in einem Badesee.

Nicht alle sind von dem Plan begeistert. Der Fischereiverein befürchtet, dass Badegäste die Fische stören, die im Sommer an dieser Stelle ihre Eier ablegen. Die Stadt hat deshalb versprochen, einen Teil des Ufers abzusperren.

Baden soll man nur bei grüner Flagge. Nach starkem Regen, wenn viel Schmutz in den Fluss kommt, bleibt die Badestelle geschlossen. Eröffnet wird sie voraussichtlich im Juni nächsten Jahres.

aus einer bayerischen Zeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['man in einem Fluss bald wieder offiziell schwimmen darf.', 'ein neues Freibad gebaut wird.', 'der Fischereiverein einen neuen Steg baut.'], a: 0, why: 'Die Stadt plant eine offizielle Badestelle in der Salzach.' },
        { q: 'Was kritisiert der Fischereiverein?', o: ['Die schlechte Wasserqualität.', 'Die hohen Kosten.', 'Mögliche Störungen für die Tiere.'], a: 2, why: 'Badegäste könnten die Fische stören.' },
        { q: 'Wann ist die Badestelle geschlossen?', o: ['Im Juni.', 'Wenn es viel geregnet hat.', 'Wenn keine Rettungsschwimmer da sind.'], a: 1, why: 'Nach starkem Regen bleibt sie geschlossen.' },
      ],
    },
  ],
  ads: {
    context: 'Einige Personen aus Ihrem Bekanntenkreis möchten sich in ihrer Freizeit für die Umwelt einsetzen oder draußen aktiv sein.',
    example: { q: 'Herr Stein möchte mit einem Fachmann einen Spaziergang durch den Wald machen.', a: 6 },
    ads: [
      'Naturschutzjugend Passau\nFür Kinder von 8 bis 13: Tiere beobachten, Vogelhäuser bauen, Bäche untersuchen. Jeden Freitagnachmittag.\nwww.naju-passau.de',
      'Kanutouren auf der Ilz\nGeführte Halbtagestouren für Anfänger, Boote und Schwimmwesten inklusive. Mindestalter 12 Jahre.\nTel. 0851 34 78 12',
      'Baumpflanzaktion\nAm 12. November pflanzen wir 500 junge Bäume am Stadtrand. Werkzeug und Mittagessen gibt es von uns. Bitte feste Schuhe mitbringen.\nwww.gruene-zukunft-passau.de',
      'Fahrrad-Werkstatt zum Mitmachen\nLernen Sie, Ihr Rad selbst zu reparieren. Dienstags 18–20 Uhr, Werkzeug vorhanden.\nwww.radwerk-passau.de',
      'Imkerkurs\nIn sechs Terminen lernen Sie alles über das Halten von Bienen. Für Erwachsene, Schutzkleidung bekommen Sie von uns.\nTel. 0851 90 12 55',
      'Angelschein-Kurs\nVorbereitung auf die staatliche Fischerprüfung an vier Wochenenden. Ab 14 Jahren.\nwww.fischereiverein-passau.de',
      'Wanderung mit dem Förster\nSonntag, 10 Uhr: drei Stunden durch den Wald, mit vielen Informationen über Bäume und Tiere. Kostenlos, Treffpunkt Parkplatz Hals.\nwww.wald-erleben.de',
      'Umwelt-Stammtisch\nJeden letzten Donnerstag im Monat diskutieren wir im Gasthaus „Zur Linde“ über Umweltthemen in der Stadt. Neue Gesichter willkommen!\numwelt-stammtisch@web.de',
      'Gartenhilfe gesucht\nÄlteres Ehepaar sucht Hilfe bei der Gartenarbeit, zwei Stunden pro Woche. Bezahlung nach Absprache.\nTel. 0851 41 22 08',
      'Naturfotos mit dem Handy\nTiere und Landschaften fotografieren – mit Ihrem eigenen Smartphone. Drei Abende Theorie und ein Ausflug.\nwww.vhs-passau.de',
    ],
    situations: [
      { q: 'Familie Wimmer sucht für ihren zehnjährigen Sohn eine Gruppe, in der er mehr über die Natur lernt.', a: 0, why: 'a) Naturschutzjugend für Kinder von 8 bis 13.' },
      { q: 'Franziska möchte zusammen mit anderen etwas für mehr Grün in der Stadt tun und hat im November Zeit.', a: 2, why: 'c) Baumpflanzaktion am 12. November.' },
      { q: 'Herr Graf möchte sich mit anderen über Umweltprobleme in seiner Stadt unterhalten.', a: 7, why: 'h) Umwelt-Stammtisch.' },
      { q: 'Lisa und ihr Freund möchten zum ersten Mal mit einem Boot auf einem Fluss fahren.', a: 1, why: 'b) Kanutouren für Anfänger.' },
      { q: 'Herr Yilmaz sucht einen Kurs, in dem man lernt, wie man Müll richtig trennt.', a: null, why: 'Keine Anzeige bietet so einen Kurs an.' },
      { q: 'Svenja interessiert sich für Bienen und möchte selbst Honig herstellen.', a: 4, why: 'e) Imkerkurs.' },
      { q: 'Lukas möchte lernen, mit seinem Handy schöne Bilder von Tieren zu machen.', a: 9, why: 'j) Naturfotos mit dem eigenen Smartphone.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über den Vorschlag, die Strafen für Müll in der Natur deutlich zu erhöhen.',
    question: 'Ist die Person für höhere Strafen?',
    example: { name: 'Herbert, 59, Deggendorf', yes: true, text: 'Ich bin Jäger und finde fast jeden Tag Dosen und Plastik im Wald. Mit freundlichen Bitten erreicht man nichts. Nur wenn es richtig teuer wird, denken die Leute nach.' },
    people: [
      { name: 'Monika, 45, Passau', yes: false, why: 'Das Geld soll lieber für Mülleimer ausgegeben werden.', text: 'Strafen klingen gut, aber wer soll das kontrollieren? Die Polizei hat genug zu tun. Ich finde, man sollte das Geld lieber für mehr Mülleimer am Ufer ausgeben.' },
      { name: 'Yusuf, 27, Straubing', yes: true, why: 'Hohe Strafen funktionieren in anderen Ländern auch.', text: 'Wenn man in Singapur einen Kaugummi auf die Straße wirft, zahlt man viel Geld – und die Stadt ist sauber. Ich sehe nicht, warum das bei uns nicht auch funktionieren sollte.' },
      { name: 'Hannelore, 74, Vilshofen', yes: true, why: 'Wer Müll liegen lässt, soll ordentlich zahlen.', text: 'Ich habe nichts gegen junge Leute, die am Fluss feiern. Aber am nächsten Morgen sieht es dort furchtbar aus. Wer seinen Müll liegen lässt, soll ordentlich zahlen.' },
      { name: 'Jonas, 19, Passau', yes: false, why: 'Lernen in der Schule hilft mehr als Strafen.', text: 'Man sollte schon in der Schule lernen, warum Müll in der Natur schlimm ist. Das hilft mehr als jede Strafe. Mit Angst ändert man das Verhalten nicht für immer.' },
      { name: 'Sabine, 38, Regen', yes: false, why: 'Zuerst muss die Gemeinde für genug Mülleimer sorgen.', text: 'Die meisten Menschen werfen ihren Müll nicht absichtlich weg. Oft ist einfach kein Mülleimer in der Nähe, oder er ist voll. Die Gemeinde muss zuerst ihre Hausaufgaben machen.' },
      { name: 'Florian, 33, Landshut', yes: true, why: 'Er war dagegen, ist aber jetzt überzeugt, dass es ohne Strafen nicht geht.', text: 'Ich war lange gegen Strafen. Aber nach zehn Jahren mit Plakaten und Aktionen hat sich nichts geändert. Jetzt bin ich überzeugt, dass es ohne höhere Strafen nicht geht.' },
      { name: 'Rita, 51, Passau', yes: true, why: 'Wer die Natur schmutzig macht, muss zahlen.', text: 'In meinem Garten am Fluss finde ich jedes Frühjahr Flaschen und Tüten, die das Hochwasser gebracht hat. Wer die Natur verschmutzt, muss dafür bezahlen.' },
    ],
  },
  rules: {
    context: 'Sie wollen im Sommer im Naturbad am Fluss schwimmen und lesen die Badeordnung.',
    text: `Naturbad am Inn – Badeordnung

Öffnungszeiten und Eintritt
Das Naturbad ist von Mai bis September täglich von 9 bis 20 Uhr geöffnet. Kinder unter sechs Jahren haben freien Eintritt. Eine Saisonkarte erhalten Sie nur an der Kasse, nicht online.

Baden
Gebadet wird nur im markierten Bereich zwischen den gelben Bojen. Kinder unter zehn Jahren dürfen nur in Begleitung eines Erwachsenen ins Wasser. Bei roter Flagge ist das Baden wegen der Strömung verboten.

Hunde
Hunde sind auf der Liegewiese nicht erlaubt. Für Hundebesitzer gibt es einen eigenen Uferabschnitt hinter dem Kiosk.

Umwelt
Bitte nehmen Sie Ihren Müll wieder mit. Glasflaschen sind auf dem ganzen Gelände verboten. Grillen ist nur an den drei festen Grillplätzen erlaubt, die man an der Kasse reservieren muss.`,
    items: [
      { q: 'Eine Saisonkarte …', o: ['kann man im Internet kaufen.', 'bekommt man direkt im Bad.', 'gibt es nur für Kinder.'], a: 1, why: 'Nur an der Kasse, nicht online.' },
      { q: 'Ein neunjähriges Kind …', o: ['darf allein überall schwimmen.', 'zahlt keinen Eintritt.', 'darf nur mit einem Erwachsenen ins Wasser.'], a: 2, why: 'Kinder unter zehn nur in Begleitung eines Erwachsenen.' },
      { q: 'Hunde …', o: ['dürfen an einen bestimmten Teil des Ufers.', 'sind im ganzen Bad verboten.', 'dürfen auf die Liegewiese.'], a: 0, why: 'Es gibt einen eigenen Uferabschnitt hinter dem Kiosk.' },
      { q: 'Wer grillen möchte, muss …', o: ['eigene Kohle mitbringen.', 'vorher einen Platz buchen.', 'Glasflaschen benutzen.'], a: 1, why: 'Die Grillplätze muss man an der Kasse reservieren.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo, Herr Ebner, hier ist Claudia Gruber von der Stadt Passau, Abteilung Umwelt. Sie hatten nach Material für Ihre Sammelaktion am Samstag gefragt. Handschuhe und Müllsäcke können Sie am Freitag zwischen acht und zwölf Uhr im Rathaus abholen, Zimmer 112. Zangen haben wir leider keine mehr, die müssten Sie sich woanders ausleihen. Wenn Sie Fragen haben, rufen Sie mich einfach zurück.',
      tf: { q: 'Herr Ebner bekommt von der Stadt alles, was er braucht.', ok: false, why: 'Zangen hat die Stadt keine mehr.' },
      mc: { q: 'Wann kann Herr Ebner das Material holen?', o: ['Am Freitagvormittag.', 'Am Samstagmorgen.', 'Jederzeit im Rathaus.'], a: 0, why: 'Am Freitag zwischen acht und zwölf Uhr.' },
    },
    {
      audio: 'Passau. Nach dem starken Regen der letzten Tage ist der Wasserstand von Donau und Inn deutlich gestiegen. Die Stadt hat die Uferwege in der Altstadt gesperrt. Die Feuerwehr bittet alle Bürgerinnen und Bürger, nicht in die Nähe des Wassers zu gehen. Die Ausflugsschiffe bleiben bis auf Weiteres im Hafen.',
      tf: { q: 'In Passau führen die Flüsse nach dem Regen mehr Wasser.', ok: true, why: 'Der Wasserstand ist deutlich gestiegen.' },
      mc: { q: 'Was gilt für die Ausflugsschiffe?', o: ['Sie fahren nur am Nachmittag.', 'Sie fahren im Moment nicht.', 'Sie fahren eine andere Strecke.'], a: 1, why: 'Sie bleiben bis auf Weiteres im Hafen.' },
    },
    {
      audio: 'Liebe Fahrgäste, willkommen an Bord der „Stadt Passau“. Unsere Rundfahrt dauert etwa fünfundvierzig Minuten. Bitte bleiben Sie während der Fahrt auf Ihren Plätzen, besonders wenn wir unter den Brücken durchfahren. Getränke und kleine Snacks gibt es an unserer Bar auf dem unteren Deck. Und eine Bitte: Werfen Sie nichts ins Wasser, auch keine Essensreste für die Möwen.',
      tf: { q: 'Die Fahrt dauert länger als eine Stunde.', ok: false, why: 'Etwa fünfundvierzig Minuten.' },
      mc: { q: 'Was sollen die Fahrgäste nicht tun?', o: ['Etwas an der Bar kaufen.', 'Fotos machen.', 'Vögel mit Essen füttern.'], a: 2, why: 'Keine Essensreste für die Möwen ins Wasser werfen.' },
    },
    {
      audio: 'Hallo Martina, hier ist Benedikt. Du, am Samstag sammeln wir wieder am Inn. Treffpunkt ist diesmal nicht an der Brücke, sondern am Spielplatz an der Ortsspitze. Ich wollte fragen, ob du deine Kinder mitbringst. Dann bräuchten wir noch kleine Handschuhe, und die müsste ich vorher besorgen. Gib mir bitte bis Donnerstag Bescheid.',
      tf: { q: 'Die Gruppe trifft sich am gleichen Ort wie beim letzten Mal.', ok: false, why: 'Diesmal am Spielplatz, nicht an der Brücke.' },
      mc: { q: 'Warum möchte Benedikt wissen, ob die Kinder kommen?', o: ['Weil Kinder nicht erlaubt sind.', 'Weil er passendes Material kaufen muss.', 'Weil er einen Spielplatz reservieren will.'], a: 1, why: 'Er müsste kleine Handschuhe besorgen.' },
    },
    {
      audio: 'Und jetzt unser Umwelttipp: Wussten Sie, dass eine einzige Zigarettenkippe bis zu vierzig Liter Wasser verschmutzen kann? Viele Raucher werfen ihre Kippen einfach auf den Boden, und beim nächsten Regen landen sie im Fluss. Die Stadt verteilt deshalb ab Montag kostenlose Taschenaschenbecher. Sie bekommen sie in allen Bürgerbüros und in der Touristeninformation.',
      tf: { q: 'Reste von Zigaretten können Flüsse und Seen stark verschmutzen.', ok: true, why: 'Eine Kippe kann bis zu vierzig Liter Wasser verschmutzen.' },
      mc: { q: 'Wo bekommt man einen Taschenaschenbecher?', o: ['Im Supermarkt.', 'Bei der Polizei.', 'In Büros der Stadt.'], a: 2, why: 'In allen Bürgerbüros und in der Touristeninformation.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Führung durch ein Wasserkraftwerk teil.',
    audio: 'Herzlich willkommen im Kraftwerk am Inn! Ich bin Ingenieurin, mein Name ist Katrin Bauer, und ich führe Sie heute durch unser Kraftwerk. Hier produzieren wir mit der Kraft des Flusses Strom für etwa achtzigtausend Haushalte. Bevor wir hineingehen, bekommen alle einen Helm. Den müssen Sie während der ganzen Führung tragen, auch wenn es manchmal warm wird. Wir gehen zuerst in die große Maschinenhalle. Dort stehen die Turbinen, die vom Wasser angetrieben werden. Fotografieren ist in der Halle erlaubt, aber bitte ohne Blitz, weil das die Mitarbeiter stören kann. Danach zeige ich Ihnen die Fischtreppe. Das ist ein Weg aus vielen kleinen Becken, über den die Fische am Kraftwerk vorbei flussaufwärts schwimmen können. Mit etwas Glück sehen wir heute einen großen Fisch. Zum Schluss gehen wir in unser Besucherzentrum. Dort können Sie selbst ausprobieren, wie viel Strom man mit einem Fahrrad erzeugen kann. Die Führung dauert etwa neunzig Minuten. Toiletten gibt es leider nur am Anfang und am Ende.',
    items: [
      { q: 'Was müssen die Besucher die ganze Zeit tragen?', o: ['Einen Schutz für den Kopf.', 'Warme Kleidung.', 'Ein Namensschild.'], a: 0, why: 'Alle bekommen einen Helm.' },
      { q: 'In der Maschinenhalle …', o: ['darf man nicht fotografieren.', 'darf man Fotos ohne Blitz machen.', 'arbeitet niemand.'], a: 1, why: 'Fotografieren ist erlaubt, aber ohne Blitz.' },
      { q: 'Wozu gibt es die Fischtreppe?', o: ['Damit Besucher Fische füttern können.', 'Damit das Wasser schneller fließt.', 'Damit Fische am Kraftwerk vorbeikommen.'], a: 2, why: 'Über sie schwimmen die Fische flussaufwärts am Kraftwerk vorbei.' },
      { q: 'Im Besucherzentrum kann man …', o: ['selbst Strom produzieren.', 'Fische kaufen.', 'Fahrräder ausleihen.'], a: 0, why: 'Man probiert aus, wie viel Strom man mit einem Fahrrad erzeugt.' },
      { q: 'Was sagt Frau Bauer zu den Toiletten?', o: ['Es gibt keine.', 'Man findet sie nur vor und nach der Führung.', 'Sie sind in der Maschinenhalle.'], a: 1, why: 'Nur am Anfang und am Ende.' },
    ],
  },
  chat: {
    context: 'Sie sind am Bahnhof und hören, wie sich ein Vater und seine erwachsene Tochter unterhalten.',
    audio: 'Vater: Hallo, Anna! Schön, dass du da bist. Wie war die Fahrt? Anna: Lang, aber gut. Ich habe die ganze Zeit an meinem Projekt gearbeitet. Vater: Was für ein Projekt? Anna: Ich mache doch dieses Praktikum beim Naturschutzbund. Wir untersuchen, wie sauber die kleinen Bäche in der Region sind. Vater: Und? Sind sie sauber? Anna: Die meisten ja, das hat uns selbst überrascht. Nur in zwei Bächen haben wir zu viel Dünger gefunden, wahrscheinlich von den Feldern daneben. Vater: Und was passiert jetzt? Bekommen die Bauern Ärger? Anna: Nein, so ist das nicht gedacht. Wir wollen mit ihnen reden und zusammen eine Lösung finden. Ein Landwirt hat schon angeboten, einen Streifen Wiese zwischen Feld und Bach nicht mehr zu düngen. Vater: Das ist ja vernünftig. Machst du das Praktikum noch lange? Anna: Bis Ende August. Danach fange ich mit dem Masterstudium in Wien an. Vater: Schon? Ich dachte, du wolltest erst ein Jahr arbeiten. Anna: Das wollte ich auch, aber ich habe ein Stipendium bekommen. Das konnte ich nicht ablehnen. Vater: Gratuliere! Das müssen wir feiern. Mama wartet schon mit dem Essen.',
    items: [
      { q: 'Anna hat während der Zugfahrt gearbeitet.', ok: true, why: 'Sie hat die ganze Zeit an ihrem Projekt gearbeitet.' },
      { q: 'Annas Gruppe hat in den meisten Bächen sauberes Wasser gefunden.', ok: true, why: 'Die meisten Bäche sind sauber.' },
      { q: 'Das Ergebnis der Untersuchung hat Anna nicht überrascht.', ok: false, why: '„… das hat uns selbst überrascht.“' },
      { q: 'Die Bauern sollen eine Strafe bezahlen.', ok: false, why: 'Sie wollen mit ihnen reden und eine Lösung finden.' },
      { q: 'Ein Bauer möchte ein Stück Land am Bach anders behandeln.', ok: true, why: 'Er will einen Streifen Wiese nicht mehr düngen.' },
      { q: 'Anna arbeitet nach dem Praktikum zuerst ein Jahr.', ok: false, why: 'Sie fängt gleich mit dem Masterstudium an.' },
      { q: 'Anna bekommt für ihr Studium Geld.', ok: true, why: 'Sie hat ein Stipendium bekommen.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Bayern im Gespräch“ diskutiert mit der Biologin Dr. Lena Vogt und dem Bürgermeister Georg Huber zum Thema „Sollen unsere Flüsse wieder natürlicher werden?“.',
    example: { q: 'Viele Flüsse fließen heute gerader als früher.', who: 0 },
    speakers: ['Moderator', 'Frau Vogt', 'Herr Huber'],
    audio: 'Moderator: Grüß Gott und willkommen bei „Bayern im Gespräch“. Viele Flüsse in Bayern wurden in den letzten hundert Jahren begradigt und mit Beton befestigt. Jetzt gibt es Pläne, einige davon wieder natürlicher zu machen. Darüber spreche ich mit der Biologin Frau Doktor Vogt und mit Herrn Huber, Bürgermeister einer kleinen Gemeinde an der Isar. Frau Vogt, warum ist das wichtig? Frau Vogt: Ein natürlicher Fluss bietet Platz für viele Tiere und Pflanzen, die heute selten geworden sind. Außerdem kann er bei Hochwasser mehr Wasser aufnehmen. Das schützt am Ende auch die Häuser in den Orten weiter unten. Herr Huber: Das klingt schön. Aber für einen natürlichen Fluss braucht man Platz, und dieser Platz gehört oft Bauern. Die wollen ihre Felder nicht einfach abgeben. Moderator: Viele Hörer haben uns geschrieben, dass sie sich mehr Stellen zum Baden an den Flüssen wünschen. Frau Vogt: Das passt gut zusammen. Wo der Fluss natürlicher ist, entstehen oft Kiesbänke, an denen man gut baden kann. Herr Huber: Nur muss dann jemand dafür sorgen, dass es dort sauber bleibt und nicht zu viele Leute kommen. Das kostet eine kleine Gemeinde wie unsere viel Geld. Moderator: Wer sollte das bezahlen? Herr Huber: Das Land, ganz klar. Die Gemeinden allein schaffen das nicht. Frau Vogt: Wer am Ende bezahlt, ist für mich nicht die wichtigste Frage. Wichtig ist, dass man die Bauern fair bezahlt, dann sind viele auch bereit, Flächen zu verkaufen. Moderator: Eine gute Nachricht zum Schluss: Die ersten Projekte sind schon geplant. Vielen Dank Ihnen beiden.',
    items: [
      { q: 'Wo Flüsse natürlich sind, können seltene Tiere leben.', who: 1 },
      { q: 'Ein natürlicher Fluss kann Häuser bei zu viel Wasser schützen.', who: 1 },
      { q: 'Landwirte geben ihre Flächen nicht gern her.', who: 2 },
      { q: 'Viele Zuhörer möchten öfter in Flüssen schwimmen.', who: 0 },
      { q: 'Mehr Besucher am Fluss bedeuten für eine Gemeinde hohe Kosten.', who: 2 },
      { q: 'Das Bundesland sollte die Kosten übernehmen.', who: 2 },
      { q: 'Bauern sollten für ihr Land einen guten Preis bekommen.', who: 1 },
      { q: 'Man plant schon die ersten Projekte.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben am Wochenende bei einer Müllsammelaktion am Fluss mitgemacht. Ihr Kollege Stefan war nicht dabei. Schreiben Sie Stefan eine E-Mail.',
      points: ['Beschreiben Sie: Wie war die Aktion?', 'Begründen Sie: Was hat Sie überrascht?', 'Machen Sie einen Vorschlag für die nächste Aktion.'],
      words: 80,
      model: 'Hallo Stefan,\n\nschade, dass du am Samstag nicht dabei warst! Wir waren fast dreißig Leute und haben drei Stunden lang am Fluss Müll gesammelt. Die Stadt hat uns Handschuhe und Säcke gegeben. Am meisten hat mich überrascht, wie viel Plastik zwischen den Steinen lag, obwohl der Weg so sauber aussieht. Am Ende hatten wir über zwanzig Säcke. Nächsten Monat gibt es wieder eine Aktion. Komm doch mit! Danach können wir zusammen ein Eis essen.\n\nViele Grüße\nAli',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Müll in der Natur“ gehört. Im Online-Gästebuch der Sendung schreibt Petra: „Es ist nicht meine Aufgabe, den Müll anderer Leute aufzuheben. Dafür bezahle ich Steuern.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Petras Meinung.', 'Nennen Sie Vorteile oder Nachteile von Sammelaktionen.', 'Geben Sie ein Beispiel aus Ihrer Erfahrung.'],
      words: 80,
      model: 'Liebe Petra,\n\nich verstehe dich ein bisschen. Eigentlich sollten die Leute ihren Müll gar nicht erst wegwerfen. Trotzdem finde ich es gut, wenn Bürger selbst etwas tun. Die Stadt kann nicht überall gleichzeitig sein. Außerdem lernt man bei solchen Aktionen nette Leute kennen, und Kinder sehen, warum Müll in der Natur schlimm ist. Ich habe letztes Jahr mit meiner Tochter im Park gesammelt. Seitdem wirft sie nie wieder etwas auf den Boden. Das ist für mich ein wichtiger Erfolg.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Der Organisator der Umweltgruppe, Herr Seidl, hat Sie zu einem Planungstreffen am Mittwochabend eingeladen. Sie können nicht kommen. Schreiben Sie Herrn Seidl eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund.'],
      words: 40,
      model: 'Sehr geehrter Herr Seidl,\n\nvielen Dank für die Einladung zum Planungstreffen. Leider kann ich am Mittwochabend nicht kommen, weil ich an diesem Tag einen Elternabend in der Schule meines Sohnes habe. Bitte entschuldigen Sie.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs möchte an einem Samstag zusammen einen Park in Ihrer Stadt sauber machen. Sie planen die Aktion mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Welcher Park und wann?', 'Was braucht man?', 'Wer fragt bei der Stadt nach?', 'Essen und Trinken?', 'Was machen bei Regen?'],
    topics: ['Sollte jeder Mensch etwas für die Umwelt tun?', 'Sollten Schulen mehr Unterricht in der Natur machen?'],
    partner: 'Ich spreche über die Frage, ob Schulen mehr Unterricht in der Natur machen sollten. In meiner Schulzeit hatten wir einmal im Jahr einen Wandertag, mehr nicht. In Kroatien, meinem Heimatland, gibt es aber heute einige Waldschulen. Ein Vorteil ist, dass Kinder sich mehr bewegen und die Natur kennenlernen. Ein Nachteil ist, dass es bei schlechtem Wetter schwierig ist. Ich finde, ein Tag pro Woche draußen wäre eine gute Idee. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was tun Sie selbst im Alltag für die Umwelt?“',
    model: 'Mein Thema ist die Frage, ob jeder Mensch etwas für die Umwelt tun sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich fahre fast immer mit dem Rad und trenne meinen Müll. In Brasilien, wo ich herkomme, wird in den Städten leider noch wenig Müll getrennt. Ein Vorteil ist, dass viele kleine Schritte zusammen viel bewirken. Ein Nachteil ist, dass manche umweltfreundliche Produkte teurer sind. Ich finde, jeder kann etwas tun, auch wenn es nur wenig ist. Vielen Dank.',
    alternativeModel: 'Ich spreche über Unterricht in der Natur. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Mein Sohn geht in einen Waldkindergarten und ist jeden Tag draußen, auch im Winter. In Georgien, wo ich herkomme, kennt man so etwas kaum. Ein Vorteil ist, dass die Kinder gesünder sind und viel lernen. Ein Nachteil ist, dass es für Lehrer anstrengender ist. Ich finde, Schulen sollten öfter draußen unterrichten. Danke.',
  },
});
