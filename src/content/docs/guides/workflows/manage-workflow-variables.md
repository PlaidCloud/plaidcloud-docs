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
