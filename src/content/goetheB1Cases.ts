/** Fictional, original B1 scenarios; no official exam text reproduced. */
export interface B1Case {
  person: string;
  city: string;
  topic: string;
  alternative: string;
  plan: string;
  pro: string;
  con: string;
  intro: string;
  facts: [string, string][];
}
export const B1_CASES: B1Case[] = [
  {
    person: 'Nina',
    city: 'Bremen',
    topic: 'Arbeiten von zu Hause',
    alternative: 'Vier Tage arbeiten statt fünf',
    plan: 'einen Erfahrungsaustausch zum Homeoffice organisieren',
    pro: 'Weniger Fahrtzeit schafft mehr Raum für Familie und Erholung.',
    con: 'Ohne feste Grenzen zwischen Arbeit und Freizeit kann man kaum abschalten.',
    intro:
      'Früher saß ich jeden Morgen fast eine Stunde im Bus. Als meine Firma einen Versuch mit Homeoffice ankündigte, war ich neugierig, aber auch etwas unsicher. Ich dachte, dass ich zu Hause dauernd abgelenkt wäre. Die ersten Wochen waren tatsächlich schwieriger als erwartet.',
    facts: [
      [
        'Nina arbeitet inzwischen an zwei Tagen pro Woche zu Hause.',
        'Nina arbeitet jetzt an allen Werktagen zu Hause.',
      ],
      [
        'Die Firma hat ihr einen Bildschirm geliehen.',
        'Nina musste den Bildschirm selbst kaufen.',
      ],
      [
        'Teamgespräche finden weiterhin montags im Büro statt.',
        'Alle Teamgespräche wurden vollständig abgeschafft.',
      ],
      [
        'Nina schaltet nach achtzehn Uhr den Arbeitscomputer aus.',
        'Nina beantwortet berufliche Nachrichten bis Mitternacht.',
      ],
      [
        'Bei einem Ausfall des Internets fährt sie ins Büro.',
        'Bei einem Ausfall des Internets hat Nina automatisch frei.',
      ],
      [
        'Im nächsten Monat möchte das Team die Erfahrungen gemeinsam auswerten.',
        'Die Firma hat bereits beschlossen, alle Büros zu schließen.',
      ],
    ],
  },
  {
    person: 'Emre',
    city: 'Graz',
    topic: 'Mit dem Fahrrad zur Arbeit',
    alternative: 'Kostenlose Busfahrten in der Stadt',
    plan: 'eine sichere Radroute für neue Kollegen planen',
    pro: 'Regelmäßige Bewegung lässt sich mit dem Arbeitsweg verbinden.',
    con: 'Fehlende sichere Wege können besonders für Anfänger gefährlich sein.',
    intro:
      'Ich habe mein Auto lange für jede kurze Strecke benutzt. Erst als vor meinem Arbeitsplatz keine Parkplätze mehr frei waren, probierte ich das Fahrrad aus. Die direkte Straße fand ich zu gefährlich. Deshalb suchte ich mit einem Kollegen nach einer ruhigeren Verbindung.',
    facts: [
      [
        'Emre fährt auf einem längeren, aber ruhigeren Weg.',
        'Emre hat immer die kürzeste Hauptstraße gewählt.',
      ],
      [
        'Die Fahrt dauert ungefähr fünfunddreißig Minuten.',
        'Emre erreicht die Arbeit nach zehn Minuten.',
      ],
      [
        'Sein Arbeitgeber hat einen überdachten Fahrradplatz eingerichtet.',
        'Die Fahrräder müssen draußen im Regen stehen.',
      ],
      [
        'Bei Glatteis nimmt Emre die Straßenbahn.',
        'Emre fährt auch bei Glatteis immer mit dem Fahrrad.',
      ],
      [
        'Eine Kollegin hat ihm bei der Suche nach Regenkleidung geholfen.',
        'Emre bekam die Regenkleidung von der Stadt geschenkt.',
      ],
      [
        'Er möchte die Route neuen Mitarbeitern zeigen.',
        'Emre möchte demnächst ein zweites Auto kaufen.',
      ],
    ],
  },
  {
    person: 'Lea',
    city: 'Linz',
    topic: 'Dinge in der Nachbarschaft teilen',
    alternative: 'Sollte man alles selbst besitzen?',
    plan: 'ein Treffen für eine Nachbarschafts-Ausleihe vorbereiten',
    pro: 'Selten benutzte Geräte müssen nicht von jedem Haushalt gekauft werden.',
    con: 'Bei Schäden kann unklar sein, wer die Reparatur bezahlen soll.',
    intro:
      'Als ich ein Regal aufhängen wollte, fehlte mir eine Bohrmaschine. Ich kaufte beinahe eine neue, obwohl ich sie vielleicht zweimal im Jahr brauche. Meine Nachbarin lieh mir ihre Maschine. Dabei merkten wir, wie viele Dinge in unseren Kellern unbenutzt herumstehen.',
    facts: [
      [
        'Leas Nachbarin lieh ihr eine Bohrmaschine.',
        'Lea hat sofort eine eigene Bohrmaschine gekauft.',
      ],
      [
        'Die Nachbarn führen eine gemeinsame Liste ihrer Geräte.',
        'Nur die Hausverwaltung weiß, welche Geräte vorhanden sind.',
      ],
      [
        'Die Ausleihe kostet für Hausbewohner nichts.',
        'Für jede Ausleihe wird eine Tagesgebühr verlangt.',
      ],
      [
        'Geliehene Geräte sollen spätestens nach drei Tagen zurückgegeben werden.',
        'Geliehene Geräte dürfen ohne Zeitgrenze behalten werden.',
      ],
      [
        'Beschädigte Geräte dürfen vorerst nicht weiterverliehen werden.',
        'Auch kaputte Geräte werden sofort weiterverliehen.',
      ],
      [
        'Die Gruppe möchte Regeln für mögliche Reparaturkosten festlegen.',
        'Die Gruppe will alle Geräte an ein Geschäft verkaufen.',
      ],
    ],
  },
  {
    person: 'Kerem',
    city: 'Salzburg',
    topic: 'Lernen unterwegs',
    alternative: 'Sprachen mit Apps oder im Kurs lernen?',
    plan: 'eine mobile Lerngruppe für Pendler gründen',
    pro: 'Kurze freie Zeiten können zum regelmäßigen Wiederholen genutzt werden.',
    con: 'Unterwegs ist es oft zu laut, um sich gut zu konzentrieren.',
    intro:
      'Zwischen meinem Wohnort und meiner Arbeitsstelle liegt eine lange Zugfahrt. Früher sah ich unterwegs fast nur kurze Videos. Nach einem Sprachkurs wollte ich meine neuen Wörter öfter wiederholen. Ich nahm mir viel vor und merkte bald, dass ein kleiner Plan besser funktioniert.',
    facts: [
      [
        'Kerem wiederholt während der Zugfahrt Wörter aus seinem Sprachkurs.',
        'Kerem hat seinen Sprachkurs wegen der App abgebrochen.',
      ],
      [
        'Er übt meistens fünfzehn Minuten statt während der ganzen Fahrt.',
        'Kerem lernt ohne Pause während jeder Fahrt.',
      ],
      [
        'Hörübungen macht er nur, wenn der Zug nicht zu laut ist.',
        'Kerem hört die Übungen auch ohne Kopfhörer laut ab.',
      ],
      [
        'Einmal pro Woche spricht er im Kurs mit einem Lernpartner.',
        'Kerem übt ausschließlich allein.',
      ],
      [
        'Neue Wörter sammelt er in einer kleinen eigenen Liste.',
        'Kerem muss täglich hundert neue Wörter lernen.',
      ],
      [
        'Am Monatsende prüft er, welche Wörter er wirklich benutzen kann.',
        'Kerem entscheidet nur anhand der Zeit, ob er etwas gelernt hat.',
      ],
    ],
  },
  {
    person: 'Mila',
    city: 'Kiel',
    topic: 'Reparieren statt wegwerfen',
    alternative: 'Sind günstige neue Geräte wirklich günstiger?',
    plan: 'einen Reparaturnachmittag im Stadtteil organisieren',
    pro: 'Reparaturen können Rohstoffe sparen und Gegenstände länger nutzbar machen.',
    con: 'Eine Reparatur lohnt sich nicht immer, wenn Ersatzteile sehr teuer sind.',
    intro:
      'Mein Toaster funktionierte eines Morgens nicht mehr. Im Geschäft gab es ein neues Modell im Angebot, aber ich wollte das alte Gerät nicht sofort wegwerfen. Ein Bekannter erzählte mir vom Reparaturtreff. Ich erwartete einen schnellen Service und lernte dort etwas ganz anderes kennen.',
    facts: [
      [
        'Mila ging mit ihrem alten Toaster zum Reparaturtreff.',
        'Mila brachte einen neu gekauften Toaster zum Treffen.',
      ],
      [
        'Die Besucher helfen bei der Reparatur ihrer Geräte mit.',
        'Die Besucher geben ihre Geräte nur ab und gehen weg.',
      ],
      [
        'Die Helfer arbeiten freiwillig.',
        'Alle Helfer sind beim Gerätehersteller angestellt.',
      ],
      [
        'Ersatzteile müssen die Besucher selbst bezahlen.',
        'Auch teure Ersatzteile werden immer kostenlos verteilt.',
      ],
      [
        'Ein beschädigtes Kabel wurde bei Milas Gerät ersetzt.',
        'Milas Toaster war überhaupt nicht mehr zu reparieren.',
      ],
      [
        'Mila möchte bei einem nächsten Treffen an der Anmeldung helfen.',
        'Mila plant jetzt einen eigenen Elektrohandel.',
      ],
    ],
  },
  {
    person: 'Tobias',
    city: 'Passau',
    topic: 'Saubere Flüsse und gemeinsame Verantwortung',
    alternative: 'Sollten Schulen mehr Umwelttage anbieten?',
    plan: 'eine Müllsammelaktion am Fluss vorbereiten',
    pro: 'Gemeinsame Aktionen machen ein Problem sichtbar und verbinden Menschen.',
    con: 'Ein einzelner Aktionstag verändert noch keine dauerhaften Gewohnheiten.',
    intro:
      'Beim Spaziergang am Fluss sah ich zwischen den Steinen viele Verpackungen. Zuerst ärgerte ich mich nur darüber. Dann schrieb ich zwei Freunden und fragte, ob wir gemeinsam etwas unternehmen könnten. Aus der kleinen Idee wurde schneller als gedacht eine größere Aktion.',
    facts: [
      [
        'Die erste Aktion wurde von Tobias und zwei Freunden geplant.',
        'Die erste Aktion wurde von einer Reiseagentur geplant.',
      ],
      [
        'Die Stadt stellte Handschuhe und Müllsäcke bereit.',
        'Die Teilnehmer mussten alle Materialien selbst kaufen.',
      ],
      [
        'Zwanzig Personen halfen beim ersten Treffen mit.',
        'Am ersten Treffen nahmen nur drei Personen teil.',
      ],
      [
        'Kinder durften nur zusammen mit Erwachsenen teilnehmen.',
        'Kinder sollten allein am Wasser Müll sammeln.',
      ],
      [
        'Gefährliche Gegenstände wurden von Fachleuten abgeholt.',
        'Alle Teilnehmer mussten gefährliche Gegenstände selbst anfassen.',
      ],
      [
        'Die Gruppe möchte jetzt regelmäßig statt nur einmal sammeln.',
        'Nach der ersten Aktion will die Gruppe aufhören.',
      ],
    ],
  },
  {
    person: 'Sara',
    city: 'Innsbruck',
    topic: 'Einkaufen ohne Verpackung',
    alternative: 'Wie wichtig sind regionale Lebensmittel?',
    plan: 'einen Besuch im Unverpacktladen planen',
    pro: 'Wiederverwendbare Behälter können den Verpackungsmüll verringern.',
    con: 'Manche Produkte kosten mehr und der Einkauf muss vorher geplant werden.',
    intro:
      'Ich wollte schon länger weniger Plastik wegwerfen, fand das Einkaufen ohne Verpackung aber umständlich. Als in meinem Viertel ein kleiner Laden eröffnete, nahm mich meine Schwester mit. Beim ersten Besuch vergaß ich fast alles, was ich eigentlich mitbringen wollte.',
    facts: [
      [
        'Sara besuchte den neuen Laden zuerst mit ihrer Schwester.',
        'Sara ging beim ersten Besuch allein in den Laden.',
      ],
      [
        'Die leeren Behälter werden vor dem Einkauf gewogen.',
        'Das Gewicht der Behälter wird erst zu Hause berechnet.',
      ],
      [
        'Wer Behälter vergisst, kann welche ausleihen.',
        'Ohne eigene Behälter darf man den Laden nicht betreten.',
      ],
      [
        'Sara kauft dort vor allem Reis und Nudeln.',
        'Sara kauft dort ausschließlich frisches Fleisch.',
      ],
      [
        'Nicht alle Waren kommen aus der Region.',
        'Der Laden verkauft nur Produkte aus dem eigenen Ort.',
      ],
      [
        'Sara verbindet den Einkauf jetzt mit einem festen Wochenplan.',
        'Sara fährt für jedes einzelne Produkt extra zum Laden.',
      ],
    ],
  },
  {
    person: 'Hassan',
    city: 'Erfurt',
    topic: 'Digitale Hilfe zwischen Generationen',
    alternative: 'Sollte jede Behörde auch ohne Internet erreichbar sein?',
    plan: 'einen Computertreff für ältere Nachbarn planen',
    pro: 'Menschen können durch digitale Kenntnisse selbstständiger handeln.',
    con: 'Nicht alle Menschen besitzen passende Geräte oder zuverlässiges Internet.',
    intro:
      'Mein Nachbar wollte einen Termin online buchen und kam mit dem Formular nicht zurecht. Wir saßen fast eine Stunde zusammen am Computer. Danach fragte er, ob auch seine Freunde Hilfe bekommen könnten. Ich konnte nicht alles allein erklären und suchte Unterstützung.',
    facts: [
      [
        'Hassan half seinem Nachbarn zunächst bei einer Online-Terminbuchung.',
        'Hassan kaufte seinem Nachbarn zuerst einen neuen Computer.',
      ],
      [
        'Der Treff findet im Gemeinschaftsraum statt.',
        'Der Treff findet ausschließlich bei Hassan zu Hause statt.',
      ],
      [
        'Zwei Studierende unterstützen die Teilnehmer.',
        'Nur Hassan beantwortet alle Fragen.',
      ],
      [
        'Die Teilnehmer üben mit ihren eigenen Geräten.',
        'Alle Teilnehmer müssen dasselbe neue Gerät kaufen.',
      ],
      [
        'Passwörter werden nicht auf einer gemeinsamen Liste gespeichert.',
        'Die Helfer sammeln alle Passwörter öffentlich.',
      ],
      [
        'Als nächstes möchte die Gruppe das sichere Erkennen von Nachrichten üben.',
        'Die Gruppe möchte als nächstes nur neue Computerspiele kaufen.',
      ],
    ],
  },
  {
    person: 'Julia',
    city: 'Mainz',
    topic: 'Ein Garten auf dem Balkon',
    alternative: 'Brauchen Städte mehr Grünflächen?',
    plan: 'einen Balkongarten-Workshop veranstalten',
    pro: 'Auch kleine Flächen können Platz für Pflanzen und eigenes Gemüse bieten.',
    con: 'Nicht jeder Balkon hat genug Licht oder trägt schwere Pflanzkästen.',
    intro:
      'Meine Wohnung hat keinen Garten, aber einen kleinen Balkon. Als ich frische Kräuter in der Küche brauchte, dachte ich an einen eigenen Topf. Aus einem Topf wurden mehrere, bis ich feststellen musste, dass nicht jede Pflanze an diesem Ort gut wächst.',
    facts: [
      [
        'Julia begann mit einem einzigen Kräutertopf.',
        'Julia kaufte sofort zwanzig große Bäume.',
      ],
      [
        'Eine Gärtnerin erklärte ihr, welche Pflanzen wenig Sonne brauchen.',
        'Julia erhielt ihre Tipps ausschließlich aus Werbung.',
      ],
      [
        'Die schweren Kästen stehen direkt auf dem Balkonboden.',
        'Julia hat alle schweren Kästen außen am Geländer aufgehängt.',
      ],
      [
        'Sie gießt im Sommer möglichst früh am Morgen.',
        'Julia gießt ihre Pflanzen nur einmal im Winter.',
      ],
      [
        'Eine Nachbarin kümmert sich während Julias Urlaub um die Pflanzen.',
        'Julia lässt die Pflanzen im Urlaub ohne Wasser.',
      ],
      [
        'Julia möchte ihre Erfahrungen bei einem kleinen Treffen weitergeben.',
        'Julia will ihren Balkon an einen großen Händler vermieten.',
      ],
    ],
  },
  {
    person: 'Martin',
    city: 'Ulm',
    topic: 'Kultur nach der Arbeit',
    alternative: 'Sollten Museen häufiger kostenlos öffnen?',
    plan: 'einen gemeinsamen Museumsabend organisieren',
    pro: 'Späte Öffnungszeiten ermöglichen Berufstätigen einen Museumsbesuch.',
    con: 'Zusätzliche Öffnungszeiten verursachen Kosten und brauchen Personal.',
    intro:
      'Ich wollte eine Ausstellung sehen, kam aber nie rechtzeitig aus dem Büro. Als das Museum einen Abendtermin anbot, verabredete ich mich mit Kollegen. Wir hatten unterschiedliche Erwartungen: Manche wollten eine Führung, andere wollten einfach ohne Plan durch die Räume gehen.',
    facts: [
      [
        'Martin besuchte die Ausstellung gemeinsam mit Kollegen.',
        'Martin ging mit einer Schulklasse in die Ausstellung.',
      ],
      [
        'Das Museum war an diesem Abend bis einundzwanzig Uhr geöffnet.',
        'Das Museum schloss an diesem Abend schon um siebzehn Uhr.',
      ],
      [
        'Die Gruppe buchte vor dem Besuch eine kurze Führung.',
        'Die Gruppe entschied sich gegen jede Führung.',
      ],
      [
        'Nach der Führung konnten die Besucher allein weitergehen.',
        'Alle Besucher mussten sofort nach der Führung das Museum verlassen.',
      ],
      [
        'Der Eintritt war günstiger, aber nicht kostenlos.',
        'Alle Besucher bekamen Geld für ihre Teilnahme.',
      ],
      [
        'Martin möchte beim nächsten Besuch auch seine Nachbarn einladen.',
        'Martin möchte Museen künftig nur noch allein besuchen.',
      ],
    ],
  },
  {
    person: 'Amina',
    city: 'Dresden',
    topic: 'Umziehen und neue Kontakte finden',
    alternative: 'Lieber allein oder in einer Wohngemeinschaft wohnen?',
    plan: 'eine Begrüßungsaktion für neue Hausbewohner planen',
    pro: 'Gemeinsame Aktivitäten können das Ankommen in einer neuen Stadt erleichtern.',
    con: 'Nicht jeder Mensch möchte seine Freizeit mit der Nachbarschaft verbringen.',
    intro:
      'Nach meinem Umzug kannte ich in Dresden niemanden. Die neue Stelle war interessant, doch abends fühlte sich die Wohnung leer an. Als ich beim Tragen eines Kartons Hilfe brauchte, lernte ich zum ersten Mal einen Nachbarn richtig kennen. Daraus entstand eine Einladung.',
    facts: [
      [
        'Amina zog wegen einer neuen Arbeitsstelle nach Dresden.',
        'Amina zog nur für einen kurzen Urlaub nach Dresden.',
      ],
      [
        'Ein Nachbar half ihr beim Tragen eines Kartons.',
        'Amina bezahlte alle Nachbarn für die Hilfe.',
      ],
      [
        'Sie lud die Hausbewohner zu einem einfachen Frühstück ein.',
        'Sie organisierte sofort eine teure Reise für das ganze Haus.',
      ],
      [
        'Die Einladung lag im Eingangsbereich aus.',
        'Die Einladung wurde nur über eine private App verschickt.',
      ],
      [
        'Einige Nachbarn konnten wegen ihrer Arbeit nicht kommen.',
        'Alle Hausbewohner hatten am selben Tag frei.',
      ],
      [
        'Amina möchte weitere Treffen freiwillig und ohne Verpflichtung anbieten.',
        'Amina will alle Bewohner zur Teilnahme verpflichten.',
      ],
    ],
  },
  {
    person: 'Paul',
    city: 'Freiburg',
    topic: 'Vegetarische Angebote in der Kantine',
    alternative: 'Sollte gesundes Essen günstiger sein?',
    plan: 'einen vegetarischen Probiertag in der Kantine vorbereiten',
    pro: 'Mehr Auswahl kann auch Menschen mit unterschiedlichen Essgewohnheiten zusammenbringen.',
    con: 'Neue Angebote werden nicht angenommen, wenn Geschmack und Preis nicht stimmen.',
    intro:
      'In unserer Kantine gab es lange jeden Tag ein Fleischgericht und einen kleinen Salat. Einige Kollegen wollten öfter vegetarisch essen, fanden die Auswahl aber zu klein. Wir sammelten Wünsche und sprachen mit der Küchenleiterin. Sie war interessiert, stellte aber auch wichtige Fragen.',
    facts: [
      [
        'Die Kollegen sammelten zunächst Wünsche zur Essensauswahl.',
        'Die Kollegen verboten der Küche sofort alle Fleischgerichte.',
      ],
      [
        'Die Küche testete zwei vegetarische Gerichte.',
        'Die Küche änderte ohne Test die gesamte Speisekarte.',
      ],
      [
        'Die Mitarbeiter gaben nach dem Probieren eine Rückmeldung.',
        'Nur die Küchenleiterin durfte die Gerichte bewerten.',
      ],
      [
        'Ein Gericht musste wegen hoher Kosten verändert werden.',
        'Die Kosten spielten bei beiden Gerichten keine Rolle.',
      ],
      [
        'Fleischgerichte blieben weiterhin im Angebot.',
        'Seit dem Probiertag gibt es überhaupt kein Fleisch mehr.',
      ],
      [
        'Paul möchte später auch die Herkunft der Zutaten besprechen.',
        'Paul will künftig keine Gespräche mit der Küche mehr führen.',
      ],
    ],
  },
  {
    person: 'Deniz',
    city: 'Hannover',
    topic: 'Erste Hilfe im Alltag',
    alternative: 'Sollte jeder regelmäßig einen Erste-Hilfe-Kurs machen?',
    plan: 'einen Erste-Hilfe-Abend für den Verein planen',
    pro: 'Sicherheit wächst, wenn Menschen in schwierigen Situationen handeln können.',
    con: 'Kenntnisse werden schnell vergessen, wenn sie nie wiederholt werden.',
    intro:
      'Als ein Fahrgast im Bus plötzlich zusammenbrach, wusste ich nicht sofort, was zu tun war. Eine andere Person übernahm die Hilfe. Ich rief den Notruf und war danach froh, wenigstens das geschafft zu haben. Trotzdem wollte ich mich auf solche Situationen besser vorbereiten.',
    facts: [
      [
        'Deniz rief bei dem Vorfall den Notruf.',
        'Deniz setzte seine Fahrt fort, ohne zu helfen.',
      ],
      [
        'Er meldete sich anschließend zu einem Auffrischungskurs an.',
        'Deniz meldete sich anschließend zu einem Fahrkurs an.',
      ],
      [
        'Die Übungen wurden an einer Übungspuppe durchgeführt.',
        'Die Teilnehmer mussten an einem echten Patienten üben.',
      ],
      [
        'Der Kursleiter erklärte auch, wie man sich selbst schützt.',
        'Der Kursleiter sprach ausschließlich über Krankenhäuser.',
      ],
      [
        'Deniz musste keine frühere Kursbescheinigung mitbringen.',
        'Ohne alte Bescheinigung durfte Deniz nicht teilnehmen.',
      ],
      [
        'Sein Verein möchte jetzt einen gemeinsamen Übungsabend anbieten.',
        'Sein Verein möchte Erste Hilfe künftig vollständig vermeiden.',
      ],
    ],
  },
  {
    person: 'Eva',
    city: 'Potsdam',
    topic: 'Gebrauchte Bücher für das Studium',
    alternative: 'Neue oder gebrauchte Lernmaterialien kaufen?',
    plan: 'eine Büchertauschbörse für Studierende organisieren',
    pro: 'Gebrauchte Materialien können Geld sparen und mehrfach genutzt werden.',
    con: 'Veraltete Ausgaben enthalten manchmal andere Aufgaben oder Informationen.',
    intro:
      'Zu Beginn meines Studiums überraschten mich die Preise der Lehrbücher. Ich bestellte zunächst alles neu und merkte erst später, dass ältere Studierende viele Bücher nicht mehr brauchten. Zusammen mit einer Freundin begann ich nach einer einfachen Lösung zu suchen.',
    facts: [
      [
        'Eva fand die Preise neuer Lehrbücher hoch.',
        'Eva fand alle neuen Lehrbücher sehr günstig.',
      ],
      [
        'Die Tauschbörse wurde gemeinsam mit einer Freundin geplant.',
        'Die Tauschbörse wurde von einer großen Buchhandlung gegründet.',
      ],
      [
        'Vor dem Tausch sollen die Teilnehmer die Auflage prüfen.',
        'Die Auflage eines Buches ist beim Tausch immer unwichtig.',
      ],
      [
        'Einige Bücher können auch nur ausgeliehen werden.',
        'Jedes Buch muss unbedingt dauerhaft verkauft werden.',
      ],
      [
        'Die Teilnahme an der Börse ist kostenlos.',
        'Alle Teilnehmer bezahlen eine hohe Eintrittsgebühr.',
      ],
      [
        'Eva möchte eine Liste der besonders gesuchten Bücher veröffentlichen.',
        'Eva will die Bücherliste nur für sich behalten.',
      ],
    ],
  },
  {
    person: 'Robin',
    city: 'Leipzig',
    topic: 'Die Bibliothek als Treffpunkt',
    alternative: 'Brauchen wir noch öffentliche Bibliotheken?',
    plan: 'einen Ideenabend in der Bibliothek planen',
    pro: 'Öffentliche Räume ermöglichen Austausch ohne Kaufzwang.',
    con: 'Zusätzliche Angebote können Menschen stören, die ruhig lesen möchten.',
    intro:
      'Ich dachte früher, dass man in einer Bibliothek nur Bücher ausleihen darf. Dann suchte ich einen ruhigen Platz für ein kleines Projekt mit Freunden. Eine Mitarbeiterin zeigte uns einen Raum, den wir reservieren konnten. Dabei entdeckten wir Angebote, von denen wir vorher nichts wussten.',
    facts: [
      [
        'Robin suchte einen Raum für ein gemeinsames Projekt.',
        'Robin wollte in der Bibliothek ein Geschäft eröffnen.',
      ],
      [
        'Der Gruppenraum muss vorher reserviert werden.',
        'Der Gruppenraum kann immer ohne Reservierung benutzt werden.',
      ],
      [
        'Ein Bibliotheksausweis reicht für die Buchung aus.',
        'Für die Buchung ist ein Arbeitsvertrag erforderlich.',
      ],
      [
        'Die Gruppe darf im reservierten Raum miteinander sprechen.',
        'Die Gruppe muss auch im Gruppenraum vollständig schweigen.',
      ],
      [
        'Die ruhigen Leseplätze bleiben von den Gruppenangeboten getrennt.',
        'Alle Leseplätze werden zu Veranstaltungsräumen umgebaut.',
      ],
      [
        'Robin möchte die neuen Möglichkeiten anderen Kursteilnehmern zeigen.',
        'Robin möchte die Angebote künftig geheim halten.',
      ],
    ],
  },
  {
    person: 'Zeynep',
    city: 'Augsburg',
    topic: 'Vorlesen für Kinder',
    alternative: 'Wie viel Zeit sollten Kinder mit Bildschirmen verbringen?',
    plan: 'einen Vorlesenachmittag für Familien planen',
    pro: 'Gemeinsames Lesen kann Sprache und persönliche Beziehungen stärken.',
    con: 'Familien brauchen passende Zeiten und Bücher, die Kinder wirklich interessieren.',
    intro:
      'Meine Nichte wollte mir eine Geschichte aus ihrem Bilderbuch erklären, obwohl sie noch nicht lesen konnte. Ich hörte ihr zu und erzählte danach die Geschichte mit ihr gemeinsam. Das machte uns beiden Spaß. In der Stadtbibliothek fragte ich, ob ähnliche Treffen für andere Familien möglich wären.',
    facts: [
      [
        'Zeyneps Nichte konnte beim ersten gemeinsamen Lesen noch nicht selbst lesen.',
        'Zeyneps Nichte las schon lange selbst komplizierte Bücher.',
      ],
      [
        'Die Bibliothek stellte einen Raum für Familientreffen bereit.',
        'Die Treffen mussten in einer privaten Wohnung stattfinden.',
      ],
      [
        'Die Kinder dürfen ein Buch aus einer Auswahl selbst bestimmen.',
        'Die Kinder müssen immer dasselbe Buch hören.',
      ],
      [
        'Die Vorlesezeit dauert höchstens dreißig Minuten.',
        'Die Kinder müssen zwei Stunden still sitzen.',
      ],
      [
        'Eltern bleiben während des Treffens bei ihren Kindern.',
        'Alle Eltern verlassen sofort das Gebäude.',
      ],
      [
        'Zeynep möchte auch zweisprachige Bücher anbieten.',
        'Zeynep möchte künftig nur Bücher ohne Bilder auswählen.',
      ],
    ],
  },
  {
    person: 'Lukas',
    city: 'Münster',
    topic: 'Singen in einer offenen Gruppe',
    alternative: 'Muss man für ein Hobby besonders begabt sein?',
    plan: 'eine offene Chorprobe für neue Teilnehmer planen',
    pro: 'Ein gemeinsames Hobby kann Freude machen, auch ohne perfekte Leistung.',
    con: 'Zu unterschiedliche Erwartungen können eine Gruppe belasten.',
    intro:
      'Ich sang bisher nur zu Hause, weil ich meine Stimme nicht besonders schön fand. Ein Freund nahm mich zu einer offenen Chorprobe mit. Dort waren Menschen mit sehr unterschiedlichen Erfahrungen. Ich hatte Angst vor einem Vorsingen und war erleichtert, als die Leiterin die Regeln erklärte.',
    facts: [
      [
        'Lukas kam durch einen Freund zur ersten Chorprobe.',
        'Lukas wurde von einer Musikfirma zum Chor geschickt.',
      ],
      [
        'Neue Teilnehmer müssen nicht vorsingen.',
        'Jeder neue Teilnehmer muss allein vor einer Jury singen.',
      ],
      [
        'Die Gruppe probt jeden zweiten Donnerstag.',
        'Die Gruppe probt jeden Tag vor der Arbeit.',
      ],
      [
        'Man darf auch ohne Notenkenntnisse teilnehmen.',
        'Nur Menschen mit Musikstudium dürfen mitsingen.',
      ],
      [
        'Ein gemeinsamer Auftritt ist freiwillig.',
        'Jeder Teilnehmer muss auf der Bühne auftreten.',
      ],
      [
        'Lukas möchte noch zwei Kollegen zur Probe einladen.',
        'Lukas möchte nach der ersten Probe sofort aufhören.',
      ],
    ],
  },
  {
    person: 'Sofia',
    city: 'Rostock',
    topic: 'Faire Dienstpläne im Team',
    alternative: 'Sollten Mitarbeiter ihre Arbeitszeiten selbst wählen?',
    plan: 'ein Teamgespräch über den nächsten Dienstplan vorbereiten',
    pro: 'Wenn Wünsche berücksichtigt werden, lassen sich Arbeit und Privatleben besser verbinden.',
    con: 'Ein Betrieb muss auch dann funktionieren, wenn viele gleichzeitig frei haben möchten.',
    intro:
      'In unserem Hotel entstand immer wieder Streit über Wochenenddienste. Einige Kollegen hatten Kinder, andere besuchten regelmäßig einen Kurs. Ich wollte nicht einfach meinen eigenen Wunsch durchsetzen. Wir vereinbarten ein Treffen, bei dem jeder zuerst erklären konnte, welche Termine wirklich wichtig sind.',
    facts: [
      [
        'Sofias Team sprach gemeinsam über wichtige private Termine.',
        'Nur Sofia durfte ihre Wünsche zum Dienstplan nennen.',
      ],
      [
        'Wünsche werden jetzt bis zum fünfzehnten Tag des Vormonats gesammelt.',
        'Wünsche dürfen erst nach Veröffentlichung des Plans genannt werden.',
      ],
      [
        'Wochenenddienste sollen möglichst gerecht verteilt werden.',
        'Alle Wochenenddienste sollen immer dieselbe Person treffen.',
      ],
      [
        'Nicht jeder Wunsch kann garantiert erfüllt werden.',
        'Die Leitung garantiert jederzeit alle freien Tage.',
      ],
      [
        'Tauschen ist möglich, wenn die Leitung informiert wird.',
        'Kollegen dürfen Dienste heimlich ohne Information tauschen.',
      ],
      [
        'Nach drei Monaten möchte das Team die neue Regel prüfen.',
        'Die Regel soll nie wieder besprochen werden.',
      ],
    ],
  },
  {
    person: 'Cem',
    city: 'Regensburg',
    topic: 'Freiwillige Hilfe im Tierheim',
    alternative: 'Sollte man Tiere aus dem Tierheim aufnehmen?',
    plan: 'einen Informationstag über Hilfe im Tierheim planen',
    pro: 'Auch Menschen ohne eigenes Tier können sinnvoll helfen.',
    con: 'Verantwortung für Tiere braucht regelmäßige Zeit und verlässliche Absprachen.',
    intro:
      'Ich wollte gern einen Hund haben, aber meine Wohnung und meine Arbeitszeiten passten nicht dazu. Im Tierheim fragte ich nach anderen Möglichkeiten. Die Mitarbeiter erklärten mir, dass Hilfe nicht nur bedeutet, ein Tier mit nach Hause zu nehmen. Zuerst musste ich allerdings einiges lernen.',
    facts: [
      [
        'Cem kann zurzeit keinen eigenen Hund halten.',
        'Cem lebt bereits mit mehreren eigenen Hunden zusammen.',
      ],
      [
        'Vor dem ersten Spaziergang nahm er an einer Einführung teil.',
        'Cem durfte sofort ohne Erklärung jeden Hund auswählen.',
      ],
      [
        'Die Mitarbeiter entscheiden, welcher Hund zu einem Helfer passt.',
        'Die Helfer nehmen ohne Rücksprache irgendeinen Hund mit.',
      ],
      [
        'Spaziergänge müssen vorher im Plan eingetragen werden.',
        'Spaziergänge finden immer ohne jede Absprache statt.',
      ],
      [
        'Cem darf Hunde nicht eigenständig an andere Personen weitergeben.',
        'Cem darf die Hunde selbst an beliebige Personen verkaufen.',
      ],
      [
        'Er möchte künftig regelmäßig am Samstag helfen.',
        'Cem möchte nur einmal helfen und dann nie wiederkommen.',
      ],
    ],
  },
  {
    person: 'Mara',
    city: 'Kempten',
    topic: 'Wandern mit guter Vorbereitung',
    alternative: 'Sollten beliebte Naturgebiete weniger Besucher zulassen?',
    plan: 'eine Wanderung für eine Gruppe mit unterschiedlichen Erfahrungen planen',
    pro: 'Gemeinsame Vorbereitung kann Ausflüge sicherer und entspannter machen.',
    con: 'Unterschiedliche Kondition und wechselndes Wetter erschweren die Planung.',
    intro:
      'Beim letzten Ausflug wählten wir einen Weg, der auf den Fotos ganz leicht aussah. In Wirklichkeit war ein Abschnitt steil und rutschig. Wir kehrten um und waren enttäuscht. Für die nächste Wanderung wollte ich nicht nur schöne Bilder ansehen, sondern genauer planen.',
    facts: [
      [
        'Die Gruppe kehrte beim letzten Ausflug wegen eines schwierigen Abschnitts um.',
        'Die Gruppe ging trotz aller Schwierigkeiten bis zum Gipfel weiter.',
      ],
      [
        'Mara prüft jetzt auch Höhenunterschiede und Gehzeiten.',
        'Mara wählt den Weg nur nach schönen Internetfotos.',
      ],
      [
        'Die langsamste Person soll das Tempo der Gruppe bestimmen.',
        'Die schnellste Person soll alle anderen zurücklassen.',
      ],
      [
        'Bei Gewitterwarnung wird die Wanderung verschoben.',
        'Eine Gewitterwarnung ändert nichts an der Wanderung.',
      ],
      [
        'Jeder bringt eigenes Wasser und feste Schuhe mit.',
        'Die Teilnehmer sollen ohne Wasser und in Hausschuhen kommen.',
      ],
      [
        'Mara möchte vor dem Start alle Teilnehmer über die Strecke informieren.',
        'Mara möchte die Strecke vor den Teilnehmern geheim halten.',
      ],
    ],
  },
];
