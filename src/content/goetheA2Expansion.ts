import type { A2Test, A2Question, A2Part } from './goetheA2';

/** Original adult practice exams 4–23. Goethe supplies the format, never the content.
 * The typed case bank supplies different documents and communicative situations.
 * Images are functional answer stimuli; all objective answers include evidence.
 */
type Choice = [prompt: string, correct: string, wrong1: string, wrong2: string];
type Case = {
  name: string; title: string; article: string; facts: Choice[];
  venue: string; services: [string, string, string, string, string]; needs: string[];
  event: string; reason: string; day: string; time: string; place: string; bring: string; reply: string;
  fee: number; route: number; room: number; caller: string;
};
const cases: Case[] = [
  {"name": "Mara", "title": "Ein Café ohne feste Preise", "article": "Mara hat früher in einem Büro gearbeitet. Seit einem Jahr führt sie ein kleines Café in Bremen. Dort gibt es keine Preise auf der Karte: Jeder Gast bezahlt so viel, wie er kann. Manche zahlen mehr und helfen damit anderen. Mara öffnet nur von Dienstag bis Freitag. Am Wochenende besucht sie ihre kranke Mutter. Das Brot bekommt sie von einer Bäckerei, die Gemüse kauft sie auf dem Markt. Jeden Donnerstag spielen Nachbarn im Café Musik. Mara möchte das Café klein halten, damit sie mit allen Gästen sprechen kann.", "facts": [["Was hat Mara früher gemacht?", "Sie hat in einem Büro gearbeitet.", "Sie war Bäckerin.", "Sie hat Musik unterrichtet."], ["Wie bezahlen die Gäste?", "Sie wählen den Betrag selbst.", "Sie bezahlen immer fünf Euro.", "Sie müssen nichts bezahlen."], ["Warum ist am Wochenende geschlossen?", "Mara besucht ihre Mutter.", "Es kommen keine Gäste.", "Die Bäckerei liefert nicht."], ["Woher kommt das Gemüse?", "Vom Markt.", "Aus Maras Garten.", "Von den Nachbarn."], ["Warum möchte Mara kein größeres Café?", "Sie möchte Zeit für ihre Gäste haben.", "Sie möchte nur Brot verkaufen.", "Sie möchte weniger Tage arbeiten."]], "venue": "Stadtteilzentrum", "services": ["Beratung für neue Nachbarn", "Kochkurse und Lehrküche", "Musikraum und Instrumente", "Kinderbetreuung", "Café und Dachgarten"], "needs": ["Sie sind neu im Viertel und suchen Informationen.", "Sie möchten lernen, eine Suppe zu kochen.", "Sie möchten Klavier üben.", "Ihr Sohn braucht während Ihres Kurses Betreuung.", "Sie möchten nach dem Kurs einen Kaffee trinken."], "event": "Nachbarschaftsessen", "reason": "die Küche wird renoviert", "day": "Freitag", "time": "18 Uhr", "place": "im Garten hinter dem Haus", "bring": "eine Schüssel Salat", "reply": "Mittwoch", "fee": 12, "route": 24, "room": 203, "caller": "Frau Sommer"},
  {"name": "Emir", "title": "Eine Werkstatt für alte Fahrräder", "article": "Emir arbeitet als Mechaniker in Hamburg. Nach der Arbeit hilft er in einer Fahrradwerkstatt für Jugendliche. Die Werkstatt gehört einem Verein und ist am Mittwochabend geöffnet. Jugendliche bringen ihre kaputten Räder mit und reparieren sie selbst. Emir zeigt ihnen, wie das geht. Werkzeuge können sie kostenlos benutzen, neue Teile müssen sie bezahlen. Am Anfang kamen vier Jugendliche, jetzt sind es zwölf. Im Sommer möchte der Verein eine Radtour organisieren. Emir braucht dafür noch zwei Erwachsene, die mitfahren. Neue Fahrräder verkauft die Werkstatt nicht.", "facts": [["Wann hilft Emir im Verein?", "Nach seiner Arbeit.", "Vor seiner Arbeit.", "Nur in den Ferien."], ["Wer repariert die Fahrräder?", "Die Jugendlichen selbst.", "Nur Emir.", "Ein Geschäft in der Nähe."], ["Was kostet Geld?", "Neue Teile.", "Die Werkzeuge.", "Die Anmeldung."], ["Wie viele Jugendliche kommen jetzt?", "Zwölf.", "Vier.", "Zwei."], ["Wofür sucht Emir Hilfe?", "Für eine gemeinsame Radtour.", "Für den Verkauf neuer Fahrräder.", "Für einen Mechanikkurs am Morgen."]], "venue": "Sporthaus", "services": ["Kasse und Auskunft", "Fahrräder und Helme", "Schwimmen und Badebekleidung", "Wanderkleidung und Schuhe", "Werkstatt und Reparaturen"], "needs": ["Sie möchten einen Eintritt bezahlen.", "Sie brauchen einen Helm für Ihre Radtour.", "Ihre Badehose ist zu klein.", "Sie suchen feste Schuhe für die Berge.", "Die Bremse Ihres Fahrrads ist kaputt."], "event": "Radtour", "reason": "die alte Brücke ist gesperrt", "day": "Samstag", "time": "9 Uhr", "place": "am Sportplatz", "bring": "einen Fahrradhelm", "reply": "Donnerstag", "fee": 8, "route": 16, "room": 105, "caller": "Herr Klein"},
  {"name": "Nora", "title": "Bücher fahren aufs Land", "article": "Nora fährt einen kleinen Bücherbus. Sie besucht jede Woche sechs Dörfer, die keine Bibliothek haben. Früher war sie Lehrerin. Heute kann sie besonders älteren Menschen helfen, passende Bücher zu finden. Die Leser dürfen die Bücher vier Wochen behalten. Kinder zahlen nichts, Erwachsene bezahlen einmal im Jahr zehn Euro. Seit März gibt es auch Hörbücher. Nora hält immer vor dem Gemeindehaus, nicht vor der Schule. Im Winter fällt eine Fahrt manchmal aus, wenn die Straßen voller Schnee sind. Dann können die Leser Nora anrufen und ihre Bücher länger behalten.", "facts": [["Warum fährt Nora in die Dörfer?", "Dort gibt es keine Bibliothek.", "Dort fehlen Lehrer.", "Dort werden neue Schulen gebaut."], ["Wie lange darf man ein Buch behalten?", "Vier Wochen.", "Eine Woche.", "Ein Jahr."], ["Was bezahlen Kinder?", "Nichts.", "Zehn Euro im Jahr.", "Zehn Euro pro Buch."], ["Wo hält der Bus?", "Vor dem Gemeindehaus.", "Vor der Schule.", "Am Krankenhaus."], ["Was ist bei viel Schnee möglich?", "Bücher länger behalten.", "Hörbücher kostenlos kaufen.", "Nora zu Hause besuchen."]], "venue": "Bibliothek", "services": ["Anmeldung und Rückgabe", "Kinderbücher und Spiele", "Romane und Zeitungen", "Computer und Drucker", "Hörbücher und Musik"], "needs": ["Sie möchten einen neuen Leserausweis.", "Sie suchen ein Bilderbuch für Ihr Kind.", "Sie möchten die heutige Zeitung lesen.", "Sie müssen eine Fahrkarte ausdrucken.", "Sie möchten einen Roman hören."], "event": "Lesenachmittag", "reason": "der große Lesesaal ist geschlossen", "day": "Dienstag", "time": "15 Uhr", "place": "im kleinen Saal neben der Bibliothek", "bring": "Ihr Lieblingsbuch", "reply": "Montag", "fee": 4, "route": 7, "room": 112, "caller": "Frau Roth"},
  {"name": "David", "title": "Gemüse auf dem Dach", "article": "David wohnt in einem großen Mietshaus in Köln. Auf dem Dach haben die Bewohner einen gemeinsamen Garten gebaut. Bevor sie anfangen konnten, mussten sie den Besitzer fragen. Er war einverstanden. Zwanzig Familien arbeiten im Garten, jede Familie hilft zweimal im Monat. Sie pflanzen Tomaten und Salat, aber keine Bäume, weil diese zu schwer sind. Wasser sammeln sie in großen Fässern. Jeden Sonntag teilen sie das reife Gemüse. David kauft jetzt weniger im Supermarkt. Im nächsten Frühjahr wollen die Nachbarn auch Kindern zeigen, wie Pflanzen wachsen.", "facts": [["Was war zuerst nötig?", "Die Erlaubnis des Besitzers.", "Der Kauf eines Supermarkts.", "Ein Kurs für Kinder."], ["Wie oft hilft jede Familie?", "Zweimal im Monat.", "Jeden Tag.", "Einmal im Jahr."], ["Was wächst nicht auf dem Dach?", "Bäume.", "Tomaten.", "Salat."], ["Wann teilen die Nachbarn das Gemüse?", "Sonntags.", "Freitags.", "Nur im Frühjahr."], ["Was planen sie für das nächste Jahr?", "Ein Angebot für Kinder.", "Einen neuen Supermarkt.", "Den Verkauf des Hauses."]], "venue": "Gartencenter", "services": ["Information und Kasse", "Gemüse und Kräuter", "Blumen und Zimmerpflanzen", "Werkzeuge und Handschuhe", "Gartenmöbel und Café"], "needs": ["Sie möchten etwas bezahlen.", "Sie suchen Tomatenpflanzen.", "Sie brauchen eine Pflanze fürs Wohnzimmer.", "Sie suchen eine Schaufel.", "Sie möchten einen Tisch für den Garten."], "event": "Gartentreffen", "reason": "es soll am Morgen stark regnen", "day": "Sonntag", "time": "14 Uhr", "place": "im Gemeinschaftsgarten", "bring": "Arbeitshandschuhe", "reply": "Freitag", "fee": 6, "route": 31, "room": 208, "caller": "Herr Weber"},
  {"name": "Aylin", "title": "Ein Schwimmkurs nur für Erwachsene", "article": "Aylin hat erst mit dreißig Jahren schwimmen gelernt. Als Kind hatte sie Angst vor tiefem Wasser. Jetzt gibt sie einen Kurs für Erwachsene in einem Hallenbad in Hannover. Der Kurs findet montags nach 19 Uhr statt, damit Berufstätige kommen können. In jeder Gruppe sind höchstens sechs Personen. Die ersten Übungen machen alle im flachen Wasser. Der Kurs dauert acht Wochen. Aylin sagt, dass niemand besonders schnell sein muss. Eine Teilnehmerin konnte nach dem Kurs zum ersten Mal mit ihren Kindern im See schwimmen. Für Aylin ist das wichtiger als ein Wettkampf.", "facts": [["Warum konnte Aylin als Kind nicht schwimmen?", "Sie hatte Angst vor tiefem Wasser.", "Es gab keinen See.", "Sie hatte keine Zeit."], ["Für wen ist der Kurs?", "Für Erwachsene.", "Nur für Kinder.", "Für schnelle Wettkampfschwimmer."], ["Wann beginnt der Kurs?", "Nach 19 Uhr.", "Vor der Arbeit.", "Am Sonntagmorgen."], ["Wie viele Personen sind höchstens in einer Gruppe?", "Sechs.", "Acht.", "Dreißig."], ["Was ist Aylin besonders wichtig?", "Dass Menschen im Alltag schwimmen können.", "Dass alle einen Wettkampf gewinnen.", "Dass alle besonders schnell sind."]], "venue": "Hallenbad", "services": ["Kasse und Leihhandtücher", "Umkleiden und Schließfächer", "Kinderbecken", "Schwimmkurse für Erwachsene", "Café und Ruhebereich"], "needs": ["Sie haben Ihr Handtuch vergessen.", "Sie möchten Ihre Tasche einschließen.", "Ihr kleines Kind möchte im flachen Wasser spielen.", "Sie möchten als Anfänger schwimmen lernen.", "Sie möchten nach dem Schwimmen etwas trinken."], "event": "Schwimmkurs", "reason": "das kleine Becken wird gereinigt", "day": "Montag", "time": "19.30 Uhr", "place": "am Eingang des großen Hallenbads", "bring": "ein Handtuch", "reply": "Sonntag", "fee": 18, "route": 9, "room": 302, "caller": "Frau Bauer"},
  {"name": "Jonas", "title": "Musik vor der Haustür", "article": "Jonas spielt Geige und wohnt in Leipzig. Im letzten Winter hat er jeden Sonntag für seine Nachbarn im Hof gespielt. Die Idee kam von einer älteren Nachbarin, die nicht mehr ins Konzert gehen konnte. Jetzt spielen auch eine Gitarristin und ein Sänger mit. Die Konzerte beginnen um elf Uhr und dauern eine halbe Stunde. Eintritt kostet nichts. Wer möchte, bringt Kuchen mit. Bei Regen gehen die Musiker ins Treppenhaus. Jonas will keine große Bühne mieten. Er findet es schön, dass die Menschen nach der Musik miteinander sprechen. Im Dezember möchten sie gemeinsam Weihnachtslieder üben.", "facts": [["Wer hatte die Idee?", "Eine ältere Nachbarin.", "Ein Sänger aus Berlin.", "Eine Gitarristin aus dem Konzertsaal."], ["Wann beginnt die Musik?", "Um elf Uhr.", "Um zwölf Uhr.", "Um halb elf."], ["Wie lange dauert ein Konzert?", "Eine halbe Stunde.", "Eine Stunde.", "Den ganzen Sonntag."], ["Was passiert bei Regen?", "Die Musiker spielen im Treppenhaus.", "Das Konzert findet im Theater statt.", "Die Nachbarn müssen bezahlen."], ["Was gefällt Jonas an den Konzerten?", "Die Gespräche zwischen Nachbarn.", "Die große Bühne.", "Der Verkauf von Kuchen."]], "venue": "Musikschule", "services": ["Sekretariat und Anmeldung", "Klavier und Keyboard", "Gitarre und Gesang", "Geige und andere Streichinstrumente", "Proberaum und Instrumentenverleih"], "needs": ["Sie möchten sich für einen Kurs anmelden.", "Sie möchten Klavier lernen.", "Sie brauchen Unterricht für Ihre Stimme.", "Sie suchen einen Geigenkurs.", "Sie möchten für ein Wochenende ein Instrument leihen."], "event": "Hofkonzert", "reason": "der Hof wird gestrichen", "day": "Sonntag", "time": "11 Uhr", "place": "im Gemeinschaftsraum", "bring": "etwas Kuchen", "reply": "Samstag", "fee": 10, "route": 12, "room": 211, "caller": "Herr Wagner"},
  {"name": "Lina", "title": "Kleidung bekommt ein zweites Leben", "article": "Lina ist Schneiderin in Dresden. Einmal im Monat öffnet sie ihre Werkstatt für Menschen, die ihre Kleidung reparieren wollen. Sie müssen einen Termin buchen, weil nur fünf Nähmaschinen da sind. Stoffreste und Garn sind kostenlos. Wer einen neuen Reißverschluss braucht, bringt ihn selbst mit. Lina zeigt die ersten Schritte, danach arbeiten die Teilnehmer allein. Besonders beliebt sind die Treffen bei Studierenden. Lina verdient dabei kein Geld. Sie möchte, dass weniger Kleidung im Müll landet. Im Herbst plant sie einen zusätzlichen Kurs für Kinder, die eigene Taschen nähen möchten.", "facts": [["Wie oft gibt es das offene Treffen?", "Einmal im Monat.", "Jeden Freitag.", "Einmal im Jahr."], ["Warum muss man buchen?", "Es gibt nur fünf Nähmaschinen.", "Lina verkauft Eintrittskarten.", "Der Raum gehört der Universität."], ["Was muss man selbst mitbringen?", "Einen neuen Reißverschluss.", "Garn.", "Stoffreste."], ["Warum bietet Lina die Treffen an?", "Sie möchte weniger Kleidung im Müll.", "Sie möchte mehr neue Kleidung verkaufen.", "Sie möchte nur Geld verdienen."], ["Was ist für den Herbst geplant?", "Ein Kurs für Kinder.", "Eine größere Universität.", "Ein kostenloser Kleiderladen."]], "venue": "Kulturwerkstatt", "services": ["Anmeldung und Kursberatung", "Nähen und Stoffe", "Holzarbeiten", "Malen und Zeichnen", "Ausstellung und Café"], "needs": ["Sie möchten wissen, welcher Kurs zu Ihnen passt.", "Ihre Hose braucht einen neuen Knopf.", "Sie möchten einen kleinen Holztisch bauen.", "Sie möchten ein Porträt zeichnen.", "Sie möchten Arbeiten der Kursteilnehmer ansehen."], "event": "Nähtreff", "reason": "die Kursleiterin hat morgens einen Termin", "day": "Donnerstag", "time": "17 Uhr", "place": "in der Werkstatt im Hinterhaus", "bring": "eine alte Hose", "reply": "Dienstag", "fee": 14, "route": 8, "room": 107, "caller": "Frau Neumann"},
  {"name": "Omar", "title": "Hilfe beim ersten Arbeitstag", "article": "Omar arbeitet in einer großen Hotelküche in Freiburg. Vor zwei Jahren kam er selbst neu in das Team. Damals verstand er viele Wörter nicht. Deshalb hat er jetzt kleine Karten mit Bildern und deutschen Wörtern gemacht. Neue Kollegen können die Karten in der Küche benutzen. Die Bilder hat Omar selbst fotografiert. Jeden Mittwoch übt das Team zwanzig Minuten gemeinsam. Der Chef erlaubt das während der Arbeitszeit. Gäste bekommen die Karten nicht. Omar möchte später auch Karten für die Reinigung machen. Dafür sucht er eine Kollegin, die diese Arbeit gut kennt.", "facts": [["Welches Problem hatte Omar am Anfang?", "Er verstand viele Wörter nicht.", "Er konnte nicht fotografieren.", "Er fand kein Hotel."], ["Wer hat die Fotos gemacht?", "Omar selbst.", "Die Gäste.", "Ein Fotograf aus der Zeitung."], ["Wie lange übt das Team?", "Zwanzig Minuten.", "Zwei Stunden.", "Fünf Minuten."], ["Wann üben die Mitarbeiter?", "Während der Arbeitszeit.", "Nur im Urlaub.", "Nach Mitternacht."], ["Für welchen Bereich plant Omar weitere Karten?", "Für die Reinigung.", "Für die Hotelgäste.", "Für den Bahnhof."]], "venue": "Hotel am Fluss", "services": ["Rezeption und Gepäckraum", "Restaurant und Frühstück", "Tagungsräume", "Fitnessraum und Sauna", "Büro der Hauswirtschaft"], "needs": ["Sie möchten Ihren Koffer bis zum Abend abgeben.", "Sie möchten morgens essen.", "Sie suchen den Raum für eine Besprechung.", "Sie möchten vor dem Abendessen trainieren.", "Sie möchten mit der Leiterin der Reinigung sprechen."], "event": "Teamessen", "reason": "das Restaurant hat eine große Gruppe", "day": "Mittwoch", "time": "20 Uhr", "place": "in der kleinen Hotelküche", "bring": "ein Foto aus Ihrer Heimat", "reply": "Montag", "fee": 16, "route": 42, "room": 304, "caller": "Herr Fischer"},
  {"name": "Sophie", "title": "Ein Kino reist durch die Dörfer", "article": "Sophie organisiert Filmabende in kleinen Orten nahe Erfurt. Sie fährt mit einem Projektor und einer Leinwand im Auto von Dorf zu Dorf. Ein Verein hilft ihr beim Transport. Die Filme werden in Gemeindesälen gezeigt, weil es dort im Winter warm ist. Kinderfilme beginnen um 16 Uhr, Filme für Erwachsene um 20 Uhr. Tickets gibt es nur vor Ort. Die Besucher stimmen nach jedem Abend über den nächsten Film ab. Sophie zeigt keine Werbung. Im Sommer möchte sie einen Film draußen zeigen, aber dafür braucht sie zuerst die Erlaubnis der Gemeinde.", "facts": [["Was nimmt Sophie mit?", "Einen Projektor und eine Leinwand.", "Neue Fernseher für alle Besucher.", "Ein großes Zelt."], ["Wo laufen die Filme im Winter?", "In Gemeindesälen.", "Auf dem Sportplatz.", "In Sophies Wohnung."], ["Wann beginnen Kinderfilme?", "Um 16 Uhr.", "Um 20 Uhr.", "Um 18 Uhr."], ["Wie wird der nächste Film gewählt?", "Die Besucher stimmen ab.", "Nur Sophie entscheidet.", "Die Werbefirma entscheidet."], ["Was braucht Sophie für einen Film draußen?", "Die Erlaubnis der Gemeinde.", "Eine neue Wohnung.", "Werbung vor dem Film."]], "venue": "Kulturhaus", "services": ["Kasse und Programmauskunft", "Kinosaal", "Theatersaal", "Kursräume und Fotostudio", "Café und Garderobe"], "needs": ["Sie möchten wissen, welche Filme nächste Woche laufen.", "Sie möchten einen Film ansehen.", "Sie haben Karten für ein Theaterstück.", "Sie möchten an einem Fotokurs teilnehmen.", "Sie möchten Ihre Jacke abgeben."], "event": "Filmabend", "reason": "der Projektor im großen Saal ist kaputt", "day": "Freitag", "time": "20.15 Uhr", "place": "im kleinen Gemeindesaal", "bring": "Ihre Eintrittskarte", "reply": "Donnerstag", "fee": 9, "route": 18, "room": 109, "caller": "Frau Richter"},
  {"name": "Ben", "title": "Unterwegs mit einem Reparaturwagen", "article": "Ben ist Elektriker in Essen. Seit Mai fährt er jeden Samstag mit einem Reparaturwagen zu einem anderen Stadtteil. Er hilft bei kleinen Geräten wie Lampen und Toastern. Große Waschmaschinen kann er im Wagen nicht reparieren. Die Kunden warten vor Ort, während Ben das Gerät prüft. Für die Prüfung verlangt er nichts, Ersatzteile kosten Geld. Seine Tochter kümmert sich um die Termine. Am meisten freut sich Ben, wenn ein altes Gerät wieder funktioniert. Er möchte später einen zweiten Helfer finden, damit die Kunden nicht so lange warten müssen.", "facts": [["Seit wann fährt Ben mit dem Wagen?", "Seit Mai.", "Seit Januar.", "Seit letztem Herbst."], ["Was kann Ben im Wagen nicht reparieren?", "Große Waschmaschinen.", "Lampen.", "Toaster."], ["Was kostet nichts?", "Die Prüfung des Geräts.", "Alle Ersatzteile.", "Ein neues Gerät."], ["Wer organisiert die Termine?", "Bens Tochter.", "Die Kunden selbst.", "Ein zweiter Elektriker."], ["Warum sucht Ben einen Helfer?", "Die Wartezeit soll kürzer werden.", "Er möchte nur neue Geräte verkaufen.", "Seine Tochter zieht um."]], "venue": "Technikhaus", "services": ["Information und Abholung", "Computer und Drucker", "Küche und kleine Geräte", "Lampen und Batterien", "Reparaturannahme"], "needs": ["Sie haben online bestellt und möchten die Ware abholen.", "Sie brauchen einen neuen Drucker.", "Sie suchen einen Wasserkocher.", "Sie brauchen Batterien für eine Taschenlampe.", "Sie möchten ein kaputtes Gerät abgeben."], "event": "Reparaturtermin", "reason": "ein Ersatzteil kommt erst am Nachmittag", "day": "Dienstag", "time": "16 Uhr", "place": "am Reparaturwagen auf dem Marktplatz", "bring": "das kaputte Gerät", "reply": "Montag", "fee": 22, "route": 27, "room": 206, "caller": "Herr Schulz"},
  {"name": "Fatma", "title": "Ein Spaziergang gegen die Einsamkeit", "article": "Fatma wohnt in Kassel und arbeitet im Krankenhaus. Nach ihrem Umzug kannte sie niemanden in der Stadt. Deshalb schrieb sie eine Einladung zu einem gemeinsamen Spaziergang. Beim ersten Treffen kamen drei Personen. Heute gehen ungefähr fünfzehn Menschen jeden Donnerstagabend zusammen durch den Park. Die Strecke ist nur zwei Kilometer lang, damit auch ältere Menschen mitkommen. Niemand muss sich anmelden. Bei starkem Regen trifft sich die Gruppe in einem Café. Fatma organisiert keine großen Reisen. Sie möchte, dass Menschen in ihrem eigenen Stadtteil neue Freunde finden.", "facts": [["Warum organisierte Fatma das erste Treffen?", "Sie kannte niemanden in der Stadt.", "Sie wollte eine Reise verkaufen.", "Sie wollte einen Sportverein gründen."], ["Wie viele Menschen kommen heute ungefähr?", "Fünfzehn.", "Drei.", "Zwei."], ["Warum ist die Strecke kurz?", "Auch ältere Menschen sollen mitkommen.", "Der Park ist geschlossen.", "Die Gruppe hat nur zehn Minuten Zeit."], ["Was muss man vor dem Treffen machen?", "Man muss sich nicht anmelden.", "Man muss eine Reise buchen.", "Man muss im Krankenhaus arbeiten."], ["Was macht die Gruppe bei starkem Regen?", "Sie trifft sich in einem Café.", "Sie fährt in eine andere Stadt.", "Sie geht zwei Kilometer durch das Krankenhaus."]], "venue": "Bürgerhaus", "services": ["Information und Stadtteilberatung", "Seniorentreff", "Sprachkurse", "Gymnastik und Bewegung", "Café und Gesprächsraum"], "needs": ["Sie suchen Hilfe nach Ihrem Umzug.", "Ihre Großmutter sucht ein Treffen für ältere Menschen.", "Sie möchten Ihr Deutsch verbessern.", "Sie möchten sich in einer Gruppe bewegen.", "Sie möchten in Ruhe mit jemandem sprechen."], "event": "Parkspaziergang", "reason": "der Eingang am See ist geschlossen", "day": "Donnerstag", "time": "18.45 Uhr", "place": "am Spielplatz im Park", "bring": "eine Regenjacke", "reply": "Mittwoch", "fee": 5, "route": 19, "room": 103, "caller": "Frau Becker"},
  {"name": "Felix", "title": "Ein Museum zum Anfassen", "article": "Felix arbeitet in einem kleinen Museum in Ulm. Dort können Besucher alte Geräte nicht nur ansehen, sondern auch benutzen. Besonders Kinder mögen die alte Schreibmaschine. Die Führungen finden samstags um 14 Uhr statt. Eine Führung dauert eine Stunde. Gruppen müssen eine Woche vorher buchen. Einzelne Besucher können direkt kommen. Felix hat früher Geschichte studiert. Er sammelt auch Geschichten von Menschen, die die Geräte früher benutzt haben. Im nächsten Monat möchte er diese Geschichten auf einer kleinen Ausstellung zeigen. Dafür sucht er noch alte Fotos aus der Stadt.", "facts": [["Was dürfen Besucher im Museum machen?", "Alte Geräte benutzen.", "Geräte nach Hause mitnehmen.", "Neue Computer kaufen."], ["Welches Gerät mögen Kinder besonders?", "Die alte Schreibmaschine.", "Den neuen Drucker.", "Das Telefon im Büro."], ["Wie lange dauert eine Führung?", "Eine Stunde.", "Eine Woche.", "Vierzehn Minuten."], ["Wer muss vorher buchen?", "Gruppen.", "Jeder einzelne Besucher.", "Nur Felix."], ["Was sucht Felix für die neue Ausstellung?", "Alte Fotos aus der Stadt.", "Neue Schreibmaschinen.", "Ein anderes Studium."]], "venue": "Stadtmuseum", "services": ["Kasse und Schließfächer", "Stadtgeschichte", "Alte Geräte und Technik", "Fotoausstellung", "Museumscafé und Buchladen"], "needs": ["Sie möchten Ihre Tasche sicher aufbewahren.", "Sie möchten etwas über die Geschichte der Stadt erfahren.", "Sie möchten eine alte Schreibmaschine ausprobieren.", "Sie interessieren sich für historische Fotos.", "Sie möchten ein Buch über das Museum kaufen."], "event": "Museumsbesuch", "reason": "eine Schulklasse kommt zur gleichen Zeit", "day": "Samstag", "time": "15 Uhr", "place": "an der Museumskasse", "bring": "einen Studentenausweis", "reply": "Donnerstag", "fee": 7, "route": 14, "room": 202, "caller": "Herr Braun"},
  {"name": "Ipek", "title": "Gemeinsam Deutsch beim Kochen lernen", "article": "Ipek leitet einen Kochkurs in Mainz. Die Teilnehmer kommen aus sechs Ländern und sprechen beim Kochen nur Deutsch. Sie lesen zuerst ein einfaches Rezept. Danach arbeiten sie zu zweit und erklären sich die nächsten Schritte. Die Gerichte enthalten kein Fleisch, damit möglichst alle mitessen können. Der Kurs kostet fünf Euro pro Abend, die Zutaten sind dabei. Wer kein Geld hat, kann trotzdem teilnehmen. Am Ende essen alle zusammen. Ipek macht keine Grammatiktests. Sie möchte, dass die Teilnehmer im Alltag mutiger sprechen. Bald wollen sie ein kleines Rezeptbuch mit eigenen Fotos machen.", "facts": [["Welche Sprache sprechen die Teilnehmer?", "Deutsch.", "Nur Englisch.", "Jede Gruppe eine andere Sprache."], ["Wie arbeiten sie nach dem Lesen?", "Zu zweit.", "Allein zu Hause.", "Nur mit Ipek."], ["Warum kochen sie ohne Fleisch?", "Möglichst alle sollen mitessen können.", "Fleisch ist im Gebäude verboten.", "Ipek verkauft nur Gemüse."], ["Was gilt für Menschen ohne Geld?", "Sie dürfen trotzdem teilnehmen.", "Sie müssen zu Hause bleiben.", "Sie müssen einen Grammatiktest machen."], ["Was möchte die Gruppe herstellen?", "Ein eigenes Rezeptbuch.", "Eine neue Küche.", "Einen Grammatiktest."]], "venue": "Volkshochschule", "services": ["Anmeldung und Beratung", "Sprachkurse", "Lehrküche", "Sport und Entspannung", "Kunst und Fotografie"], "needs": ["Sie möchten einen Kurs buchen.", "Sie möchten Deutsch lernen.", "Sie suchen den Kochkurs.", "Sie möchten Yoga ausprobieren.", "Sie möchten bessere Fotos machen."], "event": "Kochabend", "reason": "die Lieferung der Zutaten kommt später", "day": "Mittwoch", "time": "18.30 Uhr", "place": "in der Lehrküche", "bring": "eine Schürze", "reply": "Dienstag", "fee": 5, "route": 21, "room": 301, "caller": "Frau Hartmann"},
  {"name": "Leo", "title": "Ein Bahnhof wird zum Treffpunkt", "article": "Leo lebt in einem Dorf bei Würzburg. Der alte Bahnhof wurde seit zehn Jahren nicht mehr benutzt. Mit Freunden hat Leo das Gebäude renoviert. Jetzt gibt es dort ein Café und einen kleinen Raum für Kurse. Die Gemeinde bezahlt Strom und Wasser. Die Helfer arbeiten freiwillig und bekommen kein Geld. Dienstags gibt es einen Computerkurs für ältere Menschen. Am Freitag können Jugendliche dort Spiele spielen. Züge halten weiterhin am neuen Bahnhof außerhalb des Dorfes. Leo möchte im Sommer auch einen Büchertausch anbieten. Bücher sollen kostenlos mitgenommen und zurückgebracht werden können.", "facts": [["Was war mit dem alten Bahnhof?", "Er wurde lange nicht benutzt.", "Er war ein neues Hotel.", "Er gehörte Leo seit seiner Kindheit."], ["Wer bezahlt Strom und Wasser?", "Die Gemeinde.", "Die Jugendlichen.", "Jeder Gast einzeln."], ["Wer besucht den Computerkurs?", "Ältere Menschen.", "Nur Leos Freunde.", "Nur Jugendliche."], ["Wo halten die Züge jetzt?", "Am neuen Bahnhof außerhalb des Dorfes.", "Direkt vor dem Café.", "Gar nicht mehr im Dorf."], ["Was plant Leo für den Sommer?", "Einen kostenlosen Büchertausch.", "Den Verkauf von Zugfahrkarten.", "Ein Hotel im Bahnhof."]], "venue": "Treffpunkt Alter Bahnhof", "services": ["Information und Café", "Computerkurse", "Spieleraum", "Sprachraum", "Büchertausch und Leseraum"], "needs": ["Sie möchten einen Kaffee bestellen.", "Sie brauchen Hilfe mit Ihrem Laptop.", "Sie suchen ein Brettspiel für Ihre Freunde.", "Sie möchten mit anderen Deutsch sprechen.", "Sie möchten ein Buch tauschen."], "event": "Spieleabend", "reason": "im Spieleraum findet eine Sitzung statt", "day": "Freitag", "time": "19 Uhr", "place": "im Café des alten Bahnhofs", "bring": "ein Brettspiel", "reply": "Donnerstag", "fee": 3, "route": 33, "room": 104, "caller": "Herr Wolf"},
  {"name": "Anna", "title": "Urlaub vor der eigenen Haustür", "article": "Anna ist Busfahrerin in Regensburg. Früher fuhr sie in jedem Urlaub weit weg. Letztes Jahr blieb sie zu Hause und entdeckte jeden Tag einen neuen Ort in ihrer Umgebung. Sie besuchte einen See, ein Museum und einen Bauernhof. Die meisten Wege fuhr sie mit dem Rad. Nur zum Bauernhof nahm sie den Bus. Für alle Ausflüge gab sie zusammen weniger als hundert Euro aus. Auf ihrer Internetseite zeigt sie Fotos und beschreibt die Wege. Sie verdient damit kein Geld. Im nächsten Urlaub möchte ihre Schwester mitkommen und die Ausflüge planen.", "facts": [["Wo verbrachte Anna ihren letzten Urlaub?", "In ihrer eigenen Umgebung.", "In einem anderen Land.", "Nur in ihrer Wohnung."], ["Wie fuhr sie meistens?", "Mit dem Fahrrad.", "Mit dem Auto.", "Mit dem Zug."], ["Wohin nahm Anna den Bus?", "Zum Bauernhof.", "Zum Museum.", "Zum See."], ["Was zeigt Anna im Internet?", "Fotos und Beschreibungen der Wege.", "Nur Preise für Busfahrkarten.", "Werbung für ihre Firma."], ["Wer möchte beim nächsten Urlaub mitkommen?", "Annas Schwester.", "Alle Fahrgäste.", "Die Besitzerin des Bauernhofs."]], "venue": "Touristeninformation", "services": ["Stadtpläne und Auskunft", "Fahrkarten und Ausflüge", "Museumskarten", "Fahrradverleih", "Souvenirs und regionale Produkte"], "needs": ["Sie möchten einen Plan der Innenstadt.", "Sie möchten einen Busausflug buchen.", "Sie möchten eine Karte fürs Museum.", "Sie möchten für einen Tag ein Rad mieten.", "Sie suchen ein kleines Geschenk aus der Region."], "event": "Tagesausflug", "reason": "der Bus hält wegen Bauarbeiten woanders", "day": "Sonntag", "time": "8.30 Uhr", "place": "vor der Touristeninformation", "bring": "eine Wasserflasche", "reply": "Freitag", "fee": 25, "route": 38, "room": 209, "caller": "Frau Keller"},
  {"name": "Yusuf", "title": "Ein Hund hilft beim Lesen", "article": "Yusuf arbeitet in einer Grundschule in Lübeck. Einmal pro Woche bringt er seinen ausgebildeten Hund mit. Kinder, denen das Lesen schwerfällt, lesen dem Hund kurze Geschichten vor. Der Hund liegt ruhig neben ihnen und hört zu. Die Kinder haben weniger Angst vor Fehlern. Ein Treffen dauert zwanzig Minuten. Die Eltern müssen vorher schriftlich zustimmen. Kinder mit einer Allergie nehmen nicht teil. Yusuf macht die Treffen nicht während der großen Pause, sondern nach dem Unterricht. Im nächsten Halbjahr soll ein zweiter Hund dazukommen, damit mehr Kinder üben können.", "facts": [["Wie oft kommt der Hund in die Schule?", "Einmal pro Woche.", "Jeden Morgen.", "Nur einmal im Halbjahr."], ["Was machen die Kinder?", "Sie lesen dem Hund vor.", "Sie bringen ihm Schwimmen bei.", "Sie schreiben einen Test über Tiere."], ["Wie lange dauert ein Treffen?", "Zwanzig Minuten.", "Eine ganze Unterrichtsstunde.", "Zwei Stunden."], ["Was ist vor der Teilnahme nötig?", "Die schriftliche Zustimmung der Eltern.", "Ein eigener Hund.", "Ein Treffen in der großen Pause."], ["Warum soll ein zweiter Hund kommen?", "Mehr Kinder sollen üben können.", "Yusuf möchte die Schule verlassen.", "Der erste Hund liest nicht gern."]], "venue": "Lernhaus", "services": ["Sekretariat und Elternberatung", "Leseförderung", "Mathematik und Lernhilfe", "Musik und Bewegung", "Pausenraum und Betreuung"], "needs": ["Sie möchten über die Anmeldung Ihres Kindes sprechen.", "Ihr Kind braucht Hilfe beim Lesen.", "Ihr Kind versteht seine Rechenaufgaben nicht.", "Ihr Kind möchte in einer Gruppe singen.", "Ihr Kind muss nach dem Unterricht betreut werden."], "event": "Elternnachmittag", "reason": "die Lehrerin hat eine Fortbildung", "day": "Donnerstag", "time": "16.30 Uhr", "place": "im Leseraum der Schule", "bring": "das Lesebuch Ihres Kindes", "reply": "Dienstag", "fee": 2, "route": 5, "room": 110, "caller": "Herr Hoffmann"},
  {"name": "Clara", "title": "Pakete gemeinsam abholen", "article": "Clara wohnt in einem Mehrfamilienhaus in Mannheim. Viele Nachbarn sind tagsüber nicht zu Hause, wenn Pakete kommen. Deshalb hat Clara eine Abholgruppe gegründet. Jede Woche nimmt eine andere Person die Pakete an. Die Nachbarn holen sie zwischen 18 und 20 Uhr ab. Wer mitmachen möchte, trägt sich in eine Liste ein. Große Möbel nimmt die Gruppe nicht an. Clara arbeitet im Homeoffice, aber sie möchte nicht jeden Tag für alle warten. Seit der Gruppe müssen die Nachbarn seltener zur Post fahren. Im Dezember wollen sie ihre Erfahrungen mit dem Haus nebenan teilen.", "facts": [["Welches Problem haben viele Nachbarn?", "Sie sind bei der Lieferung nicht zu Hause.", "Sie haben keine Adresse.", "Sie können nicht zur Arbeit fahren."], ["Wer nimmt die Pakete an?", "Jede Woche eine andere Person.", "Immer Clara.", "Nur die Post."], ["Wann werden Pakete abgeholt?", "Zwischen 18 und 20 Uhr.", "Vor sechs Uhr morgens.", "Nur am Sonntag."], ["Was nimmt die Gruppe nicht an?", "Große Möbel.", "Bücher.", "Kleine Pakete."], ["Was planen die Nachbarn für Dezember?", "Ihre Erfahrungen weiterzugeben.", "Eine eigene Post zu eröffnen.", "Alle Pakete zurückzuschicken."]], "venue": "Postzentrum", "services": ["Briefmarken und Briefe", "Paketabholung", "Paketversand", "Formulare und Adressänderungen", "Kopieren und Drucken"], "needs": ["Sie möchten eine Briefmarke kaufen.", "Ein Paket liegt für Sie bereit.", "Sie möchten Ihrer Familie ein Paket schicken.", "Sie sind umgezogen und möchten Ihre neue Adresse melden.", "Sie brauchen eine Kopie Ihres Formulars."], "event": "Haustreffen", "reason": "die Hausverwaltung kommt erst später", "day": "Montag", "time": "19.30 Uhr", "place": "im Eingangsbereich", "bring": "die Paketliste", "reply": "Sonntag", "fee": 11, "route": 23, "room": 205, "caller": "Frau Schmitt"},
  {"name": "Paul", "title": "Ein Sportkurs mit Kinderbetreuung", "article": "Paul ist Sportlehrer in Dortmund. Viele Eltern erzählten ihm, dass sie keinen Sport machen können, weil sie auf ihre Kinder aufpassen müssen. Deshalb bietet er samstags einen Kurs mit Betreuung an. Während die Eltern trainieren, spielen zwei Helfer mit den Kindern im Nebenraum. Kinder ab drei Jahren dürfen mitkommen. Der Kurs kostet sechs Euro, die Betreuung ist kostenlos. Die Eltern müssen sich spätestens am Donnerstag anmelden. Paul möchte keine Wettkämpfe veranstalten. Er möchte, dass die Eltern regelmäßig Zeit für sich haben. Im Sommer soll der Kurs auch im Park stattfinden.", "facts": [["Warum begann Paul den neuen Kurs?", "Eltern fanden keine Betreuung für ihre Kinder.", "Eltern wollten Wettkämpfe gewinnen.", "Kinder wollten allein trainieren."], ["Was machen die Kinder während des Kurses?", "Sie spielen mit Helfern im Nebenraum.", "Sie müssen nach Hause gehen.", "Sie nehmen am Erwachsenentraining teil."], ["Ab welchem Alter dürfen Kinder mitkommen?", "Ab drei Jahren.", "Ab sechs Jahren.", "Ab zwölf Jahren."], ["Was kostet die Betreuung?", "Nichts.", "Sechs Euro.", "Drei Euro pro Stunde."], ["Bis wann sollen sich Eltern anmelden?", "Bis Donnerstag.", "Erst am Samstag.", "Bis Montag nach dem Kurs."]], "venue": "Sportzentrum", "services": ["Anmeldung und Kasse", "Fitness und Krafttraining", "Gymnastik und Yoga", "Kinderbetreuung", "Duschen und Umkleiden"], "needs": ["Sie möchten sich für einen Kurs anmelden.", "Sie möchten an Geräten trainieren.", "Sie möchten einen Yogakurs besuchen.", "Ihr Kind braucht während Ihres Trainings Betreuung.", "Sie möchten nach dem Training duschen."], "event": "Sportkurs", "reason": "die kleine Halle wird für ein Turnier gebraucht", "day": "Samstag", "time": "10.30 Uhr", "place": "in der großen Sporthalle", "bring": "saubere Turnschuhe", "reply": "Donnerstag", "fee": 6, "route": 11, "room": 303, "caller": "Herr Lange"},
  {"name": "Elena", "title": "Fotos erzählen Stadtgeschichte", "article": "Elena ist Fotografin in Potsdam. Für ein Projekt sucht sie alte Familienfotos aus der Stadt. Die Besitzer müssen ihre Fotos nicht abgeben: Elena macht digitale Kopien und gibt die Originale sofort zurück. Sie besucht ältere Menschen auch zu Hause. Zu jedem Foto schreibt sie eine kurze Geschichte. Eine Ausstellung soll im Rathaus stattfinden. Der Eintritt wird kostenlos sein. Elena braucht noch Bilder vom alten Markt, aber keine neuen Urlaubsfotos. Eine Schulklasse hilft ihr beim Schreiben der Texte. Später sollen die Bilder auch auf der Internetseite der Stadt zu sehen sein.", "facts": [["Was macht Elena mit den Originalfotos?", "Sie gibt sie sofort zurück.", "Sie verkauft sie.", "Sie behält sie im Rathaus."], ["Wen besucht Elena auch zu Hause?", "Ältere Menschen.", "Nur ihre Schulklasse.", "Touristen aus dem Urlaub."], ["Wo ist die Ausstellung geplant?", "Im Rathaus.", "In einer Schule im Ausland.", "Auf dem neuen Markt."], ["Welche Bilder sucht Elena noch?", "Bilder vom alten Markt.", "Neue Urlaubsfotos.", "Fotos von neuen Computern."], ["Wer hilft beim Schreiben?", "Eine Schulklasse.", "Ein Reisebüro.", "Nur die Stadtverwaltung."]], "venue": "Rathaus", "services": ["Bürgerinformation", "Meldeamt", "Kultur und Ausstellungen", "Fundbüro", "Sitzungssaal und Veranstaltungen"], "needs": ["Sie wissen nicht, welches Büro zuständig ist.", "Sie möchten Ihren neuen Wohnsitz anmelden.", "Sie möchten die Fotoausstellung besuchen.", "Sie haben Ihren Schlüssel verloren.", "Sie suchen den Raum für eine öffentliche Sitzung."], "event": "Fototreffen", "reason": "das Rathaus schließt früher", "day": "Dienstag", "time": "14.30 Uhr", "place": "in Elenas Fotostudio", "bring": "ein altes Familienfoto", "reply": "Montag", "fee": 13, "route": 29, "room": 108, "caller": "Frau König"},
  {"name": "Tom", "title": "Ein Markt für Dinge zum Tauschen", "article": "Tom organisiert in Kiel einen Tauschmarkt. Besucher bringen Bücher, Spielzeug und kleine Haushaltsgeräte mit. Kleidung wird nicht angenommen, weil dafür wenig Platz ist. Für jedes gute Stück bekommt man eine Karte und kann damit ein anderes Stück auswählen. Geld spielt auf dem Markt keine Rolle. Helfer prüfen zuerst, ob die Geräte funktionieren. Der Markt findet am ersten Sonntag im Monat in einer Turnhalle statt. Übrig gebliebene Dinge kommen in einen Sozialladen. Tom möchte im nächsten Jahr einen zweiten Termin anbieten. Dafür braucht er aber weitere freiwillige Helfer.", "facts": [["Was wird nicht angenommen?", "Kleidung.", "Bücher.", "Spielzeug."], ["Wie bekommt man einen anderen Gegenstand?", "Mit einer Tauschkarte.", "Mit einer Kreditkarte.", "Nur mit Bargeld."], ["Was prüfen die Helfer?", "Ob Geräte funktionieren.", "Wie alt die Besucher sind.", "Ob die Bücher neu sind."], ["Wann ist der Markt?", "Am ersten Sonntag im Monat.", "Jeden Samstag.", "Nur einmal im Jahr."], ["Was braucht Tom für einen weiteren Termin?", "Weitere freiwillige Helfer.", "Ein neues Bankkonto.", "Mehr Kleidung."]], "venue": "Tauschhalle", "services": ["Information und Tauschkarten", "Bücher und Zeitschriften", "Spielzeug und Spiele", "Küchengeräte", "Geräteprüfung und Abgabe"], "needs": ["Sie möchten eine Tauschkarte bekommen.", "Sie suchen einen Roman.", "Sie möchten ein Spiel für Ihr Kind finden.", "Sie suchen einen gebrauchten Mixer.", "Ihr mitgebrachter Toaster muss geprüft werden."], "event": "Tauschmarkt", "reason": "die Turnhalle wird morgens gereinigt", "day": "Sonntag", "time": "12 Uhr", "place": "am Seiteneingang der Turnhalle", "bring": "einen Gegenstand zum Tauschen", "reply": "Freitag", "fee": 1, "route": 34, "room": 210, "caller": "Herr Peters"},
];

const letters = 'abcdefghi'.split('');
const activities = ['Rad fahren', 'gemeinsam kochen', 'schwimmen', 'wandern', 'ein Buch lesen', 'Gitarre spielen', 'im Garten arbeiten', 'ein Museum besuchen', 'tanzen'];
const plans = ['eine Tour am Fluss machen', 'zusammen eine Gemüsesuppe zubereiten', 'im Hallenbad trainieren', 'mit dem Rucksack in die Berge gehen', 'einen Roman in der Bibliothek lesen', 'neue Lieder auf der Gitarre üben', 'Blumen pflanzen', 'alte Gemälde ansehen', 'einen Tanzkurs besuchen'];
const adverts: [text: string, need: string][] = [
  ['Deutsch nach der Arbeit\nMontag und Mittwoch, 18–20 Uhr. Für Erwachsene. Kleine Gruppen, 40 Euro im Monat.', 'Sie arbeiten tagsüber und suchen einen Deutschkurs am Abend.'],
  ['Radwerkstatt\nWir reparieren Fahrräder, auch am Samstag. Keine neuen Fahrräder im Verkauf.', 'Die Bremse Ihres Fahrrads ist kaputt. Sie haben nur samstags Zeit.'],
  ['Kinderbetreuung am Abend\nErfahrene Betreuung für Kinder ab drei Jahren. Freitag und Samstag ab 18 Uhr.', 'Sie haben ein vierjähriges Kind und möchten am Freitagabend ausgehen.'],
  ['Zimmer für drei Monate\nMöbliertes Zimmer mit gemeinsamer Küche. 390 Euro monatlich. Keine tageweise Vermietung.', 'Sie bleiben drei Monate in der Stadt und suchen ein günstiges möbliertes Zimmer.'],
  ['Kochkurs ohne Fleisch\nDienstag, 18–21 Uhr. Wir kochen nur mit Gemüse. Anfänger willkommen.', 'Sie möchten vegetarisch kochen lernen und haben dienstags abends Zeit.'],
  ['Computerhilfe zu Hause\nWir erklären E-Mail und Internet. Besonders für ältere Menschen. Keine Programmierkurse.', 'Ihre Mutter möchte lernen, mit ihrem Computer E-Mails zu schreiben.'],
  ['Wandern in der Gruppe\nSonntag, 9 Uhr. Vier Stunden zu Fuß in den Bergen. Feste Schuhe nötig.', 'Sie möchten am Sonntag mit anderen eine längere Bergwanderung machen.'],
  ['Gitarrenunterricht\nEinzelunterricht für Anfänger und Fortgeschrittene. Termine am Abend möglich.', 'Sie möchten nach der Arbeit Gitarre spielen lernen.'],
  ['Schwimmen für Erwachsene\nAnfängerkurs am Mittwoch, 19 Uhr. Höchstens sechs Teilnehmer.', 'Sie sind erwachsen und möchten nach der Arbeit schwimmen lernen.'],
  ['Bücher tauschen\nSamstag, 10–13 Uhr. Bringen Sie ein Buch mit und nehmen Sie ein anderes. Kostenlos.', 'Sie möchten am Samstag kostenlos ein gelesenes Buch gegen ein anderes tauschen.'],
  ['Lampen und Toaster reparieren\nFreitag, 14–18 Uhr. Prüfung kostenlos, Ersatzteile kosten extra. Keine großen Geräte.', 'Ihr Toaster funktioniert nicht. Sie möchten ihn freitags prüfen lassen.'],
  ['Tanzkurs für Paare\nDonnerstag, 20 Uhr. Walzer für Anfänger. Anmeldung erforderlich.', 'Sie möchten mit Ihrem Partner am Donnerstagabend Walzer lernen.'],
  ['Fotos digitalisieren\nWir kopieren alte Papierfotos. Die Originale erhalten Sie sofort zurück.', 'Sie möchten alte Familienfotos auf Ihrem Computer ansehen und die Originale behalten.'],
  ['Sport mit Kinderbetreuung\nSamstag, 10 Uhr. Fitness für Eltern, kostenlose Betreuung für Kinder ab drei Jahren.', 'Sie möchten samstags trainieren und Ihr fünfjähriges Kind mitbringen.'],
  ['Studentenhilfe beim Umzug\nWir tragen Möbel und Kartons. Samstag und Sonntag, vorher buchen.', 'Sie ziehen am Wochenende um und brauchen Hilfe beim Tragen Ihrer Möbel.'],
  ['Gartenkurs für Anfänger\nSonntag, 14 Uhr. Gemüse auf dem Balkon. Ohne eigenen Garten möglich.', 'Sie haben nur einen Balkon und möchten dort Gemüse pflanzen.'],
  ['Museum am Abend\nFreitag bis 21 Uhr geöffnet. Führung zur Stadtgeschichte um 19 Uhr.', 'Sie möchten nach der Arbeit bei einer Führung etwas über die Geschichte der Stadt erfahren.'],
  ['Pakete am Bahnhof\nPaketabholung und Versand. Samstag bis 14 Uhr. Ausweis zur Abholung mitbringen.', 'Sie möchten am Samstagmittag ein Paket abholen.'],
  ['Nähkurs am Wochenende\nSamstag, 11–14 Uhr. Kleine Reparaturen an Kleidung. Nähmaschinen vorhanden.', 'Sie möchten samstags lernen, Ihre Kleidung selbst zu reparieren.'],
  ['Fahrräder für einen Tag\nVerleih täglich, 8–19 Uhr. Rückgabe am selben Tag. Helm inklusive.', 'Sie besuchen die Stadt und möchten für einen Tag ein Fahrrad mit Helm mieten.'],
  ['Lesestunde für Kinder\nDienstag nach der Schule. Kurze Geschichten gemeinsam lesen, kein Mathematikunterricht.', 'Ihr Kind möchte nach dem Unterricht mit anderen Kindern das Lesen üben.'],
  ['Obst und Gemüse nach Hause\nLieferung Montag bis Freitag, 17–20 Uhr. Bestellung spätestens am Vortag.', 'Sie können werktags abends nicht einkaufen und möchten frisches Gemüse geliefert bekommen.'],
  ['Kostenloses Hofkonzert\nSonntag, 11 Uhr. Geige und Gitarre. Bei Regen im Gemeinschaftsraum.', 'Sie möchten sonntags vormittags ein kostenloses Konzert besuchen.'],
  ['Deutsch beim Spaziergang\nDonnerstag, 18 Uhr. Zwei Kilometer durch den Park. Keine Anmeldung nötig.', 'Sie möchten am Donnerstagabend spazieren gehen und dabei Deutsch sprechen.'],
];

const interviews: [string, string][][] = [
  [
    [
      "Beim Nachbarschaftsessen kochen die Gäste gemeinsam.",
      "Beim Nachbarschaftsessen kocht nur ein bezahlter Koch."
    ],
    [
      "Jeder bringt eine Zutat mit.",
      "Niemand soll Lebensmittel mitbringen."
    ],
    [
      "Es gibt auch vegetarische Gerichte.",
      "Alle Gerichte enthalten Fleisch."
    ],
    [
      "Die Kinder essen zusammen mit den Erwachsenen.",
      "Die Kinder müssen vorher nach Hause gehen."
    ],
    [
      "Nach dem Essen räumen alle gemeinsam auf.",
      "Nach dem Essen räumt nur die Leiterin auf."
    ]
  ],
  [
    [
      "Die Radtour beginnt am Sportplatz.",
      "Die Radtour beginnt am Hauptbahnhof."
    ],
    [
      "Die Strecke ist für Anfänger geeignet.",
      "Nur erfahrene Rennfahrer dürfen teilnehmen."
    ],
    [
      "Alle müssen einen Helm tragen.",
      "Ein Helm ist auf der Tour nicht erlaubt."
    ],
    [
      "Unterwegs gibt es eine längere Pause am See.",
      "Die Gruppe fährt die ganze Strecke ohne Pause."
    ],
    [
      "Bei starkem Wind wird die Tour verschoben.",
      "Bei starkem Wind findet die Tour immer statt."
    ]
  ],
  [
    [
      "Beim Lesenachmittag dürfen die Besucher ein eigenes Buch vorstellen.",
      "Nur die Leiterin darf beim Lesenachmittag ein Buch vorstellen."
    ],
    [
      "Die Veranstaltung dauert zwei Stunden.",
      "Die Veranstaltung dauert den ganzen Tag."
    ],
    [
      "Für Kinder gibt es einen eigenen Tisch mit Bilderbüchern.",
      "Kinder dürfen nicht teilnehmen."
    ],
    [
      "Die Bücher dürfen nach dem Treffen ausgeliehen werden.",
      "Nach dem Treffen darf niemand ein Buch ausleihen."
    ],
    [
      "Getränke müssen selbst mitgebracht werden.",
      "Alle Getränke werden kostenlos verteilt."
    ]
  ],
  [
    [
      "Im Gemeinschaftsgarten helfen auch Menschen ohne eigenen Garten.",
      "Nur Besitzer eines großen Gartens dürfen helfen."
    ],
    [
      "Jede Familie kümmert sich um ein kleines Beet.",
      "Jede Familie bekommt ein ganzes Feld."
    ],
    [
      "Die Gruppe sammelt Regenwasser.",
      "Die Pflanzen werden nur mit gekauftem Wasser gegossen."
    ],
    [
      "Gift gegen Insekten wird nicht benutzt.",
      "Die Gruppe benutzt jeden Tag Gift gegen Insekten."
    ],
    [
      "Im Winter trifft sich die Gruppe drinnen.",
      "Im Winter gibt es nie ein Treffen."
    ]
  ],
  [
    [
      "Vor dem Schwimmkurs üben die Teilnehmer das Atmen.",
      "Vor dem Schwimmkurs müssen alle einen Wettkampf machen."
    ],
    [
      "Die Übungen beginnen im flachen Wasser.",
      "Die erste Übung findet im tiefsten Becken statt."
    ],
    [
      "Wer Angst hat, darf eine Pause machen.",
      "Wer Angst hat, muss sofort nach Hause gehen."
    ],
    [
      "Eine Badekappe ist freiwillig.",
      "Alle müssen eine Badekappe kaufen."
    ],
    [
      "Nach dem Kurs gibt es ein persönliches Gespräch.",
      "Nach dem Kurs bekommen alle nur einen Brief."
    ]
  ],
  [
    [
      "Beim Hofkonzert können die Besucher eigene Stühle mitbringen.",
      "Eigene Stühle sind beim Hofkonzert verboten."
    ],
    [
      "Es spielen drei Musiker.",
      "Es spielt ein großes Orchester."
    ],
    [
      "Die Musiker wählen die Lieder gemeinsam aus.",
      "Nur der Hausbesitzer wählt die Lieder aus."
    ],
    [
      "Eine Nachbarin verteilt das Programm.",
      "Das Programm gibt es ausschließlich im Internet."
    ],
    [
      "Das nächste Konzert ist für Kinder geplant.",
      "Kinder dürfen das nächste Konzert nicht besuchen."
    ]
  ],
  [
    [
      "Beim Nähtreff werden kaputte Kleidungsstücke repariert.",
      "Beim Nähtreff werden nur neue Kleidungsstücke verkauft."
    ],
    [
      "Die Teilnehmer benutzen die Nähmaschinen der Werkstatt.",
      "Jeder muss eine eigene Nähmaschine kaufen."
    ],
    [
      "Die erste Stunde ist eine Einführung.",
      "Neue Teilnehmer müssen sofort allein arbeiten."
    ],
    [
      "Für komplizierte Reparaturen kann man einen weiteren Termin buchen.",
      "Weitere Termine sind nicht möglich."
    ],
    [
      "Die fertige Kleidung nimmt man wieder mit nach Hause.",
      "Alle reparierten Kleidungsstücke bleiben in der Werkstatt."
    ]
  ],
  [
    [
      "Das Teamessen findet nach der Arbeit statt.",
      "Das Teamessen findet vor dem Frühstück statt."
    ],
    [
      "Jeder stellt ein Gericht aus seiner Heimat vor.",
      "Nur der Chef darf über sein Essen sprechen."
    ],
    [
      "Die Mitarbeiter bezahlen die Zutaten gemeinsam.",
      "Alle Zutaten werden von den Gästen bezahlt."
    ],
    [
      "Neue Kollegen sind ausdrücklich eingeladen.",
      "Neue Kollegen dürfen noch nicht teilnehmen."
    ],
    [
      "Die Gruppe schreibt die Rezepte für das nächste Treffen auf.",
      "Die Rezepte werden sofort weggeworfen."
    ]
  ],
  [
    [
      "Beim Filmabend wird der Ton vor Beginn geprüft.",
      "Der Ton wird erst nach dem Film geprüft."
    ],
    [
      "Die Plätze sind nicht nummeriert.",
      "Jeder Besucher muss einen bestimmten Platz buchen."
    ],
    [
      "Besucher dürfen eigene Getränke mitbringen.",
      "Eigene Getränke sind verboten."
    ],
    [
      "Nach dem Film gibt es eine kurze Diskussion.",
      "Nach dem Film müssen alle sofort gehen."
    ],
    [
      "Das Publikum wählt den Film für den nächsten Monat.",
      "Nur der Bürgermeister wählt den nächsten Film."
    ]
  ],
  [
    [
      "Beim Reparaturtermin werden nur kleine Geräte angenommen.",
      "Beim Reparaturtermin werden auch große Waschmaschinen angenommen."
    ],
    [
      "Die Prüfung ist kostenlos.",
      "Schon die Prüfung kostet fünfzig Euro."
    ],
    [
      "Ersatzteile müssen bezahlt werden.",
      "Alle Ersatzteile sind kostenlos."
    ],
    [
      "Die Kunden dürfen bei der Reparatur zusehen.",
      "Die Kunden müssen das Gebäude verlassen."
    ],
    [
      "Nicht reparierbare Geräte werden zurückgegeben.",
      "Nicht reparierbare Geräte werden ohne Nachfrage weggeworfen."
    ]
  ],
  [
    [
      "Beim Parkspaziergang bestimmt die langsamste Person das Tempo.",
      "Alle müssen so schnell wie möglich laufen."
    ],
    [
      "Hunde dürfen an der Leine mitkommen.",
      "Hunde dürfen niemals mitkommen."
    ],
    [
      "Die Gruppe macht eine Pause auf einer Bank.",
      "Es sind keine Pausen vorgesehen."
    ],
    [
      "Man kann auch nur einen Teil der Strecke mitgehen.",
      "Jeder muss unbedingt die ganze Strecke gehen."
    ],
    [
      "Neue Teilnehmer können ohne Anmeldung kommen.",
      "Neue Teilnehmer müssen einen Monat vorher buchen."
    ]
  ],
  [
    [
      "Beim Museumsbesuch erklärt ein Mitarbeiter die alten Geräte.",
      "Die Besucher bekommen keine Erklärungen zu den Geräten."
    ],
    [
      "Die Gruppe darf einige Geräte ausprobieren.",
      "Die Gruppe darf keines der Geräte anfassen."
    ],
    [
      "Fotos ohne Blitz sind erlaubt.",
      "Auch Fotos ohne Blitz sind verboten."
    ],
    [
      "Schüler bekommen ein kleines Aufgabenblatt.",
      "Schüler müssen eine große Prüfung schreiben."
    ],
    [
      "Die Eintrittskarte gilt auch für die Fotoausstellung.",
      "Für die Fotoausstellung muss die Gruppe eine zweite Karte kaufen."
    ]
  ],
  [
    [
      "Beim Kochabend wird zuerst das Rezept gelesen.",
      "Das Rezept wird erst nach dem Essen gelesen."
    ],
    [
      "Die Teilnehmer arbeiten in kleinen Gruppen.",
      "Alle Teilnehmer arbeiten allein."
    ],
    [
      "Niemand muss ein eigenes Messer mitbringen.",
      "Jeder muss ein eigenes Messer mitbringen."
    ],
    [
      "Allergien sollen vorher gemeldet werden.",
      "Allergien dürfen erst nach dem Essen erwähnt werden."
    ],
    [
      "Übrig gebliebenes Essen darf mitgenommen werden.",
      "Alles übrig gebliebene Essen wird weggeworfen."
    ]
  ],
  [
    [
      "Beim Spieleabend dürfen Besucher eigene Spiele mitbringen.",
      "Eigene Spiele dürfen nicht mitgebracht werden."
    ],
    [
      "Ein Helfer erklärt unbekannte Regeln.",
      "Niemand erklärt neue Spiele."
    ],
    [
      "Kinder und Erwachsene können gemeinsam spielen.",
      "Nur Erwachsene dürfen teilnehmen."
    ],
    [
      "Es gibt keine Geldpreise für Gewinner.",
      "Alle Gewinner erhalten Geld."
    ],
    [
      "Wer später kommt, kann beim nächsten Spiel mitmachen.",
      "Wer später kommt, wird nicht mehr eingelassen."
    ]
  ],
  [
    [
      "Der Tagesausflug führt an einen See.",
      "Der Tagesausflug führt zum Flughafen."
    ],
    [
      "Die Rückfahrt beginnt um siebzehn Uhr.",
      "Die Rückfahrt beginnt erst um Mitternacht."
    ],
    [
      "Für das Mittagessen sorgt jeder selbst.",
      "Das Mittagessen ist im Preis enthalten."
    ],
    [
      "Am See ist freie Zeit zum Spazierengehen.",
      "Am See müssen alle im Bus sitzen bleiben."
    ],
    [
      "Der Bus wartet am selben Parkplatz auf die Gruppe.",
      "Die Gruppe muss für die Rückfahrt zu einem anderen Ort fahren."
    ]
  ],
  [
    [
      "Beim Elternnachmittag werden kurze Leseübungen gezeigt.",
      "Beim Elternnachmittag wird nur ein Mathematiktest geschrieben."
    ],
    [
      "Die Eltern dürfen die Übungen selbst ausprobieren.",
      "Die Eltern dürfen nur zuhören."
    ],
    [
      "Die Kinder können im Nebenraum spielen.",
      "Die Kinder müssen zu Hause bleiben."
    ],
    [
      "Für Fragen ist am Ende Zeit eingeplant.",
      "Fragen sind während des Treffens nicht erlaubt."
    ],
    [
      "Die Übungsblätter können nach Hause mitgenommen werden.",
      "Alle Übungsblätter bleiben in der Schule."
    ]
  ],
  [
    [
      "Beim Haustreffen wird ein Plan für die Paketannahme besprochen.",
      "Beim Haustreffen wird nur über neue Möbel gesprochen."
    ],
    [
      "Jede Person kann sich freiwillig für eine Woche eintragen.",
      "Jede Person muss täglich Pakete annehmen."
    ],
    [
      "Pakete werden nur mit Zustimmung des Empfängers angenommen.",
      "Pakete werden immer ohne Zustimmung angenommen."
    ],
    [
      "Große Möbel werden nicht angenommen.",
      "Auch große Möbel gehören zur Paketannahme."
    ],
    [
      "Die Liste liegt im Eingangsbereich aus.",
      "Die Liste ist nur im Büro der Post zu finden."
    ]
  ],
  [
    [
      "Der Sportkurs beginnt mit leichten Übungen.",
      "Der Sportkurs beginnt mit einem schweren Wettkampf."
    ],
    [
      "Die Kinder spielen in einem anderen Raum.",
      "Die Kinder müssen bei allen Übungen mitmachen."
    ],
    [
      "Für die Kinderbetreuung arbeiten zwei Helfer.",
      "Für die Kinderbetreuung gibt es keinen Helfer."
    ],
    [
      "Die Betreuung kostet nichts zusätzlich.",
      "Die Betreuung kostet mehr als der Sportkurs."
    ],
    [
      "Die Eltern können jederzeit nach ihren Kindern sehen.",
      "Die Eltern dürfen ihre Kinder während des Kurses nicht sehen."
    ]
  ],
  [
    [
      "Beim Fototreffen werden digitale Kopien gemacht.",
      "Beim Fototreffen werden die Originale verkauft."
    ],
    [
      "Die Besitzer behalten ihre Originalbilder.",
      "Die Besitzer müssen ihre Originalbilder abgeben."
    ],
    [
      "Zu jedem Bild wird eine kurze Geschichte notiert.",
      "Zu den Bildern werden keine Informationen gesammelt."
    ],
    [
      "Fotos vom alten Markt werden besonders gesucht.",
      "Es werden ausschließlich neue Urlaubsfotos gesucht."
    ],
    [
      "Später soll eine öffentliche Ausstellung stattfinden.",
      "Die Bilder sollen für immer versteckt bleiben."
    ]
  ],
  [
    [
      "Beim Tauschmarkt werden Geräte zuerst geprüft.",
      "Beim Tauschmarkt werden Geräte ohne Prüfung weitergegeben."
    ],
    [
      "Für einen Gegenstand bekommt man eine Tauschkarte.",
      "Für jeden Gegenstand muss man Geld bezahlen."
    ],
    [
      "Kleidung wird wegen des wenigen Platzes nicht angenommen.",
      "Es wird nur Kleidung angenommen."
    ],
    [
      "Übrig gebliebene Dinge kommen in einen Sozialladen.",
      "Übrig gebliebene Dinge werden sofort weggeworfen."
    ],
    [
      "Für den nächsten Markt werden noch Helfer gesucht.",
      "Für den nächsten Markt werden keine Helfer mehr gebraucht."
    ]
  ]
];

/** Rotate options deterministically without a recognisable correct-answer position. */
function choices(row: Choice, seed: number): { prompt: string; options: string[]; answer: number; explanation: string } {
  const [prompt, correct, w1, w2] = row;
  const options = [correct, w1, w2];
  const answer = seed % 3;
  while (options.indexOf(correct) !== answer) options.push(options.shift()!);
  return { prompt, options, answer, explanation: correct };
}

function makeTest(s: Case, index: number): A2Test {
  const number = index + 4;
  const id = `a2-${number}`;
  const questions: A2Question[] = [];
  function add(section: 'reading' | 'hearing', part: 1 | 2 | 3 | 4, n: number, row: Choice, audio?: string) {
    questions.push({ id: `${id}-${section === 'reading' ? 'l' : 'h'}${n}`, section, part, number: n, ...choices(row, number * 7 + n * 5), ...(audio ? { audio } : {}) });
  }
  s.facts.forEach((row, i) => add('reading', 1, i + 1, row));
  const floors = ['Erdgeschoss', '1. Stock', '2. Stock', '3. Stock', '4. Stock'];
  s.needs.forEach((need, i) => add('reading', 2, i + 6, [need + ' Wohin gehen Sie?', floors[i], floors[(i + 1) % 5], floors[(i + 3) % 5]]));
  const email = `Liebe Kim,\n\nwir müssen unser Treffen zur Veranstaltung „${s.event}“ ändern, denn ${s.reason}. Wir treffen uns jetzt am ${s.day} um ${s.time} ${s.place}. Bitte bring ${s.bring} mit. Du brauchst keine weiteren Sachen zu kaufen.\n\nEine Freundin wollte uns mit dem Auto abholen, aber sie muss arbeiten. Deshalb fahren wir diesmal mit dem Bus. Wenn du später kommst, ruf mich bitte an und warte nicht allein. Ich reserviere die Plätze für uns beide. Antworte mir bitte bis ${s.reply}, damit ich weiß, ob du kommen kannst. Wenn das Wetter schlecht ist, findet unser Treffen trotzdem statt.\n\nLiebe Grüße\n${s.name}`;
  const emailRows: Choice[] = [
    ['Was ist der Grund für die Änderung?', `${s.reason[0].toUpperCase()}${s.reason.slice(1)}.`, 'Weil Kim im Urlaub ist.', 'Weil der Bus nicht fährt.'],
    ['Wo findet das Treffen statt?', s.place, 'in Kims Wohnung', 'am alten Treffpunkt'],
    ['Was soll Kim mitbringen?', s.bring, 'neue Kleidung', 'eine Kamera'],
    ['Wie fahren die beiden diesmal?', 'Mit dem Bus.', 'Mit dem Auto einer Freundin.', 'Mit dem Zug.'],
    ['Was soll Kim bis zum genannten Tag machen?', 'Auf die Einladung antworten.', 'Die Plätze selbst reservieren.', 'Die Freundin abholen.'],
  ];
  emailRows.forEach((row, i) => add('reading', 3, i + 11, row));
  const ads = Array.from({ length: 6 }, (_, k) => adverts[(index * 5 + k * 3) % adverts.length]);
  // 6 distinct advertisements, 4 assigned once, 1 unfulfilled need, 2 distractors.
  const assigned = [0, 1, 3, 5];
  const noMatchAt = index % 5;
  let cursor = 0;
  for (let k = 0; k < 5; k++) {
    const noMatch = k === noMatchAt;
    const j = noMatch ? -1 : assigned[cursor++];
    questions.push({ id: `${id}-l${16 + k}`, section: 'reading', part: 4, number: 16 + k,
      prompt: noMatch ? `Sie suchen einen kostenlosen ${['Spanischkurs', 'Italienischkurs', 'Französischkurs', 'Portugiesischkurs'][index % 4]} für Kinder am Sonntagmorgen.` : ads[j][1],
      options: [...letters.slice(0, 6), 'x'], answer: noMatch ? 6 : j,
      explanation: noMatch ? 'Keine Anzeige bietet diesen kostenlosen Sprachkurs für Kinder an.' : `${letters[j]}) ${ads[j][0]}`,
    });
  }
  const hearingRows: [Choice, string][] = [
    [['Was kostet die Teilnahme?', `${s.fee} Euro.`, `${s.fee + 5} Euro.`, 'Nichts.'], `Guten Tag, hier ist die Anmeldung für die Veranstaltung „${s.event}“. Früher war unsere Veranstaltung kostenlos. Dieses Mal müssen wir den Raum bezahlen. Deshalb kostet die Teilnahme ${s.fee} Euro pro Person. Der Preis gilt auch für Mitglieder. Kinder können nicht allein teilnehmen. Bitte bezahlen Sie erst am Eingang, nicht vorher im Internet.`],
    [['Welche Buslinie sollen die Besucher nehmen?', `Linie ${s.route}.`, `Linie ${s.route + 2}.`, `Linie ${s.route + 10}.`], `Eine Information für alle Besucher von der Einrichtung „${s.venue}“: Die Linie ${s.route + 2} fährt wegen Bauarbeiten heute nicht bis zu unserem Haus. Nehmen Sie bitte die Linie ${s.route}. Steigen Sie an der Haltestelle Marktplatz aus. Von dort sind es fünf Minuten zu Fuß. Die Linie ${s.route + 10} fährt nur zum Flughafen.`],
    [['Was muss die Person jetzt tun?', 'Zurückrufen.', 'Sofort bezahlen.', 'Ein neues Formular ausfüllen.'], `Hallo, hier ist ${s.caller} von der Einrichtung „${s.venue}“. Wir haben Ihre Anmeldung für die Veranstaltung „${s.event}“ erhalten. Ihr gewünschter Termin ist leider schon voll. Es gibt noch einen anderen Termin nächste Woche. Ich möchte wissen, ob Sie dann Zeit haben. Rufen Sie mich bitte heute zurück. Sie brauchen nichts neu auszufüllen und noch nichts zu bezahlen.`],
    [['Wo bekommen die Besucher ihre Unterlagen?', `In Raum ${s.room}.`, 'Am Haupteingang.', `In Raum ${s.room + 1}.`], `Liebe Besucher, willkommen in folgendem Gebäude: ${s.venue}. Die Unterlagen für die Veranstaltung „${s.event}“ liegen dieses Mal nicht am Haupteingang. Sie bekommen sie in Raum ${s.room}. Raum ${s.room + 1} ist heute für Mitarbeiter reserviert. Bitte holen Sie Ihre Unterlagen vor Beginn ab und zeigen Sie dabei Ihre Anmeldung.`],
    [['Bis wann soll man antworten?', `Bis ${s.reply}.`, `Erst am ${s.day} beim Treffen.`, 'Innerhalb eines Monats.'], `Hallo Kim, hier ist ${s.name}. Ich freue mich schon auf die Veranstaltung „${s.event}“. Wir treffen uns am ${s.day}. Ich muss vorher alles vorbereiten. Sag mir deshalb bitte bis ${s.reply} Bescheid, ob du dabei bist. Wenn du erst beim Treffen antwortest, ist es zu spät. Eine kurze Nachricht reicht, du musst nicht anrufen.`],
  ];
  hearingRows.forEach(([row, audio], i) => add('hearing', 1, i + 1, row, audio));
  const names = ['Alex', 'Kim', 'Robin', 'Sam', 'Deniz'];
  const selected = Array.from({ length: 5 }, (_, k) => (index * 4 + k * 2) % 9);
  const galleryAudio = `Was macht eure Gruppe nach der Veranstaltung „${s.event}“? – Wir haben verschiedene Pläne. ` + names.map((name, k) => `${name} wollte zuerst ${plans[(selected[k] + 1) % 9]}. Das geht aber nicht. ${name} möchte jetzt ${plans[selected[k]]}.`).join(' ') + ' – Dann macht also jeder etwas anderes. Viel Spaß!';
  names.forEach((name, k) => questions.push({ id: `${id}-h${k + 6}`, section: 'hearing', part: 2, number: k + 6, prompt: `Was möchte ${name} jetzt machen?`, options: letters, answer: selected[k], explanation: `${name} möchte ${plans[selected[k]]}: Bild ${letters[selected[k]]}.` }));
  const dialogues: [Choice, string][] = [
    [['Wie bezahlt die Person?', 'Mit Bargeld.', 'Mit Karte.', 'Später per Rechnung.'], `Guten Tag, ich komme zur Veranstaltung „${s.event}“. Kann ich mit Karte bezahlen? – Leider ist unser Gerät heute kaputt. – Dann bezahle ich bar. Eine Rechnung brauche ich nicht. – Danke, das macht ${s.fee} Euro. – Hier bitte. Bekomme ich eine Quittung? – Ja, natürlich.`],
    [['Was wird für die Person zurückgelegt?', s.bring, 'eine Eintrittskarte', 'eine Tasche'], `Du, ich komme direkt von der Arbeit zur Veranstaltung „${s.event}“. Ich habe ${s.bring} vergessen. – Kein Problem, ich habe noch etwas da und lege es für dich zurück. – Danke! Meine Eintrittskarte habe ich aber dabei. – Gut, dann musst du nicht noch einmal nach Hause fahren.`],
    [['Wo treffen sich die beiden?', 'Am Seiteneingang.', 'Am Haupteingang.', 'An der Bushaltestelle.'], `Ich warte auf dich beim Treffen für die Veranstaltung „${s.event}“. Wo bist du? – Ich bin am Haupteingang, aber die Tür ist zu. – Komm bitte zum Seiteneingang. Dort stehe ich. – Ich bin gerade noch an der Bushaltestelle vorbeigegangen. In zwei Minuten bin ich bei dir. – Gut, ich warte hier.`],
    [['Wann kommt die Person?', 'Später als vereinbart.', 'Pünktlich.', 'Gar nicht.'], `Wir wollten uns für die Veranstaltung „${s.event}“ um ${s.time} treffen. Schaffst du das? – Leider nicht ganz. Mein Bus hat zwanzig Minuten Verspätung. – Soll ich nach Hause gehen? – Nein, bitte warte. Ich komme auf jeden Fall, nur etwas später. – Gut, dann hole ich schon unsere Unterlagen.`],
    [['Was möchte die Person zuerst machen?', 'Informationen bekommen.', 'Sich sofort anmelden.', 'Einen Vertrag unterschreiben.'], `Guten Tag, ich habe von ${s.event} gehört. Muss ich mich sofort anmelden? – Nein, Sie können erst unser Programm ansehen. – Gut, ich möchte mich zuerst informieren und mit meiner Familie sprechen. – Hier ist das Programm. – Danke, ich melde mich später wieder. Heute unterschreibe ich noch nichts.`],
  ];
  dialogues.forEach(([row, audio], k) => add('hearing', 3, k + 11, row, audio));
  const interviewFacts = interviews[index];
  const interview = `Willkommen bei Stadtgespräch. Heute ist ${s.name} bei uns. Erzählen Sie uns bitte von der Veranstaltung „${s.event}“. – Gern. Wir organisieren das gemeinsam in unserer Nachbarschaft. ` + interviewFacts.map(([fact]) => fact).join(' ') + ' – Was gefällt Ihnen daran? – Dass neue und alte Nachbarn zusammenkommen. Wir helfen uns gegenseitig und lernen uns besser kennen. – Vielen Dank für das Gespräch.';
  interviewFacts.forEach(([positive, negative], k) => {
    const correct = (index + k) % 2 === 0;
    questions.push({ id: `${id}-h${k + 16}`, section: 'hearing', part: 4, number: k + 16, prompt: correct ? positive : negative, options: ['Richtig', 'Falsch'], answer: correct ? 0 : 1, explanation: positive });
  });
  const parts: A2Part[] = [
    { section: 'reading', part: 1, title: 'Lesen Teil 1 · Zeitungsartikel', instruction: 'Lesen Sie den Artikel. Wählen Sie für 1–5 a, b oder c.', text: `${s.title}\n\n${s.article}`, plays: 0, document: 'article' },
    { section: 'reading', part: 2, title: 'Lesen Teil 2 · Informationstafel', instruction: `Sie sind in folgendem Gebäude: ${s.venue}. Lesen Sie die Informationstafel. Wählen Sie für 6–10 a, b oder c.`, text: s.services.map((service, k) => `${floors[k]}: ${service}`).join('\n'), plays: 0, document: 'board' },
    { section: 'reading', part: 3, title: 'Lesen Teil 3 · E-Mail', instruction: 'Lesen Sie die E-Mail. Wählen Sie für 11–15 a, b oder c.', text: email, plays: 0, document: 'email' },
    { section: 'reading', part: 4, title: 'Lesen Teil 4 · Anzeigen', instruction: 'Welche Anzeige a–f passt zu den Personen 16–20? Jede Anzeige passt höchstens einmal. Für eine Person passt nichts: Wählen Sie x.', text: ads.map(([text], k) => `${letters[k]}) ${text}`).join('\n\n'), plays: 0, document: 'ads' },
    { section: 'hearing', part: 1, title: 'Hören Teil 1 · Kurze Mitteilungen', instruction: 'Sie hören fünf kurze Texte zweimal. Wählen Sie für 1–5 a, b oder c.', plays: 2 },
    { section: 'hearing', part: 2, title: 'Hören Teil 2 · Bilder zuordnen', instruction: 'Sie hören ein Gespräch einmal. Welches Bild a–i passt zu den Plänen der Personen 6–10? Jedes Bild passt höchstens einmal. Vier Bilder bleiben übrig.', audio: galleryAudio, plays: 1, pictures: { src: '/images/goethe-a2/activities.webp', labels: activities } },
    { section: 'hearing', part: 3, title: 'Hören Teil 3 · Gespräche', instruction: 'Sie hören fünf kurze Gespräche einmal. Wählen Sie für 11–15 a, b oder c.', plays: 1 },
    { section: 'hearing', part: 4, title: 'Hören Teil 4 · Radiointerview', instruction: 'Sie hören ein Interview zweimal. Sind die Aussagen 16–20 richtig oder falsch?', audio: interview, plays: 2 },
  ];
  return { id, number, parts, questions, writing: [
    { part: 1, situation: `Sie wollen mit Kim zur Veranstaltung „${s.event}“ gehen. Sie kommen später. Schreiben Sie Kim eine SMS.`, points: ['Entschuldigen Sie sich und nennen Sie einen Grund.', 'Sagen Sie, wann Sie kommen.', 'Bitten Sie Kim, auf Sie zu warten.'], words: [20, 30], register: 'du', model: `Hallo Kim, entschuldige bitte, mein Bus hat Verspätung. Ich komme zwanzig Minuten später zu unserem Treffen. Kannst du bitte am Eingang auf mich warten? Danke!` },
    { part: 2, situation: `Sie haben sich für die Veranstaltung „${s.event}“ angemeldet, können aber nicht kommen. Schreiben Sie ${s.caller} eine E-Mail.`, points: ['Erklären Sie, warum Sie nicht kommen können.', 'Fragen Sie nach einem anderen Termin.', 'Fragen Sie, ob Sie die Anmeldung ändern können.'], words: [30, 40], register: 'Sie', model: `Guten Tag, leider kann ich wegen eines wichtigen Arbeitstermins nicht an Ihrer Veranstaltung teilnehmen. Gibt es einen anderen Termin in der nächsten Woche? Kann ich meine Anmeldung ändern? Vielen Dank für Ihre Hilfe. Mit freundlichen Grüßen` },
  ], speaking: [
    { part: 1, title: 'Fragen zur Person', instruction: 'Stellen Sie Ihrem Partner zu jeder Karte eine Frage. Antworten Sie auch auf seine Fragen.', card: ['Wohnort', 'Arbeit', 'Wochenende', activities[index % 9]], model: `Wo wohnst du? Was machst du beruflich? Was machst du am Wochenende? Was hältst du von diesem Hobby: ${activities[index % 9]}? Ich wohne in einer kleinen Stadt und arbeite tagsüber. Am Wochenende habe ich Zeit für meine Hobbys.`, weight: 5 },
    { part: 2, title: 'Von sich erzählen', instruction: 'Erzählen Sie über das Thema. Sprechen Sie zu allen vier Punkten und geben Sie Beispiele.', card: [s.title, 'Was machen Sie gern?', 'Mit wem?', 'Wie oft?', 'Warum?'], model: `Das Thema „${s.title}“ finde ich interessant. Meistens mache ich etwas mit meinen Freunden, denn zusammen macht es mehr Spaß. Wir treffen uns ungefähr zweimal im Monat. Wenn ich arbeiten muss, verabreden wir uns für einen anderen Tag.`, weight: 10 },
    { part: 3, title: 'Gemeinsam etwas planen', instruction: `Sie möchten zusammen zur Veranstaltung „${s.event}“ gehen. Vergleichen Sie die freien Zeiten und einigen Sie sich auf Tag, Zeit, Treffpunkt und Vorbereitung.`, card: [`Person A: ${s.day} vor ${s.time}: Arbeit; ab ${s.time}: frei.`, `Person B: ${s.day} vor ${s.time}: frei; ab ${s.time}: frei.`, `Treffpunkt: ${s.place}.`, `Mitbringen: ${s.bring}.`], model: `Wann hast du am ${s.day} Zeit? Vor ${s.time} arbeite ich leider. Können wir uns um ${s.time} treffen? Ja, das passt mir. Wo treffen wir uns? Wir treffen uns ${s.place}. Gut, ich bringe ${s.bring} mit. Dann bis bald!`, weight: 10 },
  ] };
}

export const GOETHE_A2_EXTRA_TESTS: A2Test[] = cases.map(makeTest);
