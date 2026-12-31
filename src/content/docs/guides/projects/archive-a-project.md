---
title: Archive a Project
description: Archive PlaidCloud projects to preserve completed work, free up workspace resources, and maintain a clean project environment.
sidebar:
  order: 6
---

## Creating an Archive


Projects normally contain critical processes and logic, which are important to archive. If you ever need to restore the project to a specific state, having archives is essential. 



PlaidCloud allows you to archive projects at any point in time. Creation of archives complements the built-in point-in-time tracking of PlaidCloud by allowing for specific points in time to be captured. This might be particularly useful before a major change or to capture the exact state of a production environment for posterity.



**Full backup**: This includes all the data tables included in a project. The archive may be quite large, depending on the volume of data in the project.


**Partial backup:** This can be used if all of the project data can be derived from other sources. If this is the case, it is not necessary to archive the data in the project and have it remain elsewhere. Partial archives save time and storage space when creating the archive.



To archive a project:


1. Open Analyze
2. Select the “Projects” tab
3. Select the project, then choose **Export Project Archive** from the **Actions** menu (or right-click the project and choose **Export Project Archive**)

The window names the project it will archive in its title bar, so you can confirm you have the right one before you start.

### While the Archive Runs

The export window closes as soon as PlaidCloud has accepted the request, and a progress window follows the archive from there. You can leave that progress window open to watch it, or send it to the background and carry on working — the archive runs on the platform either way, and closing the progress window does not stop it.

A notification tells you how it ended: that the archive was written, which tables went in without their data, or, if it failed, why. You do not need to keep the window open to get it.

:::note
A large project can take anywhere from a few seconds to an hour to archive, depending on how much table data it includes. A long-running archive is normal and does not mean anything has gone wrong — wait for the notification rather than starting a second export, which would archive the project again from scratch.
:::

### Tables Whose Data Cannot Be Included

Occasionally a table listed in a project no longer has any data behind it — for example, a table that was never built, or whose data was removed outside the project. The archive is still written: those tables are left out of the table data, and the export finishes with a message naming them. Everything else — the project configuration, workflows, table definitions, and the data for every other table — is archived as normal.

The archive records which tables went in without their data, and restoring it names them again at the end of the restore rather than presenting them as complete. A table whose definition was still readable comes back with its columns and no rows; one whose definition had gone too comes back as an entry with no table behind it. Re-run the workflow that builds a table to fill it in.

:::note
A scheduled archive records skipped tables in the system log rather than showing you a message, since nothing is on screen to show it to. Check the export message when it matters which tables were included.
:::

### If You Cannot Read the Project's Tables

Reading a project's tables is a separate permission from reading the project itself, and an archive depends on both. If you can open a project but do not have table read access, the archive is still written — it simply carries no table data, and no table definitions either, since both sit behind that same permission. The export finishes with a message naming the tables that were left out, identified by their internal ids rather than their names, because the names come from the definitions the archive did not include.

An archive taken this way is a copy of the project's configuration — its workflows, variables, dimensions, views and layouts, as far as you are entitled to read each of them — and not of its data. **Restoring it recreates no tables at all**, so it is not a backup you can rebuild the project's data from. Check the export message before relying on one.

Unlike the tables described above, this is not something re-running a workflow corrects — the data was never read in the first place. Ask a workspace administrator to grant you read access to the project's tables, then take the archive again.

:::caution
This applies to scheduled archives too, which run as a particular member. Where that member does not have table read access, every archive the schedule produces is configuration-only, and the shortfall is recorded in the system log rather than shown to anyone. If you keep scheduled archives as backups, confirm the member they run as can read the project's tables.
:::

### If the Project Uses Row Access

Taking an archive reads the project's tables, so [Row Access](/administration/access/managing-security-groups-and-assignments/#managing-row-access) applies to it as it does to any other read. On each governing column the archive carries the rows your groups are granted. Where you hold no grant on a column, what you get depends on how that column was declared: one left to deny by default gives you no rows at all, one declared to allow everything by default leaves that column unfiltered. A table carrying none of the governing columns is archived whole, and a project Architect archives every row whatever the grants say. A scheduled archive runs under the project's own identity rather than yours, so it archives every row.

An archive taken by a member holding only some of the grants is a partial copy of the project's data, and a column left to deny by default means a table can come back empty rather than merely narrowed. Restoring such an archive rebuilds the project with those rows missing, and nothing in the restore says so, because as far as the archive is concerned the rows were never there.

:::caution
Where you need an archive you can rebuild the whole project from, take it as a member who reads the project whole.
:::

### If the Export Fails

An export that fails now reports the failure. Previously an archive could report as finished when it had not been written, leaving you to discover the missing file later — most often when you came to restore it. A failed export now says so, so treat a reported success as a genuine one and check the message on anything that reports an error. The same applies to the other export types, not just project archives.

## Restoring an Archive


Once you have an archive, you may want to restore it. You can restore an archive into a new project or into an existing project.



To restore an archive:


1. Open Analyze
2. Select the “Projects” tab
3. Choose **Import Project Archive** from the **Actions** menu (or the toolbar) and select the archive to restore
4. Choose whether to **Create New Project** or **Import Into Existing Project**, and pick what to bring across from the selection tree
5. Click **Import Project**

The import runs in the background. A progress window shows how far it has got, and a message tells you when it finishes, with an email too if anything was left out. If the import cannot start — because the project you chose is locked, say — the window stays open and tells you why.


An archive is checked as it is opened. One holding content a project archive never contains — a file that would land outside the archive's own folder, a link that points outside it, or settings that try to create anything other than plain data — is refused before anything from it is restored.


You do not have to bring the whole archive. The selection tree lists what the archive holds by type — workflows, steps, tables, dimensions, data editors, user-defined functions — and anything you tick brings its dependencies with it.


### When Part of an Archive Does Not Import


An import keeps going when part of the archive cannot be restored. As long as the archive can be read and the project itself can be set up, the project is imported, and anything that could not be restored is listed in its import result. If the archive cannot be read, or the project itself cannot be set up, the import fails and tells you why, and a new project is removed. An import into an existing project can also stop before it finishes. Anything it had already restored stays in the project. The message and email say that the import stopped, and the import result says when and why, and lists what it could not restore before then.

When anything was left out, the message and email at the end of the import say so, and the message links to the **Import Result** window. The window names each item by type and name, gives the reason, and groups the items under these headings:

- **Not imported** — the item is not in the project.
- **Created without data** — the table, view or dimension is in the project but holds no data, because its data could not be read or loaded.
- **Warnings** — the item imported, but there is something to check, such as columns the warehouse converted to the table's column types.
- **Variables that kept this project's value** — the project already had a variable with that name, so it kept its own value.

The most serious items are listed first, and the window says so when there are more than it lists. To open the window again later, select the project on the **Projects** tab and choose **View Import or Copy Result** from the **Actions** menu, or right-click the project.

The result stays on the project until someone dismisses it, or a later import into the same project replaces it. Click **Dismiss Result** to remove it for everyone who can open the project; nothing in the project changes. Dismissing needs edit access to the project, and the project must not be locked.


### Retrying What Did Not Import

Click **Retry failed items** in the **Import Result** window to import again just the items under **Not imported** and **Created without data**, from the archive the import read. The button reads **Retry** followed by the number of items, such as **Retry 3 failed items**, or **Retry 3 listed items** when the window lists only some of the failures. Items that name a whole part of the archive rather than one item, such as an analysis path or a project setting, are not retried, and neither are warnings or variables that kept the project's value.

- It needs write access to the project and a role other than Explorer (the button's hint says Architect or Manager), and the project must not be locked. Where the button is dimmed, hover over it to see why.
- The archive must still be at the path the import recorded. If it has moved, the window says so; put it back, or import it again.
- A confirmation says how many items it will retry. It also says that the retry replaces what these items depend on that is already in the project with the archive's copy, and that every project and workflow variable takes the archive's value, so a variable that kept the project's value at import takes the archive's value now.
- Failures the import did not record are not retried; the confirmation says how many. Import the archive again to cover them.

The result of the retry replaces the list in the window.

### Restoring Into a New Project


The new project is private to you, whoever could open the project the archive came from. Before you share it, as described in [Managing Project Access](/guides/projects/managing-projects/#managing-project-access), check two things:

- **Data shares** come across from the archive, so the projects they name can reach the new project's tables too. Delete the ones you don't want under **Access & sharing**.
- **Row access** doesn't come across. If the project the archive came from restricted rows, set it up again first. See [Managing Row Access](/administration/access/managing-security-groups-and-assignments/#managing-row-access).


A project restored into a new project keeps the archive's settings: the default document account, default table storage, time travel days and connection environment all come across, so steps whose file selectors say **Project Default** read the account the source project used without anyone setting it again. See [Setting a Default Document Account](/guides/projects/managing-projects/#setting-a-default-document-account).


Where a setting in the archive can't be used here — a document account or connection environment this workspace doesn't have, or a table storage or time travel value that isn't valid — the project takes the usual default instead (no document account, the **Default** connection environment, **Standard** table storage, one day of time travel), and the import result lists the setting under **Warnings** so you know to pick one.


Whatever state the source project was in when it was archived, the restored project arrives unlocked and ready to use.


### Importing Into an Existing Project


Importing into a project that already exists adds to it rather than replacing it. Two things decide what happens where the archive and the project both hold the same item.


**You need to be able to change the target project.** An import into a project you hold no role on is refused, as is an import into a project that has been locked to prevent changes — checked before anything is read or written, so a refused import leaves the project untouched.


**The project keeps its own settings.** Its name, identifier, data connection environment, storage defaults, document account, ERP posting mode, access type, access lists, data shares and row-access grants are all left as they are. Only the contents you selected are brought in.

A step set to **Project Default** carries that setting across, not an account — once restored, it resolves to whatever default the project has, not the one it had when archived.


### Duplicate Items


Where an incoming item is the same item as one already in the project, you choose what happens to it:


- **Overwrite duplicate items with incoming data** — the version in the archive replaces the one in the project.
- **Create new copy of duplicate items** — the project keeps what it has, and the incoming one is added alongside it with ` copy` appended to its name (and a counter, if that name is taken too). This applies to workflows, steps, tables, dimensions, data editors, views and user-defined functions.


**Project and workflow variables are the exception.** A variable is identified by its name, so there is no way to add a second copy of one without renaming it into something nothing refers to. Where the project already defines a variable the archive also carries, the project's own value is kept and the import result lists the variables it left alone. If you want the archive's value, set it on the variable afterwards.


One thing to know: this matching is by identity, not by name. An item that came from the same project originally — anything the archive was exported from, or a copy of it — is recognised as the same item. Two items that merely happen to share a name are treated as different items, and both will be present after the import.

### If a Table Comes Back Without Its Data


Restoring a table's data depends on its columns lining up with the table it is going into — the same names in the same order, because that is what a load goes by. Where they do not line up, that table's data is left out and the table is listed in the import result under **Created without data**, the same way a table whose data was not in the archive is. A difference in a column's stored type alone does not hold the data back: the data loads, and the table is listed under **Warnings** with the columns the warehouse converted.


An import whose tables all failed to load their data still keeps the project. Its closing message says that none of the table data could be loaded, and so does the import result. If an import finishes with every workflow, table and dimension in place, read its closing message before assuming the rows came with them.


## Archiving Schedule


Archives can also serve as a periodic backup of your project. PlaidCloud allows you to manage the backup schedule and set the retention period of the backup archives to whatever is most convenient or desired.


Since all changes to a project are automatically tracked, archiving is not necessary for rollback purposes. However, it does provide specific snapshots of the project state, which is often useful for control purposes and/or having the ability to recover to a known point.



To set an archiving schedule:


1. Open Analyze
2. Select the “Projects” tab
3. Click the backup icon
4. Choose a directory destination in a **Document** account
5. Choose the backup frequency and retention
6. Choose which items to backup
7. Click “Update”
