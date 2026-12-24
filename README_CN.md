<div align="center">

# OpenMeme · 梗馆

**人类互联网梗开源档案馆**

*收录人类的一切抽象、谐音、名场面、表情包与黑话。以博物馆的克制，用 Git 永久存档，开源共建。*

[English](./README.md) · [开放数据集 memes.json](./site/data/memes.json) · [AI 检索文件 llms.txt](./llms.txt) · [投稿指南](./CONTRIBUTING.md)

</div>

---

## 为什么做 OpenMeme？

互联网记忆的保质期比我们想象的短得多：曾经的梗词典停服、老帖消失、收藏夹里的神作动不动变成“该视频已失效”。

**OpenMeme** 用现代美术馆般的极简界面，长期归档全人类互联网的经典梗与语言演变（首批已收录 **100+ 华语与全球跨时代名梗**，并为有代表性画面的经典词条配上真实原图）：

- **极简美学展馆**：暖白宣纸质感与朱砂印章点缀（支持一键深色夜览模式与中英双语），提供**画廊 / 编年史**双视图、快捷键搜梗（`/`）与**随机一梗**抽卡体验。
- **全类型一网打尽**：华语 / 全球双区，支持按**抽象、谐音空耳、视频名场面、黑话文学、图像表情**快速筛选。
- **Git 永久归档 + AI 可读**：每条梗都是一份独立 Markdown 文件，自动编译生成开放的 `memes.json` 与 `llms.txt`。
- **低门槛全民共建**：开发者可直接提 PR，不会写代码的网友可通过 GitHub Issue 表单直接投稿。

---

## 本地运行与构建

零第三方依赖（只需 Node.js 18+）：

```bash
# 校验所有梗档案格式
node scripts/build.mjs --check

# 编译生成 site/data/memes.json、site/data/memes.js 与 llms.txt
node scripts/build.mjs
```

构建完成后，直接用浏览器打开 `site/index.html` 即可预览完整网页。

---

## 开源协议

- 网站与构建脚本代码：[MIT License](./LICENSE)
- 社区共创的梗档案内容：CC BY-SA 4.0
