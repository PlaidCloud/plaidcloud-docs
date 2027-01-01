---
title: Run Workflow
description: Run an existing workflow from a PlaidCloud workflow step to chain workflow execution and build multi-workflow processing pipelines.
sidebar:
  order: 2
---

## Description

Triggers another workflow as part of the current workflow's execution. Use this to chain workflows together when one process logically depends on another — for example, a "month-end close" workflow that calls a "load actuals" workflow, then a "run allocations" workflow, then a "publish dashboards" workflow.

The called workflow runs independently — it can be in the same project or a different one. By default the calling workflow continues without waiting; set the **Wait until processing completes** option if the next steps in the caller depend on the called workflow finishing first.

The called workflow can use the values the caller's run was started with, such as the answers given in the App Runner, for any variable that neither it nor its project defines. Its own workflow and project variables come first.



## Workflow to Run


First, select the Project which contains the workflow to be run from the **Project** dropdown menu.



Next, select the particular workflow to be run from the **Workflow** dropdown menu.



Additionally, there is an option to **Wait until processing completes before continuing.** Selecting this checkbox will defer execution of the current workflow until the called workflow is completed with its execution. By default, this option is disabled, meaning that the current workflow in which this transform resides will continue processing in parallel along with the called workflow.







## Variables Returned

**Variables Returned** hands variables of the called workflow back to the calling workflow, for the steps after this one. Add a row to **Variables** for each: the called workflow's variable under **Variable**, and the calling workflow's variable under **Into Variable**. Leave **Into Variable** empty to use the same name.

The value is the one the variable has when the called workflow ends. It is set once that workflow finishes with a done or warning result; a workflow that fails or is stopped returns nothing. The calling workflow's variable is set the way a Variable step there would set it, and inside a [macro](/guides/workflows/create-a-macro/) invocation it is set for that run only.

- A **Variable** the called workflow doesn't define is skipped, and the step warns.
- A saved variable isn't overwritten with an empty value: when the called workflow's variable has none, the calling workflow's variable is left as it was, and the step warns.
- A variable that the run was started with its own value for, such as an answer given in the App Runner, keeps that value for the steps after this one, and the step warns.
- A row with no **Variable** stops the step before the called workflow runs: *Every Returned Variables entry needs a variable.*

## Examples

No examples yet...
