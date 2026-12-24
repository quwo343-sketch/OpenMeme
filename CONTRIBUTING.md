# Contributing to OpenMeme / 投稿与共建指南

欢迎向 **OpenMeme 人类互联网梗档案馆** 供奉你珍藏的梗！抽象名场面、谐音空耳、影视台词、表情包、黑话文学与全球神梗来者不拒。

## 入馆红线（Archival Guidelines）

为了保证开源档案库健康、长期存活，所有投稿必须遵守以下底线：
1. **聚焦公共文化**：收录具备传播度的网络热梗、喜剧名场面、谐音空耳、影视二创、表情包与互联网语言演变。
2. **严禁伤害个体**：拒绝网暴素人、泄露个人隐私（开盒）、恶意人身攻击或造谣内容。
3. **不直接上传侵权视频**：仓库存档结构化文字考据、经典台词、原创/合规配图与外部出处链接。

---

## 投稿方式一：不会写代码（推荐普通网友）

直接前往仓库的 **Issues → New Issue → Submit a Meme**，按表单填写梗名、年份、释义和出处链接，审核通过后即刻归档。

## 投稿方式二：提交 Pull Request（推荐开发者）

1. 在 `memes/cn/` 或 `memes/global/` 目录下新建文件，命名规范：`MEME-<REGION>-<YEAR>-<NNN>.md`。
2. 复制下方模板填写内容：

```markdown
---
id: MEME-CN-2025-001
title: "梗名"
title_en: "English Name"
aliases: ["别名1", "别名2"]
region: CN # 可选: CN / GLOBAL
origin_year: 2025
origin_platform: "Bilibili / 抖音 / YouTube"
category: abstract # 可选: abstract / homophone / video / slang / image
abstract_level: 4 # 1 到 5 的整数
status: trending # 可选: immortal / classic / trending / dead
image: "./assets/memes/MEME-CN-2025-001.jpg" # 可选：贴合的馆藏配图
tags: ["标签1", "标签2"]
sources:
  - label: "原片或考据链接说明"
    platform: "Bilibili"
    url: "https://example.com"
---

## 释义
简洁生动地解释这个梗是什么意思、用在什么场景。

## Overview (EN)
Concise English overview of the meme.

## 起源考据
简明交代起源时间、事件经过与传播演变。

## 经典台词
> “最具代表性的一句台词或名场面。”
```

3. 提交前在本地运行校验与构建命令：

```bash
node scripts/build.mjs --check
node scripts/build.mjs
```
