---
title: Convert Document Encoding 步骤
description: 在 PlaidCloud 工作流步骤中在字符集之间转换文档文件编码，以解决编码兼容性问题。
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding.md
---

## 说明



将文本文件从一种字符编码重新编码为另一种。当源文件以旧版编码（Windows-1252、ISO-8859-1）到达，而下游工具需要 UTF-8，或反过来时很有用。

选择**自动检测**时，若源文件不是 UTF-8，会根据文件内容推断其编码。仅含少量 Windows 字符（破折号、弯引号或带重音的字母，并排不超过两个，且占其中第一个字符周围文本的比例不到 1%）、其余均为纯 ASCII 的文件，无论这些字符出现在文件的什么位置，都按 Windows-1252 读取。非常短或高度重复的文件提供的信息过少，可能被误读，因此对这类文件请检查转换后的输出。

**源编码**默认为**自动检测**。当您知道文件的编码时，请改为选择它（UTF-8、UTF-16，Windows、ISO-8859 或 KOI8-R 代码页，或 Shift_JIS、GBK、Big5、EUC-KR 等东亚编码），整个文件都会按该编码读取，不再进行检测。如果文件包含在所选编码中无效的字节，步骤会失败，并指明文件、编码以及该字节的位置。

**目标编码**提供 **ASCII（去除重音）**、**UTF-8**、**UTF-16** 以及与**源编码**相同的代码页。**字节序**仅在目标为 UTF-16 时显示，可设为**小端序**或**大端序**。**先写入字节顺序标记**仅在目标为 UTF-8 或 UTF-16 时显示，勾选后文件会以字节顺序标记开头。

默认情况下，目标编码无法容纳的字符会使步骤失败。选择**将目标编码无法表示的字符替换为 ?**，则会改为在其位置写入 `?`（与 Java 写入器的做法相同），步骤即可完成。

压缩文件会先被展开，其中的每个文件都会被转换。对于文件夹，每个文件都会以其自身的名称写入目标位置。勾选**保留子文件夹**，可将子文件夹中的文件改为写入目标位置中对应的子文件夹；压缩文件的内容随后会进入该压缩文件所在的子文件夹。当结果所在文件夹位于输入文件夹内时，该文件夹中已有的文件会被排除。如果两个文件会被写入同一位置，步骤会在写入第二个文件之前失败，而不是让它替换第一个文件，并说明勾选**保留子文件夹**是否能将它们分开。

请在步骤配置中选择目标编码。若需特定编码的快捷方式，请参阅 [UTF-8](/zh-cn/reference/workflow-steps/document/convert-document-encoding-to-utf-8/)、[UTF-16](/zh-cn/reference/workflow-steps/document/convert-document-encoding-to-utf-16/) 和 [ASCII](/zh-cn/reference/workflow-steps/document/convert-document-encoding-to-ascii/) 变体。


## 示例


创建源输入，选择输入文件，并在该位置中浏览找到文件。选择所需的输出位置，并浏览选择文件的所需位置。保存并运行。
