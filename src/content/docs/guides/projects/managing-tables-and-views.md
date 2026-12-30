---
title: Managing Tables and Views
description: Manage tables and views within PlaidCloud projects including creation, configuration, permissions, and data object organization.
sidebar:
  order: 3
---

PlaidCloud offers the ability to organize and manage tables, including labels. Tables are available to all workflows within a project and have many tools and options.


In addition to tables, PlaidCloud also offers Views based on table data. Using Views allows for instant updates when underlying table changes occur, as well as saving data storage space.



Options include:


* The same table can exist on multiple paths in the hierarchy (alternate hierarchies)
* Tables are taggable for easier search and inclusion in PlaidCloud processes
* Tables can be versioned
* Tables can be published so they are available for Dashboard Visualizations

PlaidCloud uses a path-based system to organize tables, like you would use to navigate a series of folders, allowing for a more flexible and logical organization of tables. Using this system, tables can be moved within a hierarchy, or multiple references to one table from different locations in the hierarchy (alternate hierarchies), can be created. The ability to manage tables using this method allows the structure to reflect operational needs, reporting, and control.



## Finding Tables


Use **Filter** at the bottom of the list, beside the row count, to search table names and labels. Press **/** or Ctrl/Cmd+F to jump to it. The same filter applies to the tree and to the flattened list. The **All | Published** switch beside the filter narrows the list to published tables; it is set to **All** by default and applies in both the tree and the flat list.


### By Workflow

The **By Workflow** folder at the end of the **Tables** tab groups tables under each workflow that reads or writes them. Open a workflow to see its tables. The folder is a view of the same tables, so you can't move or copy anything from it.


### By Column

Select **Find column** in the toolbar of the **Tables** tab to find the tables that have a column with a given name. The search reads column names, not the data, so it is fast, and it finds only tables that have been built. The window opens on the last search you ran in that project since you opened the project, if you ran one.

Type at least two characters and the results update as you type, or press Enter to search at once. Once the results for what you typed are showing, Enter in the search box selects the highlighted table, as it does on a row. Choose how the name is matched:

* **Exact** — the whole column name, ignoring case
* **Contains** — part of the column name, ignoring case. This is the default.
* **Fuzzy** — names that are close, ignoring case, spaces, underscores and other separators, and forgiving small typos. The closest matches come first.

The window remembers the match you chose last in that browser. While the search box is empty, it lists your last five searches in the project in that browser; select one to run it again. A search counts as run, and joins the list, when you press Enter, select it from the list or act on its results.

Each table that matches is one row, with its name, its path and the first three matching columns. The line above the results counts the tables found so far while the search runs. When nothing matches with **Exact** or **Contains**, select **Try Fuzzy?** to search again with **Fuzzy**. If the search fails or stops early, select **Retry**. When the columns of some tables couldn't be read, the results say they may be incomplete.

When the results include more than one column name, chips above the list name up to 12 of them, the most common first, each with the number of tables that have it. Select a chip to list only the tables with that column, and select it again to list them all.

Expand a row to see:

* **Matched columns** — each matching column, with its type when that is text, integer, number, date, timestamp or boolean. A column shown in the warning color has a different type in other tables in the results; hover over it to see the types.
* **Fed by** — the tables read by the steps that write this table, each with the step's name
* **Feeds** — the tables written by the steps that read this table, each with the step's name

Only steps in the same project are listed.

To act on the results:

* Double-click a row, or press Enter on it, to close the window and select that table on the **Tables** tab. If a column search shown in the tree or the **All | Published** switch hides the table, it is cleared and a message tells you so. Press Ctrl+Enter, or Cmd+Enter on a Mac, to open the table in the Table Explorer instead. The Up and Down arrow keys in the search box move between rows.
* Select **Show in tree** to narrow the tree and the flattened list to the tables in the results, or to the tables of the chip you selected, and open the folders in the tree that hold them. A chip above the list names the search and counts its tables. Select the chip to open the search again, or the × on it to show every table. Refreshing the **Tables** tab runs the search again.
* Select **Copy** to copy the listed tables, one per line, with each table's name, path, matching columns and their types separated by tabs.

**Show in tree** and **Copy** are available once the search finishes with at least one table.

An AI assistant connected over MCP finds the same tables with `table_find(column=...)`. It matches the whole name, part of it, its start or its end, or close names with `column_match='fuzzy'`, and returns the types of the matching columns and, for a fuzzy match, how close the best column is.


### Search Values

To find which tables hold a value, choose **Search values in data… (slow)** from the **Actions** menu on the **Tables** tab, or right-click a table and choose it to look in that table only. Enter the value, choose **Contains** to match part of a value, and select **Search**. Each table that holds the value is listed with the columns it appears in and a few of the matching values. Double-click a table, or press Enter on it, to open it in the Table Explorer. A column opens the table filtered to the rows that match.

Before you search, know that:

* The search reads every row of every table searched, so it can be very slow and use a lot of warehouse resources. The window warns you, and the search buttons stay off until a search finishes.
* You see only rows you could already open. Row-level security applies to every search.
* Your warehouse's query history records the values you search for.
* The search covers the text columns of tables. Tables that haven't been built are skipped and named in a warning.
* Results come in pages. When the status line says the search stopped early, choose **Search more** to continue with the tables not yet searched.

An AI assistant connected over MCP uses `table_value_search`. It returns the tables and columns that hold the value, never the values themselves. When you ask the AI assistant in a project to find a value, Weave sends the names of the matching tables and columns to the language model provider.



## Import a CSV File

**To turn a CSV file into a new table in this project:**

1. Drag the file from your computer onto the project's **Tables** list, or choose **New** > **Table from CSV File** on the toolbar and drop the file onto the box or click **Choose a CSV file**.
2. PlaidCloud uploads the file to your **Personal Temp Drive**, or to the workspace's **Temp Drive** if you don't have one, and imports it into a new table at the top level of the list, named after the file: `Sales Data.csv` becomes `sales_data`. If the project already has a table with that name, the new one gets a number, such as `sales_data_2`.
3. The list refreshes with the new table selected, and **Your data at a glance** opens on it. See [Start With Your Own CSV](/get-started/quickstart/#start-with-your-own-csv) for what the panel shows.

Only files ending in `.csv` are accepted. You need permission to create tables and to write to document storage, and a locked project doesn't accept a CSV until it is unlocked. If the import fails, the window says why and your project is left as it was. PlaidCloud deletes the uploaded file from the temp drive once the import has finished, whether or not it succeeded; failing that, the temp drive deletes it after a day. An import that gets no answer, because the connection dropped or timed out, or a gateway error came back without PlaidCloud's own message, keeps the uploaded file, since the import may still finish; the temp drive deletes it after a day.

## Move


**To move a table:**


1. Drag it into the folder where you wish it to be located

To move a table to the top level of the project, drag it onto the empty space below the last row. In folder pickers, `/` is the top level of the project.

## Rename


**To rename a table:**


1. Right click on the table
2. Select the rename option
3. Type in the new name and save it
4. The table is now renamed, but it retains its original unique identifier.

## Clear


**To clear a table:**


1. Right-click the table
2. Choose **Clear Table**



## Delete


**To delete a table:**


1. Select the tables in the hierarchy
2. Open **Actions** and choose **Delete Selected Table(s)**
3. The deleted operation will check to see if the table is in use by workflow steps or Views. If so, you will be asked to remove those associations before deletion can occur.
4. Tables that aren't in use are listed in **Confirm Table Delete**, each by name with the folders it is filed in, such as *Sales (in /Finance, /Archive)*. A table filed in several folders is listed and deleted once. Click **Delete Tables** to delete them.

*Note: You can also force delete the table(s). Force deletion of the table(s) will leave references broken, so this should be used sparingly.*


### Last Read

The delete window that opens for a table that is in use shows when the table was last read, for example **Last read 3 days ago by** a person or step, so you can tell a table nobody uses from one that is still in use. PlaidCloud takes this from your warehouse's own query history and leaves out reads made by its own housekeeping.

| Warehouse | What is needed |
| --- | --- |
| Snowflake | Reads come from Access History, which Snowflake records up to about 3 hours late. The connection's role needs the `SNOWFLAKE.GOVERNANCE_VIEWER` database role (`IMPORTED PRIVILEGES` on the `SNOWFLAKE` database also works). Snowflake Standard edition has no Access History. |
| Databricks | Reads come from the lineage table, which Databricks also records with a delay, so a recent read may not show yet. The connection's identity needs `USE CATALOG` on `system`, `USE SCHEMA` on `system.access`, and `SELECT` on `system.access.table_lineage`. |
| PlaidCloud Lakehouse | Reads come from the lakehouse's own query history, kept 90 days, and nothing needs granting. It starts as each workspace is upgraded, so a read from before then isn't counted. A view records only its own name, so a read through a view doesn't count as a read of the tables under it. |

When you connect your warehouse, [the connection check](/guides/connections/external-lakehouse/#3-check-then-use-it) recommends any of these grants that are missing, each with the statement to run. They are recommended, not required: without them the warehouse connects and the window shows **Read history incomplete**.

When PlaidCloud can't read the whole history, the line says **Read history incomplete** and never reports "no reads" in its place. Anyone with direct SQL access to your warehouse can set a session tag that changes how their own reads are labelled.

An AI assistant connected over MCP gets the same answer from `table_describe(include=['last_read'])`.



## See a Table's Columns


Selecting a table opens its details panel. Its **Columns** section lists each column with its **Type** and **Description**, the description coming from **Column Properties**. Point at a row to read a long description in full.

A table that isn't in the warehouse right now, because its data expired or no step has built it, has no columns to list. The section says so and shows how many columns the table has. Run a step that writes the table to list them.


## See Where a Table Is Used


Selecting a table opens its details panel, which lists the workflow steps that touch it:


* **Table Created By** — steps that write to the table
* **Table Contributes To** — steps that read from it
* **May Reference This Table** — steps that reach a table through a variable that cannot be resolved. This section only appears when there are such steps.


Selecting another table clears these lists straight away. A step in another project that shares this project's data, such as an **Import: External Project Table** step reading this table, is listed too, without its name or workflow, because you may not have access to that project. Those steps can appear a moment after the rest.


A step can name a table outright, or reach it through a path containing a variable, such as `/Periods/{period}/Sales`. Where that variable has a current value, the step appears in the first two lists with an information icon beside it. Hover the row to see the path as the step stores it.


Treat those rows as the weaker answer they are. They describe what a run starting now would touch — not everything that has ever touched the table. Change the variable and a different table is read.


Some variables cannot be resolved. Either nothing has set the variable at all, or the value a run uses does not come from what is stored — a Workflow Loop takes its variables from data as it iterates, a Set Variable step assigns during the run, a macro is handed its variables by whichever step calls it, and a run started by a sensor carries that sensor's own details. In each case whatever is stored between runs is left over from the last one rather than a value to trust. Rather than resolve those to a table that may be the wrong one, PlaidCloud lists the steps by name under **May Reference This Table**, with the variable it could not resolve, so you can open them and check.


A step your role can't see is still listed, so you know the table is in use, but without its name or workflow, and you can't open it. It still counts when you delete the table. A step you can see is listed without any workflow your role hides. Nothing is hidden from an Architect.


*Note: When you delete tables from the **Tables** list, a step that reaches a table through a path, with or without a variable, counts as using it, even when its variable can't be resolved. The delete window lists the step, and the delete goes ahead only if you force it.*



## Create New Directory Structure


**To add a new folder:**


1. Click the New Folder button on the toolbar

**To add a folder to an existing folder:**


1. Right-click on the folder
2. Select New Folder

When the selection is inside a folder, the prompt for the new folder's name also has **Create at the top level**. Tick it to put the new folder at the top level of the project instead.


## View Data (table Explorer)


Table data is viewed using the Data Explorer. The Data Explorer provides a grid view of the data as well as a column by column summary of values and statistics. Point-and-click filtering and exporting to familiar file formats are both available. The filter selections can also be saved as an Extract step usable in a workflow.



## Publish Table for Reporting


Dashboard Visualizations are purposely limited to tables that have been published. When publishing a table, you can provide a unique name that may distinguish the data. This may be useful when the table has a more obscure name on part of the workflow that generated it, but it needs a clearer name for those building dashboards.


Published tables do not have paths associated with them. They will appear as a list of tables for use in the dashboards area.



## Mark Table for Viewing Roles


The viewing of tables by various roles can be controlled by clicking the Explorer or Manager checkboxes. If multiple tables need to be updated, select the tables in the hierarchy and select the desired viewing role from the Actions menu on the top toolbar.



## Memos to Describe Table Contents


Add a memo to a table to help understand the data.



## View Table Shape, Size, and Last Updated Time


The number of rows, columns, and the data size for each table is shown in the table hierarchy. For very large tables (multi-million rows) the row count may be estimated and an indicator for approximate row count will be shown.



## View Additional Table Attributes


**To view and edit other table attributes:**


1. Select a table
2. Click the view the table context form on the right.


## Set a Clustering Key

A clustering key names the columns a table's data is organized by, so queries that filter on them run faster. Snowflake, Databricks and Databend tables take one; on any other warehouse the key is refused, with a message naming the project's warehouse. A Databricks table takes at most four columns, because Databricks uses liquid clustering. On Snowflake, a clustering key turns on Automatic Clustering, which uses credits.

**To set a clustering key:**

1. Select the table in the **Tables** list and choose **View/Edit Table Details**.
2. Under **Clustering key**, pick a column from the list and click **Add**. Repeat for each column; column order matters. The arrow buttons beside a column move it up or down, and its remove button takes it out of the key.
3. Click **Update**. Removing every column and clicking **Update** removes the key.

**Clustering key** appears only for a table that already exists and has data in the warehouse, not for one you're creating, and not for a view, in a project on Snowflake, Databricks or Databend. Without the `analyze.table.write` role it is read-only. If the table saves but the key doesn't, the window stays open with *The table was saved, but its clustering key wasn't:* and the reason; click **Update** to try again.

The key is set on the table in the warehouse straight away. A table with no data in the warehouse yet shows no **Clustering key** group; give it a key over REST or through an AI agent, and it records the key and applies it when the table is created. PlaidCloud keeps the key when it re-creates or copies the table, including when you copy a project to another on the same warehouse. On Snowflake it also keeps the key when you restore the table to an earlier version or switch its branch. A key column the new table no longer has is left out.

Over REST, `PUT /rest/v1/analyze/table/cluster-by` takes `project_id`, `table_id` and `keys`, and an empty `keys` list removes the key; it needs `analyze.table.write`. Creating a table over REST takes `cluster_by`. An AI agent sets the key with `cluster_by` on `table_upsert`, which creates the table with the key or changes it on an existing table. A view is refused.

## Optimize a Table

On a StarRocks lakehouse, PlaidCloud writes every table as zstd-compressed Parquet, which takes less storage than uncompressed files. The compression applies to new writes. A table's existing files change when a workflow next overwrites or replaces the table, or when you optimize it.

The `optimize` action rewrites every data file of a table in place. The **Tables** list has no command for it; use REST or an AI agent. This is not **Optimization…** on a published table's menu; see [Choose a Table's Optimization Policy](/guides/data/publish/#choose-a-tables-optimization-policy).

- `POST /rest/v1/analyze/table/table-action` with `project_id`, `table_id` and `action` set to `optimize`. It needs `analyze.table.write`, and an Explorer of the project is refused.
- `table_optimize` with `action` set to `optimize`, for an AI agent.

PlaidCloud checks that the name is a table of the project; a view or a name that isn't there is refused with *Cannot optimize "…": it is not a table in this project.* Otherwise it answers `status` `started` at once and rewrites the files in the background, which takes hours for a large table. A rewrite that runs longer than 4 hours stops and fails. Optimize the same table again while its rewrite is in progress, and it answers `running` and starts nothing more, whichever server received the request. Each server runs one rewrite at a time, so another table's rewrite can make yours wait.

The table keeps its history, holds, branches and properties.

If the table changes while it is being rewritten, nothing is rewritten and the outcome is `changed`. Run `optimize` again when the table is quiet.

For 7 days after an Optimize of the table ends, every `optimize` answer for that table carries `last_result`: its `status` (`success`, `changed` or `failed`) and `finished_at`, the time it ended. A failed rewrite is also logged by PlaidCloud. Asking again starts another rewrite unless one is already running.

The earlier files stay in the table's earlier versions, so the table stores both until those versions expire. Its storage grows first and falls only once they expire, and not while a hold keeps them; see [History and Time Travel](/guides/projects/managing-storage/#history-and-time-travel).

On a Databend project, `optimize` compacts the table before it answers, and `find_candidates` and `recluster` are available too. They are not available on StarRocks. On any other warehouse, `optimize` is refused; an AI agent gets a `not_supported_for_dialect` answer.

## Duplicate a Table


**To duplicate a table:**


1. Select the table.
2. Click **Actions** › **Duplicate Selected Tables** on the toolbar.

The copy is independent of the original: it doesn't take the original's steps or its published name.


## Create a Panel App From a Table


Select a table or view and choose **Create Panel App** from the **New** menu or the right-click menu. The **New Studio App** dialog opens with the project and the table already chosen. The app takes the table's name; change it if you like, then choose **Create**, and Panel Studio opens it with Weave ready to build its first page. The command is available when you select a single table or view, have edit access to the project, and the project isn't read-only. See [Creating a Panel App](/guides/panel-apps/creating/#start-from-a-table).


## See What Tables Store


The **Tables** list shows **Current data**, **History**, **Time Travel Days** and **Note** columns beside each table's size. **Time Travel Days** is the table's own setting; **1** means it uses the project's default. The status bar below the list gives the project's total: how much it stores, and how much of that is current data and how much is history. Sizes marked **Estimated** come from the table's shape until PlaidCloud measures it.

Choose **Storage** from the **Actions** menu to open the project's **Storage** window, with suggestions for freeing space and the time travel settings. See [Managing Storage](/guides/projects/managing-storage/#the-storage-window-for-a-project).


## Create a Data Editor from a Table


You can turn a table into a configured data editor in one step — select the table and choose **Create Data Editor from Table** from the **New** menu or the right-click menu. PlaidCloud examines the table's columns and pre-builds the editor's input controls. See [Create a Data Editor from a Table](/guides/projects/managing-data-editors/#create-a-data-editor-from-a-table) for details.
