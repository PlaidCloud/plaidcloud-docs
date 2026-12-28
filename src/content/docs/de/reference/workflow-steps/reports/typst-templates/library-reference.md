---
title: The Report Library
description: Referenz der Typst-Bibliothek /plaid/v1, die Berichtsvorlagen importieren – Daten und Design, Zahlen- und Datumsformatierung, Seitenelemente, keep-table, qr, barcode und Diagramme.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Jede Vorlage beginnt mit dem Import der Bibliothek, die PlaidCloud mit dem Renderer ausliefert. Sie wird nicht abgerufen und kann im Berichts-Repository weder bearbeitet noch ersetzt werden.

```typ
#import "/plaid/v1/lib.typ": *
```

Wo ein Parameter unten einen Standardwert hat, wird dieser angezeigt. Ein Datenwert, den eine Funktion nicht verwenden kann, lässt das Dokument nicht scheitern: Die Funktion zeigt ihn wie angegeben an oder zeichnet ein leeres Feld, und der Renderer listet eine Warnung auf. Ein unbekanntes `ec` oder `kind` bricht das Rendern ab. [Fonts, Limits and Warnings](/de/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#warnungen) listet die Meldungen auf.

## Daten, Dateien und Design

| Name | Was es ist |
|---|---|
| `data` | Das Dictionary, das der Schritt übergibt. Siehe [What a Template Receives](/de/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Die Pfade im Berichts-Repository, die der Renderer bisher abgelegt hat, sodass eine Vorlage auf eine Datei prüfen kann, statt an einer fehlenden zu scheitern. |
| `theme` | Das [Design des Workspace](/de/reference/workflow-steps/reports/typst-templates/workspace-theme/) über seinen Standardwerten. |
| `themed` | Verwendung als `#show: themed`: Seitengröße, Ränder, Kopfzeile, Fußzeile und Schriftarten aus dem Design. |
| `img(path, missing: none, ..args)` | `image`, das sich abschwächt. `path` gilt ab dem Stammverzeichnis des Repositorys. Fehlt die Datei, zeichnet es `missing` und gibt eine Warnung aus; `none` oder ein leerer Pfad zeichnet `missing` ohne Warnung. `args` gehen an `image`. |

## Formatierung

Ein Wert, der nicht eindeutig eine Zahl oder ein echtes Datum ist, wird wie angegeben angezeigt, und das Rendering warnt mit *not a number or date, shown as given*. Die Arithmetik ist dezimal, sodass `2.675` auf zwei Stellen `2.68` ergibt: Halbe werden von null weg gerundet.

| Funktion | Ergebnis |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` für `1234.567` mit `decimals: 2`. `negative: "parens"` schreibt `(1,234)`. Ein `none` oder leeres `x` ergibt `empty`. Liest Zahlen und numerischen Text, einschließlich `1,234.50`, `(12.5)` und `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` mit einer Währung: Ein einstelliges Symbol wie `$`, `£`, `€` oder `¥` oder `US$` oder `R$` steht davor (`-$12.00`); ein Code wie `EUR` steht dahinter, nach einem geschützten Leerzeichen. Übernimmt die anderen Parameter von `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` als `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` als `3 December 2026`. `x` ist Text im Format `YYYY-MM-DD`, auf Wunsch mit einer Uhrzeit dahinter, und muss ein echtes Kalenderdatum sein. `format` ist ein [Typst-Datumsformat](https://typst.app/docs/reference/foundations/datetime/). |

## Seitenelemente

| Funktion | Ergebnis |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, für eine Fußzeile. |
| `page-number()` | Die Seitenzahl. |
| `three-slot(lead: none, mid: none, trail: none)` | Eine Reihe aus drei Feldern für eine Kopf- oder Fußzeile: links, Mitte und rechts, wobei links und rechts die Breite teilen und die Mitte nimmt, was sie braucht. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tabellen, die zusammenbleiben

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` zeichnet eine Tabelle, deren letzte `keep` Textzeilen und deren `footer`-Zeilen sich an einem Seitenumbruch nie trennen, sodass eine Summe nie allein am Seitenanfang steht. Die Kopfzeile wird auf jeder Seite wiederholt.

- `rows` ist ein Array von Zeilen-Arrays. `header` und `footer` sind Arrays von Zellen; eine Zelle der Fußzeile kann `table.cell(colspan: 2, ..)` sein.
- `keep: 0` oder `none` hält nichts zusammen. Sind die zusammengehaltenen Zeilen höher als eine Seite abzüglich der Kopfzeile, laufen sie wie bei einer gewöhnlichen Tabelle über mehrere Seiten.
- `style` nimmt die Argumente von Typst-[`table`](https://typst.app/docs/reference/model/table/) entgegen, etwa `align`, `inset` und `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Texthilfen

Die Starter verwenden diese. `break-long-words`, `break-long-word`, `ellipsized` und `key-value-grid` messen Text, rufen Sie sie also dort auf, wo Typst Kontext hat, etwa innerhalb von `layout(size => ..)`. Die übrigen funktionieren überall.

| Funktion | Ergebnis |
|---|---|
| `break-long-words(s, room, look: text)` | `s`, wobei jedes Wort, das breiter als `room` ist, innerhalb des Worts umbrochen wird, sodass eine lange ID oder E-Mail-Adresse keine Spalte von der Seite schieben kann. `look` zeichnet ein Stück so, wie es angezeigt wird, etwa `strong`. Alles, was kein Text ist, kommt als Inhalt zurück. |
| `break-long-word(word, room, look: text)` | Dasselbe für ein Wort. |
| `ellipsized(s, room, look: text)` | `s`, auf eine Zeile von `room` mit einer Ellipse gekürzt, oder vollständig, wenn es passt. |
| `sentence-case(key)` | `unit_price` als *Unit price*, für eine Spaltenbezeichnung. |
| `table-rows(v)` | Die Zeilen einer Tabellenquelle, die eine Tabellenzeile bilden können; ein leeres Array für alles andere. |
| `is-numeric(v)`, `formatted(v)` | Ob `v` eine Zahl ist; eine gruppierte Zahl, ohne Dezimalstellen für eine Ganzzahl und mit zwei für eine Gleitkommazahl (auch `5.0`), alles andere wie angegeben. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, ein Array von `(key, value)`-Paaren, als Raster aus Bezeichnungen und fetten Werten über `width`. |
| `bold(t)` | Fetter Text. |

## QR-Codes

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` zeichnet einen quadratischen QR-Code. `size` ist das ganze Feld, mit seiner Ruhezone von vier Modulen, wenn `quiet` aktiviert ist. `ec` ist die Fehlerkorrektur, `"L"`, `"M"`, `"Q"` oder `"H"`. Text wird als UTF-8 codiert und eine Zahl als ihre Ziffern. Ein `ec`, das keiner der vier Werte ist, bricht das Rendern ab. Ein Code fasst höchstens 2.953 Bytes bei **L**, 2.331 bei **M**, 1.663 bei **Q** und 1.273 bei **H**; darüber oder ohne Daten zeichnet `qr` ein leeres Feld und warnt.

## Barcodes

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` zeichnet einen 1D- oder 2D-Barcode. `width` und `height` sind das ganze Feld, Ruhezone und Beschriftung eingeschlossen. Bei einer 1D-Art füllen die Balken die Höhe des Feldes, und `hrt` fügt den Text darunter in einer Festbreitenschrift mit `hrt-size` hinzu; eine 2D-Art behält ihre Form innerhalb des Feldes.

| `kind` | Nimmt |
|---|---|
| `code128` | Bis zu 101 druckbare ASCII-Zeichen oder 40 Bytes, wenn andere vorhanden sind. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: jeder Anwendungsbezeichner in Klammern, mit der Länge, die er erlaubt. |
| `code39` | Bis zu 86 aus `0-9`, `A-Z`, `a-z`, Leerzeichen und `. $ / + % -`. |
| `ean13` | 12 oder 13 Ziffern. 12 Ziffern erhalten ihre Prüfziffer; eine falsche dreizehnte Ziffer wird abgelehnt. |
| `upca` | 11 oder 12 Ziffern, auf dieselbe Weise geprüft. |
| `itf14` | 13 oder 14 Ziffern, auf dieselbe Weise geprüft. |
| `i25` | 1 bis 125 Ziffern. |
| `datamatrix` | Bis zu 1.500 Bytes, ein quadratisches Symbol. |
| `pdf417` | Bis zu 900 Bytes. |

`ean13` und `upca` nehmen außerdem ein Leerzeichen oder `+` und dann ein 2- oder 5-stelliges Zusatzsymbol entgegen. Ein Wert, den die Art nicht codieren kann, zeichnet ein leeres Feld und warnt mit *barcode: ean13 cannot encode this value, an empty box was drawn*; eine unbekannte `kind` beendet das Rendering und nennt die vorhandenen Arten.

### Bemessung für einen 300-dpi-Drucker

Bei 300 dpi ist ein Punkt 0,085 mm groß, und ein Balken druckt nur dann sauber, wenn er mehrere Punkte breit ist. Da `width` die Ruhezone einschließt, macht ein längerer Wert jeden Balken im selben Feld schmaler, bemessen Sie das Feld also nach dem Wert. Ein 1D-Barcode, dessen schmalster Balken unter 0,17 mm liegt, warnt mit *Make the barcode wider.*:

- **Code 128.** Ein Wert aus *n* Zeichen braucht etwa 11 × *n* + 35 Module, plus 10 auf jeder Seite für die Ruhezone. Halten Sie jedes Modul mindestens 0,19 mm breit, etwa zwei Punkte. *Breite* ≥ 0,19 mm × (11 × *n* + 55): 55 mm für die 21 Zeichen von `PLAID-INV-2026-000123` und 95 mm für 40.
- **Kürzer ist einfacher.** EAN-13, UPC-A und ITF-14 sind kurz genug, um bei 38 bis 60 mm sauber zu drucken. Kann das Feld nicht breiter sein, kürzen Sie den Wert oder verwenden Sie `datamatrix`.
- **QR-Codes.** Rechnen Sie mit etwa 30 mm für einen Wert aus 300 Zeichen. Lassen Sie `quiet: true` aktiviert; Data Matrix lässt sich ohne Ruhezone nicht scannen.
- **Drucken Sie es schlicht.** Schwarz auf Weiß, bei 100 % Maßstab.

## Diagramme

Die Diagramme werden von der Bibliothek gezeichnet, in der Schriftart der Vorlage mit `size` (8 pt) und derselben Datenform für jedes. `width` ist eine Länge oder ein Anteil des Platzes, standardmäßig `100%`. Ein Diagramm ist nie höher als der Platz, in dem es steht, und eines, das breiter ist, wird von der Seite abgeschnitten, mit einer Warnung, die die Breiten nennt. Eine Beschriftung, die für ihren Platz zu lang ist, endet mit einer Ellipse, eine Legende nimmt so viele Zeilen, wie ihre Namen brauchen, und leere Daten zeichnen das `empty-label`, *No data*. Ein Wert, der keine Zahl ist, wird in einem Linien- oder Streudiagramm mit einer Warnung weggelassen; ein fehlender Wert (`none`) wird ohne Warnung weggelassen. In einem Balken- oder Kreisdiagramm wird beides als 0 gezeichnet, mit einer Warnung.

| Funktion | Daten | Hinweise |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` ist `((name: "Sales", values: (..)), ..)`, ein Wert für jede Kategorie. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (die Farben des Designs, siehe `palette`), `value-labels: auto`, `format: fmt-compact` für die Achse, `label-format: fmt-compact` für die Wertbeschriftungen, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. In einem vertikalen Diagramm fügt `overlay: (name: "Margin", values: (..))` eine Linie auf einer zweiten Achse rechts hinzu, deren Teilstriche `line-format` als Prozentwerte schreibt. |
| `line-chart(x: (), series: (), ..)` | `x` sind Zahlen oder Text im Format `YYYY-MM-DD`; `series` wie bei `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Ein Wert für jede Beschriftung. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Ein negativer Wert wird als 0 gezeichnet. |
| `scatter-chart(series: (), ..)` | `series` ist `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Ein Array von Zahlen, klein genug für eine Tabellenzelle oder eine Textzeile. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Eine Zahl. | `48.2M`, `-2.5M`, `12.3K`, `1,200` und `48,200,000`: die Formate, die die Diagramme verwenden. `fmt-compact` schreibt K ab 10.000, M ab einer Million und B ab einer Milliarde, eine kleinere Zahl ungekürzt. |
| `palette` | Ein Array aus acht festen Farben. | Die Standardfarben `colors` eines Diagramms sind die Primär- und die Akzentfarbe des Designs, dann die letzten sechs von `palette`, sodass der Standard dem [Design des Workspace](/de/reference/workflow-steps/reports/typst-templates/workspace-theme/) folgt; `sparkline` zeichnet in der Primärfarbe des Designs. Ein von Ihnen übergebenes `colors` (`color` bei `sparkline`) wird unverändert verwendet: Übergeben Sie `palette` oder ein eigenes Array. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
