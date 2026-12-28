---
title: Fonts, Limits and Warnings
description: Typst 报表模板可以使用的字体（包括中文、日文和韩文回退）、预览和运行的时间与内存限制，以及每条警告的含义。
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## 字体

渲染器具有以下字体族，编辑器的预览和步骤的运行中均如此：

| 字体族 | 备注 |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | 与 Arial、Times New Roman 和 Courier New 的度量相同。 |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | 主题的默认字体是 DejaVu Sans。 |
| Noto Sans CJK SC, JP, KR and TC | 中文（简体和繁体）、日文和韩文。 |
| Amiri | 阿拉伯文。 |
| Libertinus Serif, New Computer Modern | Typst 的默认文本和数学字体。 |

包括 Arial、Times New Roman 和 Courier New 在内的整套 Microsoft 核心字体仅为步骤的运行安装。在预览中它们会回退到另一种字体，因此页面在预览中的换行可能不同；如需两处版面相同，请使用 Liberation 字体族。

渲染器没有的字体族会回退到另一种字体，编辑器会提示：*The font "…" is not installed on the server, so a fallback font is used.* 并附上上面的列表。

### 中文、日文和韩文

`themed` 会根据主题设置正文和标题字体，每种字体后面都跟着 Noto Sans CJK SC，因此主题字体所缺少的字符会由它绘制。不使用 `themed` 的模板需要自行列出回退字体：

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst 逐个字符回退。若文本需要共用字符的日文、韩文或繁体中文字形，请用 `"Noto Sans CJK JP"`、`"KR"` 或 `"TC"` 代替 `"SC"`。[Export to PDF 步骤](/zh-cn/reference/workflow-steps/export/export-to-pdf/)和组合报表步骤设置相同的回退。

## 限制

| | 预览、**测试渲染**或**给我发送测试** | 步骤的一次运行 |
|---|---|---|
| 时间 | 渲染 20 秒；请求在 45 秒后放弃 | 每份报表 10 分钟 |
| 内存 | 约 1 GiB | 报表 Pod 的内存限制减去 1 GiB，但不低于 1 GiB，默认约为 6 GiB |
| 读取的行数 | 每个表的前 100 行 | 所有行 |
| 页数 | 预览绘制前 5 页；测试 PDF 包含所有页 | 全部 |

- 渲染超出限制时会停止，并显示 *render stopped: time limit* 或 *render stopped: memory limit*。渲染器繁忙时会显示 *render stopped: the renderer was busy for too long, try again*，渲染器失败时会显示 *render stopped: the renderer failed, try again*。占满 45 秒的预览会显示 *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- 步骤中因此停止的行只会使该行失败，并在步骤的错误中点名，详见[行失败时](/zh-cn/reference/workflow-steps/reports/reports-batch/#行失败时)。
- 渲染缓慢时，渲染器指出的原因是对超大表的循环。请在源的查询中完成合计和筛选，而不是在模板中完成。
- 一次保存最多包含 200 个文件和 5 MB。对于超过 200,000 个字符的文件，以及比较累计达到该字符数之后的文件，**显示更改**不显示文本比较。
- **Export to PDF** 步骤会将大表分成若干部分排版，每一部分都能放入渲染器的内存，之后再拼接起来。每一部分都重复标题行并从新的一页开始，因此只有处于部分边界的那一页可能较短。

## 警告

警告绝不会使报表停止。编辑器在**问题和警告**下将每条列为**警告**，步骤会带着它们结束。图像和字体检查只在编辑器、预览、**测试渲染**和**给我发送测试**中运行，因此请在步骤运行之前修复它们；表中的其他警告则来自每一次渲染。**错误**确实会使其停止：无法编译的模板（例如读取字段时拼错了名称且没有默认值）会显示其文件、行和列，并在运行中使该行失败。

| 警告 | 含义 |
|---|---|
| *missing file: statement/logo.png* | 模板读取了报表仓库中没有的文件。使用了空的替代内容，因此报表仍然渲染。请添加该文件，或用 `img(.., missing: ..)` 绘制它。 |
| *missing file (named in the template, this render may not read it): …* | 模板在文本中指明了图像路径，但文件不存在。渲染可能没有读取它。 |
| *file not usable: … (…)* | 无法作为文件的名称：过长，或是文件夹。 |
| *not a number or date, shown as given: abc* | `number`、`money`、`percent` 或 `date` 收到了无法读取的值，并原样输出。 |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | `barcode` 或 `qr` 的值被该类型拒绝，或没有数据。请参阅[库的条形码表](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/#条形码)。 |
| *a chart drew an empty or non-numeric value as 0* | 条形图或饼图收到了不是数字的值。 |
| *a pie chart drew a negative value as 0* | 饼图的扇区不能为负。 |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | 图表的 `width` 超过了它所在位置的可用空间，因此被页面截断。请使用 `100%` 这样的比例，或更短的长度。 |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | 具有固定长度 `width` 的一维条形码过窄，其值无法清晰打印。请参阅[为 300 dpi 打印机确定尺寸](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/#为-300-dpi-打印机确定尺寸)。 |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | 模板绘制图像时所用的 `width` 或 `height` 使其低于每英寸 150 像素。只有以毫米、厘米、点或英寸为单位指定固定尺寸的 `img(..)` 或 `image(..)` 调用才会被检查。 |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | 模板或其数据中的文本所用的文字，渲染器的字体都无法绘制。只检查 U+024F 以上的字母和标记，因此普通拉丁文本、符号和表情符号不会被检查，并且在渲染器的后台字体扫描完成之前会跳过该检查。请参阅[字体](#字体)。 |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | 报表库无法使用的主题值。请参阅 [The Workspace Theme](/zh-cn/reference/workflow-steps/reports/typst-templates/workspace-theme/)。 |
| *unknown font family: …* | Typst 自身对渲染器没有的字体发出的警告。请参阅[字体](#字体)。 |
| *no PDF written: template not found: statement/main.typ* | 步骤的模板路径指向仓库中没有的文件。未写入任何内容，步骤以警告结束。 |
| *This step has no template picked yet, so nothing was rendered.* | **报表模板**为空。 |
| *The template … is not a Typst template (.typ), so no report was rendered.* | 路径不以 `.typ` 结尾。 |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | 路径中的 `{name}` 在本次运行中没有值。 |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* 或 *This workspace has no PlaidCloud Git.* | 没有可读取的报表仓库。 |
| *The batch table … has no rows; no reports were generated.* | 仅限 Reports Batch：其批处理源为空。 |
