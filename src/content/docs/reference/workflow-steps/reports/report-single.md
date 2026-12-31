---
title: Report Single
description: Generate a single PDF report from a PlaidCloud workflow step using templates, data sources, and configurable layout options.
sidebar:
  order: 1
---

## Description



Renders a PDF report from a Typst template, populated with data from one or more PlaidCloud tables. Use this for formal, formatted reports — invoices, financial statements, regulatory filings, branded summaries.

The template is a folder in the workspace's reports Git repository. It defines the layout (page size, fonts, fixed text, table placement); the input tables supply the variable data. Compare with [Reports Batch](/reference/workflow-steps/reports/reports-batch/) when one template needs to produce many reports (for example, one per customer).

Pick a template under **Report template** on the **Output** tab, or select **New template…** to start from a starter. **Edit template** opens the editor, with a preview, a test render and a version history. See the [Report Developer Guide](/reference/workflow-steps/reports/typst-templates/) for writing templates, and [What a Template Receives](/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) for the data the step hands over.

A file the template reads that isn't there is a warning, not an error: the step renders what it can and finishes with a warning that names the path. A template that isn't there is a warning too, but then the step draws nothing. A file path the template builds while it runs is stood in for the same way. Only a path no disk can hold, such as a name too long for a file, stops the render, and so does a template that reads inside a data file's empty stand-in as if it held data.


## Names the Template Reads

The template reads each source on the **Source** tab, and each constant under **Report Constants (Fixed Values)**, by its name. New sources are named `new_source`, `new_source_2` and so on, which the template can read as they are; rename them to say what they hold.

A source's filters and column expressions can name a constant in braces too, by the same rules as a batch column. See [Use a Row's Values in Filters and Expressions](/reference/workflow-steps/reports/reports-batch/#use-a-rows-values-in-filters-and-expressions).


## What's Checked When You Save

Every source and constant name must be:

- **Given** — a blank name is refused.
- **Its own** — two sources, two constants, or a source and a constant can't share a name, because the template would see only one of them: *Source name 'sales' is also a constant name; rename one of them.*
- **Readable by the template** — letters, digits and underscores, starting with a letter or underscore: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Not a word the template reserves** — `True`, `False`, `None`, `true`, `false`, `none`, `not` and `self` read as something other than your data: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## What a Template Can't Run

A template is drawn in its own private folder, so it can't reach beyond its report: it reads only files in the workspace's reports repository, it can't write a file, and it can't download a package. Only what PlaidCloud ships, such as the barcode package behind `qr` and `barcode`, loads.

A file the template asks for that isn't in the repository, or a path no disk can hold, is a warning that names it, and an empty stand-in is used. See [Template Files in Git](/reference/workflow-steps/reports/typst-templates/files-in-git/#imports-images-and-data-files).

## Each Run Replaces the Last PDF

Before a report renders, the step removes the file the last run left at the same path. A report that fails, or never starts, leaves no old PDF for a later step to deliver as this run's. A file that can't be removed is overwritten by the new one. [Reports Batch](/reference/workflow-steps/reports/reports-batch/) does the same for each row.

A step with no template to render removes the old file too: none is picked, its path can't be resolved with this run's variables, it isn't a Typst template, or it isn't in the repository. The step draws nothing and finishes with a warning. With no new PDF to overwrite it, an old file that can't be removed fails the step.

## When the Run Stops Early

When the step's run stops before it finishes and stops again when it's retried, for example because it ran out of memory, the error gives the reason, as for [Reports Batch](/reference/workflow-steps/reports/reports-batch/#when-a-row-fails).


## Examples

No examples yet...
