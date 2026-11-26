# Düsenwissen – lokaler Website-MVP

SvelteKit 3, Svelte 5, TypeScript und statische Ausgabe. Ziel: `duesenwissen.de` auf GitHub Pages. Aktuell ausschließlich lokal: kein Remote, kein Deployment, kein DNS-Eingriff und keine Klickmessung.

## Start

Node 22.17 oder neuer; bei vorhandenem nvm zunächst `nvm use` im Website-Ordner. Es gibt auf diesem Rechner auch eine alte Node-Installation, die für dieses Projekt ungeeignet ist.

```sh
npm ci
npm run dev
```

Die ausgegebene lokale Adresse öffnen. Die Vorschau zeigt die drei Artikelentwürfe. Navigation, Artikel und Social-Links funktionieren ohne clientseitiges JavaScript. Lokale Bilder; keine externen Schriften, Embeds oder Tracking-Anfragen.

Die Darstellung folgt zunächst der Systemeinstellung. Im Kopfbereich lassen sich „Automatisch“, „Hell“ und „Dunkel“ wählen. Ein kleines lokales Skript speichert ausschließlich diese Auswahl im Browser und setzt sie vor der ersten Darstellung um. Ohne JavaScript bleibt die automatische Anpassung per CSS erhalten; der manuelle Schalter wird ausgeblendet. Auch die statische Fehlerseite verwendet das gewählte Farbschema.

```sh
npm run check
npm run content:check
npm test
npm run build:preview
npm run verify:export
npm run preview
```

`build:preview` schreibt nach `.preview/site/`, kennzeichnet die Vorschau mit `noindex` und einer sichtbaren Vorschauleiste. Sitemap ist leer, robots sperrt Crawler. Dies ist kein Zugriffsschutz; diese Ausgabe nicht hochladen.

## Inhalte und Website-Agent

- `content/articles/`: Markdown mit validiertem Frontmatter; alle Piloten zunächst `draft`.
- `content/videos.json`: Produktions-ID, bestätigtes öffentliches Video oder noch fehlender Link.
- `content/taxonomy.json`: Kategorien. Tags sind keine zusätzlichen indexierbaren Archive.
- `static/media/`: ausschließlich gesichtete Webableitungen; Originale bleiben in der Produktion.
- `editorial/agent.md`: direkt in Codex lesbare Website-Rolle.
- `editorial/stil.md`: Schreibregeln und konkrete Vorher-/Nachher-Beispiele aus dem ersten Website-Entwurf; die Produktionsregeln zur Nutzerstimme bleiben die Referenz.
- `editorial/reviews/pilot.md`: Belege und offene Freigabepunkte.
- `editorial/reviews/stil-und-layout.md`: überarbeitete Gestaltungsrichtung und sprachliche Prüfung der drei Piloten.

```sh
npm run intake -- I-029
npm run review
```

Intake liest Produktionsdateien, durchsucht vorhandene Artikel und speichert einen privaten Vorschlag unter `.local/`. Es generiert oder veröffentlicht keine Texte. Die inhaltliche Entscheidung neu/aktualisieren/überspringen trifft die Codex-Rolle nach Prüfung. Wiederholung bei unveränderten Quellen schreibt den Bericht nicht neu. Private Berichte/Transkripte werden nicht versioniert und nicht ausgeliefert. Nur Quell-Dateinamen und Hashes stehen zur Versionierung in `editorial/source-snapshots.json`; keine Auszüge oder privaten Produktionspfade.

## Veröffentlichung ist gesperrt

`npm run build` ist ausschließlich für ein vom Nutzer freigegebenes Paket bestimmt und bricht im aktuellen Stand absichtlich ab. Nötig sind mindestens ein freigegebener Artikel, seine belegte öffentliche Video-URL, gültige Rechtstexte in `content/legal/`, `legalReady: true` und eine passende Paketfreigabe in der ignorierten Datei `editorial/release.json`. Der Website-Agent legt diese Freigabe nicht selbst an.

Ein späterer Freigabenachweis enthält `packageHash`, `approvedBy`, `approvedAt` und `publicationRequested: true`. Der aktuelle Hash steht nach `npm run review` in `.local/reviews/current.json`. Inhalt, öffentliche Assets, Konfiguration, Templates und Lockfile sind an den Hash gebunden. Ein Build ist noch kein Upload. Die Sperre ist Prozessschutz, keine Identitätsauthentifizierung.

Die bisherigen Rechtstexte hatten Platzhalter und wurden nicht als gültige Angaben übernommen. Die Routen `/impressum.html` und `/datenschutz.html` bleiben reserviert und zeigen lokal den offenen Stand.

## Git und Bestandsschutz

Nur dieser Website-Ordner ist ein Git-Repository. Der ursprüngliche HTML-Auftritt ist im ersten Commit und zusätzlich unter `_archiv/2026-11-26-html/` erhalten. `.local/`, Builds, Abhängigkeiten und private Freigabedaten sind ignoriert. Keine Produktionsdateien werden geändert.

Vor einem späteren Push den freigegebenen öffentlichen Dateiumfang prüfen. Vor Pages-Deployment Domain und HTTPS konfigurieren, Basispfad testen und den gültigen Live-Rechtsstand übernehmen. Direkte Artikelaufrufe werden als echte statische HTML-Seiten erzeugt; `404.html` ist eine echte Fehlerseite, kein SPA-Fallback.
