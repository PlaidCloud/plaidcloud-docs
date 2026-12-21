---
title: Dokumente zustellen
description: Senden Sie die Dokumente, die eine Tabelle nennt, per E-Mail oder kopieren Sie sie in ein Dokumentenkonto, jedes einmal, mit einem Nachweis jeder Zustellung und jedes Fehlers.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Beschreibung

**Export: Dokumente zustellen** sendet die Dokumente, die in einer Tabelle genannt sind: per E-Mail als Anhang oder als Kopie in einen Ordner eines Dokumentenkontos. Jedes Dokument geht an jedes Ziel einmal. Führen Sie den Schritt so oft aus, wie Sie möchten: Ein Dokument, das einem Ziel bereits zugestellt wurde, wird dort nicht erneut gesendet, und ein fehlgeschlagenes wird bei der nächsten Ausführung erneut versucht.

## Konfiguration

Die Registerkarte **Einstellungen** hat vier Abschnitte.

- **Was zu tun ist** — die **Aktion**: **Dokumente zustellen** oder **Unklare Dokumente abschließen**.
- **Dokumente** — die **Tabelle**, die die Dokumente nennt, eine Zeile pro Zustellung. **▸ Spaltennamen (nur wenn abweichend)** öffnet ein Feld für jede Spalte, für eine Tabelle, deren Spalten andere Namen haben.
- **E-Mail** — der **Betreff** (*PlaidCloud document*, wenn leer gelassen) und die **Nachricht** (der Betreff, wenn leer gelassen) jeder E-Mail. Beide können Variablen verwenden.
- **Ausgabe** — die **Ergebnistabelle** mit einer Zeile pro Zeile der Tabelle: `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` und `delivered_at`.

### Die Spalten der Tabelle

| Spalte | Enthält |
|---|---|
| `document_account` | Das Dokumentenkonto, in dem das Dokument liegt. `project-default` steht für das Standarddokumentenkonto des Projekts, das der Schritt einmal nachschlägt. |
| `document_path` | Der Pfad des Dokuments in diesem Konto. |
| `channel` | `email` oder `account`. Leer entspricht `email`. |
| `target` | Bei `email` die Adresse, an die gesendet wird. Bei `account` das Dokumentenkonto, in das kopiert wird. |
| `target_path` | Bei `account` der Ordner im Zielkonto. Eine Zeile ohne Ordner stellt in den obersten Ordner des Kontos zu, und die Warnung des Schritts nennt das Konto. |
| Schlüssel | Optional: der eigene Schlüssel der Zustellung, aus der Spalte, die Sie unter **Schlüsselspalte** in **▸ Spaltennamen (nur wenn abweichend)** angeben. Bei der Zustellung wird keine Spalte als Schlüssel gelesen, solange Sie sie dort nicht angeben, und das Feld zeigt *(keine)*, bis Sie es tun. Beim Abschließen zeigt es `key`, die Spalte, die gelesen wird, solange Sie keine andere angeben. |

Um in ein Dokumentenkonto zuzustellen, benötigen Sie Schreibzugriff darauf.

## Jedes Dokument einmal

Jede Zustellung hat einen Schlüssel. Solange Sie keine **Schlüsselspalte** angeben, oder bei einer Zeile ohne Wert darin, ergibt sich der Schlüssel aus dem Projekt, dem Dokument, seinem Inhalt, dem Kanal und dem Ziel, sodass ein geändertes Dokument eine neue Zustellung ist und ein unverändertes nie erneut an dasselbe Ziel gesendet wird. Wenn Sie eine **Schlüsselspalte** angeben und eine Zeile einen Wert darin hat, ist der Schlüssel dieser Wert zusammen mit dem Projekt, dem Kanal und dem Ziel, der Inhalt spielt also keine Rolle: Eine Zeile, deren Schlüssel und Ziel bereits zugestellt wurden, wird nicht erneut gesendet, auch nicht für ein anderes Dokument, und eine Warnung nennt das Dokument, das zugestellt wurde.

Jede Zeile erhält in der Ergebnistabelle einen `status`:

- `delivered` — in dieser Ausführung gesendet.
- `kept` — bereits von einer früheren Ausführung zugestellt, daher nicht erneut gesendet.
- `failed` — das Senden ist fehlgeschlagen. `last_error` nennt den Grund, und die nächste Ausführung versucht es erneut. Schlägt eine Zustellung fehl, endet der Schritt mit einem Fehler, der sie zählt, sodass die Wiederholungsrichtlinie des Schritts ihn erneut ausführt; eine erneute Ausführung sendet ein zugestelltes Dokument nie ein zweites Mal.
- `not_found` — unter dem Dokumentpfad gibt es keine Datei, mit einer Warnung, die ihn nennt.
- `sending` — unklar (siehe unten).

### Zeilen, die der Schritt nicht verwenden kann

Eine Zeile ohne Dokumentenkonto, Pfad oder Ziel, mit einem anderen Kanal als `email` oder `account`, mit einem zu langen Schlüssel, mit einem Dokumentenkonto `project-default`, wenn das Projekt keines hat, das Sie verwenden können, oder, bei `account`, mit einer von Ihnen benannten Ordnerspalte, die der Tabelle fehlt, wird als `failed` markiert, und der Schritt nennt die ersten dieser Zeilen und zählt die übrigen: in seiner Warnung oder, wenn auch eine Zustellung fehlgeschlagen ist, in seinem Fehler. Eine erneute Ausführung des Schritts ändert daran nichts; korrigieren Sie die Tabelle.

## Unklare Zustellungen

Eine Zustellung wird als `sending` erfasst, bevor sie gesendet wird. Eine Ausführung, die zwischen dem Senden eines Dokuments und dem Erfassen des Ergebnisses anhält, lässt sie auf `sending` stehen, weil PlaidCloud nicht erkennen kann, ob sie erfolgt ist. Eine unklare Zustellung wird nie von selbst erneut gesendet: Der Schritt warnt bei jeder Ausführung, bis Sie sie abschließen, und nennt die ersten gehaltenen Schlüssel und zählt die übrigen.

Um sie abzuschließen, prüfen Sie, ob das Dokument angekommen ist, und führen Sie dann den Schritt mit **Unklare Dokumente abschließen** auf einer Tabelle mit zwei Spalten aus, die wie unten benannt sind, sofern Sie unter **Schlüsselspalte** und **Statusspalte** in **▸ Spaltennamen (nur wenn abweichend)** keine anderen angeben:

- `key` — der Schlüssel der Zustellung, aus der Ergebnistabelle oder der Warnung.
- `status` — `delivered`, wenn es angekommen ist, oder `failed`, um es bei der nächsten Zustellungsausführung erneut zu senden.

Nur eine Zustellung, die in diesem Projekt noch `sending` ist, wird geändert. Ein Schlüssel, der nicht gefunden wird, oder eine Zustellung in einem anderen Zustand bleibt mit einer Warnung unverändert, und eine Zeile ohne Schlüssel oder mit einem anderen Status als `delivered` oder `failed` wird mit einer Warnung als `failed` markiert.

## Buchungsmodus

Der Schritt folgt dem [Buchungsmodus](/de/guides/workflows/run-a-workflow/#einen-buchungsmodus-wählen) der Ausführung:

- **Live** stellt zu oder schließt ab.
- **Simulieren** sendet nichts und erfasst nichts. Eine Zustellung, die erfolgen würde, erscheint als `would_deliver`, und der Schritt endet mit der Warnung *Simulate: nothing was sent.* (oder *Simulate: nothing was settled.*).
- **Aus** überspringt den Schritt.

## Fehlende Tabellen

Eine **Tabelle**, die nicht vorhanden ist oder keine Spalten oder keine Zeilen hat, ist kein Fehler: Der Schritt endet mit einer Warnung und stellt nichts zu. Eine Tabelle, der eine Spalte fehlt, die die Aktion benötigt, beendet den Schritt mit einem Fehler, der die Spalte nennt. Eine von Ihnen benannte Schlüssel- oder Kanalspalte, die der Tabelle fehlt, lässt den Schritt mit einer Warnung enden, und es wird nichts zugestellt.

## Verwandte Themen

- [Belege nummerieren](/de/reference/workflow-steps/export/number-documents/) — jedem Beleg seine Nummer aus einer lückenlosen Serie geben.
- [Notify via Email](/de/reference/workflow-steps/notifications/notify-via-email/) — eine E-Mail aus einem Workflow senden, mit Anhängen.
- [Buchungsmodus wählen](/de/guides/workflows/run-a-workflow/#einen-buchungsmodus-wählen)
- [Export-Schritte](/de/reference/workflow-steps/export/)
