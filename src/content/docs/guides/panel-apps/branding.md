---
title: Project Branding and App Projects
description: Set brand colors and a logo once for a project so every Panel app in it matches, and assign Panel apps to a project when you publish them or afterward.
sidebar:
  order: 7
---

A Panel app belongs to a project. The project does two things for the app: it is where the app reads its tables by default, and it holds the colors and logo the app wears. Set the branding once and every app in the project picks it up.

## Brand a Project

1. Open the project and go to its **Home** tab.
2. In the **Panel App Branding** group, click **Edit Branding**.
3. Set any of the colors. Click a swatch to pick a color, or type a hex value such as `#0078d4`.
4. Optionally choose a logo.
5. Check the **Preview**, then click **Save**.

Only Managers and Architects can save branding. Other project members see the form read-only.

**Reset to default** clears every color and the logo. Save replaces the whole brand, so a color you leave blank goes back to the PlaidCloud default.

### Colors

| Setting | What it colors |
|---|---|
| **Brand** | Buttons, the active tab, slider handles and other primary controls. |
| **Brand accent** | Secondary accents. |
| **Brand hover** | A primary control while the pointer is over it. |
| **Brand pressed** | A primary control while it is pressed. |
| **Header background** | The app header bar. |
| **Header text** | The title and user name in the header. |
| **Link** | Links. |
| **Text on brand** | Text that sits on a brand-colored control. |

These eight are the only settings. Colors must be 3-digit or 6-digit hex values. Surfaces, body text and borders keep the PlaidCloud look in light and dark, so a brand cannot make an app unreadable.

### Logo

The logo is an image from a [document account](/guides/documents/) in the project's workspace.

1. Upload the image to a folder named `branding` at the top of the document account.
2. In **Edit Branding**, choose the **Document account** and then the image under **Image in the branding/ folder**.

The logo can be a PNG, JPEG, GIF, WebP or SVG file of up to 512 KB. It appears on the right side of the app header. The image must sit directly in `branding/` or in a folder inside it, and anyone who saves branding must be able to read the account.

### Dark Mode

An app that opens in the dark theme (`?theme=dark`, or `theme="dark"` in the app) can have its own brand. Set `dark_tokens` and `logo_dark` with `PUT /dashboard/panel/brand` over the REST API. In dark mode the dark colors replace the matching light ones, and the dark logo replaces the light one. An app without a dark brand uses the light colors and logo.

**Edit Branding** changes the light brand only. Saving it keeps the dark colors and logo as they are.

### When Changes Appear

An app reads its branding when a viewer's session starts. Saved changes show up the next time someone opens the app or reloads it.

## Assign an App to a Project

### When You Publish

The **Publish Server Panel App** dialog has a **Project** picker under **Directory Settings**. Choose the project that owns the app. You need access to the project to publish into it. The project is fixed once the app is published; to move an app, use **Assign** as described below.

An app published with a project reads that project's tables by default, so `table("sales")` needs no project argument.

### For Existing Apps

1. Open **Apps**.
2. Click the pencil-and-ruler icon (Assign to project…) on the row of the app you want to move, or choose **Assign to project…** in Panel Studio.
3. In **Assign to Project**, **Current project** names the app's project, or **No project**. For an app in a project, **Project** starts on that project. Choose the project to move the app to.
4. After a short pause the dialog shows how many people lose access and how many gain it, as in *2 lose access · 5 gain access*. When you can see workspace members it names them too, up to 25 each, then *and N more*; otherwise it gives the counts only. When no one is affected it says *No one loses or gains access.*
5. Click **Assign**.

Choosing the app's own project shows *No change: … is already in …* and leaves **Assign** off. If PlaidCloud can't check who has access while previewing, the dialog says so and offers **Try again**, and **Assign** stays off. If the check fails when you click **Assign**, the dialog says so and you can click **Assign** again. Choosing a project changes nothing until you click **Assign**. The **Project** column in **Apps** shows each app's project.

A Panel or Dash app can't be moved into or out of the project of an installed app with app roles. As soon as you choose such a project in **Assign to Project**, the dialog shows *An app cannot be moved into or out of an installed app's project. Upgrade or reinstall the app instead.* The `assign_project` action of `panel_deployment_manage` over MCP refuses the move the same way.

### Access

An app in a project opens only for members of that project. An app in a project installed from the App Catalog with app roles opens for the people who hold one of the app roles of that install instead; project roles grant nothing in it. See [App Roles](/guides/projects/app-catalog/#app-roles). An app with no project opens for every workspace member. The counts in **Assign to Project** come from the same rule PlaidCloud uses when someone opens the app, so they show who can open the app today and who can after the move.

## Next Steps

- [The Panel App Kit](/guides/panel-apps/app-kit/) — the components that use your branding.
- [Creating a Panel App](/guides/panel-apps/creating/) — publish an app into a project.
