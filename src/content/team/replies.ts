// "Şimdi sen": karşıdakinin cümlesini duyunca doğru cevabı seçme. Yalnız Almancadır, bu yüzden dört dilde ortaktır.
// Anahtar: modül-ders. Satır: [duyduğun cümle, doğru cevap, yanlış, yanlış]. Yanlışlar dil olarak doğru, duruma uymayan cümlelerdir.
export type Reply = readonly [string, string, string, string];

export const REPLIES: Record<string, readonly Reply[]> = {
  '0-1': [
    ['Guten Morgen! Wie geht es dir?', 'Gut, danke. Und dir?', 'Tschüss, bis morgen!', 'Einen Kaffee, bitte.'],
    ['Möchtest du einen Kaffee?', 'Ja, bitte!', 'Guten Abend!', 'Mir geht es gut.'],
    ['Tschüss, bis morgen!', 'Tschüss!', 'Willkommen!', 'Nein, danke.'],
  ],
  '0-2': [
    ['Wie viele Handtücher brauchst du?', 'Drei, bitte.', 'Um drei Uhr.', 'Zimmer drei.'],
    ['Wie spät ist es?', 'Es ist halb neun.', 'Es sind neun Zimmer.', 'Ich habe neun Handtücher.'],
    ['Wann beginnst du morgen?', 'Um sieben Uhr.', 'Sieben Gäste.', 'Zimmer sieben.'],
  ],
  '0-3': [
    ['Woher kommst du?', 'Ich komme aus Spanien.', 'Ich komme um acht Uhr.', 'Ich heiße Carmen.'],
    ['Wo arbeitest du?', 'Im Hotel Frida.', 'Aus Argentinien.', 'Seit Montag.'],
    ['Hast du alles verstanden?', 'Nein. Noch einmal langsam, bitte.', 'Ich heiße Diego.', 'Ich komme aus Peru.'],
  ],
  '0-4': [
    ['Wo ist der Schlüssel?', 'An der Rezeption.', 'Um acht Uhr.', 'Der Schlüssel ist neu.'],
    ['Hast du kurz Zeit?', 'Nein, ich habe jetzt keine Zeit.', 'Nein, das ist kein Stuhl.', 'Ja, die Tür ist offen.'],
    ['Was ist das?', 'Das ist der Schlüssel für das Skidepot.', 'Das ist um neun Uhr.', 'Das Fenster ist im Keller.'],
  ],
  '0-5': [
    ['Welcher Tag ist heute?', 'Heute ist Mittwoch.', 'Es ist halb neun.', 'Ich komme aus Spanien.'],
    ['Wann hast du frei?', 'Am Sonntag und am Montag.', 'Drei Handtücher, bitte.', 'Im zweiten Stock.'],
    ['Wie schreibt man deinen Vornamen?', 'C, A, R, M, E, N.', 'Am ersten März.', 'Ich arbeite im Frida.'],
  ],
  '1-1': [
    ['Wir haben zwei Kinder. Welches Hotel passt?', 'Das Frida ist unser Familienhotel.', 'Das Sepp ist nur für Erwachsene, das passt gut.', 'Wir haben drei Hotels, danke.'],
    ['Wie viele Zimmer hat das Frida?', 'Dreiundneunzig.', 'Um 15 Uhr.', 'Im zweiten Stock.'],
    ['Wo ist das Hotel Eder?', 'Am Dorfplatz.', 'Seit 1961.', 'Bis 22 Uhr.'],
  ],
  '1-2': [
    ['Wann können wir im Frida ins Zimmer?', 'Ab 15 Uhr.', 'Bis 10:30 Uhr.', 'Seit 1961.'],
    ['Bis wann gibt es im Frida Frühstück?', 'Bis 10:30 Uhr.', 'Ab 15 Uhr.', 'Um 18 Uhr.'],
    ['Wir sind schon da. Wohin mit dem Gepäck?', 'Das könnt ihr gern hierlassen.', 'Das Frühstück ist fertig.', 'Die Abreise ist am Sonntag.'],
  ],
  '2-1': [
    ['Was können wir im Dorf anschauen?', 'Die Kirche. Der Turm ist 76 Meter hoch.', 'Um 9 Uhr beginnt der Brunch.', 'Das Zimmer hat 76 Meter.'],
    ['Wie heißt der hohe Berg dort?', 'Das ist der Hochkönig.', 'Das ist der Dorfplatz.', 'Das ist 802 Meter.'],
    ['Kann man auf dem Steinernen Meer Boot fahren?', 'Nein, das ist ein Gebirge.', 'Ja, der Hafen ist beim Eder.', 'Ja, aber nur im August.'],
  ],
  '2-2': [
    ['Wie kommen wir nach Saalfelden?', 'Mit dem Bus. Die Haltestelle ist dort drüben.', 'Mit der Gondel auf den Berg.', 'Zu Fuß in den zweiten Stock.'],
    ['Ist es weit bis zur Kirche?', 'Nein, ihr könnt zu Fuß gehen.', 'Ja, der Bahnhof ist in Saalfelden.', 'Die Kirche ist sehr alt.'],
    ['Wo muss ich hier abbiegen?', 'Geh rechts und dann geradeaus.', 'Fahr am Sonntag.', 'Der Ausflug ist schön.'],
  ],
  '3-1': [
    ['Wir sind Anfänger. Welche Piste passt?', 'Nehmt am besten eine blaue Piste.', 'Nehmt am besten eine schwarze Piste.', 'Nehmt die Königstour mit sechs Gipfeln.'],
    ['Wo bekommen wir einen Skipass?', 'An der Kassa bei der Gondel.', 'In der Küche.', 'Im Kinderzimmer.'],
    ['Wie lang ist die Königstour?', 'Fünfunddreißig Kilometer.', 'Bis 16 Uhr.', 'Sechs Lifte.'],
  ],
  '3-2': [
    ['Wohin mit den nassen Skischuhen?', 'Bitte ins Skidepot.', 'Bitte aufs Bett.', 'Bitte ins Restaurant.'],
    ['Wie kommen wir zur Gondel?', 'Mit dem Skibus. Er hält beim Hotel.', 'Mit dem Lift in den dritten Stock.', 'Die Gondel ist leider im Keller.'],
    ['Ich habe meinen Helm vergessen.', 'Du kannst einen ausleihen.', 'Dann ist er trocken.', 'Der Helm ist im Frühstück dabei.'],
  ],
  '4-1': [
    ['Wir möchten mit kleinen Kindern wandern.', 'Dann nehmt einen kurzen, leichten Weg.', 'Dann geht auf den Hochkönig.', 'Dann bleibt im Lift.'],
    ['Was sollen wir mitnehmen?', 'Nehmt gute Schuhe und Wasser mit.', 'Nehmt den Schlüssel vom Nachbarn.', 'Nehmt die Rechnung mit.'],
    ['Kostet die Hochkönig Card extra?', 'Nein, im Sommer ist sie inklusive.', 'Ja, sie ist aus Holz.', 'Nein, sie ist 35 Kilometer lang.'],
  ],
  '4-2': [
    ['Wie wird das Wetter am Nachmittag?', 'Es kommt ein Gewitter. Bleibt bitte im Tal.', 'Es ist halb drei.', 'Das Wetter ist im ersten Stock.'],
    ['Können wir jetzt ins Dorf gehen?', 'Ja, aber passt auf: Der Weg ist glatt.', 'Ja, das Dorf ist kalt gestellt.', 'Nein, es ist Dienstag.'],
    ['Gibt es heute Lawinengefahr?', 'Schau bitte auf lawine.salzburg.at.', 'Nein, sicher nicht, ich glaube.', 'Ja, um 18 Uhr beim Abendessen.'],
  ],
  '5-1': [
    ['Hallo, wir haben reserviert. Familie Huber.', 'Herzlich willkommen! Kann ich bitte eure Ausweise haben?', 'Gute Besserung, Familie Huber!', 'Bitte nicht stören!'],
    ['Können wir mit Karte bezahlen?', 'Ja, natürlich.', 'Ja, im zweiten Stock.', 'Nein, der Lift ist rechts.'],
    ['In welchem Stock ist unser Zimmer?', 'Im zweiten. Der Lift ist dort drüben.', 'Um 15 Uhr.', 'Mit Karte, bitte.'],
  ],
  '5-2': [
    ['Unser Föhn ist kaputt!', 'Das tut mir leid. Ich bringe euch gleich einen neuen.', 'Das ist nicht mein Problem.', 'Schönen Urlaub noch!'],
    ['Haben wir im Zimmer 12 noch etwas vergessen?', 'Ich frage nach und rufe euch zurück.', 'Das Zimmer hat ein Fenster.', 'Ihr müsst jetzt buchstabieren.'],
    ['Ich habe eine komische WhatsApp vom Hotel bekommen.', 'Bitte nicht auf den Link klicken!', 'Bitte gib dort deine Karte ein.', 'Das ist sicher das Frühstück.'],
  ],
  '5-3': [
    ['Darf unser Hund in den Wellnessbereich?', 'Nein, das geht leider nicht.', 'Ja, er bekommt einen Bademantel.', 'Der Hund ist im Computer.'],
    ['Wir möchten mit Hund ins Frida. Geht das?', 'Ja, gern. Ein Hund kostet 30 Euro pro Nacht.', 'Nein, Hunde sind im Frida verboten.', 'Ja, er darf auch in die Wasserwelt.'],
    ['Können wir bis 14 Uhr im Zimmer bleiben?', 'Ich sehe nach, ob das Zimmer frei ist.', 'Ja, die Garage ist unter dem Hotel.', 'Nein, der Hund ist angemeldet.'],
    ['Wo können wir beim Frida parken?', 'Vor dem Hotel oder in der Tiefgarage.', 'Im Skidepot im Keller.', 'In der Malwerkstatt.'],
  ],
  '6-1': [
    ['Hast du die Betten schon gemacht?', 'Ja, sie sind fertig.', 'Ja, sie sind verstopft.', 'Nein, danke, ich schlafe nicht.'],
    ['Wo sind die frischen Handtücher?', 'Im Wagen vor der Tür.', 'Seit heute Morgen.', 'Sehr sauber.'],
    ['Wie viele Abreisen haben wir heute?', 'Sechs.', 'Bis 11 Uhr.', 'Im Bad.'],
  ],
  '6-2': [
    ['Moment, wir schlafen noch!', 'Entschuldigung, ich komme später wieder.', 'Kein Problem, ich fange mit dem Bad an.', 'Ihr müsst jetzt aufstehen.'],
    ['Können wir noch einen Polster haben?', 'Natürlich, ich bringe gleich einen.', 'Natürlich, der Polster ist kaputt.', 'Nein, heute ist Montag.'],
    ['Hast du unter dem Bett etwas gefunden?', 'Ja, einen Ring. Er ist an der Rezeption.', 'Ja, und ich habe ihn mitgenommen.', 'Ja, das Bett ist aus Holz.'],
  ],
  '6-3': [
    ['Ist Zimmer 214 fertig?', 'Noch nicht. Ich brauche zehn Minuten.', 'Ja, im Dorf.', 'Nein, Zimmer 214 ist nett.'],
    ['Wir haben keine Seife mehr.', 'Ich fülle sie gleich nach.', 'Ich staube sie ab.', 'Dann ist der Teppich trocken.'],
    ['Auf dem Leintuch ist ein Fleck.', 'Danke, ich wechsle es.', 'Danke, das ist schön.', 'Danke, ich lege den Polster darauf.'],
  ],
  '7-1': [
    ['Wo dürfen wir sitzen?', 'Der Tisch beim Fenster ist für euch.', 'Das Frühstück ist bis 10:30 Uhr.', 'Die Semmeln sind frisch.'],
    ['Einen Kaffee, bitte.', 'Gern! Verlängerter oder Melange?', 'Gern! Mit Zwiebeln oder ohne?', 'Gern! Zusammen oder getrennt?'],
    ['Gibt es im Sepp um 12 Uhr noch Brunch?', 'Ja, bis 13 Uhr.', 'Nein, nur bis 10:30 Uhr.', 'Ja, im Skidepot.'],
  ],
  '7-2': [
    ['Meine Tochter hat eine Nussallergie.', 'Danke, dass du es sagst. Ich frage sofort in der Küche.', 'Ein paar Nüsse sind sicher kein Problem.', 'Dann bringe ich den Nusskuchen.'],
    ['Ich esse kein Fleisch.', 'Dann empfehle ich die Kasnocken.', 'Dann empfehle ich die Speckknödel.', 'Dann empfehle ich das Schnitzel.'],
    ['Es war sehr gut, danke!', 'Das freut mich! Möchtet ihr eine Nachspeise?', 'Das tut mir leid.', 'Gute Besserung!'],
  ],
  '7-3': [
    ['Ich muss noch Auto fahren.', 'Dann vielleicht ein alkoholfreies Bier?', 'Dann vielleicht einen großen Rotwein?', 'Dann vielleicht einen Schnaps?'],
    ['Wir möchten bitte zahlen.', 'Gern. Zusammen oder getrennt?', 'Gern. Mit Eis und Zitrone?', 'Gern. Groß oder klein?'],
    ['Ein Mineralwasser, bitte.', 'Mit oder ohne Kohlensäure?', 'Bar oder mit Karte?', 'Links oder rechts?'],
  ],
  '8-1': [
    ['Schäl bitte die Erdäpfel!', 'Ja. Wie viele Kilo?', 'Ja. Wie viel Uhr?', 'Ja. Wie heißen sie?'],
    ['Achtung, heiß! Hinter dir!', 'Okay, ich bleibe stehen.', 'Okay, ich gehe schnell zurück.', 'Danke, mir ist kalt.'],
    ['Hol bitte den großen Topf.', 'Wo steht er?', 'Wann kocht er?', 'Wem schmeckt er?'],
  ],
  '8-2': [
    ['Die Milch ist seit gestern abgelaufen.', 'Dann werfen wir sie weg.', 'Dann trinken wir sie schnell.', 'Dann schreibe ich ein neues Datum darauf.'],
    ['Was fehlt im Kühlhaus?', 'Die Butter ist aus.', 'Das Kühlhaus ist kalt.', 'Der Fisch ist frisch.'],
    ['Ich bin krank. Kann ich in die Küche kommen?', 'Nein, bleib bitte zu Hause und ruf die Chefin an.', 'Ja, aber wasch zuerst den Topf.', 'Ja, die Suppe wird dir schmecken.'],
  ],
  '8-3': [
    ['Was soll ich zuerst machen?', 'Wasch bitte zuerst das Gemüse.', 'Zum Schluss ist es spät.', 'Danach war es gut.'],
    ['Haben wir genug Eier?', 'Nein, hol bitte noch welche.', 'Ja, sie sind sehr rund.', 'Nein, die Gabel fehlt.'],
    ['Au, ich habe mich verbrannt!', 'Schnell, halte die Hand unter kühles Wasser!', 'Schnell, stell die Teller hin!', 'Schön, dann mach weiter!'],
  ],
  '9-1': [
    ['Darf ich allein rutschen?', 'Frag bitte zuerst deine Eltern.', 'Die Rutsche ist müde.', 'Ja, um 21 Uhr in der Sauna.'],
    ['Wann beginnt die Malwerkstatt?', 'Um 14 Uhr.', '80 Meter.', 'Im Schwimmbecken.'],
    ['Ich finde meine Mama nicht!', 'Ich bleibe bei dir. Wie heißt du?', 'Dann geh allein hinaus.', 'Bitte nicht laufen!'],
  ],
  '9-2': [
    ['In Zimmer 305 tropft der Wasserhahn.', 'Seit wann? Und ist es dringend?', 'Danke, sehr gern!', 'Dann ist es dort dunkel.'],
    ['Wann kommst du?', 'In zehn Minuten.', 'Seit gestern.', 'Neben dem Bett.'],
    ['Der Lift geht nicht!', 'Häng bitte das Schild "Außer Betrieb" auf.', 'Dann fahrt schnell noch einmal.', 'Der Lift ist achtzig Meter lang.'],
  ],
  '9-3': [
    ['Mein Knie tut weh.', 'Zeig mal. Du bekommst ein Pflaster.', 'Schön, dann spiel weiter.', 'Hol es um 17 Uhr ab.'],
    ['Bis wann bleibt mein Kind in der Malwerkstatt?', 'Bis 17 Uhr. Bitte holt es dann ab.', 'Seit 14 Uhr im Wasser.', 'Bis es weint.'],
    ['Mein Sohn kann noch nicht schwimmen.', 'Dann braucht er Schwimmflügel, und bleib bitte bei ihm.', 'Dann darf er allein ins tiefe Wasser.', 'Dann ist die Sauna besser.'],
  ],
  '9-4': [
    ['Dauert die Reparatur lange?', 'Nein, ungefähr zwanzig Minuten.', 'Ja, seit gestern Abend.', 'Nein, die Leiter ist kurz.'],
    ['Vor dem Eingang ist alles glatt!', 'Ich streue sofort Salz.', 'Ich drehe sofort das Licht ab.', 'Ich hole sofort Wasser.'],
    ['Im Lift steckt jemand fest!', 'Ich spreche mit der Person und rufe den Notdienst.', 'Ich öffne die Tür mit Gewalt.', 'Ich gehe zuerst frühstücken.'],
  ],
  '10-1': [
    ['Kannst du am Samstag meinen Dienst machen?', 'Ja, wenn die Chefin einverstanden ist.', 'Ja, ich bin am Samstag krank.', 'Nein, am Samstag schneit es Dienst.'],
    ['Ich habe Fieber.', 'Oje! Bleib zu Hause. Gute Besserung!', 'Super, dann bis gleich!', 'Dann nimm den Spätdienst.'],
    ['Wann hast du morgen Dienst?', 'Ich habe Frühdienst, ab sechs Uhr.', 'Mein freier Tag war schön.', 'Der Dienstplan hängt.'],
  ],
  '10-2': [
    ['Wo genau ist der Notfallort?', 'Hotel Eder, Am Dorfplatz 5 in Maria Alm.', 'Hier ist es sehr schön.', 'Ich heiße Ivana.'],
    ['Ich rieche Rauch!', 'Alle hinaus! Ich rufe 122 an.', 'Mach bitte das Fenster zu und warte.', 'Nehmt schnell den Lift!'],
    ['Ein Gast ist gestürzt und blutet.', 'Bleib bei ihm. Ich rufe 144 an.', 'Er soll allein aufstehen und gehen.', 'Bring ihm die Rechnung.'],
  ],
  '10-3': [
    ['Kann ich die zwei Putzmittel mischen?', 'Nein, bitte nie mischen!', 'Ja, dann wirkt es besser.', 'Ja, im Wagen.'],
    ['Du hast Putzmittel im Auge!', 'Ich spüle es sofort mit viel Wasser.', 'Ich warte bis morgen.', 'Ich reibe fest mit der Hand.'],
    ['Der Boden ist noch nass.', 'Dann stelle ich das Schild auf.', 'Dann laufe ich schnell darüber.', 'Dann drehe ich das Licht ab.'],
  ],
  '11-1': [
    ['Griaß di! Wia geht’s da?', 'Servus! Danke, gut. Und dir?', 'Pfiat di, bis morgen!', 'Mahlzeit, ich bin satt.'],
    ['Danke dir!', 'Gern gschegn!', 'Griaß eich!', 'Guat’n Morgn!'],
    ['Pfiat di, bis morgen!', 'Pfiat di!', 'Griaß di!', 'Mahlzeit!'],
  ],
  '11-2': [
    ['Wos brauchst denn?', 'Zwei Teller, bitte.', 'Passt scho, ich heiße Emma.', 'Oiwei am Dienstag.'],
    ['Host heit a bissl Zeit?', 'Ja, nach dem Dienst.', 'Ja, dieses Jahr.', 'Nein, ich bin zwei.'],
    ['Gemma!', 'Passt, ich komme!', 'Danke, ich habe keinen Hunger.', 'Guten Morgen, Herr Gemma!'],
  ],
  '12-1': [
    ['Heit is schiach draußn!', 'Ja, so viel Regen!', 'Ja, so schön und warm!', 'Ja, sehr lecker!'],
    ['Kimm eini!', 'Danke, ich komme schon.', 'Gut, ich bleibe draußen.', 'Nein, das ist mein Bruder.'],
    ['Geh ma auffi?', 'Ja, gehen wir hinauf!', 'Ja, gehen wir in den Keller!', 'Ja, gehen wir schlafen!'],
  ],
  '12-2': [
    ['Was sind denn Kasnocken?', 'Das sind kleine Nocken mit viel Käse.', 'Das sind Männer mit Masken.', 'Das ist ein Dirndl.'],
    ['A Hoibe, bitte!', 'Kommt sofort! Ein halber Liter Bier.', 'Kommt sofort! Ein halbes Brot.', 'Kommt sofort! Ein halbes Zimmer.'],
    ['Magst du ein Schnapsl?', 'Danke, für mich ein Almdudler.', 'Danke, ich trage keine Tracht.', 'Danke, die Kühe sind im Tal.'],
  ],
  '1-3': [
    ['Wir kommen ohne Auto. Geht das?', 'Ja, mit dem Zug nach Saalfelden und dann mit dem Bus.', 'Ja, die Almhütte hat eine Terrasse.', 'Nein, das Frühstück ist um sieben Uhr.'],
    ['Wo kann ich ein kleines Geschenk kaufen?', 'Im Dorfladen am Dorfplatz.', 'Im Skidepot im Keller.', 'Auf der Autobahn.'],
    ['Kann man auf der Almhütte schlafen?', 'Nein, aber man kann dort gut essen.', 'Ja, mit einer Vignette.', 'Nein, der Zug ist schon weg.'],
  ],
  '2-3': [
    ['Es regnet. Was können wir machen?', 'Bei Regen lohnt sich ein Museum.', 'Geht im Prinzensee schwimmen!', 'Der Hirsch ist sehr groß.'],
    ['Ist die Großglocknerstraße im Jänner offen?', 'Nein, sie ist im Winter gesperrt.', 'Ja, sie ist immer offen.', 'Ja, mit dem Schlitten.'],
    ['Wie weit ist der See von der Bergstation?', 'Nur zehn Minuten zu Fuß.', 'Nur zehn Euro.', 'Er ist 380 Meter hoch.'],
  ],
  '13-1': [
    ['Haben Sie Ihren Reisepass dabei?', 'Ja, hier bitte.', 'Ja, ich bin müde.', 'Nein, ich esse später.'],
    ['Wann sind Sie eingezogen?', 'Vorgestern.', 'In Zimmer 12.', 'Mit dem Bus.'],
    ['Bitte füllen Sie das Formular aus.', 'Gern. Haben Sie einen Stift?', 'Gern. Ich trinke es kalt.', 'Danke, ich habe schon gegessen.'],
  ],
  '13-2': [
    ['Hast du den Vertrag schon unterschrieben?', 'Noch nicht, ich habe noch eine Frage.', 'Ja, er schmeckt gut.', 'Nein, er ist aus Spanien.'],
    ['Wie lange bleibst du bei uns?', 'Die ganze Saison, bis April.', 'Mit dem Fahrrad.', 'Vierzig Euro.'],
    ['Stimmen die Stunden auf deiner Lohnabrechnung?', 'Ich vergleiche sie mit meiner Liste.', 'Ich ziehe sie morgen an.', 'Ich komme um neun Uhr aus Wien.'],
  ],
  '13-3': [
    ['Seit wann haben Sie Fieber?', 'Seit gestern Abend.', 'Bis nächsten Sommer.', 'In der Apotheke.'],
    ['Haben Sie Ihre e-card dabei?', 'Ja, hier ist sie.', 'Ja, zweimal am Tag.', 'Nein, ich nehme den Bus.'],
    ['Nehmen Sie die Tabletten nach dem Essen.', 'Gut. Wie oft am Tag?', 'Gut. Mit Milch oder Zucker?', 'Gut. In welchem Stock?'],
  ],
  '13-4': [
    ['Brauchst du ein Sackerl?', 'Nein danke, ich habe eine Tasche.', 'Ja, ich bin sehr müde.', 'Nein, heute ist Dienstag.'],
    ['Zahlst du bar oder mit Karte?', 'Mit Karte, bitte.', 'Mit Käse, bitte.', 'Am Sonntag, bitte.'],
    ['Wohin mit den leeren Flaschen?', 'Zurück in den Supermarkt.', 'Zurück in den Kühlschrank.', 'Unter das Bett.'],
  ],
};
