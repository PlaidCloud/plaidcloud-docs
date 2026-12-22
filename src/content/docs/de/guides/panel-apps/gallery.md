---
title: Die App-Galerie
description: Nehmen Sie eine Studio-App oder ein Dashboard in die Galerie auf oder entfernen Sie sie, und erstellen Sie aus einer aufgelisteten App oder einem aufgelisteten Dashboard eine neue App oder ein neues Dashboard.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

Die Galerie ist das Regal, in dem Ihr Workspace fertige Panel-Apps, Dash-Apps und Dashboards bereithält. Jeder, der das Projekt einer aufgelisteten App ansehen kann, kann in einem Projekt, das er bearbeiten kann, seine eigene Kopie erstellen und ändern, sodass eine gute App zum Ausgangspunkt wird, anstatt dass Leute sie neu aufbauen.

## Eine App aus der Galerie erstellen

1. Wählen Sie in **Apps** **Neue App** > **Studio**.
2. Wählen Sie unter **Starten mit** **Aus der Galerie**.
3. Wählen Sie unter **Galerie-App** eine App aus. Ihre Beschreibung erscheint unter der Auswahl.
4. Benennen Sie Ihre App, wählen Sie ihr **Projekt** und wählen Sie **Erstellen**.

Sie können auch **Neue App** > **Aus der Galerie…** wählen, um die Galerie für sich allein zu durchsuchen. Sie listet jede App mit ihrem Namen, ihrem Projekt und ihrer Beschreibung auf, dazu **Vorlage verwenden…**. Die Galerie listet nur Apps in Projekten auf, die Sie ansehen können.

Die neue App ist eine Kopie der Dateien der aufgelisteten App. Ihre Kopie und das Original sind getrennt: Eine Änderung an einer ändert nie die andere.

## Ein Dashboard aus der Galerie erstellen

1. Wählen Sie in **Apps** **Neue App** > **Aus der Galerie…** oder oben auf der Seite **Galerie**.
2. Wählen Sie über der Liste **Dashboards** oder durchsuchen Sie die Galerie. Wählen Sie ein Dashboard aus.
3. Wählen Sie **Vorlage verwenden…**.
4. Wählen Sie in **Neues Dashboard aus der Galerie** das **Projekt**, in das es kopiert werden soll, und wählen Sie **Dashboard erstellen**.

Sie benötigen Bearbeitungszugriff auf dieses Projekt und müssen das Projekt der Vorlage ansehen können. Die Kopie enthält die Diagramme des Dashboards, gehört Ihnen, wird mit der Standardzielgruppe des Projekts geteilt und trägt den [Workspace-Stil](/de/guides/dashboards/dashboard-styles/#der-workspace-stil). Sie ist vom Original getrennt.

Es werden nur die Diagramme des Dashboards kopiert, und nur die, die auf Tabellen des Projekts der Vorlage aufbauen. Jedes wird mit der gleichnamigen Tabelle in Ihrem Projekt verbunden. Ein Diagramm, dessen Tabelle in Ihrem Projekt fehlt oder das eine Abfrage liest, wird ausgelassen, ebenso ein Filter darauf. **Dashboard mit Warnungen erstellt** listet auf, was ausgelassen wurde, und **Dashboard öffnen** öffnet die Kopie.

## Ihre App auflisten

Sie benötigen Bearbeitungszugriff auf das Projekt der App. Nur Apps, die in [Panel Studio](/de/guides/panel-apps/studio/) erstellt wurden und zu einem Projekt gehören, können aufgelistet werden; Server- und WASM-Apps nicht.

1. Öffnen Sie die App in Studio und wählen Sie **Galerie…**. Die Schaltfläche ist nur für eine App verfügbar, die zu einem Projekt gehört.
2. Wählen Sie in der Galerie **Diese App auflisten…**.
3. Geben Sie eine **Beschreibung (wird auf der Galeriekarte angezeigt)** ein.
4. Wählen Sie **In Galerie aufnehmen** und bestätigen Sie.

Um die Beschreibung zu ändern, wählen Sie **Eintrag aktualisieren**. Um die App aus der Galerie zu entfernen, öffnen Sie **Galerie…**, wählen Sie **Eintrag verwalten…** und dann **Aus der Galerie entfernen**. Auch das Verschieben der App in ein anderes Projekt nimmt sie aus der Galerie.

## Ihr Dashboard auflisten

Die Eigentümer eines Dashboards und Workspace-Administratoren können es auflisten, wenn es zu einem Projekt gehört. Ein Dashboard, das ein Generator verwaltet, etwa die Dashboards für Abschluss und Konsolidierung, kann nicht aufgelistet werden.

1. Öffnen Sie in **Erkenntnisse** **Dashboards** und wählen Sie in der Zeile des Dashboards **In Galerie auflisten…**.
2. Geben Sie eine **Beschreibung (wird auf der Galeriekarte angezeigt)** ein, bis zu 500 Zeichen.
3. Wählen Sie **In Galerie aufnehmen** und bestätigen Sie.

Das Fenster zeigt dann **Dieses Dashboard ist in der Galerie aufgelistet.** Wählen Sie **Eintrag aktualisieren**, um die Beschreibung zu ändern, oder **Aus der Galerie entfernen**, um es zu entfernen. Wählen Sie in der Galerie selbst die Karte aus und wählen Sie **Eintrag verwalten…**.

## Wer was sehen kann

Jeder, der das Projekt eines aufgelisteten Dashboards ansehen kann, kann es mit seinen Diagrammen in eigene Projekte kopieren. Jeder, der das Projekt einer aufgelisteten App ansehen kann, kann den Quellcode der App lesen, einschließlich später von Ihnen veröffentlichter Änderungen. Legen Sie in den Dateien einer aufgelisteten App keine Passwörter oder privaten Notizen ab. Wenn Sie eine App auflisten, werden Sie zuvor um Bestätigung gebeten, und das Auflisten wird im Audit-Protokoll aufgezeichnet.

Wer aus der Galerie erstellt, erhält nur eine Kopie der Dateien im eigenen Ordner der App. Repository-Details, Verbindungen oder Webhook-Einstellungen der App sehen diese Personen nie.

## Nächste Schritte

- [Panel Studio](/de/guides/panel-apps/studio/) – bearbeiten und veröffentlichen Sie die Kopie, die Sie erstellen.
- [Das Panel-App-Kit](/de/guides/panel-apps/app-kit/) – die Komponenten, aus denen die meisten Galerie-Apps bestehen.
