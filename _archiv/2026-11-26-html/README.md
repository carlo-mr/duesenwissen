# Düsenwissen-Website (statisch)

Reines HTML und CSS, ohne PHP, ohne Cookies, ohne externe Schriften oder Skripte. Zum Hochladen bei einem beliebigen Webspace oder bei GitHub Pages/Netlify den Ordner `website/` als Ganzes verwenden.

Dateien: `index.html` (Start), `impressum.html`, `datenschutz.html`, `style.css`, `assets/` (Logo, Favicon, Vorschaubild des Langform).

## Vor der Veröffentlichung (Nutzer)
1. **Platzhalter ausfüllen** (orange gestrichelt markiert) in `impressum.html` und `datenschutz.html`: Name, Anschrift, E-Mail, Telefon, Hoster, Speicherdauer, Aufsichtsbehörde, Datum. Danach das Wort `platz` aus den Spans löschen oder die Markierung stehen lassen, bis alles stimmt (Suche nach `class="platz"`).
2. **Rechtlich prüfen lassen.** Impressum und Datenschutz sind Entwürfe nach gängigem Muster, keine Rechtsberatung. Gegenlesen mit einem Generator (z. B. e-recht24) oder einer Beratung.
3. Hosting-Anbieter wählen und im Datenschutz eintragen (Auftragsverarbeitung).
4. Optional: eigene Domain, dann Instagram-Bio und YouTube-Kanalinfo auf `…/impressum.html` verlinken.

Neues Video auf der Startseite: Block „Neuestes Video“ in `index.html` ändern (Titel, Text, Link) und `assets/lampe-vorschau.jpg` ersetzen.
