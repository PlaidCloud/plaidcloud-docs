---
title: Document Text Substitution
description: Perform text find-and-replace substitutions in documents within a PlaidCloud workflow step for automated content transformation.
sidebar:
  order: 15
---

## Description

Find-and-replace inside a text file. Replace specific strings or placeholders with new values — useful for templating (replacing a placeholder such as `CUSTOMER_NAME` with an actual name) or for sanitizing text (removing or redacting specific strings).

Works on UTF-8 text files (TXT, CSV, JSON, XML, HTML, RML) of any size. A file that isn't UTF-8 text, such as a PDF or an Office document, fails the step.

## Inputs

- **Input File or Directory** — the file, or a folder of files, to change.
- **Destination File or Directory** — where the result is written. The result is always written to the input's document account; the destination sets the path.
- **Compression** — No Compression, Zip, GZip, BZip2, Zstandard, LZ4, Snappy, LZO or Deflate (zlib) for the output. Snappy and LZ4 are written in the block format Spark and Hadoop read, and LZO as an `lzop` file.
- **Text Replacement Operation Order** — one row per replacement, each giving the original text and its replacement. Variables can be used in the replacement.

## How It Works

- Replacements run top to bottom, and each one works on the result of those above it — so a replacement can change text that an earlier row put there.
- Matching is exact and case-sensitive, and every occurrence is replaced.
- A row whose original text is empty is ignored.
- For a folder, each file is written into a folder named after the destination, without its extension, under the file's own name.
- Files in subfolders are included. When several share a name, the step works on the one nearest the top of the folder, and its warning names up to five of the others. Files already in the folder the results go to are left out when that folder is inside the input folder.
- If the input path does not exist or has no files in it, the step finishes with a warning that names the path and processes nothing, and the workflow continues.

## Examples

| Original | Replacement | `Dear CUSTOMER_NAME,` becomes |
|---|---|---|
| `CUSTOMER_NAME` | `Acme Ltd` | `Dear Acme Ltd,` |
