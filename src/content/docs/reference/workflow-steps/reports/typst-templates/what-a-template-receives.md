---
title: What a Template Receives
description: The data a Report Single or Reports Batch step hands to a Typst template — sources, variables, constants and the batch row — and how the editor's row picker shows it.
sidebar:
  order: 4
---

A template starts with one dictionary, `data`, that the step builds for each report. Import it with the rest of the library:

```typ
#import "/plaid/v1/lib.typ": *
```

## What Is in `data`

`data` holds, by name:

| What | Where it comes from | Its shape in `data` |
|---|---|---|
| A table source | A source set to **Multiple Records (Table)** | An array with one dictionary per row, all rows. |
| A record source | A source set to **Single Record** | One dictionary: the first row, or an empty one when the source has no rows. |
| Variables | The workflow's and project's variables, as the run resolves them | One entry each, by variable name. |
| Constants | **Report Constants (Fixed Values)** on Report Single | One entry each, cast to the **Data Type** you chose, such as **Text**, **Numeric** or **Integer**, or to a comma-separated list. |
| Batch row | Reports Batch: the row being rendered, by its column names | One entry for each column of the row. |

When two of these share a name, a constant or a batch column wins over a record source, a record source over a table source, and any source over a variable. The template reads a source by the name you gave it in the step; the rules for those names are in [What's Checked When You Save](/reference/workflow-steps/reports/report-single/#whats-checked-when-you-save).

## Reading a Field

Write `data.at("name", default: "")` for a field that may be missing. Writing `data.name` for a field that isn't there stops the render, and the editor explains *The data has no field "name"* with the spelling to check. A record source with no rows reads as an empty dictionary, so its fields come out blank with `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` gives the rows of a table source that can make a table row, and an empty array for anything else, so a template can ask it of any value.

A null in the source reads as `none`. Numbers and dates may reach the template as text, so format them with `number`, `money`, `percent` and `date`, which read numeric and `YYYY-MM-DD` text as they read numbers and dates. A value they can't read is shown as given, with a warning.

## One Report for Each Batch Row

A Reports Batch step renders one PDF for each row of its **Batch source table**. Inside that PDF, the row's columns are top-level fields of `data`, next to the variables and sources. The same values fill `{column}` in **Target file name** and **Target directory**, so a name such as `statement_{customer_id}` writes one file for each row. On Report Single the constants fill them in the same way.

The step reads the sources again for every row, with the row's values available to each source's where clause, so a source can select its own customer's lines.

## The Fields Panel and the Row Picker

The editor builds `data` from the step's settings as they stand in the form, saved or not.

- **Fields** lists each source with the columns of its first row and a sample value, marked *(table)* or *(record)*, then **Variables** and **Constants**. The **Constants** group shows the batch row's columns on Reports Batch. Click a column to insert the code that reads it: inside a loop, the loop's row variable.
- The row picker in **Preview** moves between batch rows with the previous-row and next-row buttons. The button between them reads *Row 3 of 120*, and the row's first two text values show beside it. Select it for a menu: **Longest table**, **Longest text** and **Empty table** jump to the row of the batch that breaks a layout most likely, judged on the first 100 rows of the batch, with its size (**Empty table** shows none), or read *None in the data*; **Find text in a row...** jumps to the first row that holds the text in any value, ignoring case; **Use this row as sample data** saves the row as `sample.json` in the template's folder, as one version, which needs the permission that **Save** needs. The note under the picker, that a row's table is empty, shows only for the first empty row the picker flags. Report Single has the one row.
- The preview, **Test render** and **Send me a test** read at most 100 rows of each table. A run reads all of them, so a template that is slow on a long table can pass the preview and still stop at the run's time limit.

If a source's table can't be found, the editor lists a warning and leaves that source out of the data.
