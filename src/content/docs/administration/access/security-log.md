---
title: Security Log
description: See who added, changed, deleted or viewed members, access and objects in your workspace, narrow the list by category, member, action or text, read further back, open an event's detail, and export a period to a CSV file.
---

**Security log** lists who added, changed, deleted or viewed members, access and objects in your workspace, newest first and grouped by day. Open it from **Security log** under **Security** in the rail of the **Identity** tab.

## Who Can See It

The Security log needs the `identity.security_log.read` permission, the same permission as [Usage Reports](/administration/access/usage-reports/#who-can-see-it). Without it the rail item isn't shown.

The same permission shows **Recent security events** on the Identity **Overview**: the five newest events of the last 7 days.

## Choose a Period

The page header has the periods **7 days**, **30 days**, **90 days**, **This year** and **Custom…**, and the **Refresh** button (circular arrows).

- **7 days**, **30 days** and **90 days** end today and start at midnight of their first day, in your time zone.
- **This year** is the last 365 days, today included. It loads three months at a time, newest first, and a notice above the list says how far it has loaded. A button naming the months, such as **Load June to August**, loads the three months before. To get the whole year at once, [export it](#export-to-a-csv-file).
- **Custom…** shows **From** and **To**. The period runs from the start of the earlier day to the end of the later one.

The Security log opens on the last 7 days, or on the last of **7 days**, **30 days**, **90 days** and **This year** that you chose. **Refresh** reads the period again, and a period chosen with one of those four runs to today again.

The screen reads a period a page at a time and shows the events as they arrive. Until it has read the whole period, the header of the list counts the events *in the days loaded so far*. Once it has, it counts the period's events, and the note beside the count says *Newest first · times in your time zone*. If a page can't be loaded, the screen keeps what it has, says which events couldn't be loaded and lets you try again.

## Read Further Back

The bar under the list says how far back the screen has loaded, and *That is everything from …* once it has the whole period.

- **Show the 7 days before** adds the seven days before the period on screen, keeping what is already loaded. It shows once the whole period is loaded, and when a period has no events.
- **Jump to a date…** opens a calendar. The day you pick becomes the last of seven days shown, and the filters are cleared.

## Narrow the List

A row of chips sorts the events into categories: **All**, **Members & admins**, **Groups**, **Access & sharing**, **Objects**, **API clients** and **Tables & data**. Each chip counts the loaded events that the other filters leave, so choosing a chip doesn't change the counts.

| Chip | What its events are about |
|---|---|
| **Members & admins** | Members |
| **Groups** | Security groups |
| **Access & sharing** | Project access, data sharing and warehouse access |
| **API clients** | API clients |
| **Tables & data** | Tables, namespaces, table clones, Lakehouse users, queries, compute restarts and table restores |
| **Objects** | Projects, project merges, agents, agent probes, Weave settings, data connections, environments, warehouses, usage reports, notices, Security log exports, and anything else the log records |

The **What** column names what each event is about.

Under the chips:

- **Search** finds text in the message, the member's name or email, or the kind as the log records it, such as `lakehouse.table`, in any case.
- **Member** is **Anyone** or one of the members named in the loaded events.
- **Action** is **Any action**, **Added**, **Changed**, **Deleted** or **Viewed**.

The chips, **Search**, **Member** and **Action** narrow the events already loaded. When none match once the whole period is loaded, **Clear filters** shows them all again.

## Read the List

The list has the columns **Time**, **Member**, **Action**, **What** and **Detail**. Each day starts with its date, with *Today* or *Yesterday* where it applies, and its number of events. The day where loading stopped counts its events *so far*. An event that a service account did names it for what it acts for:

- A project's service account shows as its project's name and *(project service account)*, such as *Budget (project service account)*. It uses the project's current name.
- An agent's shows as the name the agent had when it was created and *(agent service account)*.
- A member's API client shows as the client's name and the member who owns it, such as *Reporting (API client of Ada Lovelace)*.
- Any other service account shows as the client's name and *(service account)*.

The CSV file names service accounts the same way. A member or service account PlaidCloud can't find, such as a project's service account after the project is deleted for good, shows as *Unknown member*, and in the CSV file as `User "<id>" - Not Found`.

When one member does the same action to many items of one kind within the same minute, they are one row, such as *104 tables deleted*. **Show all 104** lists them under it, and **Hide** folds them again.

The list shows 300 rows at a time. **Show 300 more rows**, or as many as are left, shows the next ones.

## Open an Event

Select a row to open **Event detail**. For a row that stands for many events, select one of the rows **Show all** lists.

**Event detail** shows:

- **When**: the date and time in your time zone, with the time in UTC.
- **Member**: who did it, with their email if they have one. For a member PlaidCloud can't find, their id is shown instead.
- **Action**: the action and what it was done to.
- **Detail**: the event's message. A structured message is laid out one value per line.

When the event names a member, **See this member's events** beside them reads only that member's events for the period on screen, with the filters cleared. A notice above the list says so, and **Show everyone** reads everyone's again.

**Copy as text** copies the event to your clipboard. **Show events around this time** opens the day before the event to the day after, with the filters cleared and the event's row marked.

## Export to a CSV File

**Export** in the page header opens **Export to a file** beside the list, or above it on a narrow screen.

1. Under **Period**, keep **The period on screen**, or choose **Choose dates…** and set **From** and **To**.
2. Under **Events**, choose **All events** or **Only what my filters show**. **Only what my filters show** is available while a chip other than **All**, a **Member**, an **Action** or a **Search** is chosen. It isn't available for a member who has no id in the log. While **See this member's events** is on, **All events** becomes all of that member's events, and **Everyone's events** is added.
3. Select **Export**.

The file holds the events you chose for the whole period, including the ones the screen hasn't loaded. You can keep working while it builds, and it downloads when it's ready. **Cancel** stops the export. When you cancel an export or it stops before the end, nothing is saved, so you never get a partial file.

An export covers at most 366 days. A longer period is refused: export it in parts.

The file is CSV, newest event first, with the columns Time (in UTC), Member, Email, Action, Category, Kind and Message. Action, Category and Kind are as the log records them, such as `update`, `data` and `lakehouse.table`. A cell that begins like a formula, such as with `=`, `+`, `-` or `@`, starts with an apostrophe, so a spreadsheet shows it as text. Each export is itself recorded in the Security log, with its period and any filters.

## Sign-Ins and Sessions

The Security log doesn't list sign-ins. Each member's sign-ins are on their page in **Members**, and the sessions open now are in **Sessions**. **Open Members** and **Open Sessions** under the list go there when you can open them.

## Over the REST API and MCP

Both endpoints need the `identity.security_log.read` permission.

| Request | What it returns |
|---|---|
| `GET /rest/v1/identity/log/events` | The events from now, or from `before`, back to `since`, newest first, a page at a time. Each page reads at most 7 days and holds up to `limit` events, 5,000 by default and at most; events that share a timestamp stay together on one page. Pass a page's `next` back as `before` for the page after it. `next` is null once `since` is reached, and `through` says how far back the page read. |
| `GET /rest/v1/identity/log/export` | The events from `since` up to, not including, `until`, as a CSV file, newest first. A period longer than 366 days is refused. |

Both take the filters `member` (a member's id), `action` (`add`, `update`, `delete` or `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` or `data`) and `text` (up to 200 characters, matched as **Search** matches).

The MCP tool `identity_log_search` returns one page of the newest events of the last `days` (30 by default), or between `start_date` and `end_date`, 25 unless you ask for more, up to 100, with `next_cursor` while older events remain. Pass it back as `cursor` for the next page. Events that share a timestamp can appear again in the next response.

## Related

- [Member Management](/administration/access/member-management/)
- [Usage Reports](/administration/access/usage-reports/)
- [Managing Security Groups](/administration/access/managing-security-groups-and-assignments/)
