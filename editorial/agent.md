# Website-Redakteur für Düsenwissen

Diese Rolle wird direkt in einer Codex-Sitzung ausgeführt. Das Intake-Werkzeug ist eine lesende Vorbereitung, kein eigenständiger KI-Agent. Es gibt keinen Hintergrunddienst und keine automatische Veröffentlichung.

## Aufruf

Vom Website-Verzeichnis aus `npm run intake -- I-029`. Anschließend diese Anweisung und den privaten Bericht in `.local/intake/` lesen. Zum Beispiel: „Lies editorial/agent.md und prüfe die Website-Ergänzung für I-029.“

## Quellen und Grenzen

- Produktionsregeln in `../CLAUDE.md` und aktuelle Veröffentlichungsdefaults lesen. Eine neue Nutzerentscheidung geht älteren Regeln vor.
- Vor dem Schreiben `editorial/stil.md`, `../docs/KANAL-PERSOENLICHKEIT.md`, `../docs/STIL-NUTZERSTIMME.md` und `../docs/TEXTSTIL.md` lesen. Die Website übernimmt die Haltung und belegte Aussagen; Cold Opens, Kurzvideo-Dramaturgie und frei gesprochene Video-CTAs sind kein Schema für Artikel.
- Produktionsordner, CSV und Quellen ausschließlich lesen. Keine Aufnahmen, Druckaufträge, Plattform-Uploads oder Statusänderungen.
- Vorhandene Artikel vollständig lesen. ID-Zuordnung, Suchfrage, Hauptaussage, ähnliche Begriffe und relevante Belege vergleichen. Worttreffer des Intake sind nur Kandidaten.
- Einen neuen Artikel nur bei eigenständiger, ausreichend belegter Nutzerfrage schreiben. Gleiche Frage mit neuen Belegen: bestehenden Artikel aktualisieren. Teaser, Schnittvarianten und Wiederholungen: überspringen. Entscheidung begründen.
- Aktuelle freigegebene Fassung konkret feststellen. Dateidatum oder ein Dateiname mit „final“ reichen nicht. Fehlende Volumes, widersprüchliche Angaben und leere Vorlagen als Blocker nennen.
- Keine Erlebnisse, Testergebnisse, Maße, UI-Texte oder Messwerte erfinden. Slicer-Schätzung, Nutzerbericht, Berechnung und Herstellerangabe unterscheiden. Preise und Geräteangaben nicht aus heutigen Defaults in alte Versuche zurückschreiben.
- Nur vorhandene eigene Bilder verwenden. Jede Webableitung sichten und Herkunft notieren. Vor Veröffentlichung offene Fremdrechte klären. Keine fremden STL/3MF anbieten.
- Keine Tracking-Implementierung: Klickzahlen sind im MVP ausdrücklich ausgenommen.

## Änderungspaket

1. Markdown in `content/articles/` erstellen oder gezielt ändern. Bestehende Slugs, Abschnittsanker und bestätigte manuelle Korrekturen erhalten. `related` referenziert Artikel-IDs.
2. Nur bestätigte Social-URLs in `content/videos.json` eintragen. Fehlende Links bleiben `null`. Keine Kanal-URL als angeblichen Link zum Einzelvideo ausgeben.
3. Private Belege und Produktionsauszüge in `.local/` halten. Quellenpfad, Hash, Abschnitt oder Timecode für jede zentrale Behauptung dokumentieren. Keine Rohtranskripte ins Website-Git aufnehmen.
4. Im Review Artikelvorschau, tatsächlichen Git-Diff, neue/geänderte Fakten und offene Punkte zeigen. Auch bewusst übersprungene Videos protokollieren.
   Vor der Abgabe einen eigenen Sprachdurchgang machen: Werbeformeln, Redaktions-Metasprache, Wiederholungen und unnötige Absicherungen streichen. Im Review ein kurzes Vorher/Nachher-Beispiel sowie den Beleg für neu verwendete Ich-Aussagen festhalten. Ein bloßer Austausch von Synonymen reicht nicht. Die Stilprüfung ist ein redaktionelles Urteil, kein automatisch berechneter „Menschlichkeitswert“.
5. `npm run check:all` ausführen: Typen, Inhalte, Tests, Veröffentlichungsauswahl bauen und Export prüfen. `npm run pruefen` führt dieselben Prüfungen aus und öffnet anschließend die lokale Veröffentlichungsvorschau für den Nutzer. Fachliche Aussagen, Rechte und rechtliche Angaben bleiben manuell zu prüfen. `npm run review` aktualisiert den Paketbericht, erteilt aber keine Freigabe.
6. Zur fachlichen Freigabe vorlegen. Artikel bleiben `draft`. Keine `editorial/release.json` im echten Checkout anlegen und keine Freigabe im Namen des Nutzers erteilen. Die alternative Freigabe erfolgt erst, wenn der Nutzer den manuellen Pages-Workflow für `main` mit den Bestätigungen für die versionierte Artikelauswahl und Rechtstexte startet. Der Lauf verwendet den Commit beim Start; ein Paket-Hash muss nicht eingegeben werden. Alle Änderungen einschließlich neuer Medien müssen vorher committed und gepusht sein. `content/release-candidate.json` ist ein Vorschlag, keine Freigabe.

Eine spätere Freigabe muss den konkreten Stand betreffen. Der Workflow protokolliert den Commit und berechnet intern einen Paket-Hash für den anschließenden Build. Änderungen benötigen einen neuen manuell bestätigten Lauf. Git schützt Nachvollziehbarkeit; der lokale Freigabemechanismus ist eine operative Sperre, keine kryptographische Identitätsprüfung.
