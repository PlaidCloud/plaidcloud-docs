---
title: Reports Batch
description: Generate batch PDF reports from a PlaidCloud workflow step to produce multiple reports from templates with varying data inputs.
sidebar:
  order: 2
---

## Description



Renders many PDF reports from a single RML template, driven by a control table. One report is produced per row of the control table, with each row's column values used as parameters in that report's rendering.

Common use: customer statements (one PDF per customer), per-unit financials (one PDF per business unit), invoices (one PDF per order). Compare with [Report Single](/reference/workflow-steps/reports/report-single/) for one-off report generation.


## Names the Template Reads

The template reads each source on the **Report Data** tab, and each target column of the **Batch Record Values Data Source** mapping, by its name. There is no constants section: each batch row supplies the template's values for its report. New sources are named `new_source`, `new_source_2` and so on, which the template can read as they are.


## What's Checked When You Save

Every source and batch column name must be given, its own, and readable by the template — the same rules as [Report Single](/reference/workflow-steps/reports/report-single/), with batch columns in place of constants: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Saving with a batch source table chosen but an empty batch mapping fills the mapping from that table, as Populate would.


## What a Template Can't Run

A template can't run code, write a file or read an external entity: the step leaves those parts out and finishes with a warning, as for [Report Single](/reference/workflow-steps/reports/report-single/#what-a-template-cant-run).


## Empty Batch Table

When the batch source table has no rows, the step finishes successfully with a warning that names the batch table, and no reports are produced.


## When a Row Fails

A row whose report fails doesn't stop the other rows from rendering their PDFs. The step then finishes with an error that names each failed row by its row number, its filename where it can be built, and the reason, as in *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. The step renders the batch in parts, and each count in the error covers one part, not the whole batch. Rows are numbered from 0, in the order the step reads the batch table. A long error can be cut short, so it may not name every failed row.

When part of the run stops before it finishes and stops again when it's retried, for example because it ran out of memory or couldn't start, the error gives that reason, with the memory limit when it ran out of memory. It also says how many rows that part of the run was rendering and gives up to the first three of their row numbers. Some of those rows may already have their PDF.


## Examples

No examples yet...
