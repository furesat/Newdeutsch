import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 19 (topic and blog idea from Codex's case 19; fictional people and places). */
export const B1_TEST_19 = buildB1({
  number: 19,
  title: 'Freiwillige Hilfe im Tierheim',
  photo: { cell: 18, alt: 'Ein Helfer geht mit einem Hund aus dem Tierheim spazieren' },
  blog: {
    text: `Cems Blog – Leben in Regensburg

Montag, 7. April

Schon als Kind wollte ich einen Hund. Meine Eltern haben es nie erlaubt, und heute geht es leider auch nicht: Meine Wohnung ist im vierten Stock, ohne Aufzug, und ich arbeite oft zehn Stunden am Tag. Ein Hund wäre bei mir den ganzen Tag allein. Das wäre nicht fair.

Vor zwei Monaten bin ich trotzdem ins Tierheim gefahren, nur um zu fragen. Die Mitarbeiterin Frau Huber hat mir erklärt, dass man auch ohne eigenes Tier helfen kann, zum Beispiel als Gassigeher. Bevor ich zum ersten Mal mit einem Hund spazieren gehen durfte, musste ich aber an einem Einführungsabend teilnehmen. Dort haben wir gelernt, wie man einen Hund an der Leine führt und was man tun muss, wenn ein anderer Hund kommt.

Welchen Hund ich ausführe, suche ich nicht selbst aus. Das entscheiden die Mitarbeiter, weil sie die Tiere am besten kennen. Jeden Spaziergang muss ich vorher online in einen Plan eintragen. Und die wichtigste Regel: Man darf den Hund niemals jemand anderem geben, auch nicht kurz.

Mein Lieblingshund heißt Bruno, ein alter, ruhiger Schäferhund. Ab jetzt komme ich jeden Samstag.

Euer Cem`,
    example: { q: 'Cem wollte schon als Kind einen Hund haben.', a: 'Richtig' },
    items: [
      { q: 'Cem hat eine Wohnung mit Garten.', ok: false, why: 'Seine Wohnung ist im vierten Stock ohne Aufzug.' },
      { q: 'Cem glaubt, dass ein Hund bei ihm zu viel allein wäre.', ok: true, why: 'Ein Hund wäre den ganzen Tag allein.' },
      { q: 'Vor dem ersten Spaziergang musste Cem einen Kurs besuchen.', ok: true, why: 'Er musste an einem Einführungsabend teilnehmen.' },
      { q: 'Cem darf selbst wählen, mit welchem Hund er geht.', ok: false, why: 'Das entscheiden die Mitarbeiter.' },
      { q: 'Cem darf den Hund unterwegs kurz einem Freund geben.', ok: false, why: 'Man darf den Hund niemals jemand anderem geben.' },
      { q: 'Cem möchte einmal pro Woche ins Tierheim kommen.', ok: true, why: 'Ab jetzt kommt er jeden Samstag.' },
    ],
  },
  articles: [
    {
      text: `Volle Tierheime nach der Pandemie

Viele Tierheime in Deutschland haben ein großes Problem: Sie sind voll. Während der Corona-Zeit haben sich viele Menschen einen Hund oder eine Katze gekauft, weil sie mehr Zeit zu Hause hatten. Jetzt arbeiten sie wieder im Büro, und für manche ist das Tier plötzlich zu viel. Allein im Tierheim Nürnberg leben zurzeit über 300 Tiere.

„Am meisten Sorgen machen uns junge Hunde, die nie gelernt haben, allein zu bleiben“, sagt Tierheimleiterin Petra Stadler. Diese Hunde brauchen viel Training, bevor sie eine neue Familie finden können. Auch die Kosten sind gestiegen: Futter und Tierarzt sind deutlich teurer geworden.

Das Tierheim bittet deshalb um Hilfe. Gesucht werden nicht nur Spenden, sondern auch Menschen, die ein Tier für einige Wochen bei sich zu Hause aufnehmen, bis es eine feste Familie findet.

aus einer bayerischen Tageszeitung`,
      example: { q: 'Im Tierheim Nürnberg leben zurzeit …', a: 'mehr als 300 Tiere.' },
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Tierheime keinen Platz mehr haben.', 'ein neues Tierheim gebaut wird.', 'weniger Menschen Haustiere kaufen.'], a: 0, why: 'Viele Tierheime sind voll.' },
        { q: 'Was ist das Problem mit vielen jungen Hunden?', o: ['Sie sind krank.', 'Sie können nicht allein sein.', 'Sie fressen zu viel.'], a: 1, why: 'Sie haben nie gelernt, allein zu bleiben.' },
        { q: 'Was sucht das Tierheim außer Geld?', o: ['Neue Mitarbeiter mit Ausbildung.', 'Einen Tierarzt.', 'Familien, die ein Tier eine Zeit lang betreuen.'], a: 2, why: 'Menschen, die ein Tier für einige Wochen aufnehmen.' },
      ],
    },
    {
      text: `Katzen helfen beim Lesen

In einem Tierheim in Wien gibt es ein ungewöhnliches Projekt: Einmal in der Woche kommen Grundschulkinder und lesen den Katzen vor. Die Idee kommt aus den USA. Kinder, die Schwierigkeiten beim Lesen haben, schämen sich vor Erwachsenen oder anderen Kindern oft. Vor einer Katze haben sie keine Angst, Fehler zu machen.

„Die Katzen hören einfach zu, sie korrigieren nicht“, erklärt Lehrerin Maria Gruber, die mit ihrer Klasse jede Woche kommt. Nach einem halben Jahr lesen viele Kinder deutlich flüssiger. Auch die Katzen profitieren: Besonders scheue Tiere werden ruhiger, wenn jemand leise mit ihnen spricht.

Das Projekt ist so beliebt, dass es inzwischen eine Warteliste gibt. Das Tierheim überlegt, auch einen Nachmittag für Senioren anzubieten, die gern Zeit mit Tieren verbringen möchten.

aus einer österreichischen Zeitung`,
      items: [
        { q: 'In diesem Text geht es um …', o: ['Katzen, die man in Schulen mitnimmt.', 'eine Schule ohne Bücher.', 'Kinder, die Tieren etwas vorlesen.'], a: 2, why: 'Grundschulkinder lesen den Katzen vor.' },
        { q: 'Warum hilft das Projekt Kindern?', o: ['Sie haben weniger Angst vor Fehlern.', 'Sie bekommen bessere Noten.', 'Sie lernen viel über Tiere.'], a: 0, why: 'Vor einer Katze haben sie keine Angst, Fehler zu machen.' },
        { q: 'Was plant das Tierheim?', o: ['Mehr Katzen aufzunehmen.', 'Ein Angebot für ältere Menschen.', 'Ein Projekt in den USA.'], a: 1, why: 'Einen Nachmittag für Senioren.' },
      ],
    },
  ],
  ads: {
    context: 'Menschen aus Ihrer Nachbarschaft suchen Angebote rund um Tiere.',
    example: { q: 'Herr Fischer sucht einen Kurs, in dem sein junger Hund lernt, an der Leine zu gehen.', a: 0 },
    ads: [
      'Hundeschule Pfotenglück\nWelpenkurse und Training für junge Hunde: Leine, Sitz, Platz. Samstags auf dem Übungsplatz.\nwww.pfotenglueck-regensburg.de',
      'Tierpension Waldblick\nWir kümmern uns um Ihre Katze oder Ihren Hund, während Sie im Urlaub sind. Große Gärten.\nTel. 0941 78 23 50',
      'Tierarztpraxis Dr. Meier\nAuch samstags von 9 bis 12 Uhr geöffnet. Notdienst am Wochenende unter Tel. 0941 66 10 01.\nwww.tierarzt-meier.de',
      'Katzensitter\nStudentin füttert Ihre Katze bei Ihnen zu Hause und spielt mit ihr. Zuverlässig und günstig.\ncatsitting-regensburg@web.de',
      'Reitstall Donauwiese\nReitunterricht für Kinder ab 6 und Erwachsene. Auch Ferienkurse.\nwww.reitstall-donauwiese.de',
      'Futterspende gesucht\nDas Tierheim Regensburg freut sich über Futter und alte Decken. Abgabe Mo–Sa 10–16 Uhr.\nwww.tierheim-regensburg.de',
      'Aquarium-Club\nTreffen jeden ersten Freitag im Monat. Wir tauschen Fische, Pflanzen und Erfahrungen.\nwww.aquarium-club-ostbayern.de',
      'Tierfotografie\nProfessionelle Fotos Ihres Haustiers, im Studio oder draußen. Auch als Geschenk-Gutschein.\nwww.tierfoto-lichtblick.de',
      'Zoohandlung Tierwelt\nAlles für Hund, Katze, Vogel und Fisch. Lieferung nach Hause ab 30 Euro.\nwww.tierwelt-regensburg.de',
      'Pflegestellen gesucht\nSie haben Platz und Zeit? Nehmen Sie eine Katze für einige Wochen auf, bis sie ein neues Zuhause findet.\nTel. 0941 78 23 99',
    ],
    situations: [
      { q: 'Familie Wagner fährt zwei Wochen nach Italien und kann den Hund nicht mitnehmen.', a: 1, why: 'b) Tierpension für die Urlaubszeit.' },
      { q: 'Frau Keller möchte ihre Katze nicht weggeben, wenn sie verreist, sondern sie zu Hause lassen.', a: 3, why: 'd) Katzensitterin kommt nach Hause.' },
      { q: 'Herr Graf hat noch Säcke mit Hundefutter, aber sein Hund ist gestorben.', a: 5, why: 'f) Futterspende ans Tierheim.' },
      { q: 'Laura ist acht und möchte unbedingt auf einem Pferd sitzen lernen.', a: 4, why: 'e) Reitunterricht für Kinder ab 6.' },
      { q: 'Am Sonntagmorgen hat Herr Lang Angst, weil seine Katze nichts mehr frisst.', a: 2, why: 'c) Tierarzt mit Notdienst am Wochenende.' },
      { q: 'Familie Schulz möchte einen Hund kaufen, der von einem Züchter kommt.', a: null, why: 'Keine Anzeige verkauft Hunde vom Züchter.' },
      { q: 'Sonja möchte ein schönes Bild von ihrem Hund an die Wand hängen.', a: 7, why: 'h) Tierfotografie.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über die Frage, ob man ein Haustier lieber aus dem Tierheim holen sollte als vom Züchter.',
    question: 'Ist die Person dafür, Tiere aus dem Tierheim zu holen?',
    example: { name: 'Monika, 55, Regensburg', yes: true, text: 'Unsere Katze Minka kommt aus dem Tierheim. Sie war am Anfang sehr scheu, aber heute ist sie das liebste Tier der Welt. Ich würde nie wieder ein Tier kaufen.' },
    people: [
      { name: 'Stefan, 42, Straubing', yes: false, why: 'Er braucht einen bestimmten Hund für seine Arbeit.', text: 'Ich bin Jäger und brauche einen Hund, der dafür ausgebildet werden kann. Im Tierheim finde ich so einen Hund nicht. Deshalb habe ich einen beim Züchter gekauft.' },
      { name: 'Aylin, 26, Regensburg', yes: true, why: 'Viele Tiere warten auf eine Familie.', text: 'Solange so viele Tiere im Tierheim auf eine Familie warten, verstehe ich nicht, warum man noch neue Tiere züchten muss.' },
      { name: 'Hans, 68, Kelheim', yes: false, why: 'Er hatte schlechte Erfahrungen.', text: 'Wir hatten einen Hund aus dem Tierheim, der Angst vor Männern hatte. Er hat meinen Enkel gebissen. Mit kleinen Kindern im Haus würde ich das nicht noch einmal machen.' },
      { name: 'Julia, 34, Regensburg', yes: true, why: 'Im Tierheim wird man gut beraten.', text: 'Im Tierheim haben sie uns sehr gut beraten. Sie wussten genau, welcher Hund zu unserer Familie passt. Beim Züchter bekommt man oft nur einen süßen Welpen.' },
      { name: 'Marco, 29, Landshut', yes: false, why: 'Er möchte von Anfang an dabei sein.', text: 'Ich möchte meinen Hund vom ersten Tag an erziehen. Bei einem älteren Tier aus dem Tierheim weiß man nicht, was es schon erlebt hat.' },
      { name: 'Renate, 72, Regensburg', yes: true, why: 'Ältere Tiere passen gut zu älteren Menschen.', text: 'In meinem Alter will ich keinen jungen Hund mehr, der den ganzen Tag laufen möchte. Im Tierheim habe ich einen ruhigen, zehn Jahre alten Hund gefunden. Wir passen perfekt zusammen.' },
      { name: 'Benedikt, 38, Neutraubling', yes: false, why: 'Seine Tochter hat eine Allergie.', text: 'Unsere Tochter hat eine Allergie. Wir brauchen eine besondere Rasse, auf die sie nicht reagiert. So einen Hund gibt es nur beim Züchter.' },
    ],
  },
  rules: {
    context: 'Sie möchten im Tierheim als Gassigeher helfen und lesen die Regeln.',
    text: `Tierheim Regensburg – Regeln für Gassigeher

Wer darf helfen?
Gassigeher müssen mindestens 16 Jahre alt sein. Jugendliche unter 18 brauchen eine Erlaubnis der Eltern. Vor dem ersten Spaziergang nehmen alle an einem Einführungsabend teil.

Spaziergänge
Spaziergänge sind von Montag bis Samstag zwischen 10 und 16 Uhr möglich und dauern höchstens zwei Stunden. Bitte tragen Sie Ihre Termine vorher im Online-Kalender ein.

Was nicht erlaubt ist
Die Hunde dürfen nicht von der Leine gelassen werden. Bitte nehmen Sie die Hunde nicht mit in Geschäfte, Restaurants oder öffentliche Verkehrsmittel. Leckerli geben Sie bitte nur, wenn die Mitarbeiter es erlauben.

Nach dem Spaziergang
Bringen Sie den Hund pünktlich zurück und erzählen Sie kurz, wie der Spaziergang war. So lernen wir die Hunde noch besser kennen.`,
    items: [
      { q: 'Wer darf mit 17 Jahren Gassigeher werden?', o: ['Niemand.', 'Wer die Zustimmung der Eltern hat.', 'Nur wer selbst einen Hund hat.'], a: 1, why: 'Jugendliche unter 18 brauchen eine Erlaubnis der Eltern.' },
      { q: 'Wann kann man mit den Hunden spazieren gehen?', o: ['Auch am Sonntag.', 'Jeden Tag bis 20 Uhr.', 'An Werktagen und samstags tagsüber.'], a: 2, why: 'Montag bis Samstag zwischen 10 und 16 Uhr.' },
      { q: 'Was ist nicht erlaubt?', o: ['Mit dem Hund Bus fahren.', 'Mit dem Hund zwei Stunden gehen.', 'Den Spaziergang online eintragen.'], a: 0, why: 'Keine öffentlichen Verkehrsmittel.' },
      { q: 'Was soll man nach dem Spaziergang tun?', o: ['Den Hund füttern.', 'Den Mitarbeitern über den Spaziergang berichten.', 'Den nächsten Termin ausmachen.'], a: 1, why: 'Kurz erzählen, wie der Spaziergang war.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo Herr Yılmaz, hier spricht Frau Huber vom Tierheim. Sie haben für Samstag einen Spaziergang mit Bruno eingetragen. Leider hat Bruno sich am Bein verletzt und muss ein paar Tage im Haus bleiben. Wenn Sie möchten, können Sie stattdessen mit Luna gehen, einer jungen Hündin. Sie ist sehr freundlich, zieht aber ein bisschen an der Leine.',
      tf: { q: 'Cem kann am Samstag nicht mit Bruno spazieren gehen.', ok: true, why: 'Bruno hat sich verletzt und muss im Haus bleiben.' },
      mc: { q: 'Was sagt Frau Huber über Luna?', o: ['Sie ist schon sehr alt.', 'Sie mag keine Menschen.', 'Sie läuft gern schneller als der Mensch.'], a: 2, why: 'Sie zieht ein bisschen an der Leine.' },
    },
    {
      audio: 'Achtung, eine Durchsage für alle Besucher des Tierheims: Wegen eines Wasserrohrbruchs bleibt das Katzenhaus heute geschlossen. Das Hundehaus und das Kleintierhaus können Sie wie gewohnt besuchen. Wer sich für eine bestimmte Katze interessiert, kann gern einen Termin für die nächste Woche ausmachen.',
      tf: { q: 'Heute kann man keine Katzen besuchen.', ok: true, why: 'Das Katzenhaus bleibt geschlossen.' },
      mc: { q: 'Was können Besucher machen, die eine Katze suchen?', o: ['Morgen wiederkommen.', 'Einen Termin vereinbaren.', 'Die Katzen im Hundehaus anschauen.'], a: 1, why: 'Einen Termin für die nächste Woche ausmachen.' },
    },
    {
      audio: 'Und jetzt ein Tipp für Tierfreunde: Am Sonntag feiert das Tierheim Regensburg sein Sommerfest. Von 11 bis 17 Uhr gibt es Führungen, einen Flohmarkt und eine Hundeshow. Der Eintritt ist frei, das Geld aus dem Verkauf von Kaffee und Kuchen geht an die Tiere. Bitte bringen Sie Ihre eigenen Hunde nicht mit.',
      tf: { q: 'Besucher dürfen mit ihrem Hund zum Fest kommen.', ok: false, why: 'Bitte die eigenen Hunde nicht mitbringen.' },
      mc: { q: 'Was passiert mit dem Geld?', o: ['Für die Tiere im Tierheim.', 'Für die Hundeshow.', 'Für einen neuen Flohmarkt.'], a: 0, why: 'Das Geld geht an die Tiere.' },
    },
    {
      audio: 'Hey Cem, hier ist Jonas. Ich habe gehört, du gehst jetzt mit Hunden aus dem Tierheim spazieren. Das würde ich auch gern machen! Kannst du mir sagen, wie man sich anmeldet? Und muss man einen Kurs machen, oder kann man gleich anfangen? Ruf mich doch heute Abend an, ich bin ab sieben zu Hause.',
      tf: { q: 'Jonas hat schon einmal im Tierheim geholfen.', ok: false, why: 'Er möchte erst wissen, wie man sich anmeldet.' },
      mc: { q: 'Was möchte Jonas von Cem wissen?', o: ['Wie man anfangen kann.', 'Wann Cem Zeit hat.', 'Welcher Hund am nettesten ist.'], a: 0, why: 'Wie man sich anmeldet und ob man einen Kurs braucht.' },
    },
    {
      audio: 'Hier ist Radio Ostbayern mit einer Warnung für Hundebesitzer: In den nächsten Tagen werden Temperaturen über 30 Grad erwartet. Gehen Sie mit Ihrem Hund am besten früh am Morgen oder am Abend spazieren. Der Asphalt kann mittags so heiß werden, dass sich Hunde die Pfoten verbrennen. Und lassen Sie Ihr Tier niemals im Auto.',
      tf: { q: 'Mittags ist es für Hunde auf der Straße gefährlich.', ok: true, why: 'Der Asphalt kann so heiß werden, dass Hunde sich verbrennen.' },
      mc: { q: 'Wann sollte man mit dem Hund rausgehen?', o: ['Mittags.', 'Am frühen Morgen oder abends.', 'Nur am Wochenende.'], a: 1, why: 'Früh am Morgen oder am Abend.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einem Einführungsabend für neue Helfer im Tierheim teil.',
    audio: 'Guten Abend und schön, dass Sie da sind! Ich bin Sabine Huber und arbeite seit zwölf Jahren hier im Tierheim Regensburg. Zurzeit leben bei uns 45 Hunde, über 80 Katzen und rund 30 Kaninchen und Meerschweinchen. Heute erkläre ich Ihnen, wie Sie uns helfen können. Die meisten von Ihnen möchten Gassigeher werden. Dafür gehen wir gleich zusammen auf den Übungsplatz hinter dem Hundehaus. Dort lernen Sie, wie man einen Hund richtig an der Leine führt. Wer keine Hunde mag oder eine Allergie hat, kann auch im Katzenhaus helfen, zum Beispiel beim Spielen mit scheuen Katzen. Das ist sehr wichtig, damit sie sich an Menschen gewöhnen. Außerdem suchen wir immer Leute, die beim Waschen der Decken oder bei Veranstaltungen helfen. Bitte bringen Sie beim nächsten Mal Ihren Personalausweis mit, dann bekommen Sie Ihren Helferausweis. Ach ja, und noch etwas: Bitte kommen Sie nie, wenn Sie krank sind. Auch Tiere können sich anstecken.',
    items: [
      { q: 'Welche Tiere gibt es im Tierheim am meisten?', o: ['Katzen.', 'Hunde.', 'Kaninchen.'], a: 0, why: 'Über 80 Katzen, 45 Hunde.' },
      { q: 'Was passiert gleich nach der Begrüßung?', o: ['Die Helfer bekommen ihren Ausweis.', 'Alle üben draußen mit einem Hund.', 'Die Helfer spielen mit den Katzen.'], a: 1, why: 'Sie gehen auf den Übungsplatz.' },
      { q: 'Warum ist das Spielen mit Katzen wichtig?', o: ['Damit sie weniger fressen.', 'Damit sie schneller gesund werden.', 'Damit sie keine Angst mehr vor Menschen haben.'], a: 2, why: 'Damit sie sich an Menschen gewöhnen.' },
      { q: 'Was sollen die Helfer beim nächsten Mal mitbringen?', o: ['Ein Dokument mit Foto.', 'Eine Decke.', 'Futter für die Tiere.'], a: 0, why: 'Den Personalausweis.' },
      { q: 'Wann sollen die Helfer nicht kommen?', o: ['Bei Regen.', 'Wenn sie sich krank fühlen.', 'Am Wochenende.'], a: 1, why: 'Bitte nie kommen, wenn man krank ist.' },
    ],
  },
  chat: {
    context: 'Sie sind in einer Bäckerei und hören, wie sich zwei Bekannte unterhalten.',
    audio: 'Lena: Cem! Was machst du denn mit diesem großen Hund? Hast du dir doch einen geholt? Cem: Hallo Lena! Nein, das ist Bruno aus dem Tierheim. Ich gehe jeden Samstag mit ihm spazieren. Lena: Ach, wie schön! Darf ich ihn streicheln? Cem: Ja, er ist ganz lieb. Aber gib ihm bitte nichts zu essen, das ist nicht erlaubt. Lena: Okay. Wie bist du denn darauf gekommen? Cem: Ich wollte schon immer einen Hund, aber in meiner Wohnung geht das nicht. So habe ich trotzdem ein bisschen Zeit mit einem Hund. Lena: Das ist eine tolle Idee. Wir überlegen gerade, ob wir eine Katze aus dem Tierheim holen. Die Kinder wünschen sich so sehr ein Tier. Cem: Dann sprich mal mit Frau Huber. Sie berät sehr gut. Aber man muss ein Formular ausfüllen, und dann kommt jemand vom Tierheim zu euch nach Hause. Lena: Wirklich? Zu uns nach Hause? Cem: Ja, sie wollen sehen, ob das Tier bei euch gut leben kann. Lena: Das finde ich eigentlich richtig. Ach, Bruno wird ungeduldig. Cem: Ja, wir müssen weiter. Er muss um zwölf wieder im Tierheim sein. Bis bald!',
    items: [
      { q: 'Lena glaubt zuerst, dass Bruno Cems eigener Hund ist.', ok: true, why: '„Hast du dir doch einen geholt?“' },
      { q: 'Lena darf Bruno etwas zu fressen geben.', ok: false, why: 'Man darf ihm nichts zu essen geben.' },
      { q: 'Cem kann in seiner Wohnung keinen Hund halten.', ok: true, why: 'In seiner Wohnung geht das nicht.' },
      { q: 'Lena möchte einen Hund aus dem Tierheim holen.', ok: false, why: 'Sie überlegt, eine Katze zu holen.' },
      { q: 'Lenas Kinder möchten gern ein Haustier.', ok: true, why: 'Die Kinder wünschen sich so sehr ein Tier.' },
      { q: 'Das Tierheim besucht die Familie, bevor sie ein Tier bekommt.', ok: true, why: 'Jemand vom Tierheim kommt nach Hause.' },
      { q: 'Lena ärgert sich über die Regeln des Tierheims.', ok: false, why: 'Sie findet das eigentlich richtig.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Mensch und Tier“ diskutiert mit der Tierheimleiterin Petra Stadler und dem Hundetrainer Florian Bauer zum Thema „Sollte man Tiere aus dem Tierheim aufnehmen?“.',
    example: { q: 'In Deutschland leben viele Tiere in Tierheimen.', who: 0 },
    speakers: ['Moderator', 'Frau Stadler', 'Herr Bauer'],
    audio: 'Moderator: Herzlich willkommen bei „Mensch und Tier“. In deutschen Tierheimen warten zurzeit sehr viele Tiere auf ein neues Zuhause. Trotzdem kaufen viele Menschen ihr Haustier lieber beim Züchter. Warum? Darüber spreche ich mit Petra Stadler, sie leitet das Tierheim in Nürnberg, und mit Florian Bauer, er ist Hundetrainer. Frau Stadler, was hören Sie, wenn Menschen sich gegen ein Tier aus dem Tierheim entscheiden? Frau Stadler: Viele glauben, dass Tiere im Tierheim krank oder schwierig sind. Das stimmt aber meistens nicht. Viele sind nur dort, weil ihre Besitzer umgezogen sind oder keine Zeit mehr hatten. Herr Bauer: Aus meiner Erfahrung als Trainer muss ich aber sagen: Einige Hunde aus dem Tierheim brauchen wirklich mehr Geduld. Wer zum ersten Mal einen Hund hat, sollte das wissen. Moderator: Eine Hörerin hat uns geschrieben, dass sie im Tierheim abgelehnt wurde, weil sie Vollzeit arbeitet. Frau Stadler: Das passiert manchmal. Wir müssen sicher sein, dass der Hund nicht acht Stunden allein ist. Das ist keine Kritik an der Person, sondern Schutz für das Tier. Herr Bauer: Ich finde, Tierheime sollten flexibler sein. Es gibt ja auch Hundetagesstätten oder Hundesitter. Frau Stadler: Da haben Sie recht. Wenn jemand eine gute Lösung zeigt, sagen wir auch Ja. Moderator: Was raten Sie Familien, die ein Tier suchen? Herr Bauer: Vorher genau überlegen, wie viel Zeit man wirklich hat. Und am besten zuerst einen Kurs in einer Hundeschule besuchen. Frau Stadler: Und einfach mal ins Tierheim kommen und die Tiere kennenlernen. Viele verlieben sich sofort. Moderator: Vielen Dank. Nächste Woche sprechen wir über Katzen in der Stadt.',
    items: [
      { q: 'Viele Leute denken falsch über Tiere im Tierheim.', who: 1 },
      { q: 'Manche Hunde aus dem Tierheim brauchen besonders viel Zeit und Ruhe.', who: 2 },
      { q: 'Eine Zuhörerin hat im Tierheim kein Tier bekommen.', who: 0 },
      { q: 'Ein Hund sollte nicht einen ganzen Arbeitstag allein bleiben.', who: 1 },
      { q: 'Tierheime sollten Lösungen wie Hundesitter akzeptieren.', who: 2 },
      { q: 'Vor dem Kauf eines Hundes sollte man eine Hundeschule besuchen.', who: 2 },
      { q: 'Ein Besuch im Tierheim ist ein guter erster Schritt.', who: 1 },
      { q: 'In der nächsten Sendung geht es um ein anderes Haustier.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie haben ein Haustier bekommen. Ihre Freundin Clara hat auch ein Tier. Schreiben Sie Clara eine E-Mail.',
      points: ['Beschreiben Sie: Was für ein Tier ist es?', 'Begründen Sie: Warum haben Sie sich für dieses Tier entschieden?', 'Bitten Sie Clara um einen Tipp.'],
      words: 80,
      model: 'Liebe Clara,\n\nstell dir vor, seit Samstag haben wir eine Katze! Sie heißt Mimi, ist zwei Jahre alt und kommt aus dem Tierheim. Sie ist grau mit weißen Pfoten und noch ein bisschen schüchtern. Wir haben uns für eine Katze entschieden, weil wir beide arbeiten und eine Katze besser allein bleiben kann als ein Hund. Du hast ja schon lange Katzen. Hast du einen Tipp, wie Mimi sich schneller an uns gewöhnt?\n\nViele Grüße\nMariam',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'In einem Online-Forum diskutieren Leute über Haustiere in der Stadt. Sie lesen den Beitrag von Oliver: „Hunde gehören aufs Land. In einer Stadtwohnung haben sie kein gutes Leben.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Olivers Meinung.', 'Nennen Sie Gründe für Ihre Meinung.', 'Geben Sie ein Beispiel.'],
      words: 80,
      model: 'Hallo Oliver,\n\nich verstehe deine Meinung, aber ich sehe das anders. Wichtig ist nicht, ob man in der Stadt oder auf dem Land wohnt, sondern wie viel Zeit man für den Hund hat. Viele Hunde auf dem Land sind den ganzen Tag allein im Garten. In der Stadt gibt es Parks und Hundewiesen, wo Hunde mit anderen spielen können. Meine Nachbarin wohnt in einer kleinen Wohnung und geht dreimal am Tag lange mit ihrem Hund spazieren. Ihr Hund ist sehr glücklich.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Sie möchten im Tierheim als Helferin oder Helfer mitmachen. Schreiben Sie an Frau Huber vom Tierheim.',
      points: ['Stellen Sie sich kurz vor.', 'Fragen Sie nach dem nächsten Einführungsabend.'],
      words: 40,
      model: 'Sehr geehrte Frau Huber,\n\nmein Name ist Dario Russo, ich bin 31 Jahre alt und möchte gern im Tierheim helfen, am liebsten als Gassigeher am Wochenende. Wann findet der nächste Einführungsabend statt?\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Sie möchten zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner in Ihrem Deutschkurs einen Informationstag über Hilfe im Tierheim planen.',
    points: ['Wann und wo?', 'Wen laden wir vom Tierheim ein?', 'Was soll man an dem Tag erfahren?', 'Wie machen wir Werbung?', 'Sammeln wir auch Spenden?'],
    topics: ['Sollte man Tiere aus dem Tierheim aufnehmen?', 'Sollten Kinder mit einem Haustier aufwachsen?'],
    partner: 'Ich spreche über die Frage, ob Kinder mit einem Haustier aufwachsen sollten. Ich hatte als Kind einen Hasen und habe mich jeden Tag um ihn gekümmert. In Kenia, wo ich herkomme, haben viele Familien Tiere, aber eher Hühner oder Ziegen. Ein Vorteil ist, dass Kinder Verantwortung lernen. Ein Nachteil ist, dass am Ende oft die Eltern die Arbeit machen. Ich bin trotzdem dafür. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Hatten Sie selbst einmal ein Haustier?“',
    model: 'Ich spreche heute über die Frage, ob man Tiere aus dem Tierheim aufnehmen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Unser Hund kommt aus dem Tierheim, er war damals schon fünf Jahre alt. In Marokko, wo ich herkomme, gibt es nur wenige Tierheime, aber viele Straßenkatzen. Ein Vorteil ist, dass man einem Tier eine zweite Chance gibt. Ein Nachteil ist, dass man nicht immer weiß, was das Tier erlebt hat. Ich bin auf jeden Fall dafür. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Kinder mit einem Haustier aufwachsen sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Mein Sohn wünscht sich seit Jahren eine Katze. In Albanien haben viele Familien auf dem Land Hunde, die den Hof bewachen. Ein Vorteil ist, dass Kinder lernen, sich um andere zu kümmern. Ein Nachteil ist, dass ein Tier Geld und Zeit kostet. Ich finde es gut, wenn die Familie genug Zeit hat. Danke.',
  },
});
