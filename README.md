# Düsenwissen – Website und GitHub Pages

SvelteKit, TypeScript und statisches HTML. Zieladresse: **https://duesenwissen.de**. Quellcode, Markdown und Konfiguration kommen ins GitHub-Repository; GitHub Actions baut und veröffentlicht ausschließlich `build/`. Es gibt keinen Node-Server im öffentlichen Betrieb.

## Lokal ansehen

Im Website-Ordner mit Node aus `.nvmrc`:

```sh
nvm use
npm ci
npm run dev
```

Das zeigt alle sechs Artikelentwürfe. Der Dark Mode bietet Automatisch/Hell/Dunkel und merkt sich die Auswahl nur im Browser. Keine Klickmessung, keine eingebundenen Videos, Produktbilder, externen Schriften oder Analyse-Skripte.

Die für den ersten Start ausgewählten drei Beiträge stehen in `content/release-candidate.json`:

- AMS-Spulenwechsel und Filament-Backup
- PETG als Kontaktschicht unter PLA
- Reinigungsturm: „Keine dünnen Schichten“ (Slicer-Vergleich, kein Testdruck der Änderung)

Den ausgewählten Stand vor Veröffentlichung prüfen:

```sh
npm run build:candidate
npm run verify:candidate
npm run preview:candidate -- --port 4174
npm run review
```

Der Prüfbuild liegt unter `.candidate/site/`, enthält nur die Auswahl und ist mit `noindex` gekennzeichnet. Die vollständige Entwurfsvorschau entsteht mit `npm run build:preview` unter `.preview/site/`. Beide Ordner sind für lokale Prüfung bestimmt. Der normale Veröffentlichungsbuild `npm run build` bleibt ohne passende manuelle Paketfreigabe gesperrt.

## Upload in dein leeres Repository

Nur dieses Website-Projekt hochladen, nicht den übergeordneten Produktionsordner. Es wurde kein Remote eingerichtet und nichts hochgeladen.

Mit dem bestehenden lokalen Git-Repository (Repository-URL ersetzen):

```sh
cd /Users/carlo/3D/Bambu/shorts/website
git remote add origin https://github.com/carlo-mr/DEIN-REPOSITORY.git
git push -u origin main
```

Falls `origin` bereits existiert, zuerst `git remote -v` ansehen und die vorhandene richtige Adresse verwenden. Kein Force-Push nötig.

Alternativ das bereitgestellte Quellcode-ZIP entpacken und dessen Inhalt direkt ins Repository-Root übernehmen. Auch versteckte Dateien und der Ordner `.github/workflows/` gehören dazu. Das ZIP selbst nicht als einzelne Datei ins Repository hochladen. `.gitignore` hält `.local/`, Abhängigkeiten, Prüfbuilds und die lokale Freigabedatei aus Git heraus.

Mit GitHub Free muss das Pages-Repository öffentlich sein; private Pages-Repositories benötigen einen passenden bezahlten Plan. [GitHub-Dokumentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

## Pages einrichten und bewusst veröffentlichen

1. Im Repository unter **Settings → Pages → Build and deployment → Source** `GitHub Actions` auswählen.
2. Unter **Custom domain** `duesenwissen.de` eintragen. Das Projekt verwendet URLs ab `/` und diese kanonische Domain. Die reine Projektadresse `carlo-mr.github.io/REPOSITORY/` ist deshalb nicht die vorgesehene Liveadresse.
3. Domain im GitHub-Profil unter **Settings → Pages → Add a domain** verifizieren. Den dort erzeugten TXT-Wert beim Domainanbieter eintragen und die Verifizierung abschließen. Der Wert wird von GitHub erzeugt, nicht aus diesem Projekt übernommen.
4. Erst nach Zuordnung der Domain in GitHub die unten stehenden Web-DNS-Einträge setzen.
5. Lokal Artikel, Impressum, Datenschutz und Affiliate-Kennzeichnung prüfen. Der aktuelle **Paket-Hash** steht in `RELEASE-HASH.txt`; bei unverändertem Upload kannst du ihn dort kopieren. Nach Änderungen `npm run review` ausführen und den neu ausgegebenen Hash verwenden. Die Hash-Datei wird dabei aktualisiert; sie ist selbst keine Freigabe.
6. Auf GitHub **Actions → Website veröffentlichen → Run workflow**, Branch `main`: Hash einfügen, fachliche Prüfung der ausgewählten Artikel und Prüfung der Rechtstexte ausdrücklich bestätigen. Dann den Workflow starten.
7. Nach erfolgreicher Ausführung Domain und direkte Artikelaufrufe prüfen und unter Pages **Enforce HTTPS** aktivieren, sobald GitHub das Zertifikat bereitgestellt hat.

**Ein Push allein löst keine Veröffentlichung aus.** Der Workflow wird nur manuell gestartet. Er prüft Node-/TypeScript-Code, Inhalte, Tests und den bestätigten Hash, erfasst die Freigabe mit dem GitHub-Akteur und veröffentlicht nur die ausgewählten Artikel. Eine fehlende Bestätigung oder ein veralteter Hash stoppt den Build. Die Freigabedatei entsteht erst im ausdrücklich gestarteten Workflow und wird nicht eingecheckt. Dies ist ein nachvollziehbarer Prozessschutz, keine rechtliche Prüfung durch Software.

Der Workflow braucht keine zusätzlichen Secrets. Er verwendet den vom Repository bereitgestellten `GITHUB_TOKEN` mit Leserechten im Build und Pages-/OIDC-Rechten im Deployment.

## DNS für duesenwissen.de

Die öffentlichen Nameserver liegen derzeit unter `ui-dns.*`; die Domain zeigt beim Vorbereitungsstand noch auf `217.160.0.103`. Verwalte die folgenden Einträge beim zuständigen Domainanbieter. Bestehende Mail-Einträge (MX, SPF, DKIM und andere TXT-Einträge) bleiben erhalten.

| Name | Typ | Ziel |
|---|---|---|
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `carlo-mr.github.io` |

Die bisherige Web-A-Zuordnung wird dabei ersetzt. Falls IPv6 bereits konfiguriert ist, müssen auch die AAAA-Einträge zum gewählten Webhost passen; GitHubs aktuelle IPv6-Ziele stehen in der verlinkten Dokumentation. Für den GitHub-Verifizierungs-TXT den im Konto angezeigten Namen und Wert übernehmen.

[GitHub: Domain konfigurieren](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Domain verifizieren](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)

## Inhaltliche und rechtliche Prüfung

- `content/legal/impressum.md`: Angaben des Nutzers vom 06.12.2026, einschließlich ausdrücklich bestätigtem Verantwortlichen nach § 18 Abs. 2 MStV. Zusätzliche Register-/USt-ID-/Wirtschafts-ID-Angaben nur ergänzen, sofern sie für den Betreiber vorhanden bzw. einschlägig sind; es wurden keine erfunden.
- `content/legal/datenschutz.md`: vorbereiteter Text für die tatsächlich eingesetzten Funktionen und GitHub Pages. Keine erfundene feste Hosting-Löschfrist und kein behaupteter Vertragsabschluss zur Auftragsverarbeitung. Der konkrete Hosting-/Account-Vertragsstand und der Text bleiben vor der manuellen Bestätigung vom Betreiber zu prüfen.
- Amazon-Liste: vollständiger Nutzerlink mit Partnerkennung, als Werbung und `rel="sponsored nofollow"` gekennzeichnet, Partnerhinweis im Footer und auf der Über-Seite. Die Domain muss auch in den verwendeten Amazon-Partner-/Influencer-Einstellungen als eigener Auftritt berücksichtigt werden. Zielinhalt und Zuordnung der Partnerkennung bitte im eigenen Amazon-Konto prüfen; die Liste ließ sich durch das Recherchewerkzeug nicht auslesen.
- `editorial/reviews/launch-2026-12-06.md`: Quellen, Auswahl und offene Punkte zu den sechs Texten. Der Refill-Entwurf hat noch keinen bestätigten Einzelvideolink. Otter und Lithophane bleiben wegen offener Bild-/Modellnachweise außerhalb der ersten Veröffentlichungsauswahl.

Alle Texte bleiben im Quellcode `draft`, solange keine individuelle redaktionelle Statusfreigabe erfolgt. Alternativ bestätigt der Nutzer im manuellen Workflow genau die versionierte Auswahl aus `content/release-candidate.json` für das durch den Hash bestimmte Paket. Andere Entwürfe erscheinen nicht im öffentlichen HTML und nicht in der Sitemap.

## Prüfungen und Redaktion

```sh
npm run check
npm run content:check
npm test
npm run test:release
```

`test:release` baut in einer isolierten Kopie unter `.local/` mit einer ausdrücklich synthetischen Testfreigabe. Es verifiziert den echten Veröffentlichungsbuild und den Ausschluss nicht ausgewählter Artikel, erteilt aber keine Freigabe im echten Checkout und lädt nichts hoch.

Website-Rolle: `editorial/agent.md`, Stimme: `editorial/stil.md`. `npm run intake -- I-029` liest Produktionsquellen ausschließlich lokal; Berichte und Auszüge bleiben in `.local/`. Im Git liegen nur Quell-Dateinamen und Hashes, keine Rohtranskripte. URLs und vorhandene Abschnittsanker werden bei Änderungen erhalten.

Der ursprüngliche HTML-Auftritt liegt weiterhin unter `_archiv/2026-11-26-html/` und in der Git-Historie. Produktionsdateien werden nicht geändert.
