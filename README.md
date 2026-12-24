<div align="center">

# OpenMeme

**The Open Archive of Human Memes · 人类互联网梗开源档案馆**

*Archiving all human internet culture—absurdism, puns, viral clips, templates, and slang. Git-versioned, community-curated, and AI-readable.*

[简体中文](./README_CN.md) · [Browse Dataset](./site/data/memes.json) · [llms.txt](./llms.txt) · [Submit a Meme](./CONTRIBUTING.md)

</div>

---

## Why OpenMeme?

Internet culture disappears faster than we think. Classic posts vanish, viral videos turn into *"This video is unavailable"*, and regional slang dictionaries shut down.

**OpenMeme** archives everything—absurd moments, puns, remixes, iconic frames, reaction templates, and internet slang—in one calm, open-source museum:

- **Minimalist Digital Museum**: A calm, print-catalog web gallery (**Gallery** & **Timeline** views), instant search (`/`), **Random Artifact** discovery, light/dark modes, and bilingual UI (`中文` / `EN`).
- **Git-Powered Preservation**: Every meme is a standalone Markdown dossier with YAML metadata under `memes/cn/` and `memes/global/`.
- **Open Dataset & AI-Ready**: Every commit compiles into structured `site/data/memes.json` and `llms.txt` so developers and AI agents can query real meme history.
- **Zero-Barrier Community Archive**: Contribute via a Pull Request or a no-code GitHub Issue form.

---

## Quick Start

Zero external dependencies (Node.js 18+ built-in modules only):

```bash
# 1. Validate all meme dossiers
node scripts/build.mjs --check

# 2. Build site/data/memes.json, site/data/memes.js, and llms.txt
node scripts/build.mjs
```

Then open `site/index.html` directly in your browser, or serve `site/` locally:

```bash
npx serve site
```

---

## Contributing

Have a legendary meme, pun, or viral clip missing from the museum?
See [CONTRIBUTING.md](./CONTRIBUTING.md) or open a **Submit a Meme** issue directly on GitHub.

## License

- Code & site interface: [MIT License](./LICENSE)
- Curated meme archive entries: CC BY-SA 4.0
