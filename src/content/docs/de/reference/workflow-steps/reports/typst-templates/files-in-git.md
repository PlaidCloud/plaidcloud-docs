---
title: Template Files in Git
description: Wo die Dateien einer Typst-Berichtsvorlage im Berichts-Git-Repository des Workspace liegen, wie eine Vorlage andere Dateien importiert und liest und wie Verlauf Versionen vergleicht und wiederherstellt.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Eine Vorlage ist ein Ordner im **reports**-Repository des Workspace auf PlaidCloud Git. Ein Workspace ohne PlaidCloud Git oder mit einem noch nicht erstellten Repository erhält im Editor und von einem Schritt eine Warnung, und es wird nichts gerendert; das Repository wird beim nächsten Plattform-Update des Workspace erstellt.

## Der Vorlagenordner

- Der Ordner enthält eine `main.typ`, die Datei, die der Schritt rendert, sowie alle Dateien, die sie verwendet. Die **Berichtsvorlage** des Schritts speichert den Pfad der Hauptdatei, etwa `statement/main.typ`; einem Ordner, den Sie unter **Pfad eingeben…** eintippen, wird `main.typ` angehängt.
- Ein Schritt liest das Repository in der Version, die beim Start die neueste war, sodass ein Stapel jede Zeile aus derselben Version rendert, was auch immer während der Ausführung gespeichert wird.
- Das Design des Workspace ist der Ordner `_theme`. Er ist kein Vorlagenordner, und **Neue Vorlage…** lehnt ihn ab.
- Der oberste Ordner `plaid` ist die Berichtsbibliothek. Eine Vorlage kann darunter keine Datei lesen oder speichern.
- Ein Pfad darf kein Segment `.`, `..` oder `.git`, kein leeres Segment und kein Zeichen aus `?#%\` enthalten, und sein oberster Ordner darf nicht `.forgejo`, `.gitea` oder `.github` sein.

## Importe, Bilder und Datendateien

Ein Pfad in einer Vorlage ist relativ zu der Datei, die ihn nennt. Ein Pfad, der mit `/` beginnt, gilt ab dem Stammverzeichnis des Repositorys, sodass Vorlagen Dateien gemeinsam nutzen können.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

Der Renderer holt eine Datei, wenn eine Vorlage sie anfordert. Eine Datei, die nicht im Repository liegt, ist eine Warnung, kein Fehler: Ein Bild oder eine Datendatei wird durch einen leeren Platzhalter ersetzt, eine importierte Datei durch eine, deren Funktionen nichts zeichnen, sodass der Rest des Berichts weiterhin gerendert wird. Ein Pfad, den die Vorlage erst während des Renderns bildet, wird auf dieselbe Weise ersetzt. Zwei Fälle brechen das Rendern weiterhin ab: ein Pfad, den kein Datenträger aufnehmen kann, etwa ein zu langer Dateiname, sowie eine Vorlage, die im leeren Platzhalter einer Datendatei liest, als enthielte er Daten.

Für ein Bild, auf das Sie verzichten können, verwenden Sie `img` aus der Bibliothek. Es nimmt einen Pfad ab dem Stammverzeichnis des Repositorys, zeichnet `missing` (standardmäßig nichts), wenn die Datei fehlt, und gibt eine Warnung aus.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Neue Datei** fügt eine Textdatei hinzu, benannt relativ zum Ordner der Vorlage, etwa `parts/lines.typ`. **Bild hochladen** fügt eine PNG-, JPEG-, GIF- oder SVG-Datei hinzu und kann `main.typ` nicht ersetzen. Textdateien wie `.csv` und `.json` werden mit **Neue Datei** erstellt.
- Eine Vorlage kann kein Paket herunterladen. Geladen wird nur, was PlaidCloud mitliefert, etwa das Barcode-Paket hinter `qr` und `barcode` der Bibliothek; jeder andere `@preview`-Import schlägt fehl.
- Mitwirkende können auch mit einem beliebigen Git-Client in das Repository pushen, und ein Push ist eine Version wie ein Speichern.

## Wer lesen und speichern darf

Wer Dokumente im Workspace lesen darf, kann eine Vorlage öffnen und **Testrendering**, **Test an mich senden**, **Verlauf** und dessen Vergleiche verwenden. **Speichern**, **Neue Vorlage…**, **Erstellen und öffnen**, **Bild hochladen** und **Diese Version wiederherstellen** sowie beim Design **Design speichern** und **Logo hochladen** erfordern die Berechtigung, zum Git des Workspace beizutragen; ohne sie sind diese Schaltflächen deaktiviert. **Felder**, die Vorschau, **Testrendering** und **Test an mich senden** erfordern außerdem die Berechtigung, Abfragedaten zu lesen, weil sie die eigenen Abfragen des Schritts ausführen.

Ein Speichern, eine neue Vorlage und eine Wiederherstellung sind jeweils eine Version, deren Autor die ausführende Person ist. Ein Speichern umfasst höchstens 200 Dateien und 5 MB. Das Speichern eines Ordners, den jemand nach dem Öffnen geändert hat, wird abgelehnt, und wenn sich das Repository weiterbewegt hat, behält **Neu laden, meine Änderungen behalten** in der Warnung Ihre Änderungen. Das Speichern einer anderen Vorlage oder des Designs dazwischen ist kein Konflikt.

## Verlauf, Vergleichen und Wiederherstellen

**Verlauf** öffnet *History - statement* mit den Versionen des Ordners, neueste zuerst, unter **Ändern**, **Von** und **Wann**. Aufgelistet werden nur Versionen, die den Ordner berührt haben.

- **Änderungen anzeigen** vergleicht die ausgewählte Version Datei für Datei mit der aktuellen, als *added*, *deleted* oder *changed*. Für eine Datei, die kein Text ist oder über die angezeigte Länge hinausgeht, gibt es keinen Textvergleich.
- **Diese Version in der Vorschau anzeigen** zeichnet die ersten Seiten dieser Version mit den Daten des Schritts.
- **Diese Version wiederherstellen** setzt den Ordner als eine neue Version auf die aktuelle zurück, sodass nichts verloren geht und Sie es auf dieselbe Weise rückgängig machen können. Änderungen, die Sie im Editor nicht gespeichert haben, werden ersetzt. Eine Datei, die nicht beibehalten werden kann, wird genannt: *Restored, except files that cannot be kept*.
