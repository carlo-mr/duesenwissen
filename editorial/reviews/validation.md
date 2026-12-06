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

## Impressumsentwurf – 06.12.2026

- Betreibername, Anschrift und E-Mail aus der Nutzernachricht übernommen. Identität des inhaltlich Verantwortlichen ausdrücklich bestätigt; abgeschnittenen Gesetzesverweis als § 18 Abs. 2 MStV ergänzt. Grundlage: [amtlicher Gesetzestext](https://www.gesetze-bayern.de/Content/Document/MStV-18).
- Vorhandener Impressumsentwurf wird lokal angezeigt, auch wenn `legalReady` noch falsch ist. Er bleibt außerhalb der Vorschau verborgen und wird als Entwurf gekennzeichnet. Die Datenschutzerklärung ist weiterhin offen.
- Neun Tests bestanden, einschließlich Vorschau-/Freigabegrenze der Rechtstexte und Erhalt von `mailto:`-Links. Svelte-/TypeScript-Prüfung ohne Fehler oder Warnungen. Alle 13 statischen Vorschauseiten geprüft.
- Lokale Impressumsansicht und Kontaktlink im Browser geprüft. Bei 360 Pixel Breite kein seitlicher Überlauf. Keine E-Mail versendet, kein Upload, kein Deployment und keine Paketfreigabe angelegt.

## Upload-Vorbereitung und mehr Material – 06.12.2026

- Sechs Artikel und sechs Videoeinträge validiert. Zwei neue technische Beiträge zur ersten Freigabeauswahl ergänzt; PETG-Videolink aus sicherer Zuordnung übernommen. Refill als weiterer Entwurf mit eigener Aufnahme, aber ohne behaupteten öffentlichen Einzelvideolink.
- Eigenes Bildmaterial aus den drei Produktionsquellen gesichtet; Herkunft und Ableitungszeitpunkte lokal protokolliert. Keine Produktionsdateien geändert.
- Zehn Tests bestanden. Neue Fälle prüfen die ausdrückliche Paketfreigabe, bestätigte Rechtsprüfung, gültige Artikelauswahl und den Blocker eines unbestätigten Videolinks. YAML des ausschließlich manuellen Pages-Workflows syntaktisch und auf Artifact-Pfad geprüft.
- Kandidatenbuild mit drei Artikeln: zwölf HTML-Seiten auf interne Links, Anker, Ressourcen, JSON-LD und noindex geprüft. Echter Veröffentlichungsbuild in einer isolierten Testkopie: zwölf HTML-Seiten, korrekte Indexierung/Sitemap und Ausschluss der drei übrigen Artikel geprüft. Synthetische Freigabe nur in der Testkopie; im echten Checkout keine release.json angelegt.
- Browser: Kandidaten-Startseite bei 1280 und 360 Pixeln, mobile Datenschutzseite, geladene Bilder und Dark Mode geprüft. Amazon-Zielparameter unverändert; sponsored/nofollow und sichtbarer Werbehinweis im DOM geprüft. Keine externen Shoplinks geöffnet. Screenshot unter .local/reviews/2026-12-06-amazon-integration.jpg.
- GitHub-Account und DNS nur gelesen. Kein Repository angelegt oder verändert, kein Remote gesetzt, kein Push, keine DNS-Änderung und kein Deployment.
