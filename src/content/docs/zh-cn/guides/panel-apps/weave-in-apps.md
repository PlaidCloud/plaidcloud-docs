---
title: 为 Panel 或 Dash 应用添加 Weave
description: 让打开服务器 Panel 应用或 Dash 应用的人向 Weave 询问应用的数据：作者只需添加一个组件，或者应用的 Mission Control 外壳已将 Weave 内置为侧边面板，应用所在项目的编辑者则选择 Weave 可以读取的内容及其使用额度。
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

服务器 Panel 应用或 Dash 应用可以带有一个 Weave 聊天框。查看者用日常语言询问应用的数据，Weave 则根据应用所有者允许的范围作答。需要两个人配合：

| 谁 | 做什么 | 在哪里 |
|---|---|---|
| 应用的作者 | 将聊天框添加到应用中，除非应用基于已内置聊天的 Mission Control 外壳构建 | 应用的代码 |
| 对应用所在项目拥有编辑权限且拥有编辑应用角色的人 | 为应用开启 Weave，并选择它可以读取的内容及使用额度 | 应用编辑窗口的 **Weave** 部分 |

基于 PlaidCloud Mission Control 外壳构建的应用无需作者做任何工作：其聊天是一个现成的面板。请参阅[在基于 Mission Control 外壳构建的应用中询问 Weave](#在基于-mission-control-外壳构建的应用中询问-weave)。

聊天进入应用（由作者添加，或内置于外壳）且应用的 **Weave** 部分处于开启状态之前，Weave 不会作答。在新基础映像（Panel 0.11.8 或更高版本，Dash 0.3.10 或更高版本）上，如果应用的 **Weave** 部分处于关闭状态，聊天框会保持隐藏。Weave 适用于服务器 Panel 应用和 Dash 应用。仅在浏览器中运行的（WASM）应用没有 **Weave** 部分，Studio 预览也没有，它不显示聊天：服务器会拒绝对其设置 Weave，并返回*A preview is managed by Studio and cannot use Weave.*

## 在基于 Mission Control 外壳构建的应用中询问 Weave

Mission Control 外壳是 `plaidcloud_panel.shell`，应用在其 `app.py` 中用 `serve()` 启动它。它为应用提供 **Mission Control**、**Setup** 和应用自己的页面，并在每个页面右侧提供一个 **Ask Weave** 面板。应用的作者无需添加任何内容，也不应再添加第二个聊天。用 `pcp.App` 构建自己布局的应用并非基于该外壳构建，仍需添加 `WeaveChat`。新的 Studio 应用从 `pcp.App` 开始，因此也需要添加 `WeaveChat`。面板、恢复的对话和 **New conversation** 需要 0.12.4 或更高版本的 Panel 基础映像，按钮上的 Weave 徽标需要 0.12.5。

- **打开**：点击应用页眉中的 Weave 徽标，或按 **Ctrl+J**（Mac 上为 **Cmd+J**），即可打开 **Ask Weave** 面板。光标会进入输入框。再按相同的键或点击该徽标即可关闭。**Mission Control** 没有 **Ask Weave** 卡片。
- **Weave 关闭时**：按钮和面板都不会出现，Ctrl+J 或 Cmd+J 执行浏览器自己的操作。请按[为应用开启 Weave](#为应用开启-weave)中的说明开启 Weave。
- **大小**：面板宽 400 像素。在宽于 1100 像素的窗口中，它会将页面推向一侧。宽度为 1100 像素或更窄时，它会覆盖页面，按 **Esc** 或点击面板之外即可关闭，且打开期间无法使用其后的页面或左侧菜单。宽度为 768 像素或更窄时，它是占满窗口宽度的面板，关闭方式相同。
- **打开状态**：面板起初是关闭的。在宽于 768 像素的屏幕上，它会按您上次离开时的状态重新打开，PlaidCloud 会针对该应用为每个人分别保存此状态。在手机上，它始终以关闭状态开始。
- **您的上一次对话**：再次打开应用时，面板会显示您在该应用中的上一次对话，最多包含最后 20 条消息，仍在撰写的回答会继续。这只是您自己在该应用中的对话，且仅在您接受了关于 Weave 如何使用您的数据的通知之后。它会在您在该应用中最后一次提问后保留 90 天。如果应用此后已移到另一个项目，或您已在 PlaidCloud 自身的 Weave 聊天中删除了该对话，则不会恢复。其中的回答恢复为文本，不带来源或查询。
- **重新开始**：面板页眉中的 **New conversation** 图标按钮会清除对话，您的下一个问题会开始新的对话。您清除的对话在再次打开应用时不会恢复。Weave 仍在回答您的上一个问题时，该按钮不起作用，并会提示这一点；在关于 Weave 如何使用您的数据的通知等待接受期间，或聊天无法使用时，它同样不起作用。
- **切换页面**：对话属于面板，而不属于某个页面，因此转到另一个页面、点击 **Refresh** 以及运行完成时它仍然保留。每个问题都会告诉 Weave 您所在的页面。
- **打印**：按钮和面板不会被打印。

当查看者的浏览器语言提出要求时，面板自己的按钮和消息会显示为德语或法语，与[查看者看到什么](#查看者看到什么)中一样。Dash 应用不受这一切影响。

## 在 Panel 应用中添加聊天框

聊天框是 `WeaveChat`，位于 Panel 基础映像（0.11.6 或更高版本；模型选择器需要 0.11.7 或更高版本，聊天框在 Weave 关闭时自行隐藏需要 0.11.8，回答的复制图标需要 0.11.9，发送箭头在回答之后输入框为空时保持禁用、向无权访问数据的查看者显示的消息以及复制图标的德语和法语名称需要 0.11.11）的 `plaidcloud_panel.weave` 模块中。未导入该模块的应用不受影响，基于 [Mission Control 外壳](#在基于-mission-control-外壳构建的应用中询问-weave)构建的应用也不受影响，其聊天已在面板中。

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` 是可选的：一个字典，或返回字典的函数，用于说明查看者正在看什么。请参阅[告诉 Weave 查看者看到了什么](#告诉-weave-查看者看到了什么)。
- `title`，设置后会成为对话上方的标题。默认没有标题。
- `inline=True` 会使聊天框填满其容器。不设置时，聊天框宽 420 像素、高 600 像素。
- `widgets` 会替换聊天框的输入行。传入自己的 `widgets` 的应用没有模型选择器，无论应用的设置允许什么。请参阅[高级模型](#高级模型)。

每个页面只在应用脚本中创建一次聊天框。同一页面上的第二个 `WeaveChat` 会成为同一应用上的第二个聊天框。

在 0.12.4 或更高版本的基础映像上，您自行放置的 `WeaveChat` 在页面打开时也会显示查看者在该应用中的上一次对话，条件与[面板](#在基于-mission-control-外壳构建的应用中询问-weave)相同。它没有自己的 **New conversation** 按钮；您可以通过自己的按钮调用该聊天框的 `new_conversation()`。

## 在 Dash 应用中添加聊天框

聊天框是 `weave_chat`，位于 Dash 基础映像（0.3.8 或更高版本；模型选择器和复制按钮需要 0.3.9 或更高版本，该版本附带 Dash 3.4 或更高版本；聊天框在 Weave 关闭时自行隐藏需要 0.3.10，发送按钮保持在右下角需要 0.3.11，向无权访问数据的查看者显示的消息需要 0.3.12）的 `plaidcloud_dash_weave` 模块中。从 0.3.9 起，聊天需要 Dash 3.4 或更高版本，因此在自己的依赖中将 Dash 固定在 3.4 以下的应用必须移除该固定。在导入应用模块时调用一次：它会注册 Dash 回调，因此使用相同 id 再次调用会重复注册。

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

- 第一个参数是聊天框的 id。
- `app_view_store` 是可选的：保存查看者正在看什么的 `dcc.Store` 的 id。请参阅[告诉 Weave 查看者看到了什么](#告诉-weave-查看者看到了什么)。Store 中的日期必须已经是文本。
- 页面只保留对话的最后 20 条消息。

## 获取新的基础映像

应用的 `WeaveChat`、`weave_chat` 和 Mission Control 外壳的 Ask Weave 面板来自其基础映像，因此基于较早映像构建的应用需要在新映像上重新构建。向应用的分支推送，或点击其所在行的**重新构建**图标。应用会在下次构建或发布时使用平台当前的基础映像；正在运行的应用不会因此重新构建。请参阅[使用 Panel 应用](/zh-cn/guides/panel-apps/using/#重新构建服务器应用)和[使用 Dash 应用](/zh-cn/guides/dash-apps/using/#重新构建-dash-应用)。

## 告诉 Weave 查看者看到了什么

视图只是一个提示，用来让“此区域”或“所选行”有明确含义。它有三个可选部分：

- `tab`：查看者所在的选项卡或页面的名称。
- `filters`：每个筛选器的名称及其值，或其值列表。
- `selection`：查看者所选值的列表。

值可以是文本、数字、布尔值或空值。在 Panel 应用中，日期或时间也可以，NumPy 和 pandas 的值以及小数同样可以。在 Dash 应用中，日期必须已经是文本。其他内容会被忽略，并在应用的日志中记录一条警告。

视图只需包含提问所需的内容。Weave 只保留其中有限的一部分：过长的文本会被截断，过长的筛选器列表和过长的值列表也是如此。过大的视图会被拒绝，聊天框会告诉查看者联系应用的作者。

如果返回视图的函数引发错误，则提问时不附带视图。

## 为应用开启 Weave

在对应用所在项目拥有编辑权限且拥有编辑应用角色的人将其开启之前，应用的 Weave 处于关闭状态。这些设置属于已存在的应用，因此请先发布应用并将其分配给项目。不属于任何项目的应用无法使用 Weave。

从[应用目录](/zh-cn/guides/projects/app-catalog/#安装会做什么)安装的应用，如果其包中带有发布者的 Weave 设置（限额除外），则会开启 Weave。在包开始携带这些设置之前发布的版本，安装后 Weave 保持关闭。如果这些设置与新项目自己的设置匹配后没有任何内容剩下，或安装时警告无法开启 Weave，Weave 同样保持关闭。以下步骤可更改这些设置。

1. 打开**应用**，点击应用所在行的**铅笔**图标。
2. 在 **Weave** 部分，勾选**允许查看者向 Weave 询问有关此应用的问题**。
3. 按下文所述，选择 Weave 可以读取的内容并设置限额。
4. 点击**保存 Weave 设置**。该部分会显示*Weave 设置已保存。*

该部分单独保存。**更新**不会保存它，也不会因此重新构建应用；在您保存或撤销所做的编辑之前，**更新**会拒绝执行并提示*Weave 设置有未保存的更改。请先保存。*

要关闭 Weave，请清除该复选框并保存。这也会清除应用的 Weave 设置。

使用**应用**中应用所在行的铅笔和尺子图标（分配到项目…）将应用移到另一个项目，同样会关闭 Weave 并清除其设置。请为新项目重新开启 Weave。

### 谁可以更改设置

只有对应用所在项目拥有编辑权限且拥有编辑应用角色的人才能查看和更改设置，且仅限项目既未锁定也不在回收站中时。应用的 Weave 设置只会发送给这样的人。对其他所有人，**Weave** 部分处于隐藏状态。

应用自身的锁定不会影响该部分。已锁定的服务器应用或 Dash 应用从其**铅笔**图标打开时为只读，有权更改其 Weave 设置的人仍然可以保存这些设置。只有这个人会看到*Weave 设置单独保存，不受锁定影响。* 请参阅[锁定应用](/zh-cn/guides/panel-apps/using/#锁定应用)。

### Weave 可以读取什么

| 字段 | 设置内容 |
|---|---|
| **用途** | 应用的用途，最多 500 个字符。对于与此用途无关的问题，以及与应用所含的表、指标和分析路径无关的问题，Weave 会拒绝回答。 |
| **分析路径** | Weave 可以使用的项目分析路径。每条路径的表也在范围内。 |
| **表** | Weave 可以读取的项目中的更多表。 |
| **指标** | Weave 可以使用的项目指标。留空则允许所有仅读取范围内的表的指标。基于其他指标构建的指标，只有在那些指标也在范围内时才算数。 |

每个列表最多包含 100 项。这些列表显示应用自己的项目：无法添加来自其他项目的表、指标或路径。每个列表都以一个筛选字段开头：输入文字，即可将列表缩小为名称包含该文字的项，然后点击某项即可添加或移除。点击只会更改该项，被筛选隐藏的项保持其选择状态。

范围只会收窄。每位查看者仍然只能看到其自身项目访问权限和行级安全所允许的内容，这里的任何设置都不会扩大这一范围。应用中的 Weave 可以读取和查询数据，但不会更改任何内容。Weave 无法对范围之外的表运行自己的查询或描述这些表。您选择的指标可能会读取其自身的表。

之后被删除或移出项目的已保存项不再提供给 Weave。您看不到的项（因您的访问权限而隐藏，或之后已被删除或移走）仍会保留已保存状态，该部分会说明其数量（例如，*已保留 1 个您看不到的已保存项目。*）。您的角色无法读取的列表处于禁用状态且为空，工具提示为*您的角色无法列出这些内容。已保存的项目将保留。* 其中已保存的所有内容仍保持保存状态。

### 起始提示

**初始问题（最多 6 个）** 是聊天框以按钮形式提供的问题：最多六个，每个最多 120 个字符。**根据数据建议**会用项目的 Data Foundation 摘要中的起始问题填充空字段，跳过超过 120 个字符的问题以及已在某个字段中的问题。所有字段都已填写时，会显示*初始问题已全部填写。清除其中一个即可获得建议。* 没有摘要或摘要中没有起始问题的项目会显示*此项目没有建议的问题。*

### 限额

两项限额都是可选的，留空则沿用工作区自身的限额。设置的值只能使应用保持在这些限额之下。

| 字段 | 限额 |
|---|---|
| **每位查看者每小时的问题数** | 1 到 30 的整数。30 是任何人每小时在应用和移动应用中合计向 Weave 提问的上限，因此一位查看者在所有这些途径中的提问共用该上限。 |
| **此应用的每月预算（USD）** | 正数，最多为工作区的每月 AI 限额（如果有）。当工作区可以使用高级模型时，上限为该限额加上其高级预算。按 UTC 日历月计算，高级回答按工作区为其支付的费用计入。 |

达到应用自身每小时限额的查看者会看到*You've reached the hourly limit for Weave questions in this app. Try again later.* 达到每小时 30 个问题这一共用上限的查看者会看到*You've reached the hourly limit for Weave questions. Try again later.* 已用完每月预算的应用会告知其查看者*Weave is paused for this app this month. Contact the app's owner.*

### 高级模型

PlaidCloud 目前尚未提供高级模型，因此在提供之前，没有查看者会看到选择器。请参阅 [AI 模型](/zh-cn/guides/ai-assistant/weave-ai-models/)。

**查看者可以选择高级模型**默认处于勾选状态，直到您清除它。勾选期间，可以使用高级模型的查看者可以为某个问题选择它，详见[查看者看到什么](#查看者看到什么)。清除并保存后，无论查看者要求什么，应用的查看者都只能使用 Weave 附带的模型。

应用中的高级用量会计入工作区的高级预算（在 [AI 模型](/zh-cn/guides/ai-assistant/weave-ai-models/)中设置）以及此应用的每月预算。复选框下方说明这一点的备注仅在勾选该框时显示。查看者只会看到他们被允许使用的模型，因此没有高级模型的工作区，或没有为其开启任何高级模型的查看者，无论如何都不会显示选择器。高级计费授权缺失，或不是 PlaidCloud 当前条款和价格的工作区同样不会显示。

## 查看者看到什么

任何已登录、是应用所在项目成员且拥有 `analyze.connection.read` 权限的人都可以在其中向 Weave 提问。聊天框会向他们显示应用的用途及其起始提示。没有该权限的成员会看到*You don't have access to the data behind Weave in this app. Ask the app owner.*；在 Panel 0.11.11 之前或 Dash 0.3.12 之前的基础映像上，他们看到的是*Something went wrong. Try again.* 或 *Weave didn't load. Reload the page to try again.*

使用重新设计样式的基础映像（Panel 0.11.9 或更高版本，Dash 0.3.11 或更高版本）时，聊天框看起来就像一个普通的聊天面板。查看者的问题显示为右侧的灰色气泡，Weave 的回答占满整个宽度。查看者输入的框内右下角带有发送箭头，起始提示以胶囊按钮的形式显示在其上方。在 Panel 应用（0.11.11 或更高版本）中，输入框为空时发送箭头保持禁用，回答之后也是如此。传入自己的 `widgets` 的 Panel 应用会保留 Panel 自己的输入行。

本页引用的聊天框自带按钮和消息均为英文。Panel 应用例外：当查看者的浏览器语言，或页面 URL 上的 `?lang=de` 或 `?lang=fr` 提出要求时，它们会显示为德语或法语。Dash 应用的聊天框始终为英文。

- **第一个问题之前。** 除非查看者已接受（例如在移动应用中），否则聊天框会显示关于 Weave 如何使用其数据的通知，并带有 **Accept** 按钮。查看者对通知的每个版本接受一次。请参阅 [Weave 如何使用您的数据](/zh-cn/guides/ai-assistant/weave-data-use/)。
- **Weave 工作时。** 聊天框会显示其进度和一个 **Stop waiting** 按钮。Weave 会继续处理该问题，最长约 250 秒，因此下一个问题可能会遇到*Weave is busy. Try again in a moment.*
- **回答。** 回答会列出其来源以及数据上次刷新的时间，**Show query** 会显示 Weave 运行的每个查询。回答上的复制图标会复制其文本：在 Panel 应用中复制为 Markdown，在 Dash 应用中按显示的样子复制。键盘可以用 Tab 键到达它，按 Enter 或空格键即可触发。在 Dash 应用中，之后约两秒内其工具提示和屏幕阅读器名称会变为 **Copied**。在 Panel 应用（0.11.11 或更高版本）中，聊天为德语或法语时，其工具提示和屏幕阅读器名称也为德语或法语。
- **选择模型。** 当应用允许且工作区有查看者可以使用的高级模型时，查看者输入的框中会有一个选择器，在 **Default**（即 Weave 附带的模型）之后列出这些模型。所做的选择会随每个问题一起发送。没有可选模型的查看者看不到选择器。
- **所选模型未运行时。** Weave 会使用附带的模型作答，并在回答上方显示通知说明原因，例如*The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **已关闭。** 如果工作区管理员已在 [AI 功能](/zh-cn/guides/ai-assistant/weave-ai-features/)中关闭 Weave 聊天，聊天框会显示*Weave is turned off for this workspace.*
- **偏离主题。** Weave 会回答*That's outside what this app's Weave can help with.*，并且如果应用有起始提示，会在*Try asking, for example:* 之后列出这些提示。

## 查看应用的使用情况

开启 Weave 后，**Weave** 部分会在**保存 Weave 设置**上方显示一行，例如*最近 30 天：12 个问题，2 个被拒绝。本月：已花费 $0.84。* 这里的问题是 Weave 已回答的问题。被拒绝的问题是 Weave 因与应用无关而拒绝回答的问题，只在这里统计，因此该行表示 12 个已回答、2 个被拒绝。花费按 UTC 日历月计算，每月预算也按该月计算。

工作区的活动报表会将成员提出的每个已回答的问题列为**Asked Weave in an app**，并附上应用的名称，不列出被拒绝的问题。请参阅[Get Workspace Usage 步骤](/zh-cn/reference/workflow-steps/general/get-workspace-usage/)。

## 后续步骤

- [读取数据和已登录用户](/zh-cn/guides/panel-apps/accessing-data/)：Panel 应用如何以其查看者的身份读取数据。
- [在 Dash 应用中读取数据和已登录用户](/zh-cn/guides/dash-apps/accessing-data/)：Dash 的同样操作。
- [使用 Panel 应用](/zh-cn/guides/panel-apps/using/)：构建状态、锁定和编辑应用。
