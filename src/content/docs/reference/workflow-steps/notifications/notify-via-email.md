---
title: Notify Via Email
description: Send email notifications from a PlaidCloud workflow step with customizable subject, body, recipients, and attachment options.
sidebar:
  order: 3
---

## Description


Send email notifications. Messages are sent from *[info@tartansolutions.com](mailto:info@tartansolutions.com)* email account. No outbound setup is required.



### Email Addresses


Specify any number of email recipients. Acceptable delimiters include semicolon (;) and comma (,).



### Cc, Bcc, and Reply-To

**Cc** (`cc_address`), **Bcc** (`bcc_address`) and **Reply-To** (`reply_to`) take addresses formatted like the recipients, and accept Project and Workflow Variables. Cc and Bcc recipients get the same message, and replies go to the Reply-To address. They apply to plain and Jinja template bodies. Set them in **More Email Options** on the **Message** tab.

### One Email for Each Row

In **More Email Options**, set **Send** (`request_source`) to **One email per row of a table** (`table`) and choose a **Driver Table** (`driver_table`) to send one email for each row of a table instead of a single email. **Most Rows to Email** (`row_limit`) caps the rows used and is 10,000 when left blank. A driver table with more rows than that sends the first ones and finishes with a warning that only those were emailed. The driver must be a table, not a view.

Use `{{row.column}}` in the addresses, subject, message and attachment path to fill in each row's value. Every row's email is filled in before any is sent, so a column the driver table doesn't have fails the step with no email sent. A row with no To address sends nothing for that row and the step finishes with a warning that names it.

An attachment path filled from a row (`{{row.column}}`) must be a single existing file, never a folder, so a row whose path came out wrong can't send someone else's files. A row whose value for that path is empty, whose path climbs out of its folder with `..`, or whose file is missing is sent without the attachment, with a warning that names the row. Per-row sending needs a plain body and is not available with a Jinja template body.

### Message


Specify **Subject** and **Body** as desired.



Please note that both Project Variables and Workflow Variables are available for use with this transform, in both the subject line and the message body.



Additionally, standard HTML code is permitted in the body to further customize the look of the email messages.


### Attachments


Attaching files to emails is very simple. Select a file or folder from Document to attach. If a folder is selected, every file in it and its subfolders is attached as an individual file. Variable substitution works with paths for better control of file attachments when sending out personalized emails.



To attach several documents, check **Add Attachment to Email** and list them under **More Attachments** (`attachments`) in **More Email Options**, each with an **Account ID** and a **Document Path**; they are sent with the attachment you select, and a path can use variables and row tokens the same way.

When one email is sent, rather than one for each row, an attachment path that is neither a file nor a folder with files is left out: the email is sent without it, and the step finishes with a warning that names the path. An attachment that is empty (0 bytes) is left out of an email whose message is typed in the step, not a template body, sent once or for each row: the email is sent without it, and the step finishes with a warning that names the file. An email sent with the `email_send` MCP tool always answers with `sent` and `warnings`, with a warning if its attachment isn't there.

### Priority and Plain Text

In **More Email Options**, **Priority** (`priority`) marks the message **Low**, **Normal** or **High** (`low`, `normal`, `high`), and **Send As** (`content_type`) set to **Plain text** (`text`) sends the body as plain text instead of **HTML** (`html`, the default).

### Body (Jinja Template)


The step's body is authored as a **Jinja template** rendered over one or more **frames**, producing a rich HTML email. Each frame is a named single-table selection — a Frame Name, one workflow table, and optional column selection, a where filter, and aggregation (no joins). The editor opens directly into this template — the frame list, the template body, a live preview, and a **Send Test to Me** button — with no plain-text-versus-template toggle. A **Prettify** button and an insert palette (`render_table(...)` for a frame, `{{ cloud }}`, a for-loop, and the currency/thousands/percent/date filters) help shape the template.

A frame with no columns listed includes all of the table's columns.

Reference each frame in the template as `frames['<Frame Name>'].rows` and `frames['<Frame Name>'].columns`; a single-frame template can use the top-level `rows` / `columns`, which are bound to the first frame. The template is a separate, sandboxed rendering engine — only `cloud` resolves as a workspace value, and the legacy `{project}` / `{model}` / `{date}` tokens don't resolve inside it. Steps created before Jinja authoring open with their old body auto-converted; a body that can't be converted safely stays in a plain-text fallback and keeps sending with the legacy `{token}` substitution. See [Send Templated HTML Email Notifications](/guides/workflows/notify-email-templates/) for the available template variables, the `render_table` helper, the HTML tags and attributes that survive the email sanitizer, and how existing bodies migrate.



## Examples


In this example, all of the system variables are used. Additionally, there is a small bit of HTML used to format the first line of the body. Executing this transform will send the following email:


* TO: [info@tartansolutions.com](mailto:info%40tartansolutions.com)
* FROM: [info@tartansolutions.com](mailto:info%40tartansolutions.com) (remember that all messages come from this address)
* Subject: DEMO – Workflow Analyze Demo Running
