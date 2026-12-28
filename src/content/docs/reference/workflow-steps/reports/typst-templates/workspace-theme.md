---
title: The Workspace Theme
description: Set the logo, company name, colors, fonts, paper size, margins and footer that every themed Typst report template in your workspace shares, and how a template reads them.
sidebar:
  order: 6
---

The workspace theme is one file, `_theme/theme.json`, in the reports repository. Every template that starts with `#show: themed` takes its header, footer, fonts, paper and margins from it, so a change reaches every such report on its next render. Every starter does this except **Label** and **From this step's data**, which set their own page.

Open it from the template editor with **Workspace theme**. The **Workspace report theme** window shows the fields on the left and a **Sample page** on the right. *Used by 4 templates. They pick up changes on their next render.* counts the template folders that hold a `main.typ`, `themed` or not. Under **Show with**, choose **Built-in sample** or one of the folders, as *statement (with no data)*, to see the theme on a template of yours.

## The Fields

| Group | Field | `theme.json` key | Default |
|---|---|---|---|
| **Brand** | **Logo** | `logo` | None. The file name of an image in the `_theme` folder. |
| **Brand** | **Company name** | `company` | Empty. Shown at the right of the header. |
| **Colours** | **Primary** | `primary` | `#1f4e79`. Headings and the company name. |
| **Colours** | **Accent** | `accent` | `#c55a11`. For rules and highlights a template draws. |
| **Colours** | **Chart colours** | None | Not a field: a row of eight swatches, a preview of the colors the library's charts use, one for each series. Series 1 and 2 follow **Primary** and **Accent** as you change them; series 3 to 8 are fixed. |
| **Colours** | **Text** | `text` | `#222222`. Body text. |
| **Type and page** | **Headings** | `heading_font` | DejaVu Sans |
| **Type and page** | **Body** | `body_font` | DejaVu Sans |
| **Type and page** | **Paper** | `paper` | `a4`. The editor offers `a4`, `us-letter`, `us-legal`, `a3` and `a5`. |
| **Type and page** | **Margins** | `margins` | `20mm` |
| **Footer** | **Footer text** | `footer_text` | Empty. Shown at the left of the footer. |
| **Footer** | **Page numbers** | `page_numbers` | On: *Page 2 of 3* at the right of the footer. |

- A chart in a template draws its first series in **Primary** and its second in **Accent**, then six fixed colors, so a theme change recolors charts too. A chart that passes its own `colors` keeps them; see [Charts](/reference/workflow-steps/reports/typst-templates/library-reference/#charts).
- **Upload logo** adds the image to `_theme` as a version at once and fills **Logo** with its name. *Save the theme to use it.*
- **Edit theme.json directly** switches to the text of the file, for the keys with no field, and back. `page_label` and `page_of` have none: they are the words `Page` and `of` in *Page 2 of 3*, for a workspace that writes them in another language. The file opens as text when it isn't valid JSON, isn't an object, or has a value a field can't show.
- **Discard** drops your edits. **Save theme** commits `theme.json` as one version.
- Colors are written `#rgb` or `#rrggbb`. **Paper** is a paper size name that Typst knows. **Margins** is one length, such as `20mm` or `0.75in`. A key with another type than the default's, such as a number for `company`, is refused when you save: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* Keys the library doesn't know are kept and ignored.
- Chinese, Japanese and Korean text falls back to Noto Sans CJK whatever the fonts are, and the font list is in [Fonts, Limits and Warnings](/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#fonts).
- Saving the theme needs the same permission as saving a template, as [Template Files in Git](/reference/workflow-steps/reports/typst-templates/files-in-git/#who-can-read-and-save) describes.

When no theme is saved, the defaults apply. A theme pushed to the repository with a bad value doesn't fail the report: the render leaves that value out and warns, as *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. A file that isn't a JSON object warns *_theme/theme.json is not a JSON object, so the default theme is used*.

## How a Template Uses the Theme

`#show: themed` lays every page out from the theme:

- The header holds the logo at the left, 10 mm high, and the company name at the right in the primary color.
- The footer holds the footer text at the left and, when **Page numbers** is on, the page number at the right, in 8 pt.
- Body text uses the body font, and headings the heading font in the primary color, both with the Noto Sans CJK fallback. Body text is 10 pt in the text color.
- A company name or footer text wider than its slot is broken inside it. A margin grows to hold the header or footer; when one would take more than a third of the page's height it is cut to one line, with an ellipsis. A **Margins** setting is held to a third of the page's shorter side.

`theme` is also available to a template, as a dictionary with the saved values over the defaults, so a template can draw with the same colors:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

A template that doesn't call `themed` sets up its own pages and still reads `theme`. To override one part, put your own `#set page(...)` after `#show: themed`, as the **Tabular report** starter does with `#set page(flipped: true)`.
