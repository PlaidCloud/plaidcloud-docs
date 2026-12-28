---
title: Manage Workflow Variables
description: Manage workflow variables in PlaidCloud to store and pass dynamic values between steps for flexible data processing logic.
sidebar:
  order: 14
---

PlaidCloud allows variables at both the project scope and workflow scope. This allows for setting project wide variables or being able to pass information easily between workflows. A workflow's variables and their values are on the **Variables** tab of its window: select the workflow on the project's **Workflows** tab and choose **Actions** → **Open Workflow**. A project's are on the **Variables** page of [project home](/guides/projects/project-home/#variables).



From the variables table you can view the variables, the current values, and edit the values. You can also add new variables or delete existing ones.

## Variables That Override a Project Variable

A workflow variable with the same name as a project variable overrides it: the workflow's runs use the workflow variable's value. On the workflow's **Variables** tab, an exclamation-mark icon marks each such variable, and its tooltip, like the tooltip of the icon's column header, reads *Overrides the project variable of the same name*. If you can't read the project's variables, the tab lists the workflow's variables without the icons.

## Variables on the Workflow Canvas

On the workflow canvas, the **Variables** toolbar button, which shows the number of variables as **Variables** followed by the count once the panel has been opened (in a narrow toolbar the button is an icon only), opens a **Variables** panel along the bottom of the canvas. It lists the project's and the workflow's variables together, by name, with a **Status**, **Scope** (**Project** or **Workflow**) and **Value** column. A project variable that the workflow overrides shows **Overridden** in **Status**. Type in **Filter variables** to narrow the list by name or value, and use the panel's refresh and close buttons to reload or dismiss it.

- **Add variable** opens a row where you pick the **Workflow** or **Project** scope, type a name (letters, numbers and underscores only) and a value, and choose **Save**. A name that already exists in that scope is refused.
- The pencil on a row edits its value; the name and scope stay as they are. The minus icon deletes the variable after a confirmation. The first of the row's three icons, **Copy name**, copies the variable's name.
- Adding, editing and deleting a project variable needs write access to the project, and a workflow variable needs write access to the workflow. They are unavailable while the workflow is locked for editing; a locked project is refused only when you save.
- Without permission to read the project's variables, the panel lists only the workflow's and says so.

The panel shows the saved definitions only. Values set while a run is going, built-in variables such as `{date}` and `{project}`, and `trigger_` variables are not listed.

## Built-in Variables

Step settings and expressions can use these built-in variables without defining them:

| Variable | Value |
|---|---|
| `{project}`, `{model}` | The IDs of the project and the workflow the step runs in. |
| `{cloud}` | The workspace name. |
| `{date}` | The run's current UTC time in long form, such as `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | The same moment in ISO 8601, such as `2026-11-12T22:49:56+00:00`. |

Use `{date_iso}` when an expression needs to read part of the date. Taking its first 7 characters gives the month (`2026-11`) and its first 10 gives the day (`2026-11-12`). `{date_iso}` works everywhere `{date}` does, including notification email templates, and Forecast, Parity and Solver steps.

## Variables in Settings

Write a variable's name in braces, such as `{region}`, in most steps' text settings, such as names, paths and SQL, and the step uses the variable's value when it runs. The [REST Request step](/guides/workflows/rest-request-step/#variable-substitution) is different: it uses its own `{{name}}` syntax.

- A variable can take an ordinary format, such as `{entity:0>4}` to pad a number to four digits.
- A conversion, an attribute or index lookup, a nested field, or a width or precision over 999 is refused.
- `{{` and `}}` write a literal brace, so `{{region}}` writes `{region}` as text.
- A bare `{}` is left out.

The same rules fill the name each table gets when you split a table through the API.

When a step that uses a connection reads a variable in its settings, whoever chose the variable's value must be able to use that connection too. See [Who a Step Uses a Connection As](/guides/connections/create-connection/#who-a-step-uses-a-connection-as).
