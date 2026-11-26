# Technische Prüfung – lokaler MVP

Stand 26.11.2026, nach der Sprach- und Layoutüberarbeitung. Keine fachliche Freigabe und kein Deployment.

- Svelte-/TypeScript-Prüfung: keine Fehler oder Warnungen.
- Acht Tests bestanden: gültige Quellenreferenzen, Entfernung unsicherer HTML-/Tracking-Inhalte, stabile Anker, doppelte URLs, ungültige Querverweise, ausschließlich YAML-Frontmatter, Freigabesperre und Entwertung alter Paketfreigaben.
- Vollständiger statischer Vorschau-Build nach `.preview/site/` erfolgreich.
- 13 erzeugte HTML-Seiten auf interne Links, Anker, lokale Ressourcen, gültiges JSON-LD, `noindex` und Ausschluss privater Ordner geprüft.
- Überarbeitete Startseite im Browser bei 360 und 1280 Pixel Breite angesehen; bei 360 Pixel kein horizontaler Seitenüberlauf. Otter-Tabelle mit 14 Pixel Schriftgröße innerhalb der 320 Pixel Lesefläche; Inhaltsanker tatsächlich angeklickt. PETG-Artikel am Desktop geprüft. Screenshots unter `.local/reviews/` gesichert.
- Dark Mode ergänzt: Auswahl Automatisch/Hell/Dunkel im Kopfbereich. Helle und dunkle Auswahl nach Neuladen erhalten; dunkle Auswahl bei Navigation vom Impressum zur Startseite und zum Artikel erhalten. Automatik stimmt mit der ausgelesenen Systemeinstellung überein. Startseite bei 360 und 1280 Pixeln, mobile Tabelle und statische Fehlerseite im dunklen Schema geprüft. Ohne clientseitiges Framework; Einstellung ausschließlich im lokalen Browserspeicher. Speicherung kann gesperrt sein, ohne die Darstellung zu unterbrechen.
- Bilder aus vorhandenen eigenen Aufnahmen gesichtet. Das PETG-Bild zeigt Teil B vor dem Entfernen der Stütze und wird entsprechend beschrieben.
- Wiederholtes Intake unveränderter Quellen erzeugt keine neuen Artikel und schreibt den privaten Bericht nicht neu. Teaser als `skip`, Short 80 als noch blockierter Updatekandidat erfasst.
- `npm run build` scheitert erwartungsgemäß ohne Artikel-/Paketfreigabe und gültige Rechtstexte.
- Keine Klickmessung, keine Tracking-Anfragen, kein Remote-Repository, keine DNS-Änderung und kein Upload.

Nicht nachgewiesen: fachliche Endabnahme, umfassende Barrierefreiheitsprüfung mit Screenreader, reale Core-Web-Vitals, Live-Suchmaschinenindexierung, produktives GitHub-Pages-Deployment und abgeschlossene Webbildrechte. Diese Punkte werden durch den lokalen technischen Test nicht ersetzt.
