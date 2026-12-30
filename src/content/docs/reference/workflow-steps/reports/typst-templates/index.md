---
title: Report Developer Guide
description: Write a Typst template for a Report Single or Reports Batch step, keep it in your workspace's reports Git repository, and draw it with PlaidCloud's report library and theme.
sidebar:
  order: 3
---

A [Report Single](/reference/workflow-steps/reports/report-single/) or [Reports Batch](/reference/workflow-steps/reports/reports-batch/) step renders each PDF from a template written in [Typst](https://typst.app/), a markup language for documents. The template is a folder in your workspace's **reports** Git repository, so every save is a version you can compare and restore.

This guide covers only what PlaidCloud adds: the editor, the data a template receives, the files in Git, the workspace theme, and the `/plaid/v1` library. PlaidCloud renders with Typst 0.15.1. For the language itself, use Typst's own documentation: the [tutorial](https://typst.app/docs/tutorial/), the [reference](https://typst.app/docs/reference/) and its pages on [scripting](https://typst.app/docs/reference/scripting/) and [tables](https://typst.app/docs/reference/model/table/). Typst's site shows its newest release, so when a page there doesn't match what you see, read the [changelog](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, variables, constants and the row picker.
- [Template Files in Git](/reference/workflow-steps/reports/typst-templates/files-in-git/) — the folder, imports, images, history and who can save.
- [The Workspace Theme](/reference/workflow-steps/reports/typst-templates/workspace-theme/) — logo, colors, fonts, paper and footer.
- [The Report Library](/reference/workflow-steps/reports/typst-templates/library-reference/) — formatting, page furniture, `keep-table`, `qr`, `barcode` and charts.
- [Fonts, Limits and Warnings](/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — what the renderer has, where it stops, and what each warning means.
- [Report Cookbook](/reference/workflow-steps/reports/typst-templates/cookbook/) — a recipe for each starter.

A file the template reads that isn't there is a warning, not an error: the step renders what it can and finishes with a warning that names the path. A template that isn't there is a warning too, but then the step draws nothing. A file path the template builds while it runs, such as from a field, is stood in for the same way. Only a path no disk can hold, such as a name too long for a file, stops the render, and so does a template that reads inside the empty stand-in for a missing data file as if it held data. A mistake in the template itself, such as a misspelled field, is an error, shown with its line in the editor.

## Getting Started

1. In a Report Single or Reports Batch step, open the **Output** tab. The **Report Template** group holds the **Report template** list, with **Edit template** and **New template…** beside it.
2. Select **New template…**. The button is disabled, with the tooltip *Changing report templates needs permission to contribute to the workspace's Git.*, when you don't have that permission.
3. In **New report template**, choose a starter under **Start from**, type the folder to create in **Folder in the workspace's reports repository**, and select **Create and open**. The dialog shows the file it will create, as *Will create statement/main.typ*. A folder that already holds any file asks *statement already holds a template. Replace it?* first, and **Replace** deletes its other files.
4. Edit `main.typ`. The preview redraws a moment after you stop typing; **Refresh preview** redraws at once.
5. Select **Save** to commit the changed files in one version under your name.
6. Select **Test render** to download one real PDF, or **Send me a test** to email it to yourself.
7. Back in the step, pick the folder in **Report template**.

### Starters

Every starter except **From this step's data** uses the workspace theme, so the logo, colors and footer are already right; **Label** takes only the theme's fonts and colors, because a label is its own small page. Each starter's card in the dialog, except **From this step's data**, which keeps its icon, shows its first page, drawn with sample data on your workspace theme, and a change to the theme redraws them. [The Report Cookbook](/reference/workflow-steps/reports/typst-templates/cookbook/) shows the idea behind each one.

| Starter | What it gives you |
|---|---|
| **Statement** | One customer per PDF: lines, balance, terms. |
| **Invoice** | Bill-to, line items, tax and total due. |
| **Letter** | Letterhead, address block, merged paragraphs. |
| **Tabular report** | A titled table that repeats its header on every page. |
| **Cover page** | A title page to put in front of any pack. |
| **Management report** | A cover, then a summary table for each section of the data, with a bar chart under each table that has a number column and a text column. |
| **Label** | One 100 × 60 mm label for each row, with text and a barcode. |
| **Blank** | The theme, a heading and a line that shows how to read a field. |
| **From this step's data** | Lays out every field of the step's data as a first draft, on its own A4 page with 2 cm margins. |

**From this step's data** appears only when you open the dialog from a step, because it reads that step's sources, variables and constants.

### Open or Type a Template

**Edit template** opens the template the list shows. The first entry of the **Report template** list is empty and reads *Pick a template*; the entries after it are the folders in the reports repository that hold a `main.typ`. **Type a path…** opens **Template path**, where you enter the template's folder or its main file, such as `statement/main.typ`, and select **Use this path**. A path may hold `{name}` variables, filled in when the step runs, for example `{year}/statement`. Such a path isn't one template, so **Edit template** asks you to edit the folder it resolves to.

## The Editor

The **Report Template** window holds your files, the step's fields, a preview and the problems found.

| Part | What it does |
|---|---|
| **Save**, **History** | **Save** commits the changed files. [**History**](/reference/workflow-steps/reports/typst-templates/files-in-git/#history-compare-and-restore) lists versions. |
| **Test render**, **Send me a test** | Render the step's data into a PDF you download, or email to you only. |
| **Workspace theme** | Opens the [theme editor](/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Insert** | Adds a snippet at the cursor, also opened with Alt+I: **QR code**, **Barcode**, **Chart** (**Bar chart**, **Line chart**, **Pie chart**, **Donut chart** or **Sparkline**), **Totals table** or **Header and footer**. A snippet reads the step's fields when it has any; a code takes the first field that looks like a link or an ID, and otherwise the first field. |
| **Files** | The template's folder, with **New file**, **Upload image** and **Download**. The workspace theme's files are listed too, as *_theme/theme.json (workspace theme)*. **Download** offers **Template and sample data (.zip)**: the saved folder with the `plaid/v1` library and `sample.json`, so it compiles with the standard Typst command line tool. |
| **Fields** | The step's sources, **Variables** and **Constants**, with **Search fields**. Click a field to insert it at the cursor. |
| **Preview** | The first pages of the render, with the row picker. *Checked on the current compiler* appears beside the title when the render had no error, and hovering it shows the Typst version. |
| **Problems and warnings** | One line per problem, with its **Kind** (**Error** or **Warning**), **Location** and **Message**. Open a line to jump to its place in the file. **Fix with Weave** works on the selected error. |

### Fix with Weave

Select an error under **Problems and warnings**, then **Fix with Weave**. Weave gets the file on screen and the error, and its corrected file replaces the editor's text as one undo step, with a note explaining the change. Nothing is saved: review the change, then select **Save**. The button works only for an error in the file you have open, not for a warning, and needs the permission that **Save** needs. If you edit the file while Weave works, its fix isn't applied. *Weave is not available in this workspace.* appears when the workspace has no Weave; any other failure, such as AI features turned off, a spend limit or a provider error, shows *Weave could not fix this file.*

### Preview, Test Render and Send Me a Test

All three run your unsaved edits, and read the step's own settings as they stand in the form, saved or not.

- The preview draws up to the first five pages, with *Showing the first 3 of 12 pages.* when there are more.
- **Test render** renders one real PDF and downloads it. Nothing is written to a document account.
- **Send me a test** renders the row as the step will and emails the PDF to you only, to the address on your PlaidCloud account. The subject reads *Test: statement, row 1*, and the warnings are listed in the email. Without an email address on your account it refuses.

The preview, **Test render** and **Send me a test** read the first 100 rows of each table and stop at the interactive time limit in [Fonts, Limits and Warnings](/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#limits). A run of the step reads every row.

### Save

**Save** commits every changed file as one version. It refuses with *The template changed since you opened it.* when someone saved the folder after you opened it. The warning then offers **Reload, keeping my edits**, which reads their version and keeps your edits in the editor. A save holds at most 200 files and 5 MB.
