---
title: Document Steps
description: Manage documents in PlaidCloud workflows with steps for file conversion, copying, renaming, deleting, and PDF operations.
sidebar:
  label: Document Steps
  order: 6
---

Workflow steps for operating on files stored in document accounts. Use these to move, transform, and convert documents alongside your data workflows.

## File Operations

- [Copy document file](/reference/workflow-steps/document/copy-document-file/) · [Copy document directory](/reference/workflow-steps/document/copy-document-directory/)
- [Create document directory](/reference/workflow-steps/document/create-document-directory/)
- [Delete document file](/reference/workflow-steps/document/delete-document-file/) · [Delete document directory](/reference/workflow-steps/document/delete-document-directory/)
- [Directory listing](/reference/workflow-steps/document/directory-listing/) — write a table of the files in a folder
- [Update Excel cells](/reference/workflow-steps/document/document-excel-update/) — write values into chosen cells of a workbook, or format them
- [Refresh PlaidXL workbook](/reference/workflow-steps/document/refresh-plaidxl-workbook/) — refresh a PlaidXL workbook's tables and cells into a copy, without opening Excel
- [Fix file extension](/reference/workflow-steps/document/fix-file-extension/)
- [Rename document file](/reference/workflow-steps/document/rename-document-file/) · [Rename document directory](/reference/workflow-steps/document/rename-document-directory/)

Copy and rename steps treat a missing source as normal. When the file, or the folder to copy or rename, is missing, or the folder is empty, the step does nothing, finishes with a warning that names the path, and the workflow continues. A scheduled run over a folder that has no files that day no longer fails.

## Encryption

- [Encrypt file · Decrypt file](/reference/workflow-steps/document/encrypt-decrypt-file/) — AES, Blowfish, or an Excel workbook password

## PDF Operations

- [Compress PDF](/reference/workflow-steps/document/compress-pdf/)
- [Convert image to PDF](/reference/workflow-steps/document/convert-image-to-pdf/)
- [Convert PDF or image to JPEG](/reference/workflow-steps/document/convert-pdf-or-image-to-jpeg/)
- [Merge multiple PDFs](/reference/workflow-steps/document/merge-multiple-pdfs/)

## Image Operations

- [Crop image to headshot](/reference/workflow-steps/document/crop-image-to-headshot/)

## Text Operations

- [Concatenate files](/reference/workflow-steps/document/concatenate-files/) — join multiple files into one
- [Document text substitution](/reference/workflow-steps/document/document-text-substitution/) — find/replace inside a document

## Encoding Conversion

- [Convert document encoding](/reference/workflow-steps/document/convert-document-encoding/) — choose target encoding
- [Convert document encoding to ASCII](/reference/workflow-steps/document/convert-document-encoding-to-ascii/)
- [Convert document encoding to UTF-16](/reference/workflow-steps/document/convert-document-encoding-to-utf-16/)
- [Convert document encoding to UTF-8](/reference/workflow-steps/document/convert-document-encoding-to-utf-8/)

## See Also

- [Convert Dashboard to PDF](/reference/workflow-steps/document/dashboard-to-pdf/)
- [Delete Old Files](/reference/workflow-steps/document/document-delete-old-files/)
- [Document accounts](/guides/documents/adding-accounts/) — connect document accounts before using these steps
- [Documents guide](/guides/documents/) — task-oriented walkthroughs for the same operations
