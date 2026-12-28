---
title: The Workspace Theme
description: Legen Sie Logo, Firmenname, Farben, Schriftarten, Papierformat, Ränder und Fußzeile fest, die jede Typst-Berichtsvorlage mit Design in Ihrem Workspace gemeinsam nutzt, und wie eine Vorlage sie liest.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

Das Design des Workspace ist eine Datei, `_theme/theme.json`, im Berichts-Repository. Jede Vorlage, die mit `#show: themed` beginnt, übernimmt daraus Kopfzeile, Fußzeile, Schriftarten, Papier und Ränder, sodass eine Änderung jeden solchen Bericht beim nächsten Rendering erreicht. Jeder Starter tut das, außer **Bezeichnung** und **Aus den Daten dieses Schritts**, die ihre eigene Seite festlegen.

Öffnen Sie es im Vorlageneditor mit **Design des Arbeitsbereichs**. Das Fenster **Berichtsdesign des Arbeitsbereichs** zeigt links die Felder und rechts eine **Beispielseite**. *Used by 4 templates. They pick up changes on their next render.* zählt die Vorlagenordner, die eine `main.typ` enthalten, ob mit `themed` oder nicht. Wählen Sie unter **Anzeigen mit** **Integriertes Beispiel** oder einen der Ordner, als *statement (with no data)*, um das Design an einer Ihrer Vorlagen zu sehen.

## Die Felder

| Gruppe | Feld | Schlüssel in `theme.json` | Standard |
|---|---|---|---|
| **Marke** | **Logo** | `logo` | Keiner. Der Dateiname eines Bildes im Ordner `_theme`. |
| **Marke** | **Firmenname** | `company` | Leer. Wird rechts in der Kopfzeile angezeigt. |
| **Farben** | **Primär** | `primary` | `#1f4e79`. Überschriften und der Firmenname. |
| **Farben** | **Akzent** | `accent` | `#c55a11`. Für Linien und Hervorhebungen, die eine Vorlage zeichnet. |
| **Farben** | **Diagrammfarben** | Keine | Kein Feld: eine Reihe aus acht Farbfeldern, eine Vorschau der Farben, die die Diagramme der Bibliothek verwenden, eine für jede Reihe. Reihe 1 und 2 folgen **Primär** und **Akzent**, wenn Sie diese ändern; Reihe 3 bis 8 sind fest. |
| **Farben** | **Text** | `text` | `#222222`. Fließtext. |
| **Schrift und Seite** | **Überschriften** | `heading_font` | DejaVu Sans |
| **Schrift und Seite** | **Body** | `body_font` | DejaVu Sans |
| **Schrift und Seite** | **Papier** | `paper` | `a4`. Der Editor bietet `a4`, `us-letter`, `us-legal`, `a3` und `a5` an. |
| **Schrift und Seite** | **Ränder** | `margins` | `20mm` |
| **Fußzeile** | **Fußzeilentext** | `footer_text` | Leer. Wird links in der Fußzeile angezeigt. |
| **Fußzeile** | **Seitenzahlen** | `page_numbers` | Ein: *Page 2 of 3* rechts in der Fußzeile. |

- Ein Diagramm in einer Vorlage zeichnet seine erste Reihe in **Primär** und seine zweite in **Akzent**, dann sechs feste Farben, sodass eine Änderung des Designs auch Diagramme umfärbt. Ein Diagramm, das eigene `colors` übergibt, behält sie; siehe [Diagramme](/de/reference/workflow-steps/reports/typst-templates/library-reference/#diagramme).
- **Logo hochladen** fügt das Bild sofort als Version zu `_theme` hinzu und füllt **Logo** mit seinem Namen. *Save the theme to use it.*
- **theme.json direkt bearbeiten** wechselt zum Text der Datei, für die Schlüssel ohne Feld, und zurück. `page_label` und `page_of` haben keines: Sie sind die Wörter `Page` und `of` in *Page 2 of 3*, für einen Workspace, der sie in einer anderen Sprache schreibt. Die Datei öffnet sich als Text, wenn sie kein gültiges JSON ist, kein Objekt ist oder einen Wert enthält, den ein Feld nicht anzeigen kann.
- **Verwerfen** verwirft Ihre Änderungen. **Design speichern** committet `theme.json` als eine Version.
- Farben werden als `#rgb` oder `#rrggbb` geschrieben. **Papier** ist ein Papierformatname, den Typst kennt. **Ränder** ist eine einzelne Länge, etwa `20mm` oder `0.75in`. Ein Schlüssel mit einem anderen Typ als dem des Standardwerts, etwa eine Zahl für `company`, wird beim Speichern abgelehnt: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* Schlüssel, die die Bibliothek nicht kennt, bleiben erhalten und werden ignoriert.
- Chinesischer, japanischer und koreanischer Text fällt unabhängig von den Schriftarten auf Noto Sans CJK zurück, und die Schriftliste steht in [Fonts, Limits and Warnings](/de/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#schriftarten).
- Das Speichern des Designs erfordert dieselbe Berechtigung wie das Speichern einer Vorlage, wie [Template Files in Git](/de/reference/workflow-steps/reports/typst-templates/files-in-git/#wer-lesen-und-speichern-darf) beschreibt.

Ist kein Design gespeichert, gelten die Standardwerte. Ein Design, das mit einem ungültigen Wert in das Repository gepusht wurde, lässt den Bericht nicht scheitern: Das Rendering lässt diesen Wert weg und warnt, etwa mit *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Eine Datei, die kein JSON-Objekt ist, warnt mit *_theme/theme.json is not a JSON object, so the default theme is used*.

## Wie eine Vorlage das Design verwendet

`#show: themed` legt jede Seite aus dem Design an:

- Die Kopfzeile enthält links das Logo, 10 mm hoch, und rechts den Firmennamen in der Primärfarbe.
- Die Fußzeile enthält links den Fußzeilentext und, wenn **Seitenzahlen** aktiviert ist, rechts die Seitenzahl, in 8 pt.
- Fließtext verwendet die Textschrift und Überschriften die Überschriftenschrift in der Primärfarbe, beide mit dem Noto-Sans-CJK-Ersatz. Fließtext ist 10 pt groß, in der Textfarbe.
- Ein Firmenname oder Fußzeilentext, der breiter als sein Feld ist, wird innerhalb des Feldes umbrochen. Ein Rand wächst, um die Kopf- oder Fußzeile aufzunehmen; würde einer mehr als ein Drittel der Seitenhöhe einnehmen, wird er auf eine Zeile mit einer Ellipse gekürzt. Eine Einstellung unter **Ränder** wird auf ein Drittel der kürzeren Seite der Seite begrenzt.

`theme` steht einer Vorlage ebenfalls zur Verfügung, als Dictionary mit den gespeicherten Werten über den Standardwerten, sodass eine Vorlage mit denselben Farben zeichnen kann:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Eine Vorlage, die `themed` nicht aufruft, richtet ihre eigenen Seiten ein und liest trotzdem `theme`. Um einen Teil zu überschreiben, setzen Sie Ihr eigenes `#set page(...)` hinter `#show: themed`, wie es der Starter **Tabellenbericht** mit `#set page(flipped: true)` tut.
