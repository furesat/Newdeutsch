# Newdeutsch: Bildpaket Oktober 2026

33 neue Szenen, jeweils in drei WebP-Größen: 14 C1-Modulbilder, 8 vorhandene Alltagsszenarien aus `REAL_LIFE_SCENARIOS`, 11 abstrakte Wortbilder. Bestehende A1-, Portrait- und Wortbilder bleiben erhalten. Dies ist eine Asset-Lieferung; die neuen Dateien sind noch nicht in die App-Oberfläche eingebunden.

![Übersicht](preview.webp)

| Variante | Größe | Einsatz |
| --- | --- | --- |
| `*-hero.webp` | 1440 × 960 | Modulkopf oder große Themenkarte |
| `*-card.webp` | 768 × 512 | Karte, Aufgabenansicht |
| `*-thumb.webp` | 384 × 384 | kleine quadratische Themenvorschau |

Alle 99 Bilddateien zusammen: 6.03 MB (dezimal). Größte Datei: unter 193 KB. Keine Foto-PNGs im Precache; bestehendes `/images/`-Runtime-Caching gilt. Kleine Listenbilder verwenden die Thumb-Datei, Karten die Card-Datei; Hero-Dateien nur für große Flächen.

`manifest.json` enthält IDs, Gruppe, Dateipfade ab `/images/generated-2026-10/`, Breite, Höhe, Bytes, SHA-256, DE/TR/EN-Alttexte, Beschnittfokus und Hinweise auf Personenreferenzen bzw. künstliche Alterung. `prompts.json` dokumentiert die Bildgenerierung mit dem integrierten image_gen-Werkzeug.

- `c1/c1-01-*.webp` bis `c1/c1-14-*.webp`: Nummern entsprechen den geprüften C1-Modulen in `public/c1/modules.md`.
- `speaking/real-*.webp`: IDs entsprechen exakt `src/content/speaking/realLife.ts`.
- `words/wort-*.webp`: Zeit, Liebe, Hoffnung, Freiheit, Mut, Ruhe, Zukunft, Erinnerung, Glück, Traum, Dankbarkeit. Diese ergänzen die neun bestehenden großen Wortbilder; keine Wortdaten oder SRS-Karten wurden automatisch hinzugefügt.

Personen wurden nur bei geeigneten Szenen anhand der vom Nutzer freigegebenen Fotos generiert. Zukunft und Erinnerung zeigen ausdrücklich künstlich gealterte Versionen der Referenzpersonen. Rohfotos sind nicht Bestandteil dieses Pakets. Dies sind erfundene Lernillustrationen, keine Dokumentation tatsächlicher Erlebnisse.

## Verwendung

Die vorhandene `SceneImage`-Komponente weiterverwenden. Bildpfad und passende Variante aus dem Manifest übernehmen. Bei informativen Bildern den lokalisierten Alttext verwenden; bei rein dekorativen Hintergründen leeren Alttext. Die Komponente und ihre bestehenden Theme-/Fallback-Regeln bei einer späteren Integration beachten. Vorhandene SVG-Icons und App-Logo weiterverwenden.

## Prüfung und Umfang

Alle 99 WebP-Dateien erfolgreich dekodiert, Größen und SHA-256 geprüft; große und kleine Ausschnitte visuell kontrolliert. Keine neuen Routen, keine UI-, Lerntext-, Auth-, Datenbank- oder Deployment-Änderungen. `robots.txt` und `sitemap.xml` wurden geprüft; für diese Asset-Lieferung sind keine neuen Sitemap-Einträge nötig. App-Build und App-Tests wurden nicht ausgeführt: diese Lieferung enthält nur statische Bilddateien und Dokumentation, keinen Quellcodewechsel.

