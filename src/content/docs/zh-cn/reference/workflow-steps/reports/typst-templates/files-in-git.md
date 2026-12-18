---
title: Template Files in Git
description: Typst 报表模板的文件在工作区报表 Git 仓库中的位置、模板如何导入和读取其他文件，以及历史记录如何比较和还原版本。
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

模板是 PlaidCloud Git 上工作区 **reports** 仓库中的一个文件夹。没有 PlaidCloud Git 的工作区，或仓库尚未创建的工作区，会在编辑器中以及步骤中收到警告，且不渲染任何内容；仓库会在工作区下一次平台更新时创建。

## 模板文件夹

- 文件夹中有一个 `main.typ`（步骤所渲染的文件）以及它使用的所有文件。步骤的**报表模板**会存储主文件的路径，例如 `statement/main.typ`；在**输入路径…** 下输入的文件夹会自动加上 `main.typ`。
- 步骤会按其启动时最新的版本读取仓库，因此无论运行期间保存了什么，一个批处理都从同一版本渲染每一行。
- 工作区主题是 `_theme` 文件夹。它不是模板文件夹，**新建模板…** 会拒绝它。
- 顶层文件夹 `plaid` 是报表库。模板无法读取或保存其下的文件。
- 路径不能包含 `.`、`..` 或 `.git` 段、空段，或 `?#%\` 中的字符，其顶层文件夹也不能是 `.forgejo`、`.gitea` 或 `.github`。

## 导入、图像和数据文件

模板中的路径相对于指明它的文件。以 `/` 开头的路径从仓库根目录算起，因此模板可以共享文件。

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

渲染器在模板请求文件时才获取文件。仓库中没有的文件只会产生警告，绝不会报错：图像或数据文件会被空的替代内容取代，导入的文件会被其函数不绘制任何内容的替代文件取代，因此报表的其余部分仍能渲染。

如果想跳过某个图像，请使用报表库中的 `img`。它接受从仓库根目录算起的路径，文件不存在时绘制 `missing`（默认不绘制任何内容），并发出警告。

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **新建文件**添加文本文件，名称相对于模板的文件夹，例如 `parts/lines.typ`。**上传图片**添加 PNG、JPEG、GIF 或 SVG 文件，且不能替换 `main.typ`。`.csv` 和 `.json` 等文本文件用**新建文件**创建。
- 模板无法下载软件包。只有 PlaidCloud 随附的内容才会加载，例如报表库的 `qr` 和 `barcode` 背后的条码包；任何其他 `@preview` 导入都会失败。
- 贡献者也可以用任何 Git 客户端推送到仓库，一次推送与一次保存一样，也是一个版本。

## 谁可以读取和保存

任何能读取工作区文档的人都可以打开模板，并使用**测试渲染**、**给我发送测试**、**历史记录**及其比较。**保存**、**新建模板…** 和**还原此版本**，以及主题上的**保存主题**和**上传徽标**，需要有向工作区 Git 贡献的权限；没有该权限时，这些按钮会被禁用。**字段**、预览、**测试渲染**和**给我发送测试**还需要读取查询数据的权限，因为它们会运行步骤自己的查询。

一次保存、一个新模板和一次还原，各自是由执行操作的人提交的一个版本。一次保存最多包含 200 个文件和 5 MB。如果在您打开文件夹之后有人更改了该文件夹，则保存会被拒绝，**重新加载并保留我的编辑**会保留您的编辑。期间保存其他模板或主题不算冲突。

## 历史记录、比较和还原

**历史记录**会打开 *历史记录 - statement*，按从新到旧列出文件夹的版本，列为**更改**、**操作者**和**时间**。仅列出涉及该文件夹的版本。

- **显示更改**将所选版本与当前版本逐个文件比较，标记为 *added*、*deleted* 或 *changed*。不是文本的文件，或超出所显示长度的文件，没有文本比较。
- **预览此版本**用步骤的数据绘制该版本的前几页。
- **还原此版本**会在当前版本之上将文件夹放回为一个新版本，因此不会丢失任何内容，也可用同样的方式撤消。编辑器中尚未保存的编辑会被替换。无法保留的文件会被点名：*Restored, except files that cannot be kept*。
