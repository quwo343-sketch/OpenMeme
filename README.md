<div align="center">

# OpenMeme

**The Open Archive of Human Memes · 人类互联网梗开源档案馆**

*Archiving all human internet culture—absurdism, puns, viral clips, templates, and slang.*

> **Our Charter / 馆藏宣言**
>
> **Permanently Open · Global Submissions · Love & Peace · Strictly Non-Profit · Unity of All People**
>
> This repository is permanently open to everyone on Earth. We welcome memes from every language and culture, champion love and peace, remain strictly non-profit with zero ads or paywalls, and celebrate the shared laughter that brings humanity together.

[Live Museum](https://quwo343-sketch.github.io/OpenMeme/) · [简体中文](./README_CN.md) · [Open Dataset](./site/data/memes.json) · [llms.txt](./llms.txt) · [Submit a Meme](./CONTRIBUTING.md)

</div>

---

## Manifesto

1. **Permanently Open** — All archive entries and code remain open-source public cultural heritage forever.
2. **Global Co-Creation** — Memes from every country, dialect, and subculture are welcome.
3. **Love, Peace & Global Unity** — We celebrate humor that connects people across borders. Hate speech, harassment, doxxing, and targeted attacks have no place here.
4. **Strictly Non-Profit** — No commercial paywalls, no intrusive ads, purely built out of love for human internet culture.

---

## Features

- **Minimalist Digital Museum**: Warm archival print design (**Gallery**, **Timeline**, and **Global Guestbook** views), instant search (`/`), **Random Artifact** discovery, light/dark modes, and bilingual UI (`中文` / `EN`).
- **138+ Curated Artifacts (1998–2025)**: Spanning Chinese and global internet history with verified classic imagery.
- **Git-Powered & AI-Ready**: Every commit compiles into structured `site/data/memes.json` and `llms.txt`.
- **Zero-Barrier Submissions & Community Guestbook**: Contribute via GitHub Issue Form, Pull Request, or the site's no-login submission relay.

---

## Quick Start

Zero external dependencies (Node.js 18+ built-in modules only):

```bash
node scripts/build.mjs --check
node scripts/build.mjs
```

Then open `site/index.html` directly in your browser.

## License

- Code & site interface: [MIT License](./LICENSE)
- Curated meme archive entries: CC BY-SA 4.0
