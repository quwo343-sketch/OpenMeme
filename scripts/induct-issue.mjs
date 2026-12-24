import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function parseIssueForm(body) {
  const sections = {};
  const normalized = (body || '').replace(/\r\n/g, '\n');
  const parts = normalized.split(/^###\s+/m);
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const nl = trimmed.indexOf('\n');
    if (nl === -1) continue;
    const heading = trimmed.slice(0, nl).trim();
    const val = trimmed.slice(nl + 1).trim();
    if (val && val !== '_No response_') {
      sections[heading] = val;
    }
  }
  return sections;
}

function pickField(sections, keywords) {
  for (const [k, v] of Object.entries(sections)) {
    if (keywords.some((kw) => k.toLowerCase().includes(kw.toLowerCase()))) {
      return v.trim();
    }
  }
  return '';
}

function nextId(region, year) {
  const prefix = region === 'CN' ? `MEME-CN-${year}-` : `MEME-GL-${year}-`;
  const dir = path.join(ROOT, 'memes', region === 'CN' ? 'cn' : 'global');
  fs.mkdirSync(dir, { recursive: true });
  const existing = fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(prefix) && f.endsWith('.md'))
    .map((f) => Number.parseInt(f.slice(prefix.length, -3), 10))
    .filter((n) => !Number.isNaN(n));
  const nextNum = (existing.length ? Math.max(...existing) : 0) + 1;
  return `${prefix}${String(nextNum).padStart(3, '0')}`;
}

function extractImageUrl(raw) {
  if (!raw) return '';
  const mdImg = raw.match(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/);
  if (mdImg) return mdImg[1];
  const htmlImg = raw.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
  if (htmlImg) return htmlImg[1];
  const bare = raw.match(/https?:\/\/\S+/);
  return bare ? bare[0] : '';
}

async function downloadImage(url, id) {
  if (!url) return '';
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'OpenMemeInductBot/1.0' } });
    if (!res.ok) return '';
    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (!ctype.startsWith('image/')) return '';
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1000 || buf.length > 5_000_000) return '';
    const ext = ctype.includes('png') ? '.png' : ctype.includes('webp') ? '.webp' : ctype.includes('gif') ? '.gif' : '.jpg';
    const destDir = path.join(ROOT, 'site', 'assets', 'memes');
    fs.mkdirSync(destDir, { recursive: true });
    const filename = `${id}${ext}`;
    fs.writeFileSync(path.join(destDir, filename), buf);
    return `./assets/memes/${filename}`;
  } catch {
    return '';
  }
}

async function main() {
  const issueBody = process.env.ISSUE_BODY || '';
  const issueAuthor = process.env.ISSUE_AUTHOR || 'community';
  const sections = parseIssueForm(issueBody);

  const title = pickField(sections, ['梗名', 'Meme Title']);
  if (!title) throw new Error('Could not parse Meme Title from Issue body.');

  const titleEn = pickField(sections, ['英文名', 'English Title']) || title;
  const aliasesRaw = pickField(sections, ['别名', 'Aliases']);
  const aliases = aliasesRaw
    ? aliasesRaw.split(/[,，、/]/).map((s) => s.trim()).filter(Boolean)
    : [];

  const regionRaw = pickField(sections, ['归属地区', 'Region']).toUpperCase();
  const region = regionRaw === 'GLOBAL' ? 'GLOBAL' : 'CN';

  const yearRaw = pickField(sections, ['起源年份', 'Origin Year']);
  const yearMatch = yearRaw.match(/\d{4}/);
  const year = yearMatch ? Number.parseInt(yearMatch[0], 10) : new Date().getFullYear();

  const platform = pickField(sections, ['发源平台', 'Origin Platform']) || '互联网';
  const catRaw = pickField(sections, ['梗类型', 'Category']).split(/\s+/)[0].toLowerCase();
  const validCats = new Set(['abstract', 'homophone', 'video', 'slang', 'image']);
  const category = validCats.has(catRaw) ? catRaw : 'abstract';

  const summary = pickField(sections, ['释义', 'Overview']);
  const originStory = pickField(sections, ['起源考据', 'Origin Story']) || summary;
  const quotesRaw = pickField(sections, ['经典台词', 'Iconic Quotes']);
  const quotes = quotesRaw
    ? quotesRaw.split('\n').map((l) => l.replace(/^>\s*/, '').trim()).filter(Boolean)
    : [];

  const sourcesRaw = pickField(sections, ['原片', 'Source']);
  const urls = sourcesRaw.match(/https?:\/\/[^\s)]+/g) || [];
  const sources = urls.slice(0, 3).map((u, idx) => ({
    label: idx === 0 ? '原片 / 出处链接' : `补充出处 ${idx + 1}`,
    platform: new URL(u).hostname.replace(/^www\./, ''),
    url: u,
  }));

  const id = nextId(region, year);
  const imgUrl = extractImageUrl(pickField(sections, ['贴合梗图', 'Meme Image']));
  const localImg = await downloadImage(imgUrl, id);
  const frameRaw = pickField(sections, ['装裱画框', '画框', 'Frame']).split(/\s+/)[0].toLowerCase();
  const validFrames = new Set(['louis16', 'baroque', 'rococo', 'ebony', 'artdeco', 'florentine']);
  const frame = validFrames.has(frameRaw) ? frameRaw : '';

  const lines = [
    '---',
    `id: ${id}`,
    `title: ${JSON.stringify(title)}`,
    `title_en: ${JSON.stringify(titleEn)}`,
    `aliases: ${JSON.stringify(aliases)}`,
    `region: ${region}`,
    `origin_year: ${year}`,
    `origin_platform: ${JSON.stringify(platform)}`,
    `category: ${category}`,
    `abstract_level: 4`,
    `status: trending`,
  ];
  if (localImg) lines.push(`image: ${JSON.stringify(localImg)}`);
  if (frame) lines.push(`frame: ${JSON.stringify(frame)}`);
  lines.push(`tags: ${JSON.stringify(['社区投稿', `@${issueAuthor}`])}`);
  if (sources.length) {
    lines.push('sources:');
    for (const s of sources) {
      lines.push(`  - label: ${JSON.stringify(s.label)}`);
      lines.push(`    platform: ${JSON.stringify(s.platform)}`);
      lines.push(`    url: ${JSON.stringify(s.url)}`);
    }
  }
  lines.push('---', '');
  lines.push('## 释义', summary, '');
  lines.push('## Overview (EN)', titleEn, '');
  lines.push('## 起源考据', originStory, '');
  if (quotes.length) {
    lines.push('## 经典台词');
    for (const q of quotes) lines.push(`> ${q}`);
    lines.push('');
  }

  const folder = region === 'CN' ? 'cn' : 'global';
  const outPath = path.join(ROOT, 'memes', folder, `${id}.md`);
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');

  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `meme_id=${id}\nmeme_title=${title}\n`);
  }
  console.log(`Inducted ${id}: ${title} -> ${outPath}`);
}

main();
