import { buildB1 } from './goetheB1Build';

/** Original B1 practice test 11 (topic and blog idea from Codex's case 11; fictional people and places). */
export const B1_TEST_11 = buildB1({
  number: 11,
  title: 'Umziehen und neue Kontakte finden',
  photo: { cell: 10, alt: 'Umzugskartons in einer neuen Wohnung' },
  blog: {
    text: `AminaInDresden.de – neu in der Stadt

Samstag, 12. Oktober

Vor drei Monaten bin ich wegen einer neuen Stelle als Laborantin von Köln nach Dresden gezogen. Die Arbeit gefällt mir sehr, aber in den ersten Wochen kannte ich hier niemanden. Abends saß ich allein in meiner neuen Wohnung und habe stundenlang mit meiner Schwester in Köln telefoniert.

Das hat sich an einem Samstag im August geändert. Ich wollte einen schweren Karton mit Büchern in den Keller tragen und bin auf der Treppe fast gestürzt. Herr Neumann aus dem zweiten Stock hat mir geholfen. Beim Tragen haben wir uns unterhalten, und er hat erzählt, dass er selbst schon vierzig Jahre im Haus wohnt, aber kaum jemanden kennt.

Da hatte ich eine Idee: ein einfaches Frühstück für alle im Hof. Ich habe eine Einladung geschrieben und sie im Eingangsbereich neben die Briefkästen gehängt. Jeder sollte etwas mitbringen, Brötchen, Marmelade oder Obst. Den Kaffee habe ich gekocht.

Es kamen zwölf Leute, von der Studentin bis zum Rentner. Einige Nachbarn konnten nicht kommen, weil sie am Wochenende arbeiten mussten, haben mir aber nette Zettel in den Briefkasten gelegt. Jetzt treffen wir uns jeden ersten Sonntag im Monat. Wer Lust hat, kommt, wer nicht, eben nicht. Genau so soll es sein.

Eure Amina`,
    example: { q: 'Amina ist aus beruflichen Gründen nach Dresden gekommen.', a: 'Richtig' },
    items: [
      { q: 'In den ersten Wochen hatte Amina in Dresden schon viele Freunde.', ok: false, why: 'Sie kannte niemanden.' },
      { q: 'Herr Neumann half Amina mit einem schweren Gegenstand.', ok: true, why: 'Er half ihr, den Karton zu tragen.' },
      { q: 'Herr Neumann kennt alle Leute im Haus gut.', ok: false, why: 'Er kennt kaum jemanden.' },
      { q: 'Die Einladung hing an einem Ort, an dem alle vorbeikommen.', ok: true, why: 'Im Eingangsbereich neben den Briefkästen.' },
      { q: 'Die Gäste brachten selbst etwas zum Essen mit.', ok: true, why: 'Jeder sollte Brötchen, Marmelade oder Obst mitbringen.' },
      { q: 'Die Treffen sind keine Pflicht.', ok: true, why: '„Wer Lust hat, kommt, wer nicht, eben nicht.“' },
    ],
  },
  articles: [
    {
      text: `Ein Korb zum Ankommen

Wer nach Görlitz zieht, bekommt seit diesem Jahr Besuch: Ehrenamtliche „Stadtpaten“ bringen neuen Einwohnerinnen und Einwohnern einen Korb mit Stadtplan, Busfahrplan, Gutscheinen für das Schwimmbad und einer Flasche Saft aus der Region. Vor allem aber bringen sie Zeit mit. Bei einem Kaffee erklären sie, wo man den Müll hinbringt, welche Vereine es gibt und wo man Ärzte findet.

Die Idee hatte der Oberbürgermeister, nachdem in den letzten Jahren viele junge Familien in die Stadt gezogen sind. „Wer sich willkommen fühlt, bleibt auch“, sagt er. Inzwischen gibt es 35 Paten, die meisten sind Rentnerinnen und Rentner. Einige sprechen auch Englisch, Polnisch oder Arabisch.

Wer einen Besuch möchte, sagt das einfach bei der Anmeldung im Bürgerbüro. Pflicht ist das nicht. Bisher haben sich etwa zwei Drittel der neuen Bürger für einen Besuch entschieden.

aus einer sächsischen Zeitung`,
      example: { q: 'Im Korb ist unter anderem …', a: 'ein Plan der Stadt.' },
      items: [
        { q: 'In diesem Text geht es um …', o: ['einen neuen Bürgermeister.', 'billige Wohnungen für Familien.', 'ein Angebot, das neuen Bürgern beim Ankommen hilft.'], a: 2, why: 'Stadtpaten besuchen neue Einwohner und erklären die Stadt.' },
        { q: 'Wer sind die meisten Paten?', o: ['Ältere Menschen, die nicht mehr arbeiten.', 'Junge Familien.', 'Mitarbeiter der Stadt.'], a: 0, why: 'Die meisten sind Rentnerinnen und Rentner.' },
        { q: 'Wie bekommt man einen Besuch?', o: ['Jeder neue Bürger bekommt ihn automatisch.', 'Man sagt es, wenn man sich in der Stadt anmeldet.', 'Man ruft den Bürgermeister an.'], a: 1, why: 'Man sagt es bei der Anmeldung im Bürgerbüro.' },
      ],
    },
    {
      text: `Wohnen gegen Hilfe

Ein Zimmer ohne Miete – für viele Studierende in Leipzig klingt das wie ein Traum. Beim Projekt „Wohnen für Hilfe“ wird er wahr. Ältere Menschen, die allein in einer großen Wohnung leben, bieten ein Zimmer an. Dafür helfen die Studierenden im Haushalt: Sie kaufen ein, tragen Getränkekisten oder helfen im Garten. Die Regel: eine Stunde Hilfe pro Monat für jeden Quadratmeter Wohnfläche. Nur die Nebenkosten muss man selbst bezahlen.

Das Studentenwerk bringt die Partner zusammen und hilft bei Problemen. „Wichtig ist, dass beide Seiten genau wissen, was sie erwarten“, sagt Mitarbeiterin Katrin Lorenz. Pflege übernehmen die Studierenden ausdrücklich nicht.

Inzwischen leben in Leipzig über 60 solche Paare zusammen. Viele bleiben auch nach dem Studium in Kontakt. Eine 82-jährige Teilnehmerin sagt: „Ich habe nicht nur Hilfe bekommen, sondern auch eine Enkelin dazu.“

aus einer deutschen Tageszeitung`,
      items: [
        { q: 'In diesem Text geht es darum, dass …', o: ['Studierende bei älteren Menschen wohnen und dafür helfen.', 'Wohnungen in Leipzig billiger werden.', 'ältere Menschen ins Studentenwohnheim ziehen.'], a: 0, why: 'Studierende bekommen ein Zimmer und helfen dafür im Haushalt.' },
        { q: 'Was muss man als Student trotzdem bezahlen?', o: ['Die Miete.', 'Gar nichts.', 'Die Kosten für Strom, Heizung und Wasser.'], a: 2, why: 'Nur die Nebenkosten.' },
        { q: 'Was gehört nicht zu den Aufgaben der Studierenden?', o: ['Einkaufen.', 'Die Pflege der älteren Menschen.', 'Gartenarbeit.'], a: 1, why: 'Pflege übernehmen sie ausdrücklich nicht.' },
      ],
    },
  ],
  ads: {
    context: 'Bekannte von Ihnen sind gerade in eine neue Stadt gezogen und suchen Kontakte und Hilfe.',
    example: { q: 'Familie Weber zieht nächsten Monat um und braucht Hilfe beim Transport.', a: 1 },
    ads: [
      'Stammtisch für Zugezogene\nNeu in Dresden? Jeden Dienstag treffen wir uns um 19 Uhr in der Kneipe „Zum Anker“. Einfach vorbeikommen!\nwww.neu-in-dresden.de',
      'Umzugsfirma Blitz\nWir packen, tragen und fahren – auch kurzfristig. Kostenlose Besichtigung vor dem Umzug.\nTel. 0351 44 21 90',
      'Laufgruppe am Elbufer\nJeden Samstag um 9 Uhr, 5 oder 10 Kilometer, alle Tempos. Treffpunkt an der Albertbrücke.\nwww.elblaeufer.de',
      'Eltern-Kind-Café\nFür Eltern mit Babys und kleinen Kindern: Kaffee, Spielecke und nette Gespräche. Mo–Fr 9–12 Uhr.\nwww.familienzentrum-neustadt.de',
      'Möbel-Montage\nIhr neuer Schrank steht noch im Karton? Wir bauen Möbel aller Marken auf. Termine auch am Wochenende.\nTel. 0351 56 71 22',
      'Deutschkurs am Abend\nFür Erwachsene mit Grundkenntnissen, zweimal pro Woche, Beginn jeden Monat.\nwww.sprachschule-elbe.de',
      'Wohnungsbörse\nWohnungen und WG-Zimmer in ganz Dresden. Anzeigen kostenlos aufgeben.\nwww.wohnen-dresden.de',
      'Sprachtandem\nDeutsche Muttersprachler suchen Partner für Spanisch, Türkisch, Arabisch und Russisch. Kostenlose Vermittlung.\nwww.tandem-sachsen.de',
      'Kirchenchor\nWir freuen uns über neue Stimmen. Proben mittwochs um 19:30 Uhr im Gemeindehaus.\nTel. 0351 31 88 05',
      'Brettspielabend\nJeden Freitag im Café Würfel: Wir spielen alte und neue Spiele. Neue Spieler sind willkommen.\nwww.cafe-wuerfel.de',
    ],
    situations: [
      { q: 'Sophie ist neu in der Stadt und möchte andere Leute treffen, die auch gerade umgezogen sind.', a: 0, why: 'a) Stammtisch für Zugezogene.' },
      { q: 'Herr Kaya hat einen neuen Kleiderschrank gekauft, kann ihn aber nicht selbst zusammenbauen.', a: 4, why: 'e) Möbel-Montage.' },
      { q: 'Lena hat ein sechs Monate altes Baby und möchte morgens andere Mütter kennenlernen.', a: 3, why: 'd) Eltern-Kind-Café am Vormittag.' },
      { q: 'Carlos spricht Spanisch und möchte mit jemandem üben, dessen Muttersprache Deutsch ist.', a: 7, why: 'h) Sprachtandem.' },
      { q: 'Frau Ivanova sucht einen Babysitter für ihre zwei Kinder am Abend.', a: null, why: 'Keine Anzeige bietet Kinderbetreuung am Abend an.' },
      { q: 'Tim möchte am Wochenende mit anderen Sport im Freien machen.', a: 2, why: 'c) Laufgruppe am Samstag.' },
      { q: 'Paula und ihr Freund spielen gern Gesellschaftsspiele und suchen am Freitagabend Mitspieler.', a: 9, why: 'j) Brettspielabend am Freitag.' },
    ],
  },
  opinions: {
    context: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über Hausgemeinschaften, in denen Nachbarn regelmäßig etwas zusammen unternehmen.',
    question: 'Ist die Person für gemeinsame Aktivitäten im Haus?',
    example: { name: 'Waltraud, 70, Dresden', yes: true, text: 'Seit mein Mann gestorben ist, bin ich viel allein. Unser Kaffeetrinken im Haus einmal im Monat ist für mich das Schönste im ganzen Monat.' },
    people: [
      { name: 'Marcel, 31, Leipzig', yes: false, why: 'Er möchte zu Hause seine Ruhe.', text: 'Ich arbeite den ganzen Tag mit Menschen. Wenn ich nach Hause komme, möchte ich meine Ruhe haben. Ein freundliches „Hallo“ im Treppenhaus reicht mir völlig.' },
      { name: 'Elif, 28, Dresden', yes: true, why: 'Ein Hoffest hat ihr beim Ankommen geholfen.', text: 'Als ich neu in Dresden war, hat mir unser Hoffest sehr geholfen. Ich habe dort meine beste Freundin kennengelernt. Ohne die Nachbarn hätte ich mich lange fremd gefühlt.' },
      { name: 'Gerd, 58, Chemnitz', yes: false, why: 'Ihm ist sein Privatleben wichtig.', text: 'Ich habe schlechte Erfahrungen gemacht. Bei uns gab es ein Grillfest, und danach wussten plötzlich alle alles über alle. Mir ist mein Privatleben wichtig.' },
      { name: 'Natalia, 36, Pirna', yes: true, why: 'Die Nachbarn passen gegenseitig auf die Kinder auf.', text: 'Seit wir uns im Haus kennen, passen wir gegenseitig auf die Kinder auf. Das ist eine große Hilfe, weil meine Familie weit weg wohnt.' },
      { name: 'Uwe, 66, Meißen', yes: true, why: 'Ein Fest im Jahr findet er gut, damit man sich kennt.', text: 'Ich bin eigentlich nicht der gesellige Typ. Aber einmal im Jahr ein Fest im Hof finde ich gut. So weiß man wenigstens, wer nebenan wohnt, und kann sich im Notfall helfen.' },
      { name: 'Jana, 25, Dresden', yes: false, why: 'Der Druck, mitmachen zu müssen, gefällt ihr nicht.', text: 'In meinem Haus gibt es eine Chatgruppe, in der ständig Einladungen kommen. Wer nicht mitmacht, gilt als unfreundlich. Dieser Druck gefällt mir gar nicht.' },
      { name: 'Hamid, 44, Freital', yes: true, why: 'Wenn man sich kennt, ist das Haus sicherer.', text: 'Gemeinsame Aktivitäten machen ein Haus sicherer. Wenn man sich kennt, merkt man schneller, wenn etwas nicht stimmt. Ich bin sehr dafür.' },
    ],
  },
  rules: {
    context: 'Sie ziehen in eine neue Wohnung und lesen die Informationen des Bürgerbüros zur Anmeldung.',
    text: `Bürgerbüro – Informationen zur Anmeldung

Frist
Wer in eine neue Wohnung zieht, muss sich innerhalb von zwei Wochen nach dem Einzug im Bürgerbüro anmelden.

Termin
Bitte vereinbaren Sie online einen Termin. Ohne Termin können wir Sie nur donnerstags von 8 bis 12 Uhr bedienen; dann kann es längere Wartezeiten geben.

Unterlagen
Bringen Sie Ihren Personalausweis oder Reisepass und die Bestätigung Ihres Vermieters mit. Das Formular für die Bestätigung finden Sie auf unserer Internetseite. Familienangehörige können Sie gleich mit anmelden.

Kosten
Die Anmeldung ist kostenlos. Für eine Meldebescheinigung, die zum Beispiel der Arbeitgeber oder die Bank verlangt, zahlen Sie 5 Euro.`,
    items: [
      { q: 'Bis wann muss man sich anmelden?', o: ['Vor dem Einzug.', 'Spätestens zwei Wochen nach dem Einzug.', 'Innerhalb eines Monats.'], a: 1, why: 'Innerhalb von zwei Wochen nach dem Einzug.' },
      { q: 'Wann kann man ohne Termin kommen?', o: ['Jeden Vormittag.', 'Nie.', 'An einem Vormittag pro Woche.'], a: 2, why: 'Donnerstags von 8 bis 12 Uhr.' },
      { q: 'Was braucht man vom Vermieter?', o: ['Ein Schreiben, dass man dort wohnt.', 'Den Mietvertrag.', 'Den Wohnungsschlüssel.'], a: 0, why: 'Die Bestätigung des Vermieters.' },
      { q: 'Wofür muss man bezahlen?', o: ['Für die Anmeldung.', 'Für ein Dokument, das die Anmeldung bestätigt.', 'Für die Anmeldung der Kinder.'], a: 1, why: 'Die Meldebescheinigung kostet 5 Euro.' },
    ],
  },
  clips: [
    {
      audio: 'Hallo, Frau Hadžić, hier ist Hans Meier von der Hausverwaltung. Herzlich willkommen im Haus! Ihre Wohnungsschlüssel können Sie am Montag ab neun Uhr bei mir im Büro abholen. Den Schlüssel für den Briefkasten hat der Hausmeister, Herr Lange, er wohnt im Erdgeschoss. Und denken Sie bitte daran: Der Umzugswagen darf nur im Hof parken, nicht vor der Einfahrt.',
      tf: { q: 'Frau Hadžić bekommt alle Schlüssel im Büro der Hausverwaltung.', ok: false, why: 'Den Briefkastenschlüssel hat der Hausmeister.' },
      mc: { q: 'Wo darf der Umzugswagen stehen?', o: ['Vor der Einfahrt.', 'Im Hof.', 'Auf der Straße.'], a: 1, why: 'Nur im Hof.' },
    },
    {
      audio: 'Die Stadt lädt alle neuen Bürgerinnen und Bürger am Samstag zu einem Willkommenstag ins Rathaus ein. Von 10 bis 14 Uhr stellen sich Vereine, die Volkshochschule und Sportclubs vor. Um 11 Uhr gibt es eine kostenlose Stadtführung. Für Kinder gibt es ein Spielprogramm. Eine Anmeldung ist nicht nötig.',
      tf: { q: 'Für den Willkommenstag muss man sich anmelden.', ok: false, why: 'Eine Anmeldung ist nicht nötig.' },
      mc: { q: 'Was gibt es um 11 Uhr?', o: ['Einen Rundgang durch die Stadt.', 'Ein Programm für Kinder.', 'Eine Rede des Bürgermeisters.'], a: 0, why: 'Eine kostenlose Stadtführung.' },
    },
    {
      audio: 'Liebe Kundinnen und Kunden, unser Lieferservice hat heute noch freie Termine für das Wochenende. Wer heute ein Sofa oder einen Schrank kauft, bekommt die Möbel schon am Samstag. Der Aufbau ist bei Lieferungen ab 500 Euro kostenlos. Fragen Sie an der Information nach.',
      tf: { q: 'Sie hören eine Information über die Lieferung von Möbeln.', ok: true, why: 'Es geht um den Lieferservice für Möbel.' },
      mc: { q: 'Wann ist der Aufbau kostenlos?', o: ['Immer.', 'Am Samstag.', 'Wenn man für mindestens 500 Euro kauft.'], a: 2, why: 'Bei Lieferungen ab 500 Euro.' },
    },
    {
      audio: 'Hallo Amina, hier ist Herr Neumann. Danke noch mal für das schöne Frühstück am Sonntag! Ich habe eine Idee für das nächste Mal: Wir könnten im Dezember zusammen Plätzchen backen. Meine Küche ist groß genug für fünf, sechs Leute. Was meinst du? Ruf mich an oder klingel einfach bei mir.',
      tf: { q: 'Herr Neumann hat das Frühstück gefallen.', ok: true, why: 'Er bedankt sich für das schöne Frühstück.' },
      mc: { q: 'Was schlägt Herr Neumann vor?', o: ['Zusammen in seiner Küche zu backen.', 'Ein Frühstück im Dezember.', 'Ein Essen im Restaurant.'], a: 0, why: 'Im Dezember zusammen Plätzchen backen.' },
    },
    {
      audio: 'Dresden. Immer mehr junge Menschen ziehen nach Dresden. Im letzten Jahr kamen fast 15 000 neue Einwohner, vor allem wegen der Arbeitsplätze in der Technologiebranche. Wohnungen werden deshalb knapp: Die Mieten sind in fünf Jahren um ein Viertel gestiegen. Die Stadt will bis 2030 rund 10 000 neue Wohnungen bauen.',
      tf: { q: 'In Dresden ist das Wohnen teurer geworden.', ok: true, why: 'Die Mieten sind um ein Viertel gestiegen.' },
      mc: { q: 'Warum ziehen viele junge Menschen nach Dresden?', o: ['Wegen der günstigen Wohnungen.', 'Wegen der Jobs.', 'Wegen der Universität.'], a: 1, why: 'Vor allem wegen der Arbeitsplätze.' },
    },
  ],
  guide: {
    context: 'Sie nehmen an einer Stadtführung für neue Einwohner teil.',
    audio: 'Herzlich willkommen zu unserer Stadtführung für alle, die neu in Dresden sind! Ich bin Sabine Krause und lebe seit meiner Geburt hier. Heute möchte ich Ihnen nicht nur Sehenswürdigkeiten zeigen, sondern vor allem praktische Dinge. Wir beginnen hier am Rathaus. Im Erdgeschoss ist das Bürgerbüro, wo Sie sich anmelden müssen, falls Sie das noch nicht getan haben. Danach gehen wir zur Markthalle. Dort gibt es samstags den besten Bauernmarkt der Stadt, und mittags kann man günstig essen. Dann fahren wir zwei Stationen mit der Straßenbahn. Ihre Tickets bekommen Sie von mir, sie sind im Preis der Führung enthalten. Wir steigen an der Elbe aus und machen einen Spaziergang am Ufer. Im Sommer sitzen hier abends Tausende Menschen auf den Wiesen. Zum Schluss besuchen wir das Nachbarschaftszentrum in der Neustadt. Dort erfahren Sie, welche Kurse und Gruppen es gibt. Und bitte: Wenn Sie Fragen haben, stellen Sie sie jederzeit, nicht erst am Ende.',
    items: [
      { q: 'Was ist im Rathaus?', o: ['Ein Café.', 'Das Büro, wo man sich anmeldet.', 'Ein Museum.'], a: 1, why: 'Im Erdgeschoss ist das Bürgerbüro.' },
      { q: 'Was empfiehlt Frau Krause in der Markthalle?', o: ['Am Samstag auf den Markt zu gehen.', 'Abends dort zu essen.', 'Souvenirs zu kaufen.'], a: 0, why: 'Samstags gibt es dort den besten Bauernmarkt.' },
      { q: 'Die Fahrkarten für die Straßenbahn …', o: ['muss man selbst kaufen.', 'kosten extra.', 'bekommt man von der Stadtführerin.'], a: 2, why: 'Sie sind im Preis der Führung enthalten.' },
      { q: 'Was passiert an der Elbe?', o: ['Man macht eine Bootsfahrt.', 'Man setzt sich auf die Wiese.', 'Man geht am Fluss entlang.'], a: 2, why: 'Ein Spaziergang am Ufer.' },
      { q: 'Wann sollen die Teilnehmer Fragen stellen?', o: ['Zu jeder Zeit.', 'Nur am Ende.', 'Im Nachbarschaftszentrum.'], a: 0, why: '„… stellen Sie sie jederzeit …“' },
    ],
  },
  chat: {
    context: 'Sie sind auf einer Party und hören, wie sich zwei Gäste unterhalten.',
    audio: 'Amina: Hallo, ich bin Amina. Woher kennst du Jonas? Felix: Hi, ich bin Felix. Jonas und ich haben zusammen studiert. Und du? Amina: Ich arbeite mit seiner Freundin im Labor. Ich bin erst seit drei Monaten in Dresden. Felix: Ach, wirklich? Und, gefällt es dir? Amina: Inzwischen sehr. Am Anfang war es schwer, ich kannte niemanden. Aber jetzt habe ich nette Nachbarn und gehe einmal pro Woche zum Volleyball. Felix: Volleyball? Wo denn? Amina: In der Sporthalle an der Uni. Das ist eine offene Gruppe, jeder kann mitspielen, man muss nicht studieren. Felix: Das ist ja interessant. Ich suche schon lange einen Sport für den Winter. Im Sommer fahre ich viel Rad, aber im Winter mache ich gar nichts. Amina: Dann komm doch mal mit! Wir spielen immer donnerstags um acht. Felix: Donnerstags habe ich leider Chorprobe. Gibt es noch einen anderen Termin? Amina: Ja, sonntags um elf, aber da ist es oft sehr voll. Felix: Das ist kein Problem. Ich komme am Sonntag. Kann ich dir meine Nummer geben? Amina: Klar. Ich schicke dir dann die genaue Adresse.',
    items: [
      { q: 'Felix und Jonas haben zusammen studiert.', ok: true, why: '„Jonas und ich haben zusammen studiert.“' },
      { q: 'Amina lebt schon lange in Dresden.', ok: false, why: 'Erst seit drei Monaten.' },
      { q: 'Am Anfang hatte Amina in Dresden keine Kontakte.', ok: true, why: 'Sie kannte niemanden.' },
      { q: 'Nur Studierende dürfen in der Volleyballgruppe mitspielen.', ok: false, why: 'Jeder kann mitspielen.' },
      { q: 'Felix macht im Winter regelmäßig Sport.', ok: false, why: 'Im Winter macht er gar nichts.' },
      { q: 'Felix kann donnerstags nicht, weil er singt.', ok: true, why: 'Donnerstags hat er Chorprobe.' },
      { q: 'Amina schickt Felix die Adresse der Halle.', ok: true, why: '„Ich schicke dir dann die genaue Adresse.“' },
    ],
  },
  debate: {
    context: 'Die Moderatorin der Radiosendung „Leben in Sachsen“ diskutiert mit dem Psychologen Dr. Thomas Berg und der Studentin Lisa Hartmann zum Thema „Wie findet man nach einem Umzug neue Freunde?“.',
    example: { q: 'Viele Menschen fühlen sich nach einem Umzug allein.', who: 0 },
    speakers: ['Moderatorin', 'Herr Berg', 'Frau Hartmann'],
    audio: 'Moderatorin: Herzlich willkommen bei „Leben in Sachsen“. Jedes Jahr ziehen Millionen Menschen in Deutschland in eine neue Stadt, wegen der Arbeit, des Studiums oder der Liebe. Viele fühlen sich danach einsam. Wie findet man neue Freunde? Bei mir sind Herr Doktor Berg, Psychologe, und Frau Hartmann, die vor einem Jahr für ihr Studium nach Leipzig gezogen ist. Herr Berg, warum ist es so schwer, als Erwachsener Freunde zu finden? Herr Berg: In der Schule oder an der Uni sieht man jeden Tag dieselben Menschen. Freundschaften entstehen fast von allein. Als Erwachsene haben wir weniger Gelegenheiten. Man muss aktiv werden, und das kostet Mut. Frau Hartmann: Das stimmt. Ich war in den ersten Monaten sehr schüchtern. Was mir geholfen hat: Ich bin einem Verein beigetreten, einer Gruppe zum Klettern. Da trifft man jede Woche dieselben Leute. Moderatorin: Eine Hörerin schreibt, dass sie es mit Apps zum Freundefinden versucht hat, aber nur enttäuscht wurde. Herr Berg: Apps können ein Anfang sein. Aber eine echte Freundschaft braucht Zeit. Man sagt, dass man etwa fünfzig Stunden mit jemandem verbringen muss, bis man ihn einen Freund nennt. Frau Hartmann: Fünfzig Stunden? Das erklärt einiges! Ich finde übrigens, man sollte auch die Nachbarn nicht vergessen. Bei mir im Haus wohnt eine ältere Dame, mit der ich jeden Sonntag Tee trinke. Herr Berg: Das ist ein gutes Beispiel. Freunde müssen nicht im gleichen Alter sein. Moderatorin: Was raten Sie zum Schluss? Herr Berg: Geduld haben und nicht zu schnell aufgeben. Frau Hartmann: Und einfach Ja sagen, wenn man eingeladen wird, auch wenn man eigentlich müde ist. Moderatorin: Vielen Dank Ihnen beiden.',
    items: [
      { q: 'Jedes Jahr ziehen sehr viele Menschen in eine andere Stadt.', who: 0 },
      { q: 'Als Erwachsener hat man weniger Chancen, Menschen kennenzulernen.', who: 1 },
      { q: 'In einer Sportgruppe hat sie neue Kontakte gefunden.', who: 2 },
      { q: 'Eine Zuhörerin hatte mit Apps keinen Erfolg.', who: 0 },
      { q: 'Bis eine echte Freundschaft entsteht, dauert es lange.', who: 1 },
      { q: 'Sie trifft sich regelmäßig mit einer älteren Nachbarin.', who: 2 },
      { q: 'Freunde können auch viel älter oder jünger sein.', who: 1 },
      { q: 'Man sollte Einladungen annehmen, auch wenn man keine Lust hat.', who: 2 },
    ],
  },
  writing: [
    {
      part: 1,
      title: 'Schreiben Aufgabe 1 · Persönliche E-Mail',
      situation: 'Sie sind vor Kurzem in eine neue Stadt gezogen. Ihre frühere Kollegin Maria möchte wissen, wie es Ihnen geht. Schreiben Sie Maria eine E-Mail.',
      points: ['Beschreiben Sie: Wie ist Ihre neue Wohnung?', 'Begründen Sie: Was gefällt Ihnen in der neuen Stadt noch nicht?', 'Machen Sie einen Vorschlag für einen Besuch.'],
      words: 80,
      model: 'Liebe Maria,\n\ndanke für deine Nachricht! Seit vier Wochen wohne ich jetzt in Dresden. Meine Wohnung ist klein, aber hell, und vom Balkon sehe ich einen Park. Was mir noch fehlt, sind Freunde. Ich kenne außer meinen Kollegen fast niemanden, und am Wochenende ist es manchmal etwas langweilig. Deshalb habe ich eine Idee: Komm mich doch im Juni besuchen! Ich habe ein Sofa für Gäste, und wir können zusammen die Stadt entdecken.\n\nLiebe Grüße\nAna',
    },
    {
      part: 2,
      title: 'Schreiben Aufgabe 2 · Meinung im Forum',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Nachbarschaft heute“ gehört. Im Online-Gästebuch der Sendung schreibt Stefan: „Nachbarn sind mir egal. Ich will nur meine Ruhe haben.“ Schreiben Sie Ihre Meinung.',
      points: ['Reagieren Sie auf Stefans Meinung.', 'Nennen Sie Vorteile oder Nachteile von guten Kontakten im Haus.', 'Geben Sie ein Beispiel aus Ihrem Leben.'],
      words: 80,
      model: 'Hallo Stefan,\n\nich kann verstehen, dass du deine Ruhe brauchst. Man muss ja nicht jeden Tag mit den Nachbarn Kaffee trinken. Trotzdem finde ich es wichtig, die Menschen im Haus zu kennen. Wenn man krank ist oder im Urlaub, kann man sich gegenseitig helfen. Als ich letzten Winter Grippe hatte, hat meine Nachbarin für mich eingekauft. Ohne sie wäre es schwierig gewesen. Ein bisschen Kontakt macht das Leben leichter, finde ich.',
    },
    {
      part: 3,
      title: 'Schreiben Aufgabe 3 · Formelle E-Mail',
      situation: 'Ihr neuer Vermieter, Herr Albrecht, hat alle Mieter zu einem Treffen im Hof eingeladen. Sie können nicht kommen. Schreiben Sie Herrn Albrecht eine E-Mail.',
      points: ['Entschuldigen Sie sich höflich.', 'Nennen Sie den Grund.'],
      words: 40,
      model: 'Sehr geehrter Herr Albrecht,\n\nvielen Dank für die Einladung zum Treffen am Samstag. Leider kann ich nicht kommen, weil ich an diesem Tag schon einen Termin beim Umzug meiner Schwester habe. Bitte entschuldigen Sie.\n\nMit freundlichen Grüßen',
    },
  ],
  speaking: {
    plan: 'In Ihr Haus ziehen nächsten Monat drei neue Familien ein. Sie möchten mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner eine kleine Begrüßung organisieren.',
    points: ['Wann und wo?', 'Wie laden wir ein?', 'Essen und Trinken?', 'Kleine Geschenke?', 'Wer macht was?'],
    topics: ['Sollte man nach einem Umzug aktiv neue Kontakte suchen?', 'Lieber allein oder in einer Wohngemeinschaft wohnen?'],
    partner: 'Ich spreche über die Frage, ob man lieber allein oder in einer Wohngemeinschaft wohnen sollte. Ich habe drei Jahre in einer WG mit vier Leuten gewohnt und wohne jetzt allein. In Italien, meinem Heimatland, wohnen viele junge Leute noch lange bei ihren Eltern. Ein Vorteil einer WG ist, dass man nie allein ist. Ein Nachteil ist, dass es oft Streit wegen der Küche gibt. Ich finde, für Studierende ist eine WG ideal, später wohnt man besser allein. Danke.',
    followUp: 'Reagieren Sie auf die Präsentation Ihrer Partnerin oder Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: „Wie haben Sie in Deutschland Ihre ersten Kontakte gefunden?“',
    model: 'Ich spreche heute über die Frage, ob man nach einem Umzug aktiv neue Kontakte suchen sollte. Zuerst erzähle ich von mir, dann von meinem Heimatland, danach nenne ich Vor- und Nachteile und meine Meinung. Als ich nach Deutschland kam, habe ich mich in einem Sportverein angemeldet. In Ghana, wo ich herkomme, lernt man die Nachbarn meistens sofort kennen, weil viel draußen passiert. Ein Vorteil von aktiver Suche ist, dass man schneller Freunde findet. Ein Nachteil ist, dass es Mut braucht. Ich finde, man sollte es versuchen. Vielen Dank.',
    alternativeModel: 'Ich spreche über die Frage, ob man lieber allein oder in einer WG wohnen sollte. Zuerst erzähle ich von meiner Situation, dann von meinem Heimatland, und am Ende sage ich meine Meinung. Ich wohne seit einem Jahr in einer WG mit zwei Studentinnen. In der Türkei, wo ich herkomme, sind Wohngemeinschaften nicht so üblich. Ein Vorteil ist, dass die Miete billiger ist. Ein Nachteil ist, dass man wenig Ruhe hat. Für den Anfang in einer neuen Stadt finde ich eine WG gut. Danke.',
  },
});
