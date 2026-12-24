import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const MEMES_DIR = path.join(ROOT, 'memes');
const SITE_DATA_DIR = path.join(ROOT, 'site', 'data');

const VALID_REGIONS = new Set(['CN', 'GLOBAL']);
const VALID_CATEGORIES = new Set(['abstract', 'homophone', 'video', 'slang', 'image']);
const VALID_STATUSES = new Set(['immortal', 'classic', 'trending', 'dead']);

function walkMarkdownFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results.sort();
}

function unquote(val) {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseScalar(raw) {
  const s = raw.trim();
  if (s.startsWith('[') && s.endsWith(']')) {
    try {
      return JSON.parse(s);
    } catch {
      const inner = s.slice(1, -1).trim();
      if (!inner) return [];
      return inner.split(',').map((item) => unquote(item));
    }
  }
  if (/^-?\d+$/.test(s)) return Number.parseInt(s, 10);
  return unquote(s);
}

function parseFrontmatter(content, relPath) {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`[${relPath}] Missing YAML frontmatter block.`);
  }

  const yamlText = match[1];
  const bodyText = match[2].trim();
  const data = {};
  const lines = yamlText.split('\n');

  let currentListKey = null;
  let currentObject = null;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (currentListKey && /^\s+-\s+/.test(rawLine)) {
      const rest = rawLine.replace(/^\s+-\s+/, '');
      const kv = rest.match(/^([a-zA-Z0-9_]+)\s*:\s*(.*)$/);
      if (kv) {
        currentObject = { [kv[1]]: parseScalar(kv[2]) };
        data[currentListKey].push(currentObject);
      } else {
        data[currentListKey].push(parseScalar(rest));
        currentObject = null;
      }
      continue;
    }

    if (currentListKey && currentObject && /^\s{4,}[a-zA-Z0-9_]+\s*:/.test(rawLine)) {
      const kv = trimmed.match(/^([a-zA-Z0-9_]+)\s*:\s*(.*)$/);
      if (kv) {
        currentObject[kv[1]] = parseScalar(kv[2]);
      }
      continue;
    }

    currentListKey = null;
    currentObject = null;
    const kv = trimmed.match(/^([a-zA-Z0-9_]+)\s*:\s*(.*)$/);
    if (!kv) {
      throw new Error(`[${relPath}] Cannot parse frontmatter line ${i + 1}: ${rawLine}`);
    }
    const key = kv[1];
    const value = kv[2].trim();
    if (value === '') {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = parseScalar(value);
    }
  }

  return { data, body: bodyText };
}

function parseSections(body) {
  const sections = {};
  const parts = body.split(/^##\s+/m);
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const nl = trimmed.indexOf('\n');
    if (nl === -1) continue;
    const heading = trimmed.slice(0, nl).trim();
    const text = trimmed.slice(nl + 1).trim();
    sections[heading] = text;
  }

  const rawQuotes = sections['经典台词'] || sections['Iconic Quotes'] || '';
  const quotes = rawQuotes
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trim())
    .filter(Boolean);

  return {
    summary_zh: sections['释义'] || sections['一句话定义'] || '',
    summary_en: sections['Overview (EN)'] || sections['Summary (EN)'] || '',
    origin_story: sections['起源考据'] || sections['Origin'] || '',
    quotes,
  };
}

function validateItem(item, relPath) {
  const required = [
    'id',
    'title',
    'title_en',
    'region',
    'origin_year',
    'origin_platform',
    'category',
    'abstract_level',
    'status',
  ];
  for (const field of required) {
    if (item[field] === undefined || item[field] === null || item[field] === '') {
      throw new Error(`[${relPath}] Missing required field: ${field}`);
    }
  }
  if (!VALID_REGIONS.has(item.region)) {
    throw new Error(`[${relPath}] Invalid region (must be CN or GLOBAL): ${item.region}`);
  }
  if (!VALID_CATEGORIES.has(item.category)) {
    throw new Error(`[${relPath}] Invalid category: ${item.category}`);
  }
  if (!VALID_STATUSES.has(item.status)) {
    throw new Error(`[${relPath}] Invalid status: ${item.status}`);
  }
  if (typeof item.origin_year !== 'number' || item.origin_year < 1990 || item.origin_year > 2100) {
    throw new Error(`[${relPath}] Invalid origin_year: ${item.origin_year}`);
  }
  if (typeof item.abstract_level !== 'number' || item.abstract_level < 1 || item.abstract_level > 5) {
    throw new Error(`[${relPath}] Invalid abstract_level (must be 1..5): ${item.abstract_level}`);
  }
  if (!item.summary_zh) {
    throw new Error(`[${relPath}] Missing "## 释义" section.`);
  }
}

function buildLlmsTxt(dataset) {
  const lines = [
    '# OpenMeme — The Open Archive of Human Memes',
    '',
    '> Structured, community-maintained archive of human internet memes: absurdist moments, puns, slang, remixes, and global icons.',
    `> Total archived artifacts: ${dataset.count}`,
    `> Generated: ${dataset.generated_at}`,
    '',
    '## Artifacts',
    '',
  ];

  for (const m of dataset.items) {
    lines.push(`### [${m.id}] ${m.title} / ${m.title_en} (${m.origin_year})`);
    lines.push(`- Region: ${m.region} | Platform: ${m.origin_platform} | Category: ${m.category} | Status: ${m.status} | Absurdity: ${m.abstract_level}/5`);
    if (m.aliases.length) lines.push(`- Aliases: ${m.aliases.join(', ')}`);
    if (m.tags.length) lines.push(`- Tags: ${m.tags.join(', ')}`);
    lines.push(`- Overview (ZH): ${m.summary_zh}`);
    if (m.summary_en) lines.push(`- Overview (EN): ${m.summary_en}`);
    if (m.origin_story) lines.push(`- Origin: ${m.origin_story}`);
    if (m.quotes.length) lines.push(`- Quotes: ${m.quotes.join(' | ')}`);
    lines.push('');
  }

  return lines.join('\n');
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const files = walkMarkdownFiles(MEMES_DIR);
  if (files.length === 0) {
    throw new Error('No meme markdown files found in memes/.');
  }

  const items = [];
  const seenIds = new Set();

  for (const file of files) {
    const relPath = path.relative(ROOT, file).replace(/\\/g, '/');
    const raw = fs.readFileSync(file, 'utf8');
    const { data, body } = parseFrontmatter(raw, relPath);
    const sections = parseSections(body);

    const item = {
      id: String(data.id || ''),
      title: String(data.title || ''),
      title_en: String(data.title_en || ''),
      aliases: Array.isArray(data.aliases) ? data.aliases : [],
      region: String(data.region || ''),
      origin_year: data.origin_year,
      origin_platform: String(data.origin_platform || ''),
      category: String(data.category || data.media_type || 'abstract'),
      abstract_level: data.abstract_level,
      status: String(data.status || ''),
      image: data.image ? String(data.image) : '',
      frame: data.frame ? String(data.frame) : '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      sources: Array.isArray(data.sources) ? data.sources : [],
      summary_zh: sections.summary_zh,
      summary_en: sections.summary_en,
      origin_story: sections.origin_story,
      quotes: sections.quotes,
      source_file: relPath,
    };

    validateItem(item, relPath);

    if (seenIds.has(item.id)) {
      throw new Error(`[${relPath}] Duplicate meme id: ${item.id}`);
    }
    seenIds.add(item.id);
    items.push(item);
  }

  // Sort: featured images gently surfaced or chronological descending (newest first), then ID
  items.sort((a, b) => b.origin_year - a.origin_year || a.id.localeCompare(b.id));

  const dataset = {
    name: 'OpenMeme',
    version: '0.2.0',
    generated_at: new Date().toISOString(),
    count: items.length,
    items,
  };

  if (checkOnly) {
    console.log(`OK: Validated ${items.length} meme artifacts with 0 errors.`);
    return;
  }

  fs.mkdirSync(SITE_DATA_DIR, { recursive: true });
  const jsonStr = JSON.stringify(dataset, null, 2);
  fs.writeFileSync(path.join(SITE_DATA_DIR, 'memes.json'), jsonStr + '\n', 'utf8');
  fs.writeFileSync(
    path.join(SITE_DATA_DIR, 'memes.js'),
    `window.OPENMEME_DATA = ${jsonStr};\n`,
    'utf8'
  );

  const llmsTxt = buildLlmsTxt(dataset);
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'site', 'llms.txt'), llmsTxt, 'utf8');

  console.log(`Built OpenMeme dataset: ${items.length} artifacts -> site/data/memes.json, site/data/memes.js, llms.txt`);
}

main();
