---
title: Number Documents
description: Give each document in a table its number from a gap-free series, release the numbers of documents that failed, or hand a series back to the system it came from.
---

## Description

**ERP: Number Documents** gives each document in a table the next number of its series, with no gaps and no number given twice. A document keeps its number: when the same document comes through again, in this run or a later one, it gets the number it already has. Use it before posting when the documents need numbers that the ERP doesn't assign, such as invoice numbers that must run without gaps.

A series is identified by its key across the whole workspace, so key each series per company and environment, such as `PROD:1000`. A series belongs to the project that first seeds it or issues, releases or rolls back from it, and only that project's steps change it:

- In another project, the step leaves the series as it is. Its documents get the status `not_owned`, a seed for it isn't applied, a rollback skips it, and a warning says the series belongs to another project.
- When the project that owns a series is deleted, the series belongs to the next project that uses it. A series that is rolled back belongs to the next project that seeds it.
- A series made before your workspace was upgraded to this release belongs to the first project that uses it after the upgrade.

## Configuration

The **Settings** tab has four sections.

- **What to do** — the **Action**: **Issue numbers**, **Release numbers of failed documents** or **Roll a series back**.
- **Documents** — the **Table** of documents, its **Series column** (`series_key` when left blank) and its **Document column** (`document_key` when left blank). A document key identifies the document across runs: rows that share one get one number. Rows with no series or no document key are left out, with a warning that counts them.
- **Seed** — the **Seed table**, with the columns `series_key` and `last_value`.
- **Output** — the **Result table**, with one row per document: `series_key`, `document_key`, `number` and `status`.

### Issue Numbers

Each document that has no number yet gets the next number of its series, in order of document key. A document that already holds a number keeps it, with the status `kept`; a new number has the status `issued`.

A series starts from a seed. Until a series is seeded, it issues nothing: its documents get the status `not_seeded`, and a warning says to add the series to a seed table. In a seed table, `last_value` is the number last handed out, so the first number issued is the one after it, and `0` starts the series at 1. A seed only moves a series forward:

- A series that already issued past the seed is kept where it is, with a warning.
- A seed above where the series stands moves it up to the seed, with a warning: another system handed out the numbers in between, and they are never issued here.

A seed row with no `last_value`, or one that isn't a whole number, is skipped with a warning, and so is a series that appears in the seed table more than once.

### Release Numbers of Failed Documents

Release takes back the numbers of documents that failed and won't be presented again, so the next documents issued reuse them. Only the end of a series can be taken back:

- Of the documents in the table, the one holding the series' last number is released, with the status `released`, then the one holding the number below that, and so on down, while each holds the last number left.
- A number below another document's number stays with its document, with the status `not_tail`, and a warning counts those documents. Presenting that document again reuses its number; if it is never presented again, its number is a gap.
- A number at or below the series' seed is never released.
- A document with no number has the status `not_issued`.
- If the last number of the series [may have posted](#numbers-that-may-have-posted), it isn't released: its document keeps it, with the status `posted`, and a warning counts them. The documents below it keep theirs, with the status `not_tail`.

Release the same documents every time the step runs: a number that stayed because others held numbers after it is released once those are. Never release a document that may still have posted, or one that failed once and posted later. Release doesn't read the seed table.

### Roll a Series Back

Rolling back hands a series back to the system it came from. It reads only the **Seed table**, where `last_value` is the highest number that posted. Every number above it is voided, with the status `voided`, unless it [may have posted](#numbers-that-may-have-posted), and the series is removed, so it issues nothing until it is seeded again. The numbers up to `last_value` stay on record.

A number above `last_value` that [may have posted](#numbers-that-may-have-posted) isn't voided: it stays on record with the status `posted`, and every other number below it stays with the status `kept`. A warning names the highest number kept, and the system you hand the series back to should carry on after it.

- A blank `last_value` rolls the series back to its seed.
- A `last_value` below the series' seed is skipped, with a warning, because the seed was set or raised after the last number posted.
- A series this workspace doesn't have is skipped.

Stop every run that uses the series before you roll it back.

### Numbers That May Have Posted

Release and rollback keep every number that may have posted, so no number is ever given twice; a number that is kept but never posted is a gap. A number may have posted when a Live posting in the [Posting Register](/guides/connections/posting-register/) carries it, or when a Live posting that carries no number and wasn't rejected was written or updated anywhere in the workspace after the number was issued.

So that release and rollback can tell which numbers posted, keep the `series_key`, `number` and `document_key` columns of this step's **Result table** on the table that the [Post Documents](/reference/workflow-steps/export/post-documents/) step reads. Each of its postings then carries its document's number, and a Live posting is refused unless that number was issued to the document (see [Numbered Documents](/guides/connections/post-documents/#numbered-documents)).

## Posting Mode

The step follows the run's [posting mode](/guides/workflows/run-a-workflow/#choose-a-posting-mode):

- **Live** issues, releases or rolls back for real.
- **Simulate** works out the same result and keeps none of it. An issued number shows as `would_issue`, with the number a Live run would give, and a number a release would take back stays `kept`. A rollback lists the numbers it would void as `voided`, and its warning says they would be voided. Warnings about what a Live run would change start with `Simulate:`.
- **Off** skips the step.

## Missing Tables

A **Table** or **Seed table** that isn't there, or that lacks one of the columns the step reads, isn't an error: the step skips it with a warning that names it, and issues nothing for it. A table with no documents finishes with a warning, too.

## Related

- [Deliver Documents](/reference/workflow-steps/export/deliver-documents/) — send numbered documents by email or copy them to a document account, once each.
- [Post Documents](/reference/workflow-steps/export/post-documents/) — post a table of documents to the ERP systems you have set up.
- [Choose a Posting Mode](/guides/workflows/run-a-workflow/#choose-a-posting-mode)
- [Export Steps](/reference/workflow-steps/export/)
