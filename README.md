# Düsenwissen

Quellcode für [duesenwissen.de](https://duesenwissen.de) – Wissen und praktische Erfahrungen rund um den 3D-Druck, passend zu den Düsenwissen-Videos.

Die Website nutzt SvelteKit, TypeScript und Markdown. GitHub Pages liefert die statisch erzeugten Seiten aus.

## Lokal starten

Node.js gemäß `.nvmrc` verwenden:

```sh
nvm use
npm ci
npm run dev
```

Die lokale Vorschau zeigt auch Artikelentwürfe.

## Prüfen und veröffentlichen

```sh
npm run pruefen
```

Der Befehl prüft Typen, Inhalte, Tests und den statischen Export. Bei Erfolg öffnet er die Veröffentlichungsvorschau im Browser. Dort Artikel, Rechtstexte und Darstellung prüfen; mit `Strg+C` den Vorschauserver beenden. Nur die technischen Prüfungen: `npm run check:all`. Sie laufen auch automatisch bei jedem Push nach `main` und bei Pull Requests auf GitHub.

Die Veröffentlichungsauswahl steht in `content/release-candidate.json`. Nach Prüfung der Vorschau alle zugehörigen Änderungen einschließlich neuer Bilder committen und nach `main` pushen.

Anschließend unter **Actions → Website veröffentlichen → Run workflow** den Branch `main` auswählen und die fachliche sowie rechtliche Prüfung bestätigen. Veröffentlicht wird der Stand beim Start dieses Laufs. Eine Hash-Eingabe ist nicht erforderlich. Ein Push allein veröffentlicht nichts.
