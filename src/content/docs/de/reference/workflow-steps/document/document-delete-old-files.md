---
title: Delete Old Files
description: Löschen Sie Dateien in einem Dokumentenkonto, die älter oder neuer als ein gewähltes Alter sind – mit einer Vorschau der Dateien, bevor etwas entfernt wird.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Beschreibung

Löscht Dateien in einem Dokumentenkonto anhand ihres Alters. Damit verhindern Sie, dass ein Export- oder Eingangsordner unbegrenzt wächst – verwerfen Sie die Extrakte von gestern oder räumen Sie Archive auf, die älter als ein Jahr sind.

## Konfiguration

### Zu löschende Dateien

- **Quelldatei** – das Dokumentenkonto und der Ordner, in dem gearbeitet wird. **Suche verwenden** beschränkt den Schritt auf Dateien, deren Namen zu Ihrem Text passen. Um diese Beschränkung aufzuheben, leeren Sie das Textfeld: Wenn Sie **Suche verwenden** deaktivieren, wird es ausgeblendet, der Schritt richtet sich aber weiterhin nach dem Namen.
- **Geändert** – **Vor** löscht Dateien, die zuletzt vor dem Stichtag geändert wurden, die übliche Richtung beim Aufräumen, und **Nach** löscht die seitdem geänderten. Der Stichtag liegt eine Anzahl von **Minuten**, **Stunden**, **Tage**, **Monate** oder **Jahre** zurück. Ein Monat zählt als 4 Wochen und ein Jahr als 52 Wochen.
- **Rekursiv** – standardmäßig aus. Aktivieren Sie die Option, um Unterordner einzuschließen. Das Kästchen **Unterordner einbeziehen**, das **Suche verwenden** einblendet, hat auf diesen Schritt keine Auswirkung.
- **Vorschau** – listet die Dateien auf, die jetzt passen, jeweils mit ihrer Zeit **Zuletzt geändert** und ihrem **Dateipfad**. Dabei wird nichts gelöscht.

:::caution[Vor dem Ausführen des Schritts die Vorschau nutzen]
Das Ausführen des Schritts löscht immer: Er hat keinen Probelauf-Modus, und das Löschen lässt sich nicht rückgängig machen. Ein falscher Pfad mit aktivierter Option **Rekursiv** reicht weiter, als Sie erwarten. Prüfen Sie daher die **Vorschau**, bevor Sie den Schritt auf einen Zeitplan setzen. Die **Vorschau** verwendet den Pfad und den Namen so, wie Sie sie eingegeben haben, und setzt keine Variablen ein.
:::

## Was der Schritt unberührt lässt

- Ordner. Es werden nur Dateien gelöscht.
- Das gesamte Konto. Mit aktivierter Option **Rekursiv** wird die oberste Ebene eines Dokumentenkontos abgelehnt, sofern der Schritt nicht nach Namen filtert, sodass eine Pfadvariable, die leer ausfällt, nicht alles löschen kann.
- Eine Datei, für die das Konto keinen Zeitpunkt der letzten Änderung angibt.
- Eine Datei, deren Pfad auch eine andere Datei bezeichnen könnte. Tragen beispielsweise Dateien in einem Google-Drive-Ordner denselben Namen, wird keine davon gelöscht.
- Bei einem SFTP-Konto Dateien in einem Ordner, auf den dieser nur verlinkt.

## Verwandte Themen

- [Dokumentschritte](/de/reference/workflow-steps/document/)
- [Schritt Delete Document File](/de/reference/workflow-steps/document/delete-document-file/)
- [Verzeichnisliste](/de/reference/workflow-steps/document/directory-listing/)
