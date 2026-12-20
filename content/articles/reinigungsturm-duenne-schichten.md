---
id: reinigungsturm-duenne-schichten
slug: reinigungsturm-keine-duennen-schichten
kind: wissen
title: "Reinigungsturm verkleinern: „Keine dünnen Schichten“ in Bambu Studio"
description: "Beim PLA-PETG-Projekt sank die Turm-Schätzung von 6,94 auf 0,32 Gramm. So verändert die experimentelle Einstellung den Aufbau in der Slicer-Vorschau."
answer: "Für zwei Materialwechsel zeigte Bambu Studio 6,94 Gramm Reinigungsturm an. Mit „Keine dünnen Schichten (experimentell)“ blieben in der Vorschau 0,32 Gramm übrig. Gedruckt habe ich diese geänderte Variante noch nicht."
category: mehrfarbdruck-ams
tags: [bambu-studio, reinigungsturm, pla, petg]
videoIds: [I-140]
related: [petg-kontaktschicht]
state: draft
publishedAt: "2026-12-06"
updatedAt: "2026-12-20"
image: /media/reinigungsturm.webp
imageAlt: "Hoher orangefarbener Reinigungsturm mit schwarzer PETG-Schicht oben auf der Druckplatte"
imageCaption: "Der echte Turm aus dem ursprünglichen PLA-PETG-Druck. Die verkleinerte Variante ist bisher nur im Slicer geprüft."
readingMinutes: 3
context:
  - label: Software
    value: Bambu Studio 02.09.01.70, Deutsch
  - label: Vergleich
    value: Zwei Filamentwechsel im PLA-PETG-Projekt
  - label: Grenze
    value: Slicer-Vergleich, kein Testdruck der Änderung
sources:
  - title: "Düsenwissen: Reinigungsturm fast weg"
    url: https://www.youtube.com/watch?v=BLd3NSq-OG8
---

## Viel Turm für zwei Wechsel

Beim Versuch mit PETG als Kontaktschicht unter PLA brauchte ich nur zwei Filamentwechsel, beide weit oben im Modell. Trotzdem wuchs der Reinigungsturm bis auf ungefähr dreißig Millimeter Höhe mit. Laut Slicer steckten allein im Turm **6,94 Gramm** Material.

Das liegt daran, dass er in dieser Ausgangskonfiguration auch auf Schichten ohne Materialwechsel aufgebaut wird. Die eigentliche PETG-Kontaktfläche war dagegen klein.

## Wo ich die Einstellung gefunden habe

In der deutschen Oberfläche von Bambu Studio 02.09.01.70 liegt sie unter **Prozess → Sonstige → Reinigungsturm**. Der vollständige Name lautet **„Keine dünnen Schichten (experimentell)“**.

Fehlt die Option in deiner Liste, schalte in den Einstellungen von Bambu Studio den Entwicklermodus ein: Reiter **Sonstige**, Haken bei **„Entwicklermodus“**. Ein Zuschauer hat die Einstellung erst danach gefunden.

Mit dem Haken wird der Turm in meiner Vorschau nicht mehr auf den Schichten ohne Werkzeugwechsel mitgedruckt. Für den Wechsel fährt die Düse stattdessen zum niedrigeren Turm nach unten. In der Schrägansicht bleibt bei diesem Projekt nur ein flaches Pad stehen.

## Erst die rote Meldung, dann weniger Material

Nach dem Einschalten standen sich Modell und Turm zunächst im Weg. Studio zeigte eine rote Meldung und überlappende Sperrzonen. Ich habe das Teil weiter vom Turm entfernt und die Platte erneut vorbereitet.

Danach standen **0,32 Gramm** in der Spalte für den Turm, statt zuvor 6,94 Gramm. Das sind die Werte des Slicing-Ergebnisses, keine gewogenen Mengen.

Die Zeitangabe braucht etwas Kontext: Im ursprünglichen Vergleich standen 1 Stunde 22 Minuten und 1 Stunde 6 Minuten, im später aufgenommenen Ergebnis 1 Stunde 5 Minuten. Im Video spreche ich von sechzehn Minuten Unterschied. Die Anzeigen sind auf Minuten gerundet; daraus mache ich hier keine sekundengenaue Messung.

## Die Vorschau ersetzt den Druck nicht

Das Ergebnis zeigt, wie stark die Einstellung die Slicer-Schätzung dieses Projekts verändert. Ob die kleinere Variante beim Drucken ebenso gut funktioniert, habe ich noch nicht geprüft. Die Option ist in dieser Studio-Version ausdrücklich als experimentell bezeichnet.

Der ursprüngliche Test mit der PETG-Kontaktschicht ist im verwandten Beitrag beschrieben. Dort geht es um die tatsächlich gedruckte Unterseite und die Reste beim Ablösen.
