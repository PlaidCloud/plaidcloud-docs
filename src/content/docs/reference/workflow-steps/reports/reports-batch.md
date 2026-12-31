---
title: Reports Batch
description: Generate batch PDF reports from a PlaidCloud workflow step to produce multiple reports from templates with varying data inputs.
sidebar:
  order: 2
---

## Description



Renders many PDF reports from a single Typst template, driven by a control table. One report is produced per row of the control table, with each row's column values used as parameters in that report's rendering.

Common use: customer statements (one PDF per customer), per-unit financials (one PDF per business unit), invoices (one PDF per order). Compare with [Report Single](/reference/workflow-steps/reports/report-single/) for one-off report generation.

The template is a folder in the workspace's reports Git repository. Pick one under **Report template** on the **Output** tab, or select **New template…** to start from a starter. **Edit template** opens the editor, where the row menu previews any batch row. See the [Report Developer Guide](/reference/workflow-steps/reports/typst-templates/) for writing templates and [What a Template Receives](/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#one-report-for-each-batch-row) for how a batch row reaches the template.

A file the template reads that isn't there is a warning, not an error: each row renders what it can, and the step finishes with a warning that names the path. A template that isn't there is a warning too, but then the step draws nothing. A file path the template builds while it runs is stood in for the same way. Only a path no disk can hold, such as a name too long for a file, stops the render, and so does a template that reads inside a data file's empty stand-in as if it held data.


## Names the Template Reads

The template reads each source on the **Columns** tab, and each target column of the **Batch Record Values Data Source** mapping on the **Source** tab, by its name. There is no constants section: each batch row supplies the template's values for its report. New sources are named `new_source`, `new_source_2` and so on, which the template can read as they are.


## Use a Row's Values in Filters and Expressions

A source's filters and column expressions can name a batch column in braces, so that each report reads its own rows, as in `table.customer == "{customer}"`. What a value may be depends on where its placeholder stands:

- **Inside quotes**, it can be any text, with quotation marks and backslashes in it too. A missing (NULL) value goes in as the word `None`.
- **Outside quotes**, it must be one number as Python writes it (`5`, not `05` or `5,000`), `True`, `False`, `None`, or a list of text and numbers. A missing (NULL) value goes in as `None`, and an empty text is refused. Put a date or any other text in quotes.
- **To choose a column by its name**, write `get_column(table, "{measure}")`, not `table.{measure}`.

A row with a value that can't stand where it is fails with a message that names the source, the column, and the value. The other rows still render.


## What's Checked When You Save

Every source and batch column name must be given, its own, and readable by the template — the same rules as [Report Single](/reference/workflow-steps/reports/report-single/), with batch columns in place of constants: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Saving with a batch source table chosen but an empty batch mapping fills the mapping from that table, as Populate would.


## What a Template Can't Run

A template reads only files in the workspace's reports repository, can't write a file and can't download a package, as for [Report Single](/reference/workflow-steps/reports/report-single/#what-a-template-cant-run).


## Empty Batch Table

When the batch source table has no rows, the step finishes successfully with a warning that names the batch table, and no reports are produced.


## When a Row Fails

A row whose report fails doesn't stop the other rows from rendering their PDFs. The step then finishes with an error that names each failed row by its row number, its filename where it can be built, and the reason, as in *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. The step renders the batch in parts, and each count in the error covers one part, not the whole batch. Rows are numbered from 0, in the order the step reads the batch table. A long error can be cut short, so it may not name every failed row.

Before a row's report renders, the step removes the file that row's last run left at the same path, so a row that fails leaves no old PDF for a later step to deliver as this run's. With no template to render, the old file of every row is removed and nothing is drawn. See [Each Run Replaces the Last PDF](/reference/workflow-steps/reports/report-single/#each-run-replaces-the-last-pdf).

When part of the run stops before it finishes and stops again when it's retried, for example because it ran out of memory or couldn't start, the error gives that reason, with the memory limit when it ran out of memory. It also says how many rows that part of the run was rendering and gives up to the first three of their row numbers. Some of those rows may already have their PDF.


## Examples

No examples yet...
