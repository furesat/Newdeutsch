import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 10 (topic and blog idea from Codex's case 10; fictional people and places). */
export const B1_TEST_10 = buildB1({
  number: 10,
  title: 'Kultur nach der Arbeit',
  photo: { cell: 9, alt: 'Erwachsene sehen sich am Abend eine Ausstellung im Museum an' },
  blog: {
    text: `MartinsFeierabend.de – Kultur für Berufstätige

Freitag, 7. Februar

Seit Monaten wollte ich die neue Ausstellung über die Geschichte der Donauschwaben im Museum sehen. Aber das Museum schließt um 17 Uhr, und vor 18 Uhr komme ich nie aus dem Büro. Am Wochenende habe ich meine Kinder, da passt ein Museumsbesuch selten. Umso mehr habe ich mich gefreut, als das Museum angekündigt hat, jeden ersten Donnerstag im Monat bis 21 Uhr offen zu haben.

Ich habe drei Kollegen gefragt, ob sie mitkommen. Zwei wollten unbedingt eine Führung, die beiden anderen lieber allein durch die Räume gehen. Unsere Lösung: Wir haben eine kurze Führung von 45 Minuten gebucht, danach durfte jeder so lange bleiben, wie er wollte.

Der Abend war wirklich schön. Im Foyer spielte eine Band, und es gab Brezeln und Getränke. Der Eintritt war am Abend etwas günstiger als normal, sieben statt zehn Euro. Viele Besucher waren in unserem Alter, also zwischen 30 und 50. Tagsüber sieht man dort sonst vor allem Schulklassen und Rentner.

Nächsten Monat möchte ich wieder hin, diesmal mit meinen Nachbarn. Die beiden sind neu in Ulm und kennen noch wenig von der Stadt. Ich glaube, so ein Abend ist ein guter Anfang.

Euer Martin`,
    example: { q: 'Martin interessiert sich für eine Ausstellung im Museum.', a: 'Richtig' },
    items: [
      { q: 'Nach der Arbeit war das Museum für Martin normalerweise schon zu.', ok: true, why: 'Es schließt um 17 Uhr, er kommt nie vor 18 Uhr aus dem Büro.' },
      { q: 'Am Wochenende hat Martin viel Zeit für Museumsbesuche.', ok: false, why: 'Am Wochenende hat er seine Kinder.' },
      { q: 'Alle in der Gruppe wollten eine Führung.', ok: false, why: 'Zwei wollten eine Führung, zwei lieber allein gehen.' },
      { q: 'Nach der Führung konnte jeder allein weitergehen.', ok: true, why: 'Danach durfte jeder so lange bleiben, wie er wollte.' },
      { q: 'Am Abend musste man keinen Eintritt bezahlen.', ok: false, why: 'Der Eintritt kostete sieben statt zehn Euro.' },
      { q: 'Martin möchte das Museum bald wieder besuchen.', ok: true, why: 'Nächsten Monat mit seinen Nachbarn.' },
    ],
  },
  articles: [
    {
      text: `Theater für zehn Euro

Wer unter 30 ist, kann im Stadttheater Augsburg ab sofort für zehn Euro ins Theater gehen – egal ob Oper, Ballett oder Schauspiel. Der Haken: Die Karten gibt es nur am Tag der Vorstellung, ab 18 Uhr an der Abendkasse, und nur, solange Plätze frei sind. Einen Ausweis muss man zeigen.

„Viele junge Menschen glauben, Theater sei teuer und nichts für sie“, sagt Intendant Thomas Fischer. „Wir wollen ihnen zeigen, dass es auch anders geht.“ In den ersten Wochen wurden pro Abend etwa 40 Karten verkauft, besonders beliebt waren Komödien und Musicals.

Kritik kommt von einigen Abonnenten, die für ihre Plätze deutlich mehr bezahlen. Der Intendant antwortet, dass die günstigen Karten nur für Plätze gelten, die sonst leer bleiben würden. Das Theater verliere also kein Geld, sondern gewinne neues Publikum.

aus einer süddeutschen Zeitung`,
      example: { q: 'Die günstigen Karten bekommt man …', a: 'nur am Tag der Vorstellung.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['ein neues Theater in Augsburg.', 'billige Theaterkarten für junge Menschen.', 'einen neuen Intendanten.'], a: 1, why: 'Wer unter 30 ist, zahlt nur zehn Euro.' },
        { q: 'Was muss man an der Abendkasse zeigen?', o: ['Eine Kreditkarte.', 'Einen Studentenausweis.', 'Ein Dokument, auf dem das Alter steht.'], a: 2, why: 'Man muss einen Ausweis zeigen (Alter unter 30).' },
        { q: 'Warum verliert das Theater laut Intendant kein Geld?', o: ['Weil nur sonst leere Plätze billig verkauft werden.', 'Weil die Abonnenten mehr zahlen.', 'Weil die Stadt das Geld gibt.'], a: 0, why: 'Die Karten gelten nur für Plätze, die sonst leer bleiben würden.' },
      ],
    },
    {
      text: `Musik im Wohnzimmer

Es klingelt, die Gastgeberin öffnet, und im Wohnzimmer stehen schon zwanzig Stühle bereit: In Stuttgart finden seit zwei Jahren regelmäßig Wohnzimmerkonzerte statt. Musikerinnen und Musiker spielen nicht in großen Hallen, sondern in privaten Wohnungen. Organisiert wird das über eine Internetseite, auf der sich Gastgeber und Bands anmelden können.

Eintritt wird nicht verlangt. Am Ende des Abends geht ein Hut herum, und jeder gibt, so viel er möchte. „Meistens kommt mehr zusammen als bei einem normalen Konzert in einer Kneipe“, sagt die Sängerin Lena Roth, die schon in über 50 Wohnzimmern aufgetreten ist. Die Gäste bringen oft etwas zu essen mit, und nach dem Konzert wird gemeinsam gegessen und geredet.

Die Adresse erfährt man erst kurz vor dem Konzert, wenn man sich angemeldet hat. So wollen die Gastgeber verhindern, dass zu viele Fremde vor ihrer Tür stehen. Probleme mit Nachbarn gab es bisher kaum – auch weil die Konzerte spätestens um 22 Uhr enden.

aus einer deutschen Zeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Konzerte in Privatwohnungen stattfinden.', 'Bands neue Räume zum Üben suchen.', 'Kneipen in Stuttgart schließen.'], a: 0, why: 'Musiker spielen in privaten Wohnungen.' },
        { q: 'Wie bezahlen die Gäste?', o: ['Sie kaufen vorher eine Karte im Internet.', 'Sie zahlen am Ende einen Betrag, den sie selbst wählen.', 'Sie zahlen gar nichts.'], a: 1, why: 'Ein Hut geht herum, jeder gibt, so viel er möchte.' },
        { q: 'Warum bekommt man die Adresse erst spät?', o: ['Weil die Konzerte oft verlegt werden.', 'Weil die Nachbarn sich beschweren.', 'Weil die Gastgeber nicht zu viele unbekannte Besucher wollen.'], a: 2, why: 'Es sollen nicht zu viele Fremde vor der Tür stehen.' },
      ],
    },
  ],
  ads: {
    context: 'Ihre Kolleginnen und Kollegen suchen Freizeitangebote für die Zeit nach der Arbeit.',
    example: { q: 'Familie Fuchs möchte am Abend mehr über die Geschichte der Altstadt erfahren.', a: 2 },
    ads: [
      'Kinoabend für Berufstätige\nJeden Mittwoch um 20:30 Uhr: aktuelle Filme in Originalsprache mit Untertiteln. Erstes Getränk gratis.\nwww.kino-ulm.de',
      'Malkurs am Abend\nAquarell für Anfänger, dienstags 19–21 Uhr, sechs Termine. Material wird gestellt.\nwww.kunstschule-ulm.de',
      'Stadtführung bei Nacht\nMit dem Nachtwächter durch die Altstadt: Geschichten über Diebe, Brände und Liebespaare. Freitags 21 Uhr.\nwww.ulm-erleben.de',
      'Jazzkeller\nLive-Musik jeden Donnerstag ab 20 Uhr. Eintritt 8 €, Studierende 5 €.\nwww.jazzkeller-ulm.de',
      'Salsa für Anfänger\nFür Paare und Singles, ohne Vorkenntnisse. Montags 19:30 Uhr in der Tanzschule Hauser.\nTel. 0731 22 18 90',
      'Literaturkreis\nWir lesen jeden Monat ein Buch und diskutieren darüber. Treffen am letzten Mittwoch im Monat im Café Lesezeichen.\nliteraturkreis-ulm@web.de',
      'Chor sucht Männerstimmen\nUnser Gospelchor sucht Tenöre und Bässe. Proben donnerstags 19 Uhr, Notenkenntnisse nicht nötig.\nwww.gospelchor-ulm.de',
      'Kochkurs Italienisch\nPasta selbst machen: Freitag 18–22 Uhr, mit Essen und Wein. 65 € pro Person.\nwww.cucina-ulm.de',
      'Museum für Kinder\nWorkshops für Kinder von 6 bis 12 Jahren, jeden Samstagvormittag.\nwww.museum-ulm.de/kinder',
      'Yoga nach Feierabend\nEntspannung nach einem langen Arbeitstag: Kurse um 18 und 19:30 Uhr, die erste Stunde ist kostenlos.\nwww.yoga-ulm.de',
    ],
    situations: [
      { q: 'Herr Brandt möchte nach der Arbeit lernen, mit Wasserfarben zu malen.', a: 1, why: 'b) Aquarell-Malkurs am Abend.' },
      { q: 'Frau Kurz sucht einen Kurs, in dem sie selbst Theater spielen kann.', a: null, why: 'Keine Anzeige bietet einen Theaterkurs an.' },
      { q: 'Stefan singt gern, kann aber keine Noten lesen. Er möchte in einer Gruppe singen.', a: 6, why: 'g) Gospelchor, Notenkenntnisse nicht nötig.' },
      { q: 'Anna möchte Filme in der Sprache sehen, in der sie gedreht wurden.', a: 0, why: 'a) Filme in Originalsprache.' },
      { q: 'Frau Lang liest gern und möchte mit anderen über Romane sprechen.', a: 5, why: 'f) Literaturkreis.' },
      { q: 'Tom und seine Freundin möchten zusammen tanzen lernen, haben aber keine Erfahrung.', a: 4, why: 'e) Salsa für Anfänger.' },
      { q: 'Herr Sommer möchte nach einem stressigen Tag etwas für seine Entspannung tun und es zuerst gratis testen.', a: 9, why: 'j) Yoga, erste Stunde kostenlos.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über die Frage, ob Museen einmal pro Woche kostenlos sein sollten.',
    question: 'Ist die Person für einen kostenlosen Tag?',
    example: { name: 'Ingrid, 66, Ulm', yes: true, text: 'Mit meiner kleinen Rente kann ich mir Museumsbesuche kaum leisten. Ein Tag pro Woche ohne Eintritt wäre für mich wunderbar.' },
    people: [
      { name: 'Felix, 34, Neu-Ulm', yes: false, why: 'Sonst zahlen die Steuerzahler; zehn Euro sind nicht zu viel.', text: 'Museen kosten viel Geld, und das muss irgendwo herkommen. Wenn sie nicht genug verdienen, müssen am Ende die Steuerzahler zahlen. Zehn Euro für einen schönen Nachmittag sind doch nicht zu viel.' },
      { name: 'Gül, 27, Ulm', yes: true, why: 'Kultur sollte für alle da sein.', text: 'Als Studentin habe ich wenig Geld, aber ich interessiere mich sehr für Kunst. In anderen Ländern sind viele Museen immer kostenlos. Ich finde, Kultur sollte für alle da sein.' },
      { name: 'Robert, 48, Blaubeuren', yes: false, why: 'Er fürchtet, dass es dann zu voll wird.', text: 'Was nichts kostet, ist nichts wert, sagt man. Ich fürchte, an kostenlosen Tagen wird das Museum so voll, dass man die Bilder gar nicht mehr sehen kann.' },
      { name: 'Stefanie, 39, Ulm', yes: true, why: 'Mit drei Kindern würde die Familie dann öfter gehen.', text: 'Ich habe drei Kinder. Für uns fünf kostet ein Museumsbesuch über 30 Euro. An einem kostenlosen Tag würden wir sicher öfter gehen.' },
      { name: 'Peter, 71, Ehingen', yes: false, why: 'Lieber immer günstige Karten für Menschen mit wenig Geld.', text: 'Ich verstehe die Idee. Aber besser wäre es, wenn Menschen mit wenig Geld immer günstige Karten bekommen, statt dass alle an einem Tag umsonst gehen.' },
      { name: 'Elena, 30, Ulm', yes: true, why: 'Der kostenlose Sonntag bringt neue Besucher.', text: 'Seit unser Museum einen kostenlosen Sonntag hat, sehe ich dort viele Familien, die vorher nie gekommen sind. Das zeigt doch, dass es funktioniert.' },
      { name: 'Jürgen, 55, Laupheim', yes: false, why: 'Mehr Arbeit ohne mehr Personal geht nicht.', text: 'Ich arbeite selbst im Museum. An kostenlosen Tagen haben wir doppelt so viel Arbeit, aber nicht mehr Personal. Das geht auf Dauer nicht.' },
    ],
  },
  rules: {
    context: 'Sie haben eine Karte für ein Konzert in der Stadthalle und lesen die Hinweise für Besucher.',
    text: `Stadthalle Ulm – Hinweise für Konzertbesucher

Einlass
Die Türen öffnen eine Stunde vor Konzertbeginn. Wer zu spät kommt, wird erst in der Pause in den Saal gelassen.

Garderobe
Jacken und große Taschen müssen an der Garderobe abgegeben werden. Die Garderobe ist im Eintrittspreis enthalten.

Fotos und Aufnahmen
Fotos ohne Blitz sind erlaubt. Videoaufnahmen sind während des Konzerts nicht gestattet.

Barrierefreiheit
Für Rollstuhlfahrer gibt es Plätze in der ersten Reihe. Bitte melden Sie sich beim Kauf der Karte, damit wir Ihren Platz reservieren können. Eine Begleitperson hat freien Eintritt.`,
    items: [
      { q: 'Was passiert, wenn man nach Konzertbeginn kommt?', o: ['Man bekommt sein Geld zurück.', 'Man muss bis zur Pause warten.', 'Man darf gar nicht mehr hinein.'], a: 1, why: 'Man wird erst in der Pause in den Saal gelassen.' },
      { q: 'Die Garderobe …', o: ['kostet extra.', 'ist nur für große Taschen.', 'kostet nichts zusätzlich.'], a: 2, why: 'Sie ist im Eintrittspreis enthalten.' },
      { q: 'Was ist während des Konzerts verboten?', o: ['Filmen.', 'Fotos ohne Blitz.', 'Etwas trinken.'], a: 0, why: 'Videoaufnahmen sind nicht gestattet.' },
      { q: 'Wer im Rollstuhl kommt, …', o: ['muss eine Begleitperson mitbringen.', 'sollte das beim Kartenkauf sagen.', 'sitzt in der letzten Reihe.'], a: 1, why: 'Melden beim Kauf der Karte, damit der Platz reserviert wird.' },
    ],
  },
  clips: [
    {
      audio: 'Guten Tag, Herr Schneider, hier ist die Kasse des Ulmer Theaters. Die Vorstellung am Freitag muss leider ausfallen, weil eine Schauspielerin krank ist. Sie können Ihre Karten gegen eine andere Vorstellung tauschen oder das Geld zurückbekommen. Bitte melden Sie sich bis Ende des Monats an der Kasse.',
      tf: { q: 'Die Vorstellung am Freitag findet statt.', ok: false, why: 'Sie fällt aus, weil eine Schauspielerin krank ist.' },
      mc: { q: 'Was kann Herr Schneider tun?', o: ['Die Karten für einen anderen Termin nehmen.', 'Die Schauspielerin besuchen.', 'Am Freitag trotzdem kommen.'], a: 0, why: 'Er kann die Karten gegen eine andere Vorstellung tauschen.' },
    },
    {
      audio: 'Und hier noch ein Tipp für heute Abend: Im Botanischen Garten findet um 20 Uhr ein Konzert unter freiem Himmel statt. Ein Streichquartett spielt Musik von Mozart und Haydn. Bringen Sie am besten eine Decke mit, denn Stühle gibt es nur wenige. Bei Regen fällt das Konzert aus. Der Eintritt ist frei, Spenden sind willkommen.',
      tf: { q: 'Das Konzert findet draußen statt.', ok: true, why: 'Unter freiem Himmel.' },
      mc: { q: 'Was sollen die Besucher mitbringen?', o: ['Einen Stuhl.', 'Etwas zum Sitzen auf dem Boden.', 'Einen Regenschirm.'], a: 1, why: 'Eine Decke, weil es nur wenige Stühle gibt.' },
    },
    {
      audio: 'Liebe Besucherinnen und Besucher, das Museum schließt heute um 21 Uhr, also in 30 Minuten. Bitte beachten Sie, dass die Garderobe bereits um 20 Uhr 45 schließt. Unser Museumscafé ist heute Abend noch bis 22 Uhr für Sie geöffnet. Wir freuen uns auf Ihren nächsten Besuch.',
      tf: { q: 'Das Café schließt gleichzeitig mit dem Museum.', ok: false, why: 'Das Café ist noch bis 22 Uhr geöffnet.' },
      mc: { q: 'Was müssen die Besucher beachten?', o: ['Das Café ist heute geschlossen.', 'Das Museum schließt heute später.', 'Die Garderobe schließt früher als das Museum.'], a: 2, why: 'Die Garderobe schließt um 20:45 Uhr.' },
    },
    {
      audio: 'Hallo Martin, hier ist Klaus. Du, die Karten für das Konzert am Samstag habe ich. Wir treffen uns um halb acht vor der Stadthalle. Ich habe übrigens vier Karten gekauft, falls deine Nachbarn mitkommen wollen. Frag sie doch mal. Sie müssen mir das Geld nicht sofort geben, das können wir später regeln.',
      tf: { q: 'Klaus hat noch keine Karten.', ok: false, why: 'Er hat die Karten schon.' },
      mc: { q: 'Warum hat Klaus mehr Karten gekauft?', o: ['Weil sie billiger waren.', 'Damit Martins Nachbarn mitkommen können.', 'Weil seine Familie mitkommt.'], a: 1, why: 'Falls Martins Nachbarn mitkommen wollen.' },
    },
    {
      audio: 'Ulm. Die Stadtbibliothek ist ab nächster Woche auch am Sonntag geöffnet, und zwar von 13 bis 18 Uhr. An diesem Tag gibt es kein Personal, sondern nur Automaten für die Ausleihe und Rückgabe. Für den Eintritt braucht man den Bibliotheksausweis. Die Stadt will so Menschen erreichen, die unter der Woche keine Zeit haben.',
      tf: { q: 'Am Sonntag arbeiten in der Bibliothek keine Mitarbeiter.', ok: true, why: 'Es gibt nur Automaten.' },
      mc: { q: 'Was braucht man am Sonntag, um hineinzukommen?', o: ['Eine Eintrittskarte.', 'Einen Termin.', 'Die Karte der Bibliothek.'], a: 2, why: 'Den Bibliotheksausweis.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Abendführung durch das Ulmer Münster teil.',
    audio: 'Guten Abend und herzlich willkommen zu unserer Abendführung im Münster! Mein Name ist Hannah Vogel. Die Führung dauert etwa 75 Minuten. Wir beginnen hier im Hauptschiff, wo Sie die bunten Fenster sehen. Am Abend, wenn drinnen das Licht an ist, wirken sie ganz anders als am Tag. Danach gehen wir zur Orgel. Heute haben wir Glück: Unser Organist spielt für uns ein kurzes Stück. Bitte setzen Sie sich dafür in die Bänke. Der Turm ist am Abend leider geschlossen; wer hinauf möchte, kann morgen ab 9 Uhr wiederkommen. Mit Ihrer Eintrittskarte von heute müssen Sie dafür nicht noch einmal bezahlen. Fotografieren dürfen Sie gern, aber bitte nicht, während die Orgel spielt. Zum Schluss gehen wir hinaus auf den Münsterplatz. Dort erzähle ich Ihnen, wie lange es gedauert hat, bis die Kirche fertig war – das ist eine erstaunliche Geschichte.',
    items: [
      { q: 'Was ist am Abend besonders an den Fenstern?', o: ['Sie sehen anders aus als tagsüber.', 'Sie sind geschlossen.', 'Man darf sie nicht fotografieren.'], a: 0, why: 'Mit Licht drinnen wirken sie ganz anders als am Tag.' },
      { q: 'Was passiert bei der Orgel?', o: ['Die Gruppe darf selbst spielen.', 'Der Organist spielt etwas vor.', 'Man kauft Karten für ein Konzert.'], a: 1, why: 'Der Organist spielt ein kurzes Stück.' },
      { q: 'Wer auf den Turm möchte, …', o: ['muss heute extra bezahlen.', 'kann heute nach der Führung hinauf.', 'kann am nächsten Tag ohne neue Karte kommen.'], a: 2, why: 'Morgen ab 9 Uhr, mit der Karte von heute.' },
      { q: 'Wann soll man nicht fotografieren?', o: ['Im Hauptschiff.', 'Während der Musik.', 'Auf dem Platz.'], a: 1, why: 'Nicht, während die Orgel spielt.' },
      { q: 'Wo endet die Führung?', o: ['Auf dem Turm.', 'Bei der Orgel.', 'Vor der Kirche.'], a: 2, why: 'Draußen auf dem Münsterplatz.' },
    ],
  },
  chat: {
    context: 'Sie sind in der Kantine und hören, wie sich zwei Kollegen über ihre Freizeit unterhalten.',
    audio: 'Petra: Martin, wie war denn euer Museumsabend? Martin: Richtig gut! Wir waren zu viert, mit Klaus, Sandra und Tom. Petra: Tom war im Museum? Der geht doch sonst nie in Ausstellungen. Martin: Eben! Er wollte eigentlich gar nicht mit, aber dann war er der Letzte, der gegangen ist. Die Band im Foyer hat ihm so gut gefallen. Petra: Ich wäre gern mitgekommen, aber donnerstags habe ich ja meinen Spanischkurs. Martin: Schade. Aber nächsten Monat gibt es wieder so einen Abend. Diesmal ist es allerdings ein Mittwoch. Petra: Ach, mittwochs geht es bei mir. Welche Ausstellung ist dann? Martin: Fotografie aus den Sechzigerjahren, glaube ich. Ich nehme meine Nachbarn mit, die sind neu in Ulm. Petra: Gute Idee. Weißt du was, ich frage auch meinen Mann. Der interessiert sich für Fotografie. Martin: Super. Ich reserviere dann eine Führung für acht Personen. Die ist ab acht Leuten günstiger. Petra: Toll. Sag mir einfach, was es kostet.',
    items: [
      { q: 'Martin war mit drei Kollegen im Museum.', ok: true, why: 'Mit Klaus, Sandra und Tom.' },
      { q: 'Tom geht oft in Museen.', ok: false, why: 'Er geht sonst nie in Ausstellungen.' },
      { q: 'Tom ist früher als die anderen nach Hause gegangen.', ok: false, why: 'Er war der Letzte, der gegangen ist.' },
      { q: 'Petra konnte nicht mitkommen, weil sie einen Kurs hat.', ok: true, why: 'Donnerstags hat sie ihren Spanischkurs.' },
      { q: 'Der nächste Museumsabend ist auch an einem Donnerstag.', ok: false, why: 'Diesmal ist es ein Mittwoch.' },
      { q: 'Petras Mann interessiert sich für Fotos.', ok: true, why: 'Er interessiert sich für Fotografie.' },
      { q: 'Eine Führung für eine größere Gruppe kostet weniger.', ok: true, why: 'Ab acht Leuten ist sie günstiger.' },
    ],
  },
  debate: {
    context: 'Der Moderator der Radiosendung „Kultur am Abend“ diskutiert mit der Museumsdirektorin Dr. Andrea Kessler und dem Gastronomen Mario Rossi zum Thema „Sollten Museen abends länger öffnen?“.',
    example: { q: 'Viele Berufstätige finden keine Zeit für Museumsbesuche.', who: 0 },
    speakers: ['Moderator', 'Frau Kessler', 'Herr Rossi'],
    audio: 'Moderator: Guten Abend und willkommen bei „Kultur am Abend“. Viele Berufstätige sagen, dass sie gern ins Museum gehen würden, aber keine Zeit haben, weil die Museen um 17 oder 18 Uhr schließen. Sollten Museen abends länger öffnen? Bei mir sind Frau Doktor Kessler, Direktorin des Stadtmuseums, und Herr Rossi, der mehrere Restaurants in der Innenstadt führt. Frau Kessler, warum öffnen Museen nicht einfach länger? Frau Kessler: So einfach ist das nicht. Jede Stunde mehr kostet Geld, für Personal, Licht und Sicherheit. Wir haben im letzten Jahr einen langen Donnerstag ausprobiert. Der war beliebt, aber wir konnten ihn nur einmal im Monat anbieten. Herr Rossi: Ich finde, die Stadt müsste da mehr helfen. Eine lebendige Innenstadt am Abend ist gut für alle, auch für Restaurants und Geschäfte. Wenn das Museum lange offen hat, essen die Leute danach bei uns. Moderator: Eine Hörerin hat uns geschrieben, dass sie mit ihren Kindern am Abend gar nicht ins Museum gehen kann, weil die Kinder dann müde sind. Frau Kessler: Das ist richtig, für Familien ist der Abend nicht ideal. Deshalb wollen wir die Öffnungszeiten am Wochenende nicht verkürzen. Die Abendöffnung soll ein zusätzliches Angebot sein, vor allem für Berufstätige. Herr Rossi: Man könnte auch Museum und Abendessen zusammen anbieten. Eine Karte für beides, da würde ich sofort mitmachen. Moderator: Und wer sollte das bezahlen? Herr Rossi: Die Restaurants könnten einen Teil übernehmen, wenn sie davon profitieren. Frau Kessler: Das ist eine interessante Idee, aber das Museum muss unabhängig bleiben. Wir sind keine Werbefläche für Firmen. Moderator: Vielen Dank für das spannende Gespräch. Die Diskussion können Sie übrigens nächste Woche fortsetzen: Am Donnerstag lädt das Stadtmuseum zu einem Gesprächsabend ein.',
    items: [
      { q: 'Längere Öffnungszeiten kosten das Museum viel Geld.', who: 1 },
      { q: 'Ein Angebot am Abend wurde schon getestet.', who: 1 },
      { q: 'Die Stadt sollte bei längeren Öffnungszeiten helfen.', who: 2 },
      { q: 'Mit kleinen Kindern ist ein Museumsbesuch am Abend schwierig.', who: 0 },
      { q: 'Am Wochenende soll das Museum nicht kürzer öffnen.', who: 1 },
      { q: 'Ein gemeinsames Ticket für Museum und Essen wäre eine gute Idee.', who: 2 },
      { q: 'Restaurants könnten einen Teil der Kosten tragen.', who: 2 },
      { q: 'Nächste Woche gibt es zu diesem Thema eine Veranstaltung im Museum.', who: 0 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie waren mit Kollegen bei einem Museumsabend. Ihre Freundin Eva konnte nicht mitkommen. Schreiben Sie Eva eine E-Mail.',
      points: ['Beschreiben Sie: Wie war der Abend?', 'Begründen Sie: Was hat Ihnen am besten gefallen?', 'Machen Sie einen Vorschlag für einen gemeinsamen Besuch.'],
      words: 80,
      model: 'Liebe Eva,\n\nschade, dass du am Donnerstag nicht dabei sein konntest! Das Museum war bis neun Uhr geöffnet, und wir haben zuerst eine kurze Führung gemacht. Danach sind wir allein durch die Ausstellung gegangen. Am besten hat mir die Musik im Foyer gefallen, denn so war die Stimmung ganz locker und gar nicht wie in einem normalen Museum. Nächsten Monat gibt es wieder so einen Abend. Wollen wir zusammen hingehen und danach etwas essen?\n\nLiebe Grüße\nDragana',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Kultur am Abend“ gehört. Im Online-Gästebuch der Sendung schreibt Monika: „Nach der Arbeit bin ich zu müde für Kultur. Abends will ich nur auf dem Sofa sitzen.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Monikas Meinung.', 'Nennen Sie Vorteile oder Nachteile von Kulturangeboten am Abend.', 'Geben Sie ein Beispiel aus Ihrem Leben.'],
      words: 80,
      model: 'Liebe Monika,\n\nich verstehe dich gut, nach einem langen Arbeitstag bin ich auch oft müde. Trotzdem finde ich Kultur am Abend wichtig. Wer tagsüber arbeitet, hat sonst kaum Gelegenheit, ins Museum oder Theater zu gehen. Außerdem gibt mir ein Konzert oft mehr Energie als ein Abend vor dem Fernseher. Letzte Woche war ich nach der Arbeit in einem kleinen Jazzkonzert. Danach war ich gar nicht mehr müde, sondern richtig gut gelaunt. Probier es doch einmal aus!',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihr Chef, Herr Wagner, hat das ganze Team zu einem Theaterbesuch am Freitag eingeladen. Sie können nicht kommen. Schreiben Sie Herrn Wagner eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund.'],
      words: 40,
      model: 'Sehr geehrter Herr Wagner,\n\nvielen Dank für die Einladung zum Theaterbesuch. Leider kann ich am Freitag nicht mitkommen, weil meine Eltern an diesem Wochenende zu Besuch kommen. Ich wünsche allen einen schönen Abend.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'Ihr Deutschkurs möchte gemeinsam eine kulturelle Veranstaltung in Ihrer Stadt besuchen. Sie planen den Abend mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner.',
    points: ['Welche Veranstaltung?', 'Wann?', 'Wie kommen wir hin?', 'Was kostet es?', 'Danach noch etwas essen?'],
    topics: ['Sollten Museen abends länger geöffnet sein?', 'Sollten Museen häufiger kostenlos sein?'],
    partner: 'Ich spreche über die Frage, ob Museen häufiger kostenlos sein sollten. Ich gehe gern ins Museum, aber mit zwei Kindern ist es teuer. In Großbritannien, wo ich lange gewohnt habe, sind viele große Museen immer kostenlos. Ein Vorteil ist, dass mehr Menschen Kunst sehen können. Ein Nachteil ist, dass die Museen dann weniger Geld haben. Ich finde, ein kostenloser Tag pro Monat wäre eine gute Lösung. Danke fürs Zuhören.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Was machen Sie am liebsten nach der Arbeit?“',
    model: 'Mein Thema ist die Frage, ob Museen abends länger geöffnet sein sollten. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Ich arbeite bis 18 Uhr und schaffe es unter der Woche nie ins Museum. In Spanien, wo ich herkomme, haben viele Museen bis 20 Uhr geöffnet. Ein Vorteil ist, dass Berufstätige mehr Möglichkeiten haben. Ein Nachteil ist, dass das Personal am Abend arbeiten muss. Ich finde, einmal pro Woche sollte jedes Museum länger offen sein. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob Museen häufiger kostenlos sein sollten. Zuerst erzähle ich von meiner Erfahrung, dann von meinem Heimatland, und zum Schluss sage ich meine Meinung. Als Studentin habe ich wenig Geld und gehe deshalb nur selten ins Museum. In Brasilien, wo ich herkomme, gibt es in vielen Museen einen kostenlosen Tag pro Woche. Ein Vorteil ist, dass auch arme Familien kommen können. Ein Nachteil ist, dass es an diesen Tagen sehr voll ist. Ich bin dafür. Danke.',
  },
});
