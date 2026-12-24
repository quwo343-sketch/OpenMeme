<div align="center">

# OpenMeme · 人类互联网梗博物馆

**The Museum of Human Memes — A Louvre-Style Open-Source Archive of Internet Culture**

*Putting humanity's greatest absurdism, puns, viral clips, templates, and slang inside palace gold frames under a museum spotlight.*

> **Permanently Open · Global Submissions · Love & Peace · Strictly Non-Profit · Unity of All People**
>
> Open to everyone on Earth forever. Zero ads, zero paywalls, no login required to submit a meme or sign the global guestbook.

### [🏛️ Enter the Live Museum](https://quwo343-sketch.github.io/OpenMeme/) · [简体中文](./README_CN.md) · [Submit a Meme](https://quwo343-sketch.github.io/OpenMeme/) · [Open Dataset](./site/data/memes.json) · [llms.txt](./llms.txt)

<br />

<img src="./docs/preview-gallery.jpg" alt="OpenMeme Grand Gallery Wall" width="100%" />

*Grand Salon Wall — 6 bespoke palace frames (Louis XVI, Baroque, Rococo, Victorian Ebony, Parisian Art Deco, Florentine Gold) with riveted brass plaques.*

<br />

<img src="./docs/preview-spotlight.jpg" alt="OpenMeme Mona Lisa Spotlight Room" width="100%" />

*Mona Lisa Spotlight View — Click any exhibit for an illuminated brass wall sconce, curatorial wall cartel, origin notes, and classic quotes.*

</div>

---

## Why OpenMeme?

Internet culture vanishes faster than any medium in history. OpenMeme treats every shared joke—from 1998 classics to the latest viral clips—with the deadpan reverence of a European fine-art museum, permanently archived in Git.

- **Louvre-Grade Digital Gallery**: 6 custom ultra-HD palace frames, brushed antique-brass picture lamp, Venetian emerald-slate palace wall, and bilingual UI (`中文` / `EN`).
- **141+ Curated Exhibits (1998–2025)**: Spanning Chinese and global internet history, pairing iconic visual memes with real archival frames.
- **No-Login Accession Paper & Global Guestbook**: Anyone on Earth can open the archival **Accession Ledger (`藏品入库登记表`)**, pick their favorite palace frame, attach an image, and submit directly—no GitHub account required.
- **Git-Powered & AI-Ready**: Every approved submission automatically builds into structured [`site/data/memes.json`](./site/data/memes.json) and [`llms.txt`](./llms.txt).

---

## Charter

1. **Permanently Open** — All archive entries and code remain open-source public cultural heritage forever.
2. **Global Co-Creation** — Memes from every country, language, and subculture are welcome.
3. **Love, Peace & Global Unity** — We celebrate laughter that connects humanity across borders. Hate speech, harassment, and targeted attacks have no place here.
4. **Strictly Non-Profit** — Zero ads, zero paywalls, built purely for the love of human humor.

---

## Quick Start

Zero external dependencies (Node.js 18+ built-in modules only):

```bash
node scripts/build.mjs --check
node scripts/build.mjs
```

Then serve `site/` locally or open `site/index.html` in your browser.

## License

- Code & site interface: [MIT License](./LICENSE)
- Curated meme archive entries: CC BY-SA 4.0
