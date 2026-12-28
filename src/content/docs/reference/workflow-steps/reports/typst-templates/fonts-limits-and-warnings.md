---
title: Fonts, Limits and Warnings
description: The fonts a Typst report template can use, including the Chinese, Japanese and Korean fallback, the time and memory limits of a preview and a run, and what each warning means.
sidebar:
  order: 8
---

## Fonts

The renderer has these font families, in the editor's preview and in a step's run:

| Family | Notes |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | The same metrics as Arial, Times New Roman and Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | The theme's default is DejaVu Sans. |
| Noto Sans CJK SC, JP, KR and TC | Chinese (simplified and traditional), Japanese and Korean. |
| Amiri | Arabic. |
| Libertinus Serif, New Computer Modern | Typst's default text and math faces. |

The whole Microsoft core fonts set, including Arial, Times New Roman and Courier New, is installed for a step's run only. In the preview they fall back to another font, so a page can wrap differently there; use the Liberation family for the same layout in both.

A family the renderer doesn't have falls back to another font, and the editor says so: *The font "…" is not installed on the server, so a fallback font is used.* with the list above.

### Chinese, Japanese and Korean

`themed` sets the body and heading fonts from the theme, each followed by Noto Sans CJK SC, so a character the theme's font lacks is drawn from it. A template that doesn't use `themed` lists its own fallback:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst falls back one character at a time. Use `"Noto Sans CJK JP"`, `"KR"` or `"TC"` in place of `"SC"` for text that should have the Japanese, Korean or traditional Chinese forms of the shared characters. The [Export to PDF](/reference/workflow-steps/export/export-to-pdf/) step and the composed report steps set the same fallback.

## Limits

| | A preview, **Test render** or **Send me a test** | A run of the step |
|---|---|---|
| Time | 20 seconds to render; the request gives up after 45 | 10 minutes for each report |
| Memory | About 1 GiB | The report pod's memory limit less 1 GiB, never under 1 GiB, and about 6 GiB by default |
| Rows read | The first 100 of each table | Every row |
| Pages | The preview draws the first 5; the test PDF has them all | All |

- A render past its limit stops with *render stopped: time limit*, or *render stopped: memory limit*. A busy renderer says *render stopped: the renderer was busy for too long, try again*, and one that failed says *render stopped: the renderer failed, try again*. A preview that takes the whole 45 seconds says *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- A step's row that stops this way fails that row alone and is named in the step's error, as [When a Row Fails](/reference/workflow-steps/reports/reports-batch/#when-a-row-fails) describes.
- A loop over a very large table is what the renderer points to when a render is slow. Do totals and filtering in the source's query rather than in the template.
- A save holds at most 200 files and 5 MB. **Show changes** shows no text comparison for a file over 200,000 characters, nor for the files after the comparisons reach that many characters together.
- **Export to PDF** lays a large table out in parts that each fit the renderer's memory, and joins them. Each part repeats the header and starts on a new page, so only the page at a part boundary can be short.

## Warnings

A warning never stops the report. The editor lists each under **Problems and warnings** as a **Warning**, and a step finishes with them. The image and font checks run only in the editor, in the preview, **Test render** and **Send me a test**, so fix them before the step runs; the other warnings in the table come from every render. An **Error** does stop it: a template that doesn't compile, such as a misspelled field read without a default, shows its file, line and column, and fails its row in a run.

| Warning | What it means |
|---|---|
| *missing file: statement/logo.png* | The template read a file that isn't in the reports repository. An empty stand-in was used, so the report still rendered. Add the file, or draw it with `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | The template names an image path in text, and the file isn't there. The render may not have read it. |
| *file not usable: … (…)* | A name that can't be a file: too long, or a folder. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` or `date` got a value it can't read and printed it unchanged. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | A `barcode` or `qr` value the kind refuses, or one with no data. See [the library's barcode table](/reference/workflow-steps/reports/typst-templates/library-reference/#barcodes). |
| *a chart drew an empty or non-numeric value as 0* | A bar or pie chart got a value that isn't a number. |
| *a pie chart drew a negative value as 0* | A pie slice can't be negative. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | A chart's `width` is more than the room it is in, so the page cuts it off. Use a share such as `100%`, or a shorter length. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | A 1D barcode with a fixed-length `width` too narrow for its value to print cleanly. See [Sizing for a 300 DPI Printer](/reference/workflow-steps/reports/typst-templates/library-reference/#sizing-for-a-300-dpi-printer). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | An image the template draws at a `width` or `height` that leaves it under 150 pixels to the inch. Only an `img(..)` or `image(..)` call with a fixed size in millimeters, centimeters, points or inches is checked. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Text in the template or its data in a script none of the renderer's fonts draw. Only letters and marks above U+024F are checked, so ordinary Latin text, symbols and emoji aren't, and the check is skipped until the renderer's background font scan finishes. See [Fonts](#fonts). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | A theme value the library can't use. See [The Workspace Theme](/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | Typst's own warning for a font the renderer doesn't have. See [Fonts](#fonts). |
| *no PDF written: template not found: statement/main.typ* | The step's template path names a file that isn't in the repository. Nothing was written, and the step finishes with a warning. |
| *This step has no template picked yet, so nothing was rendered.* | **Report template** is empty. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | The path doesn't end in `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | A `{name}` in the path has no value in this run. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* or *This workspace has no PlaidCloud Git.* | There is no reports repository to read. |
| *The batch table … has no rows; no reports were generated.* | Reports Batch only: its batch source is empty. |
