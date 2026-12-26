---
title: Delete Old Files
description: Delete files in a document account older or newer than a chosen age, with a preview of the files before anything is removed.
sidebar:
  order: 23
---

import { Aside } from '@astrojs/starlight/components';

## Description

Deletes files in a document account based on age. Use it to keep an export or landing folder from growing without bound — drop yesterday's extracts, or clear archives older than a year.

## Configuration

### Files to Delete

- **Source File** — the document account and folder to work in. **Use Search** limits the step to files whose names match your text. To remove that limit, empty the text box: clearing **Use Search** hides it, but the step still goes by the name.
- **Modified** — **Before** deletes files last modified before the cutoff, the usual clean-up direction, and **After** deletes those modified since. The cutoff is a number of **Minutes**, **Hours**, **Days**, **Months** or **Years** ago. A month counts as 4 weeks and a year as 52 weeks.
- **Recursive** — off by default. Turn it on to include subfolders.
- **Preview** — lists the files that match now, each with its **Last Modified** time and **File Path**. It deletes nothing.

<Aside type="caution" title="Use Preview Before You Run the Step">
  Running the step always deletes: it has no dry-run mode, and deletion is not
  reversible. A wrong path with **Recursive** on reaches further than you expect,
  so check **Preview** before you schedule the step. **Preview** uses the path and
  name as you typed them, and doesn't fill in variables.
</Aside>

## What the Step Leaves Alone

- Folders. Only files are deleted.
- The whole account. With **Recursive** on, the top of a document account is refused unless the step filters by name, so a path variable that comes out empty can't clear everything.
- A file whose last modified time the account doesn't give.
- A file whose path could also mean another file. When files in a Google Drive folder share a name, for example, none of them is deleted.
- On an SFTP account, files in a folder that this one only links to.

## Related

- [Document steps](/reference/workflow-steps/document/)
- [Delete Document File](/reference/workflow-steps/document/delete-document-file/)
- [Directory Listing](/reference/workflow-steps/document/directory-listing/)
