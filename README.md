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
npm run check
npm run content:check
npm test
npm run build:candidate
npm run verify:candidate
npm run preview:candidate
```

Die Veröffentlichungsauswahl steht in `content/release-candidate.json`. Nach Prüfung der Vorschau mit `npm run review` den Paket-Hash erzeugen und die Änderungen pushen.

Anschließend unter **Actions → Website veröffentlichen → Run workflow** den Hash aus `RELEASE-HASH.txt` eintragen und die fachliche sowie rechtliche Prüfung bestätigen. Ein Push allein veröffentlicht nichts.
