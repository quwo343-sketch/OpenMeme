/**
 * OpenMeme Public Relay (Cloudflare Worker)
 * Routes:
 *   POST /         or POST /submit   -> No-login meme submission (+ optional compressed image on `submissions` branch)
 *   POST /comment                    -> No-login Guestbook comment posted to Issue #1
 *
 * Required Cloudflare Worker Secret:
 *   GITHUB_TOKEN — GitHub Fine-Grained PAT scoped ONLY to quwo343-sketch/OpenMeme
 *                  Permissions: Issues (Read & Write), Contents (Read & Write, optional for image uploads)
 */

const OWNER = 'quwo343-sketch';
const REPO = 'OpenMeme';
const SUBMISSIONS_BRANCH = 'submissions';
const GUESTBOOK_ISSUE_NUMBER = 1;

const ALLOWED_ORIGINS = new Set([
  'https://quwo343-sketch.github.io',
  'http://127.0.0.1:8765',
  'http://localhost:8765',
]);

const rateMap = new Map();

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://quwo343-sketch.github.io';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function jsonResp(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(origin) },
  });
}

function checkRateLimit(key, limit = 6) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const timestamps = (rateMap.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= limit) return false;
  timestamps.push(now);
  rateMap.set(key, timestamps);
  return true;
}

function sanitize(str, maxLen) {
  return String(str || '').trim().slice(0, maxLen);
}

async function uploadImageToSubmissionsBranch(dataUrl, token) {
  const match = /^data:image\/(jpeg|jpg|png|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) return '';
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const base64Content = match[2];
  if (base64Content.length > 550_000) {
    throw new Error('图片过大，请选择较小的图片');
  }

  const filename = `pending/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const apiUrl = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${filename}`;

  const res = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'OpenMeme-Relay-Worker/1.1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: `chore(submissions): pending meme image ${filename}`,
      content: base64Content,
      branch: SUBMISSIONS_BRANCH,
    }),
  });

  if (!res.ok) return '';
  return `https://raw.githubusercontent.com/${OWNER}/${REPO}/${SUBMISSIONS_BRANCH}/${filename}`;
}

async function handleComment(body, env, origin) {
  if (body.website) return jsonResp({ ok: true }, 200, origin);
  const nickname = sanitize(body.nickname, 30) || '地球网友';
  const message = sanitize(body.message, 500);
  if (!message) {
    return jsonResp({ ok: false, error: '请写点什么再发表哦' }, 400, origin);
  }

  const ghRes = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/issues/${GUESTBOOK_ISSUE_NUMBER}/comments`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'OpenMeme-Relay-Worker/1.1',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        body: `**${nickname}** · *地球免登录访客*\n\n${message}`,
      }),
    }
  );

  if (!ghRes.ok) {
    return jsonResp({ ok: false, error: `GitHub API error (${ghRes.status})` }, 502, origin);
  }
  const comment = await ghRes.json();
  return jsonResp({ ok: true, id: comment.id, created_at: comment.created_at }, 200, origin);
}

async function handleSubmission(body, env, origin) {
  if (body.website) return jsonResp({ ok: true, id: 'accepted' }, 200, origin);

  const title = sanitize(body.title, 80);
  const summary = sanitize(body.summary, 400);
  if (!title || !summary) {
    return jsonResp({ ok: false, error: '请填写梗名和释义' }, 400, origin);
  }

  const region = body.region === 'GLOBAL' ? 'GLOBAL' : 'CN';
  const year = Math.min(2030, Math.max(1990, Number.parseInt(body.origin_year, 10) || new Date().getFullYear()));
  const validCats = new Set(['abstract', 'homophone', 'video', 'slang', 'image']);
  const category = validCats.has(body.category) ? body.category : 'abstract';
  const platform = sanitize(body.origin_platform, 60) || '互联网';
  const validFrames = new Set(['louis16', 'baroque', 'rococo', 'ebony', 'artdeco', 'florentine']);
  const frame = validFrames.has(body.frame) ? body.frame : 'louis16';
  const originStory = sanitize(body.origin_story, 800) || summary;
  const sourceUrl = sanitize(body.source_url, 300);
  const author = sanitize(body.author, 30) || '匿名网友';

  let finalImageUrl = '';
  if (body.image_data && typeof body.image_data === 'string' && body.image_data.startsWith('data:image/')) {
    try {
      finalImageUrl = await uploadImageToSubmissionsBranch(body.image_data, env.GITHUB_TOKEN);
    } catch (e) {
      return jsonResp({ ok: false, error: e.message }, 400, origin);
    }
  } else if (body.image_url && /^https?:\/\//i.test(body.image_url)) {
    finalImageUrl = sanitize(body.image_url, 400);
  }

  const issueLines = [
    `> 📮 来自网站免登录投稿（捐赠人：\`${author}\`）`,
    '',
    '### 梗名 / Meme Title',
    title,
    '',
    '### 归属地区 / Region',
    region,
    '',
    '### 起源年份 / Origin Year',
    String(year),
    '',
    '### 发源平台 / Origin Platform',
    platform,
    '',
    '### 装裱画框 / Frame',
    frame,
    '',
    '### 释义 / Overview',
    summary,
    '',
    '### 起源考据 / Origin Story',
    originStory,
    '',
  ];

  if (finalImageUrl) {
    issueLines.push('### 贴合梗图 / Meme Image', `![${title}](${finalImageUrl})`, '');
  }
  if (sourceUrl && /^https?:\/\//i.test(sourceUrl)) {
    issueLines.push('### 原片或出处链接 / Primary Source URLs', sourceUrl, '');
  }

  const ghRes = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/issues`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'OpenMeme-Relay-Worker/1.1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: `[Meme] ${title}`,
      body: issueLines.join('\n'),
      labels: ['meme-submission'],
    }),
  });

  if (!ghRes.ok) {
    const errText = await ghRes.text();
    return jsonResp({ ok: false, error: `GitHub API error (${ghRes.status})`, detail: errText.slice(0, 200) }, 502, origin);
  }

  const issue = await ghRes.json();
  return jsonResp({ ok: true, issue_number: issue.number, url: issue.html_url }, 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== 'POST') {
      return jsonResp({ ok: false, error: 'Method Not Allowed' }, 405, origin);
    }
    if (!env.GITHUB_TOKEN) {
      return jsonResp({ ok: false, error: 'Worker missing GITHUB_TOKEN secret' }, 500, origin);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const isComment = url.pathname.endsWith('/comment');
    if (!checkRateLimit(`${ip}:${isComment ? 'c' : 's'}`, isComment ? 10 : 5)) {
      return jsonResp({ ok: false, error: '操作太频繁了，请稍后再试' }, 429, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResp({ ok: false, error: 'Invalid JSON payload' }, 400, origin);
    }

    if (isComment) {
      return handleComment(body, env, origin);
    }
    return handleSubmission(body, env, origin);
  },
};
