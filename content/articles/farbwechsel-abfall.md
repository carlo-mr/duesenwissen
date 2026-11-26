---
id: farbwechsel-abfall
slug: farbwechsel-abfall-kopien
kind: wissen
title: "Zwölf Otter. Gleicher Abfall. Wie geht das?"
description: "Ein und zwölf gleiche Teile im Slicer: Warum sich beim Mehrfarbdruck der Farbwechsel-Abfall auf mehr Teile verteilen kann."
answer: "Im dokumentierten Vergleich blieb die geschätzte Abfallmenge bei rund 63 Gramm – mit einem Otter genauso wie mit zwölf. Bei zwölf gleichen Teilen verteilte sie sich auf mehr Exemplare."
category: mehrfarbdruck-ams
tags: [ams, farbwechsel, bambu-studio, p2s]
videoIds: [I-029]
related: [petg-kontaktschicht]
state: draft
image: /media/otter.webp
imageAlt: "Mehrfarbig gedruckte Otter und Reinigungsturm auf der Druckplatte"
imageCaption: "Ein Bild aus dem eigenen Otter-Zeitraffer. Die Zahlen im Vergleich unten stammen aus dem Slicer."
readingMinutes: 4
context:
  - label: Drucker
    value: Bambu Lab P2S, 0,4-mm-Düse
  - label: Software
    value: Bambu Studio 02.09.01.70
  - label: Profil
    value: 0.20mm Standard
sources:
  - title: "Düsenwissen: 12 Otter, gleicher Müll"
    url: https://www.youtube.com/watch?v=SxyMdAusQ0M
  - title: "Bambu Lab Wiki: Reinigungsturm"
    url: https://wiki.bambulab.com/de/software/bambu-studio/parameter/prime-tower
  - title: "Frankie the Flexi Otter von jeremy_hodge"
    url: https://makerworld.com/de/models/2338048-frankie-the-flexi-otter
---

## Ein kleiner Otter, ein großer Rest

Ein Otter braucht im dokumentierten Projekt rund 11 Gramm Material. Daneben stehen in der Slicer-Vorschau gut 63 Gramm für Spülen und Reinigungsturm. Der Rest ist damit deutlich schwerer als das eigentliche Modell.

Der P2S arbeitet mit einer Düse. Beim Wechsel zwischen den Farben wird Material ausgespült. Zusätzlich entsteht der Reinigungsturm neben dem Modell. Spülen und Turm sind getrennte Posten – im Vergleich unten werden beide zusammen als Abfall betrachtet.

## Ein Teil gegen zwölf gleiche Teile

Für den Vergleich wurden ein und zwölf identische Otter mit gleichen Einstellungen geslicet. Die Projekte verwenden das Profil **0.20mm Standard**, einen Spülfaktor von **1** und einen Turm mit **35 Millimetern** Breite.

| Slicer-Schätzung | Ein Otter | Zwölf Otter |
| --- | --- | --- |
| Modellmaterial insgesamt | 11,34 g | 136,13 g |
| Ausgespültes Material | 50,73 g | 50,73 g |
| Reinigungsturm | 12,39 g | 12,39 g |
| Spülen und Turm zusammen | 63,12 g | 63,12 g |
| Filamentwechsel | 146 | 146 |
| Geschätzte Druckzeit | 4 h 39 min | 10 h 4 min |

**Das sind Schätzungen von Bambu Studio.** Sie sind keine gewogenen Materialmengen und keine gemessenen Druckzeiten.

## Warum der Abfall pro Teil sinkt

In diesen beiden Projekten bleibt die Zahl der Filamentwechsel gleich. Die zwölf identischen Otter teilen sich die Farbwechsel auf derselben Platte. Deshalb fällt die geschätzte Abfallmenge hier nicht zwölfmal an.

Rechnet man die 63,12 Gramm durch zwölf, ergibt das **5,26 Gramm Abfall je Otter**. Die gesamte Platte verursacht weiterhin rund 63 Gramm. Es wird mehr Modellmaterial gedruckt; der Abfall verteilt sich auf mehr nutzbare Teile.

Auch die Zeit lässt sich so verteilen: Aus 10 Stunden und 4 Minuten für zwölf Otter werden rechnerisch ungefähr 50 Minuten je Exemplar. Das ist eine Verteilung der geschätzten Gesamtdauer, kein kürzerer Einzeldruck.

## Wann dieser Vergleich hilfreich ist

Der Ansatz passt zu einem konkreten Bedarf an mehreren gleichen Teilen mit denselben Farben. Ein einzelnes Teil zwölfmal zu drucken, obwohl man nur eines braucht, macht aus zusätzlichem Materialverbrauch keine Ersparnis.

Für ein anderes Modell oder andere Einstellungen kann die Rechnung anders aussehen. Entscheidend ist deshalb der Vergleich der eigenen Projekte: einmal mit der tatsächlich benötigten Stückzahl und einmal mit einer sinnvollen gemeinsamen Platte.

## Was dieser Versuch nicht zeigt

Der Vergleich ist keine allgemeine Zusage für jedes Mehrfarbmodell. Er untersucht weder verschiedene Spülfaktoren noch Spülen in die Füllung. Auch Drucker mit mehreren Düsen oder Werkzeugwechsler wurden hier nicht getestet.

Das Modell heißt **Frankie the Flexi Otter** und stammt von **jeremy_hodge**. Die Modelldateien werden hier nicht weitergegeben. Die Originalseite ist unten bei den Quellen verlinkt.
