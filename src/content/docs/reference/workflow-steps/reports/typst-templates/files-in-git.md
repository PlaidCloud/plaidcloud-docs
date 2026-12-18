---
title: Template Files in Git
description: Where a Typst report template's files live in the workspace's reports Git repository, how a template imports and reads other files, and how History compares and restores versions.
sidebar:
  order: 5
---

A template is a folder in the workspace's **reports** repository on PlaidCloud Git. A workspace without PlaidCloud Git, or one whose repository isn't created yet, gets a warning in the editor and from a step, and nothing renders; the repository is created on the workspace's next platform update.

## The Template Folder

- The folder holds a `main.typ`, the file the step renders, and any files it uses. The step's **Report template** stores the main file's path, such as `statement/main.typ`; a folder you type under **Type a path…** gets `main.typ` added.
- A step reads the repository at the version that was newest when it started, so one batch renders every row from the same version, whatever is saved while it runs.
- The workspace theme is the `_theme` folder. It isn't a template folder, and **New template…** refuses it.
- The top folder `plaid` is the report library. A template can't read or save a file under it.
- A path can't hold a `.`, `..` or `.git` segment, an empty segment, or a character from `?#%\`, and its top folder can't be `.forgejo`, `.gitea` or `.github`.

## Imports, Images and Data Files

A path in a template is relative to the file that names it. A path that starts with `/` is from the root of the repository, so templates can share files.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

The renderer fetches a file when a template asks for it. A file that isn't in the repository is a warning, not an error: an image or data file is replaced by an empty stand-in, and an imported file by one whose functions draw nothing, so the rest of the report still renders. A path the template builds while it runs is stood in for the same way. Two cases still stop the render: a path no disk can hold, such as a name too long for a file, and a template that reads inside a data file's empty stand-in as if it held data.

For an image you want to skip, use `img` from the library. It takes a path from the root of the repository, draws `missing` (nothing, by default) when the file isn't there, and warns.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **New file** adds a text file, named relative to the template's folder, such as `parts/lines.typ`. **Upload image** adds a PNG, JPEG, GIF or SVG file, and can't replace `main.typ`. Text files such as `.csv` and `.json` are made with **New file**.
- A template can't download a package. Only what PlaidCloud ships, such as the barcode package behind the library's `qr` and `barcode`, loads; any other `@preview` import fails.
- Contributors can also push to the repository with any Git client, and a push is a version like a save.

## Who Can Read and Save

Anyone who can read documents in the workspace can open a template and use **Test render**, **Send me a test**, **History** and its comparisons. **Save**, **New template…**, **Create and open**, **Upload image** and **Restore this version**, and on the theme **Save theme** and **Upload logo**, need permission to contribute to the workspace's Git; without it those buttons are disabled. **Fields**, the preview, **Test render** and **Send me a test** also need permission to read query data, because they run the step's own queries.

A save, a new template and a restore are each one version authored by the person who did it. A save holds at most 200 files and 5 MB. A save of a folder someone changed after you opened it is refused, and when the repository has moved, the warning's **Reload, keeping my edits** keeps yours. A save of another template, or of the theme, in between is no conflict.

## History, Compare and Restore

**History** opens *History - statement*, listing the folder's versions, newest first, under **Change**, **By** and **When**. Only versions that touched the folder are listed.

- **Show changes** compares the selected version with the current one, file by file, as *added*, *deleted* or *changed*. A file that isn't text, or is past the length shown, has no text comparison.
- **Preview this version** draws that version's first pages with the step's data.
- **Restore this version** puts the folder back as one new version on top of the current one, so nothing is lost and you can undo it the same way. Edits you haven't saved in the editor are replaced. A file that can't be kept is named: *Restored, except files that cannot be kept*.
