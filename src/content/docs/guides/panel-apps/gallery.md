---
title: The App Gallery
description: Add a Studio app or a dashboard to the gallery or take it out, and create a new app or dashboard from a listed one.
sidebar:
  order: 7
---

The gallery is the shelf your workspace keeps of ready-made Panel apps, Dash apps and dashboards. Anyone who can view a listed app's project can create their own copy in a project they can edit and change it, so a good app becomes a starting point instead of something people rebuild.

## Create an App From the Gallery

1. In **Apps**, choose **New app** > **Studio**.
2. Under **Start from**, choose **From the gallery**.
3. Pick an app under **Gallery app**. Its description shows under the picker.
4. Name your app, pick its **Project** and choose **Create**.

You can also choose **New app** > **From gallery…** to browse the gallery on its own. It lists each app with its name, project and description, and **Use template…**. The gallery lists only apps in projects you can view.

The new app is a copy of the listed app's files. Your copy and the original are separate: changing one never changes the other.

## Create a Dashboard From the Gallery

1. Choose **New app** > **From gallery…** in **Apps**, or **Gallery** at the top of the page.
2. Choose **Dashboards** above the list, or search the gallery. Select a dashboard.
3. Choose **Use template…**.
4. In **New dashboard from gallery**, pick the **Project** to copy it into and choose **Create dashboard**.

You need edit access to that project, and you must be able to view the template's project. The copy has the dashboard's charts, is owned by you, is shared with the project's default audience and wears the [workspace Style](/guides/dashboards/dashboard-styles/#the-workspace-style). It is separate from the original.

Only the charts on the dashboard are copied, and only those built on tables of the template's project. Each is connected to the table with the same name in your project. A chart whose table is missing from your project, or that reads a query, is left out, and so is a filter on one. **Dashboard created with warnings** lists what was left out and **Open dashboard** opens the copy.

## List Your App

You need edit access to the app's project. Only apps created in [Panel Studio](/guides/panel-apps/studio/) that belong to a project can be listed; server and WASM apps can't.

1. Open the app in Studio and choose **Gallery…**. The button is available only for an app that belongs to a project.
2. In the gallery, choose **List this app…**.
3. Enter a **Description (shown on the gallery card)**.
4. Choose **List in gallery** and confirm.

To change the description, choose **Update listing**. To remove the app from the gallery, open **Gallery…**, choose **Manage listing…** and then **Take out of gallery**. Moving the app to another project also takes it out of the gallery.

## List Your Dashboard

A dashboard's owners and workspace admins can list it, if it belongs to a project. A dashboard that a generator manages, such as the Close and Consolidation dashboards, can't be listed.

1. In **Insights**, open **Dashboards** and choose **List in gallery…** on the dashboard's row.
2. Enter a **Description (shown on the gallery card)**, up to 500 characters.
3. Choose **List in gallery** and confirm.

The window then says **This dashboard is listed in the gallery.** Choose **Update listing** to change the description, or **Take out of gallery** to remove it. In the gallery itself, select the card and choose **Manage listing…**.

## Who Can See What

Everyone who can view a listed dashboard's project can copy it, with its charts, into their own projects. Everyone who can view a listed app's project can read the app's source, including changes you publish later. Put no passwords or private notes in a listed app's files. Choosing to list an app asks you to confirm this first, and listing is recorded in the audit log.

People who create from the gallery get a copy of the files in the app's own folder only. They never see the app's repository details, connections or webhook settings.

## Next Steps

- [Panel Studio](/guides/panel-apps/studio/) — edit and publish the copy you create.
- [The Panel App Kit](/guides/panel-apps/app-kit/) — the components most gallery apps are made from.
