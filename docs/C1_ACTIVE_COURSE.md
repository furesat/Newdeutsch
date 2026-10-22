# C1: Kapitel für Kapitel, aktive Produktion

Status: Kapitel 1 und 2 umgesetzt. Kapitel 3–14 weiterhin vorhandener Markdown-Kurs; deren aktive Überarbeitung folgt einzeln. Keine automatische Freigabe/Merge.

## Ziel und didaktische Grundlage

Ein türkischsprachiger Erwachsener in Österreich soll seine vorhandenen Deutschkenntnisse für anspruchsvolle Gespräche, Arbeit und schriftliche Kommunikation nutzen. Keine Einstufung allein anhand einzelner Wörter oder Satzlängen. Die CEFR-C1-Beschreibung umfasst anspruchsvolle Texte und implizite Bedeutung, flüssige flexible Kommunikation und klar gegliederte ausführliche Texte. Die folgenden Aufgaben sind eigene Unterrichtsaufgaben, kein offizieller Modelltest und keine Zertifikatsbewertung.

Referenzen, geprüft am 2026-10-06:
- https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale
- https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use

Die konkrete Unterrichtssequenz ist eine Umsetzung dieser Ziele, keine Behauptung über eine empirisch optimale Kursdauer. 60–90 Minuten pro Lektion sind ein Planungsangebot.

## Kapitel 1

| Lektion | Schwerpunkt | Transfer |
|---|---|---|
| 1.1 | Präzision; Fakt, Vermutung und Vorschlag unterscheiden | Hotelproblem erklären; IT-Bewerbung begründen |
| 1.2 | Register; Verhältnis, Anlass, Kanal und Ziel | Formelle E-Mail; Übergabe; denselben Wunsch passend formulieren |
| 1.3 | Geltungsbereich; Einschränkung; Gegenargument | Beschwerde; KI im Hotel; Arbeit und Freizeit |

Jede Lektion: ausführliche Erklärung und Fehleranalyse, Dialog, längerer Original-Lesetext + inferentielle Auswahlfrage, Hörtext + Auswahlfrage, freie schriftliche Antwort, mündliche/live Aufgabe, Transfer in neuen Kontext. Fünf aktive Aufgaben pro Lektion; drei Kapitel-Abschlussaufgaben. Vokabeltabellen bleiben die geprüfte Quelle.

Produktionszyklus: eigene erste Antwort → Beispiel + optionales KI-Feedback → verbesserte eigene Antwort → alle Selbstprüfkriterien bestätigen. Ausreichende Wortzahl und eine unterschiedliche Überarbeitung sind Lernbedingungen, keine automatische Qualitätsprüfung. Ankreuzen bedeutet Selbsteinschätzung. Lese-/Höraufgaben dagegen verwenden überprüfbare Antworten mit Begründung und Wiederholung bei Fehlern.

## Kapitel 2 (2026-10-22)

| Lektion | Schwerpunkt | Transfer |
|---|---|---|
| 2.1 | Ursache, Kontrast, Methode, Folge (weil/da, obwohl/während, indem, sodass); Verb am Ende | Kollegin: warum Late Check-out erst geklärt wird; Studienservice-Mail (Sie, *da*) |
| 2.2 | Relativsätze mit Präposition, *dessen/deren*, *was* für den ganzen Satz | Übergabenotiz ohne Wiederholung; Antwort an eine Behörde (*Ihr Schreiben vom …, in dem …*) |
| 2.3 | Satzklammer, bekannt → neu, mündliches Umformulieren (*Ich sag's einfacher / Anders gesagt*) | überladenen Satz aufteilen; Stornoregel einem Gast erklären; Leserbrief Vier-Tage-Woche |

Neue eigene Lese- und Hörtexte, je fünf aktive Aufgaben pro Lektion, drei Abschlussaufgaben (`c1-2-*`). Wörtertabellen, Dialoge, kontrollierte Übungen mit Lösungsschlüssel, Karten und Österreich-Hinweise bleiben erhalten. Keine Live-Variante (kein neues Szenario); Sprechaufgaben mit Aufnahme oder schriftlicher Antwort. Der klassische 100-Punkte-Test von Modul 2 ist durch die aktiven Abschlussaufgaben ersetzt.

## Architektur

- Gesamter Inhalt bleibt in `public/c1/modules.md`. Fenced `c1-activity` JSON wird mit `src/content/c1activities.ts` validiert; keine vollständigen Unterrichtstexte in TypeScript.
- `src/features/c1/Activities.tsx`: Auswahlaufgaben, freie Produktion, Aufnahmen, optionale KI, Selbstprüfung und Überarbeitung. Live-Komponente wird erst bei Öffnung geladen.
- `Progress.c1Activities`: Erstfassung, überprüft-Flag, Überarbeitung, Kriterien, Auswahl und abgeschlossen-Flag. Profilbezogene vorhandene Progress-Persistenz einschließlich Backup/Sync; keine neue Datenbank oder Migration. Entwürfe werden bei Blur bzw. Auswahl/Überprüfung gespeichert. Audio bleibt im aktuellen Browser-Speicher und wird beim Verlassen freigegeben.
- `C1LessonPage`: vorhandene Abschnittsnavigation und `lessonResume`; Abschnitt und Gesamtabschluss nur nach aktiven Aufgaben. Ein bearbeiteter Kapitel-Abschlusstest zeigt den Link zum nächsten Kapitel nach Aufgabenabschluss. Der Kurskatalog bleibt frei navigierbar.
- `AiFeedback` + `/api/lab-feedback`: gleiche Berechtigung, Quote und Validierung. Optionales `context: c1` unterscheidet schriftliche Antwort/Transkript und erlaubt das passende Sie für formelle Aufgaben; Hotel-Default bleibt du/ihr. Maximal ein Hauptfehler und eine Stilalternative, keine erfundene CEFR-Note.
- `LiveConversationSession`: optionaler festgelegter `scenarioId` und `onTranscript`. Drei C1-Varianten nutzen bestehende Rollen, Token-Absicherung und Live-Client. Sprache bleibt du/ihr im vereinbarten Hotelkontext.
- TR/DE/EN UI in `features/c1/copy.ts`; deutsches Lernmaterial und türkische Erläuterungen entsprechend bestehendem Kurs.
- Keine neuen Routen; vorhandene C1-Metadaten, Sitemap und robots bleiben gültig.

## Grenzen und Rückfallwege

Echte KI-Gespräche benötigen das bereits konfigurierte Gemini-Live-Modell, Berechtigung, Netzwerk, Mikrofon und freie Sitzungsquote. Die bisherigen täglichen Grenzen werden nicht geändert. KI-Feedback benötigt die bestehende Server-Konfiguration. Es wird nur auf ausdrücklichen Button-Klick angefordert. Ohne KI funktioniert Modellvergleich/Selbstprüfung; ohne Mikrofon die schriftliche Antwort. Hörtexte sind vorhandene TTS-Ausgabe, keine geprüften originalen Hörprüfungen. Echte Live-Verbindungen wurden in dieser Entwicklung nicht end-to-end getestet.

## Nächste Kapitel

Je Durchlauf genau das nächste Kapitel in der bestehenden Reihenfolge überarbeiten: 2 Satzarchitektur; 3 Argumentation; 4 Textanalyse; 5 anspruchsvolles Hören; 6 Schreiben; 7 Präsentation und spontane Antwort; 8 Kohärenz; 9 indirekte Rede; 10 akademischer Stil; 11 Institutionen und Korrespondenz; 12 Medien/KI; 13 Gesellschaft und Ethik; 14 integrierte Wiederholung. Thema und vorhandene geprüfte Worttabellen erhalten; anspruchsvolle neue Originaltexte, echte eigene Produktion und Transfer ergänzen. Keine pauschale Generierung derselben Vorlage für alle Kapitel.

Als Nächstes Kapitel 3 (Argumentation): These und Argumentkette, Gegenargument und Widerlegung, Synthese und Empfehlung. Reuse activity parser/UI/store; bei neuen Aufgabentypen nur die erforderliche Erweiterung.

## Verifikation

Vitest: Inhaltsschema/18 eindeutige Aufgaben, Wortumfang der Modelle, Kapitelparser/Abschnitte, Auswahl-Wiederholung, verborgene Hörtranskripte, Erstproduktion vor Modell, Überarbeitung/Kriterien, Abschluss-Gate, Vokabelaudit, UI-Sprachen, bestehendes KI-Feedback und Live-Szenarien. `npm run build` führt TypeScript und Vite/PWA aus.

Chromium: TR/DE/EN; 390px und 1440px; Auswahl-Gates, freie Antwort/Überarbeitung, Persistenz nach Reload, Live-nicht-konfiguriert mit schriftlichem Rückfall; keine Pageerrors oder horizontale Überläufe. Auth-Endpunkt dabei kontrolliert ohne AI/Live bereitgestellt; keine Behauptung über produktive API-Verfügbarkeit.
