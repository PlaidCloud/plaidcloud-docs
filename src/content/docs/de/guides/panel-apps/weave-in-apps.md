---
title: Weave zu einer Panel- oder Dash-App hinzufügen
description: Lassen Sie die Personen, die eine Server-Panel-App oder eine Dash-App öffnen, Weave zu deren Daten fragen – der Autor fügt eine Komponente hinzu, oder die Mission-Control-Shell der App hat Weave bereits als Seitenleiste eingebaut, und die Projekt-Editoren der App legen fest, was Weave lesen darf und wie stark es genutzt werden darf.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Eine Server-Panel-App oder eine Dash-App kann ein Weave-Chatfeld haben. Ihre Betrachter stellen Fragen zu den Daten der App in einfacher Sprache, und Weave antwortet auf der Grundlage dessen, was der Eigentümer der App erlaubt. Zwei Personen sorgen dafür, dass es funktioniert:

| Wer | Was | Wo |
|---|---|---|
| Der Autor der App | Fügt der App das Chatfeld hinzu, es sei denn, die App baut auf der Mission-Control-Shell auf, die es bereits eingebaut hat | Im Code der App |
| Jemand mit Bearbeitungszugriff auf das Projekt der App und der Rolle zum Bearbeiten von Apps | Schaltet Weave für die App ein und legt fest, was es lesen darf und wie stark es genutzt werden darf | Im Abschnitt **Weave** des Bearbeitungsfensters der App |

Eine App, die auf der Mission-Control-Shell von PlaidCloud aufbaut, braucht vom Autor nichts: Ihr Chat ist eine Seitenleiste, die bereits vorhanden ist. Siehe [Weave fragen in einer App auf Basis der Mission-Control-Shell](#weave-fragen-in-einer-app-auf-basis-der-mission-control-shell).

Weave antwortet erst, wenn der Chat in der App ist (vom Autor hinzugefügt oder in die Shell eingebaut) und der Abschnitt **Weave** der App eingeschaltet ist. Mit dem neuen Basis-Image (Panel 0.11.8 oder höher, Dash 0.3.10 oder höher) bleibt das Chatfeld in einer App, deren Abschnitt **Weave** ausgeschaltet ist, ausgeblendet. Weave in einer App gibt es für Server-Panel-Apps und Dash-Apps. Eine App, die nur im Browser läuft (WASM), hat keinen Abschnitt **Weave**, und eine Studio-Vorschau auch nicht, die keinen Chat zeigt: Der Server lehnt Weave-Einstellungen für eine solche ab mit *A preview is managed by Studio and cannot use Weave.*

## Weave fragen in einer App auf Basis der Mission-Control-Shell

Die Mission-Control-Shell ist `plaidcloud_panel.shell`, die eine App mit `serve()` in ihrer `app.py` startet. Sie gibt einer App **Mission Control**, **Einrichtung** und die eigenen Seiten und hat auf jeder Seite „Weave fragen“ als Seitenleiste rechts. Der Autor der App fügt nichts hinzu und sollte keinen zweiten Chat hinzufügen. Eine App, die ihr eigenes Layout mit `pcp.App` baut, baut nicht auf der Shell auf und fügt weiterhin `WeaveChat` hinzu. Eine neue Studio-App geht von `pcp.App` aus und fügt daher ebenfalls `WeaveChat` hinzu. Die Seitenleiste, die wiederhergestellte Unterhaltung und **Neue Unterhaltung** brauchen das Panel-Basis-Image 0.12.4 oder höher, das Weave-Logo auf der Schaltfläche braucht 0.12.5.

- **Öffnen.** Klicken Sie in der Kopfzeile der App auf das Weave-Logo oder drücken Sie **Ctrl+J** (**Cmd+J** auf einem Mac), um die Seitenleiste **Weave fragen** zu öffnen. Der Cursor springt in das Feld, in dem Sie tippen. Drücken Sie dieselben Tasten oder klicken Sie auf das Logo, um sie zu schließen. **Mission Control** hat keine Karte **Weave fragen**.
- **Wo Weave ausgeschaltet ist.** Die Schaltfläche und die Seitenleiste sind nicht vorhanden, und Ctrl+J oder Cmd+J bewirkt, was Ihr Browser damit tut. Schalten Sie Weave ein, wie unter [Weave für die App einschalten](#weave-für-die-app-einschalten) beschrieben.
- **Größe.** Die Seitenleiste ist 400 Pixel breit. In einem Fenster, das breiter als 1100 Pixel ist, schiebt sie die Seite zur Seite. Bei 1100 Pixeln oder weniger überdeckt sie die Seite, **Esc** oder ein Klick außerhalb schließt sie, und Sie können die Seite und das linke Menü dahinter nicht verwenden, solange sie geöffnet ist. Bei 768 Pixeln oder weniger ist sie ein Blatt in der vollen Breite des Fensters, das auf dieselbe Weise geschlossen wird.
- **Wo sie sich öffnet.** Die Seitenleiste startet geschlossen. Auf einem Bildschirm, der breiter als 768 Pixel ist, öffnet sie sich wieder so, wie Sie sie verlassen haben, was PlaidCloud für jede Person in dieser App speichert. Auf einem Smartphone startet sie immer geschlossen.
- **Ihre letzte Unterhaltung.** Wenn Sie die App erneut öffnen, zeigt die Seitenleiste Ihre letzte Unterhaltung in dieser App, bis zu deren letzten 20 Nachrichten, und eine Antwort, die noch geschrieben wurde, wird fortgesetzt. Es ist nur Ihre eigene Unterhaltung in dieser App, und erst nachdem Sie den Hinweis dazu akzeptiert haben, wie Weave Ihre Daten verwendet. Sie bleibt bis 90 Tage nach Ihrer letzten Frage in der App gespeichert. Ist die App inzwischen in ein anderes Projekt verschoben worden oder haben Sie die Unterhaltung im Weave-Chat in PlaidCloud selbst gelöscht, kommt sie nicht zurück. Ihre Antworten kommen als Text zurück, ohne ihre Quellen oder Abfragen.
- **Neu beginnen.** Die Symbolschaltfläche **Neue Unterhaltung** in der Kopfzeile der Seitenleiste leert die Unterhaltung, und Ihre nächste Frage beginnt eine neue. Eine Unterhaltung, die Sie geleert haben, kommt nicht zurück, wenn Sie die App erneut öffnen. Die Schaltfläche tut nichts, solange Weave noch Ihre letzte Frage beantwortet, und sagt das; sie tut auch nichts, solange der Hinweis dazu, wie Weave Ihre Daten verwendet, noch auf seine Annahme wartet, oder wenn der Chat nicht verwendet werden kann.
- **Seitenwechsel.** Die Unterhaltung gehört zur Seitenleiste, nicht zu einer Seite, und bleibt daher erhalten, wenn Sie zu einer anderen Seite gehen, wenn Sie auf **Aktualisieren** klicken und wenn eine Ausführung endet. Jede Frage teilt Weave mit, auf welcher Seite Sie sind.
- **Drucken.** Die Schaltfläche und die Seitenleiste werden nicht gedruckt.

Die Schaltflächen und Meldungen der Seitenleiste sind auf Deutsch oder Französisch, wenn die Browsersprache des Betrachters es verlangt, wie unter [Was Betrachter sehen](#was-betrachter-sehen). Eine Dash-App wird von alldem nicht verändert.

## Das Chatfeld zu einer Panel-App hinzufügen

Das Chatfeld heißt `WeaveChat` und befindet sich im Modul `plaidcloud_panel.weave` des Panel-Basis-Images (ab Version 0.11.6; die Modellauswahl braucht 0.11.7 oder höher, dass sich das Feld dort ausblendet, wo Weave ausgeschaltet ist, braucht 0.11.8, das Kopiersymbol der Antwort braucht 0.11.9, und dass der Sendepfeil nach einer Antwort deaktiviert bleibt, solange das Feld leer ist, die Meldung an einen Betrachter ohne Zugriff auf die Daten und der Name des Kopiersymbols auf Deutsch und Französisch brauchen 0.11.11). Eine App, die das Modul nicht importiert, bleibt unverändert, ebenso eine, die auf der [Mission-Control-Shell](#weave-fragen-in-einer-app-auf-basis-der-mission-control-shell) aufbaut, wo der Chat bereits in der Seitenleiste ist.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` ist optional: ein Dict oder eine Funktion, die eines zurückgibt, und es gibt an, was der Betrachter gerade ansieht. Siehe [Weave mitteilen, was der Betrachter sieht](#weave-mitteilen-was-der-betrachter-sieht).
- `title` ist, wenn Sie ihn festlegen, eine Überschrift über der Unterhaltung. Standardmäßig gibt es keine.
- `inline=True` lässt das Feld seinen Container ausfüllen. Ohne diese Angabe ist das Feld 420 Pixel breit und 600 hoch.
- `widgets` ersetzt die Eingabezeile des Feldes. Eine App, die eigene `widgets` übergibt, erhält keine Modellauswahl, unabhängig davon, was die Einstellungen der App erlauben. Siehe [Premium-Modelle](#premium-modelle).

Erstellen Sie den Chat einmal pro Seite im Skript der App. Ein zweites `WeaveChat` auf derselben Seite ist ein zweites Chatfeld in einer App.

Mit dem Basis-Image 0.12.4 oder höher zeigt ein `WeaveChat`, das Sie selbst platzieren, beim Öffnen der Seite ebenfalls die letzte Unterhaltung des Betrachters in der App, unter denselben Bedingungen wie in der [Seitenleiste](#weave-fragen-in-einer-app-auf-basis-der-mission-control-shell). Es hat keine eigene Schaltfläche **Neue Unterhaltung**; Sie können `new_conversation()` des Chats über eine eigene Schaltfläche aufrufen.

## Das Chatfeld zu einer Dash-App hinzufügen

Das Chatfeld heißt `weave_chat` und befindet sich im Modul `plaidcloud_dash_weave` des Dash-Basis-Images (ab Version 0.3.8; die Modellauswahl und die Kopierschaltfläche brauchen 0.3.9 oder höher, das Dash 3.4 oder höher mitbringt; dass sich das Feld dort ausblendet, wo Weave ausgeschaltet ist, braucht 0.3.10, dass die Senden-Schaltfläche unten rechts bleibt, braucht 0.3.11, und die Meldung an einen Betrachter ohne Zugriff auf die Daten braucht 0.3.12). Ab 0.3.9 braucht der Chat Dash 3.4 oder höher; eine App, die in ihren eigenen Anforderungen Dash unter 3.4 festlegt, muss diese Festlegung entfernen. Rufen Sie es einmal auf, wenn das Modul der App importiert wird: Es registriert Dash-Callbacks, sodass ein zweiter Aufruf mit derselben ID sie doppelt anlegen würde.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- Das erste Argument ist die ID des Chatfeldes.
- `app_view_store` ist optional: die ID eines `dcc.Store`, der enthält, was der Betrachter gerade ansieht. Siehe [Weave mitteilen, was der Betrachter sieht](#weave-mitteilen-was-der-betrachter-sieht). Ein Datum im Store muss bereits Text sein.
- Die Seite behält nur die letzten 20 Nachrichten der Unterhaltung.

## Das neue Basis-Image übernehmen

Eine App erhält `WeaveChat`, `weave_chat` und die Weave-fragen-Seitenleiste der Mission-Control-Shell aus ihrem Basis-Image, sodass eine App, die auf einem früheren Image aufbaut, einen Build auf dem neuen braucht. Pushen Sie auf den Branch der App oder klicken Sie in ihrer Zeile auf das Symbol **Neu erstellen**. Eine App übernimmt das aktuelle Basis-Image der Plattform beim nächsten Build oder bei der nächsten Veröffentlichung; eine laufende App wird dafür nicht neu erstellt. Siehe [Eine Panel-App verwenden](/de/guides/panel-apps/using/#eine-server-app-neu-erstellen) und [Eine Dash-App verwenden](/de/guides/dash-apps/using/#eine-dash-app-neu-erstellen).

## Weave mitteilen, was der Betrachter sieht

Die Ansicht ist nur ein Hinweis, damit „diese Region“ oder „die ausgewählten Zeilen“ etwas bedeutet. Sie hat drei optionale Teile:

- `tab` – der Name der Registerkarte oder Seite, auf der sich der Betrachter befindet.
- `filters` – der Name jedes Filters und sein Wert oder seine Liste von Werten.
- `selection` – eine Liste der Werte, die der Betrachter ausgewählt hat.

Ein Wert ist Text, eine Zahl, ein Boolean oder nichts. In einer Panel-App funktionieren auch ein Datum oder eine Uhrzeit sowie NumPy- und pandas-Werte und Dezimalzahlen. In einer Dash-App muss ein Datum bereits Text sein. Alles andere wird ausgelassen, mit einer Warnung im Protokoll der App.

Beschränken Sie die Ansicht auf das, was eine Frage braucht. Weave behält nur eine begrenzte Menge davon: Langer Text wird gekürzt, ebenso eine lange Liste von Filtern und eine lange Liste von Werten. Eine viel zu große Ansicht wird abgelehnt, und der Chat fordert den Betrachter auf, den Autor der App zu informieren.

Wenn die Funktion, die die Ansicht zurückgibt, einen Fehler auslöst, wird die Frage ohne die Ansicht gesendet.

## Weave für die App einschalten

Weave ist für eine App ausgeschaltet, bis jemand mit Bearbeitungszugriff auf ihr Projekt und der Rolle zum Bearbeiten von Apps es einschaltet. Die Einstellungen gehören zu einer App, die bereits existiert, veröffentlichen Sie die App also zuerst und ordnen Sie sie einem Projekt zu. Eine App, die zu keinem Projekt gehört, kann Weave nicht verwenden.

Eine App, die Sie aus dem [App-Katalog](/de/guides/projects/app-catalog/#was-die-installation-bewirkt) installiert haben, kommt mit eingeschaltetem Weave an, wenn ihr Paket die Weave-Einstellungen des Herausgebers enthält, abgesehen von den Limits. Eine Version, die veröffentlicht wurde, bevor Pakete sie enthielten, wird mit ausgeschaltetem Weave installiert. Weave bleibt außerdem aus, wenn von diesen Einstellungen nichts übrig ist, nachdem sie den eigenen des neuen Projekts zugeordnet wurden, oder wenn die Installation warnt, dass Weave nicht eingeschaltet werden konnte. Die folgenden Schritte ändern sie.

1. Öffnen Sie **Apps** und klicken Sie in der Zeile der App auf das **Stift**-Symbol.
2. Aktivieren Sie im Abschnitt **Weave** das Kontrollkästchen **Betrachtern erlauben, Weave zu dieser App zu befragen**.
3. Legen Sie fest, was Weave lesen darf, und setzen Sie die Limits, wie unten beschrieben.
4. Klicken Sie auf **Weave-Einstellungen speichern**. Der Abschnitt meldet *Weave-Einstellungen gespeichert.*

Der Abschnitt wird für sich gespeichert. **Aktualisieren** speichert ihn nicht und erstellt die App dafür nicht neu, und **Aktualisieren** verweigert die Ausführung mit *Die Weave-Einstellungen enthalten ungespeicherte Änderungen. Speichern Sie sie zuerst.*, bis Sie Ihre Änderungen speichern oder rückgängig machen.

Um Weave auszuschalten, deaktivieren Sie das Kontrollkästchen und speichern. Dadurch werden auch die Weave-Einstellungen der App gelöscht.

Wenn Sie die App über das Stift-und-Lineal-Symbol (Projekt zuweisen…) in ihrer Zeile unter **Apps** in ein anderes Projekt verschieben, wird Weave ebenfalls ausgeschaltet und seine Einstellungen werden gelöscht. Schalten Sie es für das neue Projekt erneut ein.

### Wer die Einstellungen ändern kann

Nur wer Bearbeitungszugriff auf das Projekt der App und die Rolle zum Bearbeiten von Apps hat, kann die Einstellungen sehen und ändern, und nur solange das Projekt weder gesperrt noch im Papierkorb ist. Die Weave-Einstellungen der App werden nur an eine solche Person gesendet. Für alle anderen ist der Abschnitt **Weave** ausgeblendet.

Die Sperre der App selbst wirkt sich nicht auf den Abschnitt aus. Eine gesperrte Server- oder Dash-App öffnet sich über ihr **Stift**-Symbol schreibgeschützt, und wer ihre Weave-Einstellungen ändern darf, kann sie weiterhin speichern. Nur diese Person sieht *Die Weave-Einstellungen werden getrennt gespeichert und von der Sperre nicht beeinflusst.* Siehe [Eine App sperren](/de/guides/panel-apps/using/#eine-app-sperren).

### Was Weave lesen darf

| Feld | Was es festlegt |
|---|---|
| **Zweck** | Wofür die App da ist, in bis zu 500 Zeichen. Weave lehnt eine Frage ab, die nichts damit und nichts mit den Tabellen, Kennzahlen und Analysepfaden zu tun hat, die die App enthält. |
| **Analysepfade** | Die Analysepfade des Projekts, die Weave verwenden darf. Die Tabelle jedes Pfades gehört ebenfalls zum Umfang. |
| **Tabellen** | Weitere Tabellen des Projekts, die Weave lesen darf. |
| **Metriken** | Die Kennzahlen des Projekts, die Weave verwenden darf. Lassen Sie das Feld leer, um jede Kennzahl zuzulassen, die nur die Tabellen im Umfang liest. Eine Kennzahl, die auf anderen Kennzahlen aufbaut, zählt nur, wenn auch diese im Umfang sind. |

Jede Liste enthält höchstens 100 Einträge. Die Listen zeigen das eigene Projekt der App: Eine Tabelle, Kennzahl oder ein Pfad aus einem anderen Projekt kann nicht hinzugefügt werden. Jede Liste öffnet sich mit einem Filterfeld: Tippen Sie, um sie auf die Einträge einzugrenzen, deren Name Ihren Text enthält, und klicken Sie dann auf einen Eintrag, um ihn hinzuzufügen oder zu entfernen. Ein Klick ändert nur diesen Eintrag, und Einträge, die der Filter ausblendet, behalten ihre Auswahl.

Der Umfang schränkt nur ein. Jeder Betrachter sieht weiterhin nur das, was sein eigener Projektzugriff und seine Sicherheit auf Zeilenebene erlauben, und nichts hier erweitert das. Weave in einer App kann Daten lesen und abfragen und ändert nichts. Weave kann für eine Tabelle außerhalb des Umfangs weder eine eigene Abfrage ausführen noch sie beschreiben. Eine von Ihnen gewählte Kennzahl kann eigene Tabellen lesen.

Ein gespeicherter Eintrag, der später gelöscht oder aus dem Projekt verschoben wurde, wird Weave nicht mehr angeboten. Ein Eintrag, den Sie nicht sehen können – weil Ihr Zugriff ihn verbirgt oder weil er inzwischen gelöscht oder verschoben wurde –, bleibt gespeichert, und der Abschnitt nennt die Anzahl (zum Beispiel *1 gespeichertes Element, das Sie nicht sehen können, bleibt erhalten.*). Eine Liste, die Ihre Rolle nicht lesen kann, ist deaktiviert und leer, mit dem Tooltip *Ihre Rolle kann diese nicht auflisten. Bereits gespeicherte Elemente bleiben erhalten.* Alles, was darin gespeichert ist, bleibt gespeichert.

### Starter-Prompts

**Startfragen (bis zu 6)** sind die Fragen, die der Chat als Schaltflächen anbietet: bis zu sechs, jede höchstens 120 Zeichen lang. **Aus den Daten vorschlagen** füllt die leeren Felder mit den Starterfragen aus der Data-Foundation-Zusammenfassung des Projekts, wobei es solche auslässt, die länger als 120 Zeichen sind oder schon in einem Feld stehen. Sind alle Felder ausgefüllt, meldet es *Alle Startfragen sind ausgefüllt. Leeren Sie eine, um einen Vorschlag zu erhalten.* Ein Projekt ohne Zusammenfassung oder mit einer Zusammenfassung ohne Starterfragen meldet *Für dieses Projekt gibt es keine vorgeschlagenen Fragen.*

### Limits

Beide Limits sind optional, und ein leeres Limit lässt die eigenen Limits des Workspace in Kraft. Ein Wert kann die App nur unterhalb dieser Limits halten.

| Feld | Limit |
|---|---|
| **Fragen pro Betrachter und Stunde** | Eine ganze Zahl von 1 bis 30. 30 ist das Maximum, das jemand in einer Stunde aus Apps und der Mobil-App zusammen an Weave stellen darf, sodass sich die Fragen eines Betrachters in allen diesen Wegen dieses Limit teilen. |
| **Monatliches Budget für diese App (USD)** | Ein positiver Betrag, höchstens das monatliche KI-Limit des Workspace, falls es eines gibt. Kann der Workspace Premium-Modelle verwenden, ist das Höchstmaß dieses Limit plus sein Premium-Budget. Es wird für den Kalendermonat in UTC gezählt, und eine Premium-Antwort zählt mit dem Betrag, der dem Workspace dafür berechnet wird. |

Ein Betrachter, der das eigene Stundenlimit der App erreicht, sieht *Sie haben das Stundenlimit für Weave-Fragen in dieser App erreicht. Versuchen Sie es später erneut.* Ein Betrachter, der das gemeinsame Limit von 30 Fragen pro Stunde erreicht, sieht *Sie haben das Stundenlimit für Weave-Fragen erreicht. Versuchen Sie es später erneut.* Eine App, die ihr Monatsbudget aufgebraucht hat, teilt ihren Betrachtern mit: *Weave ist für diese App in diesem Monat pausiert. Wenden Sie sich an den Besitzer der App.*

### Premium-Modelle

PlaidCloud bietet noch keine Premium-Modelle an, daher sieht kein Betrachter eine Auswahl, bis es so weit ist. Siehe [KI-Modelle](/de/guides/ai-assistant/weave-ai-models/).

**Viewer können ein Premium-Modell auswählen** ist für eine App angekreuzt, bis Sie es abwählen. Solange es angekreuzt ist, kann ein Betrachter, der ein Premium-Modell verwenden darf, es für eine Frage wählen, wie unter [Was Betrachter sehen](#was-betrachter-sehen) beschrieben. Wählen Sie es ab und speichern Sie, erhalten die Betrachter der App nur das in Weave enthaltene Modell, was auch immer sie anfordern.

Die Premium-Nutzung in einer App wird auf das Premium-Budget des Workspace, festgelegt unter [KI-Modelle](/de/guides/ai-assistant/weave-ai-models/), und auf das Monatsbudget dieser App angerechnet. Der Hinweis unter dem Kontrollkästchen, der das sagt, erscheint nur, solange das Kontrollkästchen angekreuzt ist. Ein Betrachter sieht nur die Modelle, die er verwenden darf. Ein Workspace ohne Premium-Modelle oder ein Betrachter, für den keine eingeschaltet sind, zeigt daher in beiden Fällen keine Auswahl. Das gilt auch für einen Workspace, dessen Autorisierung der Premium-Abrechnung fehlt oder nicht den aktuellen Bedingungen und Preisen von PlaidCloud entspricht.

## Was Betrachter sehen

Jeder angemeldete Betrachter, der Mitglied des Projekts der App ist und die Berechtigung `analyze.connection.read` hat, kann in ihr Weave fragen. Der Chat begrüßt ihn mit dem Zweck der App und ihren Starter-Prompts. Ein Mitglied ohne diese Berechtigung sieht stattdessen *Sie haben keinen Zugriff auf die Daten hinter Weave in dieser App. Wenden Sie sich an den App-Eigentümer.*; auf einem Basis-Image vor Panel 0.11.11 oder Dash 0.3.12 sieht es *Etwas ist schiefgelaufen. Versuchen Sie es erneut.* oder *Weave konnte nicht geladen werden. Laden Sie die Seite neu und versuchen Sie es erneut.*

Mit dem überarbeiteten Basis-Image (Panel 0.11.9 oder höher, Dash 0.3.11 oder höher) sieht der Chat aus wie ein schlichtes Chatfenster. Die Fragen eines Betrachters erscheinen als graue Sprechblase rechts, und die Antworten von Weave laufen über die volle Breite. Das Feld, in dem der Betrachter tippt, hat den Sendepfeil in seinem Inneren unten rechts, und die Starter-Prompts stehen als Pillen darüber. In einer Panel-App (ab 0.11.11) bleibt der Pfeil deaktiviert, solange das Feld leer ist, auch direkt nach einer Antwort. Eine Panel-App, die eigene `widgets` übergibt, behält die eigene Eingabezeile von Panel.

Die hier zitierten Schaltflächen und Meldungen sind die eines Panel-Chats auf Deutsch (mit `?lang=de` in der URL der Seite; `?lang=fr` wählt Französisch); ein Dash-Chat zeigt sie immer auf Englisch.

- **Vor der ersten Frage.** Sofern er ihn nicht schon akzeptiert hat, zum Beispiel in der Mobil-App, zeigt der Chat den Hinweis dazu, wie Weave seine Daten verwendet, mit der Schaltfläche **Akzeptieren**. Ein Betrachter akzeptiert ihn einmal für jede Version des Hinweises. Siehe [So verwendet Weave Ihre Daten](/de/guides/ai-assistant/weave-data-use/).
- **Während Weave arbeitet.** Das Feld zeigt den Fortschritt und die Schaltfläche **Nicht mehr warten**. Weave führt diese Frage noch bis zu etwa 250 Sekunden weiter aus, sodass die nächste Frage auf *Weave ist ausgelastet. Versuchen Sie es gleich erneut.* stoßen kann.
- **Die Antwort.** Sie führt ihre Quellen auf und nennt, wann die Daten zuletzt aktualisiert wurden, und **Abfrage anzeigen** zeigt jede Abfrage, die Weave ausgeführt hat. Ein Kopiersymbol an der Antwort kopiert ihren Text: in einer Panel-App als Markdown, in einer Dash-App, wie er angezeigt wird. Per Tastatur erreichen Sie es mit der Tabulatortaste, und die Eingabe- oder Leertaste betätigt es. In einer Dash-App wechseln sein Tooltip und sein Name für Screenreader danach etwa zwei Sekunden lang zu **Copied**. In einer Panel-App (ab 0.11.11) sind sein Tooltip und sein Name für Screenreader auf Deutsch oder Französisch, wenn der Chat es ist.
- **Ein Modell wählen.** Erlaubt die App es und hat der Workspace Premium-Modelle, die der Betrachter verwenden darf, listet eine Auswahl in dem Feld, in dem er tippt, sie nach **Standard** (in einer Dash-App **Default**) auf, dem in Weave enthaltenen Modell. Die Wahl gilt für jede einzelne Frage. Ein Betrachter, der kein Modell wählen kann, sieht keine Auswahl.
- **Wenn das gewählte Modell nicht ausgeführt wurde.** Weave antwortet mit dem enthaltenen Modell, und ein Hinweis über der Antwort nennt den Grund, zum Beispiel *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Ausgeschaltet.** Wenn ein Workspace-Administrator den Weave-Chat in den [KI-Funktionen](/de/guides/ai-assistant/weave-ai-features/) ausgeschaltet hat, meldet das Feld *Weave ist für diesen Arbeitsbereich ausgeschaltet.*
- **Themenfremd.** Weave antwortet *That's outside what this app's Weave can help with.* und führt, wenn die App Starter-Prompts hat, danach *Try asking, for example:* auf.

## Nachvollziehen, wie eine App genutzt wird

Sobald Weave eingeschaltet ist, zeigt der Abschnitt **Weave** über **Weave-Einstellungen speichern** eine Zeile wie *Letzte 30 Tage: 12 Fragen, 2 abgelehnt. In diesem Monat: 0,84 $ ausgegeben.* Die Fragen sind die, die Weave beantwortet hat. Eine abgelehnte Frage ist eine, die Weave als nicht zur App gehörend abgewiesen hat, und sie wird nur hier gezählt, sodass diese Zeile 12 beantwortete und 2 abgelehnte bedeutet. Die Ausgaben beziehen sich auf den Kalendermonat in UTC, den Monat, auf den das Monatsbudget begrenzt ist.

Der Aktivitätsbericht des Workspace führt jede beantwortete Frage, die ein Mitglied gestellt hat, als **Asked Weave in an app** mit dem Namen der App auf und führt die abgelehnten nicht auf. Siehe [Get Workspace Usage](/de/reference/workflow-steps/general/get-workspace-usage/).

## Nächste Schritte

- [Daten lesen und der angemeldete Benutzer](/de/guides/panel-apps/accessing-data/) – wie eine Panel-App Daten als ihr Betrachter liest.
- [Daten und angemeldeten Benutzer in einer Dash-App lesen](/de/guides/dash-apps/accessing-data/) – dasselbe für Dash.
- [Eine Panel-App verwenden](/de/guides/panel-apps/using/) – Build-Status, Sperren und Bearbeiten einer App.
