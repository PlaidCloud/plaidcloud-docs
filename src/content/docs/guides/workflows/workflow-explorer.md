---
title: Workflow Explorer
description: Use the PlaidCloud Workflow Explorer to view workflow details, step configurations, execution history, and dependency information.
sidebar:
  order: 1.1
---

To view the details within a workflow, find it in the project and then double click on it to open up the workflow in the explorer.

![Workflow Explorer](/images/workflow_explorer.png)

From here, you can manage Workflow Steps including creating or modifying existing workflow steps, changing the order, executing steps, and so on.

## Create a Step

Click **Create Step** and choose a step type. The menu files step types in the same folders as the [step palette](/guides/workflows/advanced-workflows/#the-step-palette) on the Advanced workflow canvas, and a project's **Steps** tab offers the same menu under **New** → **New Step**. If one step is selected in the list, a new Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join or Table Lookup step starts from the table that step writes: it becomes the new step's source (the left table, for a join or a lookup), and the columns are filled in as **Inspect Source** would fill them. A note at the bottom of the form says so. Change the source if the new step should read something else. Nothing is saved until you save the step.
