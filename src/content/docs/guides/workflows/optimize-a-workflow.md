---
title: Optimize a Workflow
description: Review suggested changes to an Advanced workflow on its canvas, preview the result and its run timeline, apply the ones you want after they are checked on your data, and undo them later.
sidebar:
  order: 19.6
---

**Optimize** reviews an Advanced workflow and suggests changes that make it run faster. You review every change on the workflow's canvas before anything happens, choose the ones you want, and can undo the result later.

Optimize works on Advanced (DAG) workflows. For a Standard workflow, Optimize offers to convert it first; see [Optimize a Standard Workflow](#optimize-a-standard-workflow). You need write access to the workflow.

## Optimize a Workflow

1. Open the workflow's canvas and choose **Optimize** on the toolbar, or choose **Optimize…** for the workflow in the **Workflows** list. When changes are ticked by default, the toolbar button shows how many and the time they save, such as **Optimize (4, saves 11s)**.
2. The **Optimize** panel opens beside the canvas with the **Run timeline** below it. The panel's headline shows the result of the changes that are ticked, such as *12s → 7.2s per run*, and the line under it shows the step count, such as *34 steps → 30 steps · up to 6 at once (was 3)*.
3. Review the changes, described in [Review the Suggestions](#review-the-suggestions).
4. Choose **Apply N changes**, or **Cancel** to leave without changing anything.

If the workflow has nothing left to improve, the panel says *This workflow is already as fast as the optimizer can make it.* If the workflow is locked or running, or its dependencies contain a cycle, the panel says so and offers only **Close**. A workflow also can't be optimized when your workspace has no restore points, because every optimization is saved as one first.

## Review the Suggestions

Changes are grouped by kind. Each has a checkbox, a headline, why it is suggested and what it means for the workflow, and the time or the number of steps it saves, such as *−3.0s* or *−2 steps*. Point at a change to highlight its steps on the canvas.

- **Current** and **Optimized** switch the canvas between the workflow as it is and the workflow with the ticked changes. In **Optimized**, steps a change alters show **Changed**, steps it turns off show **Turned off**, and a step it removes is outlined where it was. In both views, the steps on the workflow's current critical path, which set how long a run takes, are highlighted.
- The **Run timeline** draws when each step starts and ends with the ticked changes, and the total against the time before. Times are estimated from each step's average in recent runs. When not every step has run history yet, the panel and the timeline say *Not every step has run history yet, so times are not shown.*
- **Select all** and **Clear** tick or untick every change. With nothing ticked, the headline says *Nothing is selected, so the workflow stays as it is.*
- When a change needs another one, ticking it also ticks the one it needs, and unticking a change also unticks the changes that need it.

### The Kinds of Change

| Group | What it does |
|---|---|
| **Run at the same time** | Removes connections that nothing requires, so steps that use different tables run in parallel. A step no longer waits for unrelated steps, including ones that fail, and a partial run by step range follows the new connections. The server still limits how many steps run at once. |
| **Fix the order** | Adds a connection where one step fills a table or file that another step uses but nothing makes the reader wait. Ticked by default. |
| **Parallel imports and exports** | The same for file steps that use different files. |
| **Merge extract steps** | Combines a chain of **Extract Data** steps into one step. |
| **Merge unions** | Combines stacked unions into one. |
| **Fold an extract into its reader** | Moves the filter and column selection of an extract step into the join, union or lookup that reads it, so the table in between is no longer written. |
| **Remove duplicate steps** | Removes a step that repeats another exactly; the steps that read its table read the other step's table instead. |
| **Filter earlier** | Moves a filter step that reads a join's output onto one of the join's inputs, so fewer rows are joined; the filter step goes away. |
| **Turn off unused steps** | Switches off a step when nothing in the project reads the table it writes and other steps run after it. The step is turned off, not deleted, and **Undo optimization** turns it back on. Not ticked by default. |

A change that saves work but would make the run take longer is not ticked by default, and says by how much it lengthens the run.

## Steps That Keep Their Place

At the bottom of the list, **N steps keep their place, and why** names each step no change touches and the reason, for example that the step runs only when its conditions are met, is disabled, has a breakpoint, reads a view, or belongs to an execution container. **Show steps** selects the step on the canvas.

## Check and Apply

Choose **Apply N changes**. A restore point is saved first. The changes that merge, fold, remove or move steps are checked on your current data before they are applied: Optimize runs the original steps and the new step on scratch copies of the tables and compares the results row for row. A change that fails its check is not applied: its results differ, or it can't be checked on your current data, for example because a table it reads has no rows or is too large, the steps write no rows, or the check run fails or takes longer than 30 minutes. While the apply runs, such a change shows **Results differed**; when it finishes, it is listed under **Not applied** with the reason. Your workflow and its tables aren't touched during the check, and the scratch copies are removed afterwards. A change on a table that row-level security governs isn't offered.

The panel shows each change's progress, and a line such as *Verifying (3 of 6 runs)…*, *Comparing results…* or *Applying…*. A change waits as **Waiting to be checked**, then shows **Checking on current data**, **Checked** and **Applied**.

When it finishes, the panel shows **Optimization complete**, with the changes that were **Applied** and how many rows each was verified on, and the changes that were **Not applied**. Changes that were applied only because another needs them are listed too. A change not applied because a change it needs failed its check is counted apart. If the apply fails, the workflow is restored to how it was before.

The next time you open the review after the workflow has run, a card shows **First optimized run** and how much faster it was than the average before.

## If the Workflow Changes During a Review

While the panel offers changes, the canvas and the workflow's open step forms are read-only, so what you apply is what you reviewed. Anything that would edit the workflow or run a step, such as editing, duplicating, deleting, disabling, pasting or running a step, is greyed out or refused with *Leave the optimize review to edit the workflow.* The workflow's run controls are disabled too. A step form opened from another list shows the same message and can't be saved until you close the review. Close the panel with **Cancel** or **Close** to edit again.

If the workflow or one of its steps is changed some other way while the review is open, for example by someone else, applying is refused, the suggestions are checked again, and you see *The workflow changed, so the suggestions were checked again.* Changes that are no longer suggested are listed, your ticks stay, and a change that is new is marked **Newly suggested** and is not ticked.

If the workflow starts running, the panel waits for the run to end and then checks the suggestions again.

## Undo an Optimization

Choose **Undo optimization** in the panel's results, on the canvas toolbar, or in the **Workflows** list as **Undo optimization…**. Confirm, and the workflow's steps, settings and layout return to how they were before the optimization. Changes you made to the workflow since are lost. **Undo optimization** on the canvas toolbar is disabled while a review is open.

## Optimize a Standard Workflow

For a Standard workflow, the **Workflows** list offers **Convert to Advanced and optimize…** in place of **Optimize…**. Choose **Convert and optimize** to confirm. Your steps and structure are kept, and the review opens once it is converted. **Undo optimization** doesn't turn it back into a Standard workflow.

## Optimize Through the API and AI Assistants

Optimize is also available through the REST API and through the `workflow_optimize` tool for AI assistants, with the same preview, apply, status and undo steps.

## Next Steps

- [Advanced Workflows](/guides/workflows/advanced-workflows/) — the canvas, connections and run controls
- [Controlling Parallel Execution](/guides/workflows/controlling-parallel-execution/) — run steps at the same time
- [Run a workflow](/guides/workflows/run-a-workflow/) — running a workflow end to end
