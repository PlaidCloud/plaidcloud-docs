---
title: Delete Old Files 步骤
description: 删除文档账户中早于或晚于所选时长的文件，并在删除任何内容之前预览这些文件。
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

import { Aside } from '@astrojs/starlight/components';

## 说明

根据时长删除文档账户中的文件。可用于防止导出或落地文件夹无限增长，例如删除昨天的提取文件，或清除一年前的归档。

## 配置

### 要删除的文件

- **源文件** — 要处理的文档账户和文件夹。**使用搜索**将步骤限定为名称与您输入的文本匹配的文件。要取消该限制，请清空文本框：取消勾选**使用搜索**只会隐藏文本框，步骤仍会按该名称筛选。
- **已修改** — **早于**删除最后修改时间早于截止时间的文件（通常的清理方向），**晚于**删除在截止时间之后修改过的文件。截止时间为若干**分钟**、**小时**、**天**、**个月**或**年**之前。一个月按 4 周计算，一年按 52 周计算。
- **递归** — 默认关闭。开启后包括子文件夹。
- **预览** — 列出当前匹配的文件，以及每个文件的**上次修改时间**和**文件路径**。它不会删除任何内容。

<Aside type="caution" title="运行步骤前请先使用预览">
  运行该步骤始终会执行删除：它没有试运行模式，且删除不可逆。在开启**递归**时路径有误，影响范围会比预期更大，因此在为步骤设置计划之前请先检查**预览**。**预览**按您输入的原样使用路径和名称，不会填入变量值。
</Aside>

## 步骤不会处理的内容

- 文件夹。只删除文件。
- 整个账户。开启**递归**时，除非步骤按名称筛选，否则会拒绝对文档账户的顶层执行操作，因此结果为空的路径变量无法清空所有内容。
- 账户未提供上次修改时间的文件。
- 路径还可能指向另一个文件的文件。例如，当 Google Drive 文件夹中的多个文件同名时，这些文件都不会被删除。
- 在 SFTP 账户上，此文件夹仅链接到的其他文件夹中的文件。

## 相关内容

- [文档步骤](/zh-cn/reference/workflow-steps/document/)
- [Delete Document File 步骤](/zh-cn/reference/workflow-steps/document/delete-document-file/)
- [目录列表](/zh-cn/reference/workflow-steps/document/directory-listing/)
