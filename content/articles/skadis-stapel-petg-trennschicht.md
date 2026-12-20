---
id: skadis-stapel-petg-trennschicht
slug: skadis-stapel-petg-trennschicht
kind: wissen
title: "Mehrere Skadis-Bretter in einem Druck: PETG als Trennschicht"
description: "Zwei PLA-Bretter übereinander, dazwischen eine Schicht PETG: So habe ich den Stapel in Bambu Studio gebaut und warum der Haken bei „Schnittstelle Schalen“ entscheidend war."
answer: "Ich habe das Brett kopiert, eine Kopie als 0,24 Millimeter dünne PETG-Schicht angelegt, alles verschmolzen und mit der Montage-Funktion gestapelt. Erst mit „Schnittstelle Schalen“ bekommen die Bretter an der Trennfläche geschlossene Schichten. Bei meinem Testdruck gingen sie mit dem Schaber auseinander."
category: stuetzen
tags: [bambu-studio, pla, petg, p2s]
videoIds: [I-190]
related: [petg-kontaktschicht, reinigungsturm-duenne-schichten]
state: draft
publishedAt: "2026-12-20"
image: /media/skadis-stapel.webp
imageAlt: "Ein grünes PETG-Gitter wird von einem schwarzen gedruckten Lochbrett abgezogen"
imageCaption: "Nach dem Trennen ließ sich die grüne PETG-Schicht vom PLA-Brett abziehen. Modell: „Leicht SKADIS IKEA“ von Gabb.99."
readingMinutes: 4
context:
  - label: Modell
    value: „Leicht SKADIS IKEA“ von Gabb.99 (MakerWorld)
  - label: Material
    value: Jayo High Speed PLA Matt Schwarz, Bambu Lab PETG Basic Grün
  - label: Stand
    value: Zweierstapel gedruckt, 48 Bretter nur hochgerechnet
sources:
  - title: "Düsenwissen: Skadis-Bretter stapeln: PETG als Trennschicht"
    url: https://www.youtube.com/watch?v=ufEmzdalwW0
  - title: "„Leicht SKADIS IKEA“ von Gabb.99 auf MakerWorld"
    url: https://makerworld.com/de/models/58396-light-weight-skadis-ikea
---

## Warum ein Stapel

Skadis ist die Lochwand von IKEA. Für meine Wand wollte ich mehrere Bretter drucken, und zwar die kompatible Variante „Leicht SKADIS IKEA“ von Gabb.99 aus MakerWorld. Ein einzelnes Brett braucht laut Bambu Studio 3 Stunden 59 Minuten. Bei vielen Brettern hieße das: alle vier Stunden zum Drucker, Brett abnehmen, das nächste starten.

Deshalb wollte ich mehrere Bretter übereinander in einem Druck herstellen. Zwischen die PLA-Bretter kommt jeweils eine Schicht PETG, weil PLA und PETG nur schwach aneinander haften. Bevor der Drucker tagelang an einem hohen Stapel arbeitet, habe ich das mit zwei Brettern ausprobiert.

## Den Stapel in Bambu Studio anlegen

Gearbeitet habe ich in Bambu Studio 02.09.01.70 mit dem Profil „0.24mm Standard“. Das Brett habe ich zweimal kopiert. Eine der Kopien wurde zur Trennschicht: Sie bekam Filament 2, also PETG, und wurde in der Höhe auf 0,24 Millimeter skaliert. Das ist bei diesem Profil genau eine Schicht.

Danach habe ich alle drei Teile markiert und per Rechtsklick **„Verschmelzen“** gewählt. Sie sind jetzt ein Objekt mit dem Namen „Zusammenbau“ und stecken zunächst ineinander. Zum Stapeln habe ich die Montage-Funktion im Modus **„Fläche- und Flächenmontage“** genommen. Dort klickt man nacheinander zwei Flächen an, die aufeinanderliegen sollen: zuerst die PETG-Schicht auf Brett eins, dann Brett zwei auf die PETG-Schicht. Bambu Studio legt sie bündig zusammen, von Hand verschieben musste ich nichts.

Beim Slicen zeigt Bambu Studio dazu die Meldung „PLA- und PETG-Filamente wurden im Gemisch erkannt. Passen Sie die Parameter gemäß Wiki an, um die Druckqualität sicherzustellen.“

## Der wichtigste Haken: „Schnittstelle Schalen“

Nach dem Verschmelzen ist der Stapel für den Slicer ein einziges Teil. Innen druckt er deshalb nur Füllung, auch an den Stellen, an denen PLA auf PETG trifft. Nach dem Trennen hätte jedes Brett eine offene Gitterseite: das untere oben, das obere unten.

Abhilfe schafft die Einstellung **„Schnittstelle Schalen“**. Ich habe sie global im Reiter **Stärke** unter **Obere/Untere Schichten** eingeschaltet. Danach druckt Bambu Studio an jeder Materialgrenze geschlossene Schichten: Das untere Brett bekommt einen Deckel, das obere einen Boden.

## Eine Falle beim Verschmelzen

Beim ersten Anlauf hatte die PETG-Kopie vor dem Verschmelzen eine Fülldichte von 100 Prozent als Einstellung am Objekt bekommen. Nach dem Verschmelzen galt diese Einstellung für den ganzen Zusammenbau, also auch für beide PLA-Bretter. Die Füllung habe ich danach je Teil festgelegt: 15 Prozent Gyroid für die Bretter, 100 Prozent geradlinig nur für die PETG-Schicht.

| Slicer-Schätzung | Gesamtzeit | PLA | PETG |
|---|---|---|---|
| Ein Brett | 3 h 59 min | 105,36 g | – |
| Zwei Bretter, 100 % Füllung am ganzen Objekt | 9 h 4 min | 290,51 g | 7,48 g |
| Zwei Bretter, Füllung je Teil, „Schnittstelle Schalen“ an | 7 h 49 min | 212,95 g | 7,51 g |

Mit korrigierter Füllung liegt der Stapel also etwa bei der Zeit zweier einzelner Bretter. Gespart wird vor allem der Gang zum Drucker dazwischen. Der Slicer zählt für den Stapel zwei Filamentwechsel.

## Der Testdruck

Gedruckt habe ich den Zweierstapel am 14. Dezember 2026 auf dem P2S, mit Jayo High Speed PLA Matt in Schwarz und Bambu Lab PETG Basic in Grün. Beim Biegen der Druckplatte sprang der Stapel ab. Mit dem Schaber in der Fuge gingen die beiden Bretter auseinander. Die grüne PETG-Schicht blieb an einem Brett hängen und ließ sich als Netz abziehen. Sichtbar gebrochen ist dabei nichts, und die Fläche an der Trennstelle war geschlossen.

Das gilt für diesen einen Testdruck. Einen Dauertest oder einen Vergleich mit anderen Materialpaaren habe ich nicht gemacht.

## 48 Bretter: bisher nur gerechnet

Von der Höhe her würden 48 Bretter in meinen P2S passen. Hochgerechnet aus dem Zweierstapel, also 24-mal 7 Stunden 49 Minuten, wären das gut 187 Stunden und damit knapp acht Tage am Stück. Diesen hohen Stapel habe ich bisher weder in Bambu Studio berechnet noch gedruckt.
