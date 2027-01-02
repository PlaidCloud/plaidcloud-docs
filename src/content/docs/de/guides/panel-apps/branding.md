---
title: Projekt-Branding und App-Projekte
description: Legen Sie Markenfarben und ein Logo einmalig für ein Projekt fest, damit alle Panel-Apps darin einheitlich aussehen, und weisen Sie Panel-Apps beim Veröffentlichen oder später einem Projekt zu.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/branding.md
---

Eine Panel-App gehört zu einem Projekt. Das Projekt erfüllt für die App zwei Aufgaben: Es ist der Ort, an dem die App standardmäßig ihre Tabellen liest, und es enthält die Farben und das Logo, die die App trägt. Legen Sie das Branding einmal fest, und jede App im Projekt übernimmt es.

## Ein Projekt mit Branding versehen

1. Öffnen Sie das Projekt und wechseln Sie zur Registerkarte **Startseite**.
2. Klicken Sie in der Gruppe **Panel App Branding** auf **Edit Branding**.
3. Legen Sie beliebige Farben fest. Klicken Sie auf ein Farbfeld, um eine Farbe auszuwählen, oder geben Sie einen Hex-Wert wie `#0078d4` ein.
4. Wählen Sie optional ein Logo aus.
5. Prüfen Sie die **Vorschau** und klicken Sie dann auf **Speichern**.

Nur Manager und Architects können das Branding speichern. Andere Projektmitglieder sehen das Formular schreibgeschützt.

**Reset to default** löscht alle Farben und das Logo. Beim Speichern wird das gesamte Branding ersetzt, sodass eine Farbe, die Sie leer lassen, auf den PlaidCloud-Standard zurückgeht.

### Farben

| Einstellung | Was sie einfärbt |
|---|---|
| **Brand** | Schaltflächen, die aktive Registerkarte, Schieberegler-Griffe und andere primäre Steuerelemente. |
| **Brand accent** | Sekundäre Akzente. |
| **Brand hover** | Ein primäres Steuerelement, solange der Mauszeiger darüber steht. |
| **Brand pressed** | Ein primäres Steuerelement, solange es gedrückt wird. |
| **Header background** | Die Kopfzeile der App. |
| **Header text** | Der Titel und der Benutzername in der Kopfzeile. |
| **Link** | Links. |
| **Text on brand** | Text, der auf einem Steuerelement in der Markenfarbe steht. |

Diese acht sind die einzigen Einstellungen. Farben müssen 3-stellige oder 6-stellige Hex-Werte sein. Flächen, Fließtext und Rahmen behalten in Hell und Dunkel den PlaidCloud-Look, sodass ein Branding eine App nicht unlesbar machen kann.

### Logo

Das Logo ist ein Bild aus einem [Dokumentenkonto](/de/guides/documents/) im Workspace des Projekts.

1. Laden Sie das Bild in einen Ordner namens `branding` auf oberster Ebene des Dokumentenkontos hoch.
2. Wählen Sie in **Edit Branding** das **Dokumentenkonto** und dann unter **Image in the branding/ folder** das Bild aus.

Das Logo kann eine PNG-, JPEG-, GIF-, WebP- oder SVG-Datei mit bis zu 512 KB sein. Es erscheint auf der rechten Seite der Kopfzeile der App. Das Bild muss direkt in `branding/` oder in einem Ordner darin liegen, und jeder, der das Branding speichert, muss das Konto lesen können.

### Dunkler Modus

Eine App, die im dunklen Design geöffnet wird (`?theme=dark` oder `theme="dark"` in der App), kann ihre eigene Marke haben. Legen Sie `dark_tokens` und `logo_dark` mit `PUT /dashboard/panel/brand` über die REST-API fest. Im dunklen Modus ersetzen die dunklen Farben die passenden hellen, und das dunkle Logo ersetzt das helle. Eine App ohne dunkle Marke verwendet die hellen Farben und das helle Logo.

**Branding bearbeiten** ändert nur die helle Marke. Beim Speichern bleiben die dunklen Farben und das dunkle Logo unverändert.

### Wann Änderungen erscheinen

Eine App liest ihr Branding, wenn die Sitzung eines Betrachters beginnt. Gespeicherte Änderungen werden beim nächsten Öffnen oder Neuladen der App sichtbar.

## Eine App einem Projekt zuweisen

### Beim Veröffentlichen

Der Dialog **Server-Panel-App veröffentlichen** enthält unter **Verzeichniseinstellungen** eine Auswahl **Projekt**. Wählen Sie das Projekt, dem die App gehört. Sie benötigen Zugriff auf das Projekt, um darin zu veröffentlichen. Das Projekt steht fest, sobald die App veröffentlicht ist; um eine App zu verschieben, verwenden Sie wie unten beschrieben **Zuweisen**.

Eine App, die mit einem Projekt veröffentlicht wurde, liest standardmäßig die Tabellen dieses Projekts, sodass `table("sales")` kein Projektargument benötigt.

### Für vorhandene Apps

1. Öffnen Sie **Apps**.
2. Klicken Sie in der Zeile der App, die Sie verschieben möchten, auf das Stift-und-Lineal-Symbol (Projekt zuweisen…) oder wählen Sie in Panel Studio **Projekt zuweisen…**.
3. Im Dialog **Projekt zuweisen** nennt **Aktuelles Projekt** das Projekt der App oder **Kein Projekt**. Bei einer App in einem Projekt steht **Projekt** zunächst auf diesem Projekt. Wählen Sie das Projekt, in das Sie die App verschieben möchten.
4. Nach einer kurzen Pause zeigt der Dialog, wie viele Personen den Zugriff verlieren und wie viele ihn erhalten, etwa *2 verlieren den Zugriff · 5 erhalten Zugriff*. Wenn Sie Workspace-Mitglieder sehen können, nennt er sie auch, jeweils bis zu 25, danach *und N weitere*; andernfalls zeigt er nur die Anzahl. Ist niemand betroffen, steht dort *Niemand verliert oder erhält Zugriff.*
5. Klicken Sie auf **Zuweisen**.

Wenn Sie das eigene Projekt der App wählen, erscheint *Keine Änderung: … ist bereits in ….*, und **Zuweisen** bleibt ausgeschaltet. Kann PlaidCloud in der Vorschau nicht prüfen, wer Zugriff hat, sagt der Dialog das und bietet **Erneut versuchen** an, und **Zuweisen** bleibt ausgeschaltet. Schlägt die Prüfung beim Klicken auf **Zuweisen** fehl, sagt der Dialog das, und Sie können erneut auf **Zuweisen** klicken. Die Auswahl eines Projekts ändert nichts, bis Sie auf **Zuweisen** klicken. Die Spalte **Projekt** in **Apps** zeigt das Projekt jeder App.

Eine Panel- oder Dash-App kann weder in das Projekt einer installierten App mit App-Rollen noch aus diesem heraus verschoben werden. Sobald Sie in **Projekt zuweisen** ein solches Projekt wählen, zeigt der Dialog *Eine App kann nicht in das Projekt einer installierten App oder aus ihm heraus verschoben werden. Aktualisieren Sie die App stattdessen oder installieren Sie sie neu.* Die Aktion `assign_project` von `panel_deployment_manage` lehnt das Verschieben über MCP genauso ab.

### Zugriff

Eine App in einem Projekt öffnet sich nur für Mitglieder dieses Projekts. Eine App in einem aus dem App-Katalog installierten Projekt mit App-Rollen öffnet sich stattdessen für Personen, die eine der App-Rollen dieser Installation innehaben; Projektrollen gewähren darin nichts. Siehe [App-Rollen](/de/guides/projects/app-catalog/#app-rollen). Eine App ohne Projekt öffnet sich für jedes Workspace-Mitglied. Die Zahlen in **Projekt zuweisen** folgen derselben Regel, die PlaidCloud anwendet, wenn jemand die App öffnet; sie zeigen also, wer die App heute öffnen kann und wer nach dem Verschieben.

## Nächste Schritte

- [Das Panel App Kit](/de/guides/panel-apps/app-kit/) – die Komponenten, die Ihr Branding verwenden.
- [Eine Panel-App erstellen](/de/guides/panel-apps/creating/) – veröffentlichen Sie eine App in einem Projekt.
