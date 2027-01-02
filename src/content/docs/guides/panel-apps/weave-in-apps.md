---
title: Add Weave to a Panel or Dash App
description: Let the people who open a server Panel app or a Dash app ask Weave about its data — the author adds one component, or the app's Mission Control shell already has Weave built in as a side panel, and the app's project editors choose what Weave may read and how much it may be used.
sidebar:
  order: 5
---

A server Panel app or a Dash app can have a Weave chat box. Its viewers ask questions about the app's data in plain language, and Weave answers from what the app's owner allows. Two people make it work:

| Who | Does what | Where |
|---|---|---|
| The app's author | Adds the chat box to the app, unless the app is built on the Mission Control shell, which has it built in | The app's code |
| Someone with edit access to the app's project and the role to edit apps | Turns Weave on for the app and chooses what it may read and how much it may be used | The **Weave** section of the app's edit window |

An app built on PlaidCloud's Mission Control shell needs no work from its author: its chat is a panel that is already there. See [Ask Weave in an App Built on the Mission Control Shell](#ask-weave-in-an-app-built-on-the-mission-control-shell).

Weave doesn't answer until the chat is in the app (added by its author, or built into the shell) and the app's **Weave** section is on. On the new base image (Panel 0.11.8 or later, Dash 0.3.10 or later), the chat box stays hidden in an app whose **Weave** section is off. Weave in an app is for server Panel apps and Dash apps. A browser-only (WASM) app has no **Weave** section, and neither has a Studio preview, which shows no chat: the server refuses Weave settings for one with *A preview is managed by Studio and cannot use Weave.*

## Ask Weave in an App Built on the Mission Control Shell

The Mission Control shell is `plaidcloud_panel.shell`, which an app starts with `serve()` in its `app.py`. It gives an app **Mission Control**, **Setup** and its own pages, and has Ask Weave on every page as a panel on the right. The app's author adds nothing and shouldn't add a second chat. An app that builds its own layout with `pcp.App` isn't built on the shell and still adds `WeaveChat`. A new Studio app starts from `pcp.App`, so it adds `WeaveChat` as well. The panel, the restored conversation and **New conversation** need the Panel base image 0.12.4 or later, and the Weave logo on the button needs 0.12.5.

- **Open it.** Click the Weave logo in the app's header, or press **Ctrl+J** (**Cmd+J** on a Mac), to open the **Ask Weave** panel. The cursor goes to the box where you type. Press the same keys, or click the logo, to close it. **Mission Control** has no **Ask Weave** card.
- **Where Weave is off.** The button and the panel aren't there, and Ctrl+J or Cmd+J does what your browser does. Turn Weave on as described in [Turn Weave On for the App](#turn-weave-on-for-the-app).
- **Its size.** The panel is 400 pixels wide. In a window wider than 1100 pixels it moves the page aside. At 1100 pixels or narrower it covers the page, **Esc** or a click outside it closes it, and you can't use the page or the left menu behind it while it is open. At 768 pixels or narrower it is a sheet the full width of the window, closed the same ways.
- **Where it opens.** The panel starts closed. On a screen wider than 768 pixels it reopens the way you left it, which PlaidCloud saves for each person in that app. On a phone it always starts closed.
- **Your last conversation.** When you open the app again, the panel shows your last conversation in that app, up to its last 20 messages, and an answer that was still being written carries on. It is only your own conversation in that app, and only after you have accepted the notice on how Weave uses your data. It is remembered for 90 days after your last question in the app. If the app has since moved to another project, or you deleted the conversation from the Weave chat in PlaidCloud itself, it doesn't come back. Its answers come back as text, without their sources or queries.
- **Start again.** The **New conversation** icon button in the panel's header clears the conversation, and your next question starts a new one. A conversation you cleared doesn't come back when you open the app again. The button does nothing while Weave is still answering your last question, and says so; it also does nothing while the notice on how Weave uses your data waits to be accepted, or when the chat can't be used.
- **Changing page.** The conversation belongs to the panel, not to a page, so it stays when you go to another page, when you press **Refresh** and when a run finishes. Each question tells Weave which page you are on.
- **Printing.** The button and the panel aren't printed.

The panel's own buttons and messages are in German or French when the viewer's browser language asks for it, as in [What Viewers See](#what-viewers-see). A Dash app is not changed by any of this.

## Add the Chat to a Panel App

The chat box is `WeaveChat`, in the `plaidcloud_panel.weave` module of the Panel base image (version 0.11.6 or later; the model picker needs 0.11.7 or later, the box hiding itself where Weave is off needs 0.11.8, the answer's copy icon needs 0.11.9, and the send arrow staying disabled after an answer while the box is empty, the message to a viewer without access to the data and the copy icon's name in German and French need 0.11.11). An app that doesn't import the module is unchanged, and so is one built on the [Mission Control shell](#ask-weave-in-an-app-built-on-the-mission-control-shell), where the chat is already in the panel.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` is optional: a dict, or a function that returns one, saying what the viewer is looking at. See [Tell Weave What the Viewer Sees](#tell-weave-what-the-viewer-sees).
- `title`, when you set it, is a header above the conversation. There is none by default.
- `inline=True` makes the box fill its container. Without it the box is 420 pixels wide and 600 tall.
- `widgets` replaces the box's input row. An app that passes its own `widgets` gets no model picker, whatever the app's settings allow. See [Premium Models](#premium-models).

Create the chat once per page, in the app script. A second `WeaveChat` on the same page is a second chat box on one app.

On the base image 0.12.4 or later, a `WeaveChat` you place yourself also shows the viewer's last conversation in the app when the page opens, with the same conditions as in the [panel](#ask-weave-in-an-app-built-on-the-mission-control-shell). It has no **New conversation** button of its own; you can call the chat's `new_conversation()` from a button of your own.

## Add the Chat to a Dash App

The chat box is `weave_chat`, in the `plaidcloud_dash_weave` module of the Dash base image (version 0.3.8 or later; the model picker and the copy button need 0.3.9 or later, which carries Dash 3.4 or later; the box hiding itself where Weave is off needs 0.3.10, the send button staying at the bottom right needs 0.3.11, and the message to a viewer without access to the data needs 0.3.12). From 0.3.9, the chat needs Dash 3.4 or later, so an app that pins Dash below 3.4 in its own requirements must remove the pin. Call it once, when the app's module is imported: it registers Dash callbacks, so a second call with the same id would duplicate them.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- The first argument is the id of the chat box.
- `app_view_store` is optional: the id of a `dcc.Store` holding what the viewer is looking at. See [Tell Weave What the Viewer Sees](#tell-weave-what-the-viewer-sees). A date in the Store must already be text.
- The page keeps only the last 20 messages of the conversation.

## Pick Up the New Base Image

An app gets `WeaveChat`, `weave_chat` and the Mission Control shell's Ask Weave panel from its base image, so an app built on an earlier image needs a build on the new one. Push to the app's branch or click the **Rebuild** icon on its row. An app picks up the platform's current base image the next time it is built or published; a running app isn't rebuilt for it. See [Using a Panel App](/guides/panel-apps/using/#rebuilding-a-server-app) and [Using a Dash App](/guides/dash-apps/using/#rebuilding-a-dash-app).

## Tell Weave What the Viewer Sees

The view is only a hint, so that "this region" or "the selected rows" means something. It has three optional parts:

- `tab` — the name of the tab or page the viewer is on.
- `filters` — each filter's name and its value, or its list of values.
- `selection` — a list of the values the viewer has selected.

A value is text, a number, a boolean or nothing. In a Panel app a date or time also works, and so do NumPy and pandas values and decimals. In a Dash app a date must already be text. Anything else is left out, with one warning in the app's log.

Keep the view to what a question needs. Weave keeps only a limited amount of it: long text is cut, and so are a long list of filters and a long list of values. A view that is far too large is refused, and the chat tells the viewer to tell the app's author.

If the function that returns the view raises an error, the question is sent without the view.

## Turn Weave On for the App

Weave is off for an app until someone with edit access to its project, and the role to edit apps, turns it on. The settings belong to an app that already exists, so publish the app first and assign it to a project. An app that belongs to no project can't use Weave.

An app installed from the [App Catalog](/guides/projects/app-catalog/#what-the-install-does) arrives with Weave on when its package carries the publisher's Weave settings, apart from the limits. A version published before packages carried them installs with Weave off. Weave also stays off when nothing of those settings is left once they are matched to the new project's own, or when the install warns that it could not turn Weave on. The steps below change them.

1. Open **Apps** and click the **pencil** icon on the app's row.
2. In the **Weave** section, check **Let viewers ask Weave about this app**.
3. Choose what Weave may read and set the limits, as described below.
4. Click **Save Weave settings**. The section says *Weave settings saved.*

The section saves on its own. **Update** doesn't save it and doesn't rebuild the app for it, and **Update** refuses with *The Weave settings have unsaved changes. Save them first.* until you save or undo your edits.

To turn Weave off, clear the checkbox and save. That also clears the app's Weave settings.

Moving the app to another project, with the pencil-and-ruler icon (Assign to project…) on its row in **Apps**, also turns Weave off and clears its settings. Turn it on again for the new project.

### Who Can Change the Settings

Only someone with edit access to the app's project and the role to edit apps can see and change the settings, and only while the project is neither locked nor in the trash. The app's Weave settings are sent only to such a person. For everyone else the **Weave** section is hidden.

The app's own lock doesn't affect the section. A locked server or Dash app opens read-only from its **pencil** icon, and someone who may change its Weave settings can still save them. Only that person sees *Weave settings are saved separately and the lock does not affect them.* See [Locking an App](/guides/panel-apps/using/#locking-an-app).

### What Weave May Read

| Field | What it sets |
|---|---|
| **Purpose** | What the app is for, in up to 500 characters. Weave declines a question that has nothing to do with it, and with the tables, metrics and analysis paths the app holds. |
| **Analysis paths** | The project's analysis paths Weave may use. Each path's table is in scope too. |
| **Tables** | More of the project's tables Weave may read. |
| **Metrics** | The project's metrics Weave may use. Leave it empty to allow every metric that reads only the tables in scope. A metric built on other metrics counts only when those are in scope too. |

Each list holds at most 100 items. The lists show the app's own project: a table, metric or path from another project can't be added. Each list opens on a filter field: type to narrow it to the items whose name contains your text, then click an item to add or remove it. Clicking changes only that item, and items the filter hides keep their selection.

The scope only narrows. Each viewer still sees only what their own project access and row-level security allow, and nothing here widens that. Weave in an app can read and query data, and it changes nothing. Weave can't run its own query on, or describe, a table outside the scope. A metric you choose may read tables of its own.

A saved item that was later deleted, or moved out of the project, is no longer offered to Weave. An item you can't see — one your access hides, or one since deleted or moved — stays saved, and the section says how many (for example, *1 saved item you can't see is kept.*). A list your role can't read is disabled and empty, with the tooltip *Your role cannot list these. Any saved items are kept.* Everything saved in it stays saved.

### Starter Prompts

**Starter prompts (up to 6)** are the questions the chat offers as buttons: up to six, each at most 120 characters. **Suggest from the data** fills the empty fields with the starter questions of the project's Data Foundation summary, leaving out any longer than 120 characters and any already in a field. When every field is filled it says *All the starter prompts are filled in. Clear one to get a suggestion.* A project with no summary, or a summary without starter questions, says *This project has no suggested questions.*

### Limits

Both limits are optional, and a blank one leaves the workspace's own limits in force. A value can only hold the app below them.

| Field | Limit |
|---|---|
| **Questions per viewer per hour** | A whole number from 1 to 30. 30 is the most anyone may ask Weave in an hour from apps and the mobile app together, so a viewer's questions in all of them share it. |
| **Monthly budget for this app (USD)** | A positive amount, at most the workspace's monthly AI limit if it has one. When the workspace can use premium models, the most is that limit plus its premium budget. It is counted for the calendar month in UTC, and a premium answer counts at what the workspace is charged for it. |

A viewer who reaches the app's own hourly limit sees *You've reached the hourly limit for Weave questions in this app. Try again later.* A viewer who reaches the shared limit of 30 questions an hour sees *You've reached the hourly limit for Weave questions. Try again later.* An app that has used its monthly budget tells its viewers *Weave is paused for this app this month. Contact the app's owner.*

### Premium Models

PlaidCloud doesn't offer premium models yet, so no viewer sees a picker until it does. See [AI Models](/guides/ai-assistant/weave-ai-models/).

**Viewers can choose a premium model** is checked for an app until you clear it. While it is checked, a viewer who may use a premium model can choose it for a question, as described under [What Viewers See](#what-viewers-see). Clear it and save, and the app's viewers get Weave's included model only, whatever they ask for.

Premium use in an app counts against the workspace's premium budget, set in [AI Models](/guides/ai-assistant/weave-ai-models/), and against this app's monthly budget. The note under the checkbox that says so shows only while the box is checked. A viewer sees only the models they are allowed to use, so a workspace without premium models, or a viewer with none turned on for them, shows no picker either way. Neither does a workspace whose premium billing authorization is missing, or is not of PlaidCloud's current terms and prices.

## What Viewers See

Anyone signed in who is a member of the app's project and holds the `analyze.connection.read` permission can ask Weave in it. The chat greets them with the app's purpose and its starter prompts. A member without that permission sees *You don't have access to the data behind Weave in this app. Ask the app owner.* instead; on a base image before Panel 0.11.11 or Dash 0.3.12 they see *Something went wrong. Try again.* or *Weave didn't load. Reload the page to try again.*

On the restyled base image (Panel 0.11.9 or later, Dash 0.3.11 or later), the chat looks like a plain chat panel. A viewer's questions are a gray bubble on the right, and Weave's answers run the full width. The box where the viewer types has the send arrow inside it at the bottom right, and the starter prompts sit above it as pills. In a Panel app (0.11.11 or later) the arrow stays disabled while the box is empty, also right after an answer. A Panel app that passes its own `widgets` keeps Panel's own input row.

The chat's own buttons and messages, quoted on this page, are in English. The exception is a Panel app, where they are in German or French when the viewer's browser language, or `?lang=de` or `?lang=fr` on the page URL, asks for it. A Dash app's chat is always in English.

- **Before the first question.** Unless they already accepted it, for example in the mobile app, the chat shows the notice on how Weave uses their data, with an **Accept** button. A viewer accepts it once for each version of the notice. See [How Weave Uses Your Data](/guides/ai-assistant/weave-data-use/).
- **While Weave works.** The box shows its progress and a **Stop waiting** button. Weave keeps running that question for up to about 250 seconds, so the next question can meet *Weave is busy. Try again in a moment.*
- **The answer.** It lists its sources and when the data was last refreshed, and **Show query** displays each query Weave ran. A copy icon on the answer copies its text: in a Panel app as Markdown, in a Dash app as it is shown. A keyboard reaches it with Tab, and Enter or Space presses it. In a Dash app its tooltip and screen-reader name change to **Copied** for about two seconds afterward. In a Panel app (0.11.11 or later) its tooltip and screen-reader name are in German or French when the chat is.
- **Choosing a model.** When the app allows it and the workspace has premium models the viewer may use, a picker in the box where they type lists them after **Default**, which is Weave's included model. The choice goes with each question. A viewer with no model to pick sees no picker.
- **When the model they chose didn't run.** Weave answers with the included model and a notice above the answer says why, for example *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Turned off.** If a workspace administrator has turned off Weave chat in [AI Features](/guides/ai-assistant/weave-ai-features/), the box says *Weave is turned off for this workspace.*
- **Off topic.** Weave answers *That's outside what this app's Weave can help with.* and, if the app has starter prompts, lists them after *Try asking, for example:*.

## See How an App Is Used

Once Weave is on, the **Weave** section shows a line such as *Last 30 days: 12 questions, 2 declined. This month: $0.84 spent.* above **Save Weave settings**. The questions are the ones Weave answered. A declined question is one Weave turned away as unrelated to the app, and it is counted only here, so that line means 12 answered and 2 declined. The spend is the calendar month in UTC, the month the monthly budget is held to.

The workspace's activity report lists each answered question a member asked as **Asked Weave in an app**, with the app's name, and doesn't list the declined ones. See [Get Workspace Usage](/reference/workflow-steps/general/get-workspace-usage/).

## Next Steps

- [Reading Data and the Signed-In User](/guides/panel-apps/accessing-data/) — how a Panel app reads data as its viewer.
- [Reading Data and the Signed-In User in a Dash App](/guides/dash-apps/accessing-data/) — the same for Dash.
- [Using a Panel App](/guides/panel-apps/using/) — build status, locking and editing an app.
