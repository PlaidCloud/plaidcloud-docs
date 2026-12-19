---
title: Table Create with Data
description: Write a small table you type in, or paste from a spreadsheet or CSV text, into a PlaidCloud workflow step, with no file to import.
sidebar:
  order: 48
---

## Description

The **Table: Create with Data** step writes a table from rows kept in the step itself. Use it for a small table that has no source file, such as a list of codes, a set of rates or a mapping. Each run replaces the target table, its columns as well as its rows, and creates it if it doesn't exist.

The step holds up to 500 rows and 96 KB of data. For a larger table, use an [Import CSV](/reference/workflow-steps/import/import-csv/) or [Import Excel](/reference/workflow-steps/import/import-excel/) step.

Anyone who can open the step can see its data, so don't put passwords or personal details in it.

## Target

**Target table** is the table the step writes. It must be a table, not a view.

## Columns

Each row under **Columns** is a column of the table. The buttons above the list are **Add a column** and **Remove the selected columns and their data**. Every column needs a **Column Name** of its own, and names that differ only in case count as the same name.

**Data Type** decides what the column's cells may hold:

| Data Type | What to enter |
| --- | --- |
| Text | Any text. |
| Numeric | A number, such as `-1234.56`, with up to 28 digits before the decimal point. It is rounded to 10 decimal places. |
| Currency | An amount, such as `-1234.56`, with up to 14 digits before the decimal point. It is rounded to 4 decimal places. |
| Integer | A whole number from -2147483648 to 2147483647. |
| Big Integer | A whole number from -9223372036854775808 to 9223372036854775807. |
| Boolean | `true` or `false`. |
| Date | A date, such as `2026-12-31`. |
| Timestamp | A date and time, such as `2026-12-31 17:30:00`. |

An empty cell is written as null.

## Data

Fill in the rows under **Data**. The buttons above them are **Add a row** and **Remove the selected rows**, and the count on the right shows how many of the 500 rows you have used.

A cell that doesn't match its column's data type is marked, and its tooltip says what to enter.

## Paste Rows

1. Click **Paste…** above the rows.
2. Paste cells copied from a spreadsheet, or CSV text. The options are set to match the text, and the preview shows what goes into the step.
3. Change an option if the preview isn't what you expect.
4. Click **Apply**.

| Option | What it does |
| --- | --- |
| Contains headers on first row | Reads the first row as column names instead of data. |
| Detect data types | Sets each column's data type from the pasted data. A column of codes with leading zeros, such as `007`, stays **Text**. It starts ticked when the pasted data sets the columns, and can't be used with **Add to the rows**. |
| Existing rows | **Replace the rows** keeps the step's columns, **Add to the rows** keeps its rows too, and **Replace the columns and the rows** starts again from the pasted data. Shown when the step has columns. |
| Delimiter | What separates the cells. Choose **None (one column)** when each line is a single cell. |
| Decimal separator | Whether numbers are written 1,234.56 or 1.234,56. |
| Date format | Whether the day or the month comes first. Shown when a pasted date doesn't start with the year, and needed before you can click **Apply**. |

When the step already has columns, the pasted cells go into the columns their headers name. Case, spaces and punctuation don't matter, so a *Cost Center* header fills a `cost_center` column. A pasted column whose header matches none is left out, and the window names it. When the paste has no headers, or none of them names a column, the cells go in by position. Blank lines are left out.

Currency signs, thousands separators and negative amounts in brackets are understood, so `(£1,234.50)` becomes -1234.50. Cells that still don't match their column's data type are marked in the preview and then in the step, for you to correct.

## What's Checked When You Save

Saving is refused until the step has a target table and at least one column, every column has a name of its own, no cell is marked, and the data is within the limits. The step checks its columns and data again each time it runs, before it changes the target table.

## Related

- [Import CSV](/reference/workflow-steps/import/import-csv/)
- [Import Excel](/reference/workflow-steps/import/import-excel/)
- [Table Faker](/reference/workflow-steps/tables/table-faker/): fill a table with generated test data
