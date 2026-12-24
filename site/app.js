(() => {
  const I18N = {
    zh: {
      nav_gallery: '展厅',
      nav_timeline: '编年史',
      nav_guestbook: '留言墙',
      btn_submit: '投稿入馆',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL MUSEUM · EST. 2026',
      hero_title: '人类互联网梗博物馆',
      hero_subtitle: '每一个梗都是一件人类文明展品。永久开放 · 全球投稿 · 爱与和平 · 永不盈利。',
      search_placeholder: '搜索展品名、谐音、台词、展厅或年份…',
      btn_random: '随机巡展',
      filter_all: '全部',
      filter_cn: '华语',
      filter_global: '全球',
      cat_all: '全馆总览',
      cat_abstract: '一号厅 · 抽象',
      cat_homophone: '二号厅 · 谐音',
      cat_video: '三号厅 · 影像',
      cat_slang: '四号厅 · 黑话',
      cat_image: '五号厅 · 图像',
      empty_title: '档案馆暂无此条记录',
      empty_desc: '换个关键词试试，或提交 PR 把这条梗供奉进馆。',
      footer_tagline: '永久开放 · 全球投稿 · 爱与和平 · 永不盈利 · 全球人民大团圆',
      footer_contribute: '投稿规范',
      manifesto_eyebrow: 'OPENMEME CHARTER · 馆藏宣言',
      manifesto_title: '永久开放 · 爱与和平 · 全球人民大团圆',
      manifesto_seal: '永不盈利',
      manifesto_lead: '本档案馆永久向全世界开放，支持来自地球每一个角落的投稿；推崇爱与和平，永不盈利、无广告、无付费墙，愿全人类的笑声在此相逢。',
      p1_t: '永久开放',
      p1_d: '代码与梗档案永久开源',
      p2_t: '全球投稿',
      p2_d: '跨越语言与国界共同记录',
      p3_t: '爱与和平',
      p3_d: '用幽默连接彼此，拒绝仇恨',
      p4_t: '绝不盈利',
      p4_d: '纯为爱发电，无商业付费墙',
      gb_title: '全球留言墙',
      gb_gh_btn: '用 GitHub 账号评论 ↗',
      gb_nick_ph: '你的昵称（如：来自上海的网友）',
      gb_msg_ph: '留下你最爱的梗、问候或对档案馆的寄语…（爱与和平）',
      gb_submit: '发表留言',
      gb_loading: '正在加载全球留言…',
      gb_empty: '还没有人留言，来当全球第一位留墨的访客吧！',
      gb_need_msg: '请先写下一句留言再发表。',
      gb_relay_hint: '免登录直发中转即将上线，目前可先点右上角「用 GitHub 账号评论 ↗」立刻留言！',
      gb_ok: '🎉 留言发表成功！',
      modal_title: '向档案馆投稿一条新梗',
      modal_intro: '无需登录，直接填写即可提交馆长审核；支持抽象、谐音、名场面与黑话。',
      f_title: '梗名',
      p_title: '例如：华强买瓜',
      f_year: '起源年份',
      f_region: '归属地区',
      f_category: '梗类型',
      f_platform: '发源平台',
      p_platform: 'B站 / 抖音 / 贴吧…',
      f_summary: '释义',
      p_summary: '简洁生动地解释这个梗是什么意思、一般怎么用…',
      f_origin: '起源考据 / 经典台词（可选）',
      p_origin: '最早是怎么火起来的？有什么代表性名言？',
      f_source: '原片或出处链接（可选）',
      f_author: '你的署名（可选）',
      p_author: '匿名考古学家',
      f_image: '贴合梗图（可选，自动压缩上传）',
      f_image_pick: '选择本地图片',
      p_image_url: '或粘贴图片链接 https://...',
      f_submit_btn: '提交投稿（免登录）',
      f_submitting: '正在投递至档案馆…',
      f_dev_hint: '有 GitHub 账号？',
      modal_cta_issue: '前往 GitHub 表单投稿 ↗',
      modal_cta_repo: '仓库主页',
      f_err_required: '请至少填写「梗名」和「释义」。',
      f_err_unconfigured: '免登录中转服务尚未部署，请暂时点击下方 GitHub 链接投稿。',
      f_ok_msg: '🎉 投稿已成功送达档案馆！馆长审核通过后将自动展示在首页。',
      meta_year: '出土年代',
      meta_platform: '出土地',
      meta_category: '所属展厅',
      meta_abstract: '抽象当量',
      sec_overview: '01 / 释义',
      sec_origin: '02 / 文物考据',
      sec_quotes: '03 / 铭文与名场面',
      sec_sources: '04 / 原始出处档案',
      btn_audio_play: '🎧 听馆长语音导览',
      btn_audio_stop: '⏹ 停止导览',
      btn_audio_unsupported: '当前浏览器不支持语音导览',
      btn_copy_cite: '复制馆藏铭牌',
      btn_copy_json: '复制 JSON 数据',
      toast_copied: '已复制到剪贴板',
      abstract_label: '抽象当量',
      count_fmt: (n, minY, maxY) => `共 ${n} 件展品 · ${minY}–${maxY}`,
      cat_map: {
        abstract: '一号厅 · 抽象',
        homophone: '二号厅 · 谐音',
        video: '三号厅 · 影像',
        slang: '四号厅 · 黑话',
        image: '五号厅 · 图像',
      },
      hall_short: {
        abstract: 'HALL I',
        homophone: 'HALL II',
        video: 'HALL III',
        slang: 'HALL IV',
        image: 'HALL V',
      },
      status_map: { immortal: '镇馆之宝', classic: '经典馆藏', trending: '当代新藏', dead: '时代化石' },
    },
    en: {
      nav_gallery: 'Halls',
      nav_timeline: 'Chronology',
      nav_guestbook: 'Guestbook',
      btn_submit: 'Donate Exhibit',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL MUSEUM · EST. 2026',
      hero_title: 'The Museum of Human Memes',
      hero_subtitle: 'Every meme is a curated exhibit of human civilization. Permanently open, non-profit, for love & peace.',
      search_placeholder: 'Search exhibits, puns, quotes, halls, or years…',
      btn_random: 'Random Exhibit',
      filter_all: 'All',
      filter_cn: 'Chinese',
      filter_global: 'Global',
      cat_all: 'All Halls',
      cat_abstract: 'Hall I · Absurdism',
      cat_homophone: 'Hall II · Puns',
      cat_video: 'Hall III · Film',
      cat_slang: 'Hall IV · Lexicon',
      cat_image: 'Hall V · Visuals',
      empty_title: 'No matching artifacts found',
      empty_desc: 'Try another query, or open a PR to induct this meme into the archive.',
      footer_tagline: 'Permanently Open · Global Submissions · Love & Peace · Non-Profit · Unity of All People',
      footer_contribute: 'Contributing',
      manifesto_eyebrow: 'OPENMEME CHARTER',
      manifesto_title: 'Permanently Open · Love & Peace · Global Unity',
      manifesto_seal: 'NON-PROFIT',
      manifesto_lead: 'OpenMeme is permanently open to the whole world. We welcome submissions from every culture, champion love and peace, stay strictly non-profit with zero ads, and celebrate the laughter uniting humanity.',
      p1_t: 'Permanently Open',
      p1_d: 'Open-source heritage forever',
      p2_t: 'Global Submissions',
      p2_d: 'Every culture & language welcome',
      p3_t: 'Love & Peace',
      p3_d: 'Shared joy, zero hate or harm',
      p4_t: 'Non-Profit',
      p4_d: 'Zero ads, zero paywalls, forever',
      gb_title: 'Global Guestbook',
      gb_gh_btn: 'Comment on GitHub ↗',
      gb_nick_ph: 'Your nickname (e.g. Visitor from Tokyo)',
      gb_msg_ph: 'Share your favorite meme or say hello to the world…',
      gb_submit: 'Post Comment',
      gb_loading: 'Loading global comments…',
      gb_empty: 'Be the very first visitor to sign the Global Guestbook!',
      gb_need_msg: 'Please write a message first.',
      gb_relay_hint: 'No-login relay is being connected—use "Comment on GitHub ↗" above in the meantime!',
      gb_ok: '🎉 Comment posted!',
      modal_title: 'Submit a Meme to the Archive',
      modal_intro: 'No login required. Submit absurdism, puns, viral clips, or slang directly for curator review.',
      f_title: 'Meme Title',
      p_title: 'e.g. Distracted Boyfriend',
      f_year: 'Year',
      f_region: 'Region',
      f_category: 'Category',
      f_platform: 'Origin Platform',
      p_platform: 'YouTube / TikTok / Reddit…',
      f_summary: 'Overview',
      p_summary: 'Briefly explain what this meme means and how people use it…',
      f_origin: 'Origin Story / Iconic Quotes (optional)',
      p_origin: 'Where did it start? Any classic quotes?',
      f_source: 'Source URL (optional)',
      f_author: 'Credit / Handle (optional)',
      p_author: 'Anonymous',
      f_image: 'Meme Image (optional, auto-compressed)',
      f_image_pick: 'Choose Image',
      p_image_url: 'Or paste image URL https://...',
      f_submit_btn: 'Submit (No Login Needed)',
      f_submitting: 'Submitting to archive…',
      f_dev_hint: 'Have a GitHub account?',
      modal_cta_issue: 'Submit via GitHub Form ↗',
      modal_cta_repo: 'Repository',
      f_err_required: 'Please fill in both Meme Title and Overview.',
      f_err_unconfigured: 'Relay endpoint is not configured yet. Please use the GitHub link below.',
      f_ok_msg: '🎉 Submitted! Once approved by the curator, it will automatically appear in the gallery.',
      meta_year: 'Circa',
      meta_platform: 'Provenance',
      meta_category: 'Hall',
      meta_abstract: 'Absurdity',
      sec_overview: '01 / Overview',
      sec_origin: '02 / Curatorial Note',
      sec_quotes: '03 / Inscriptions & Quotes',
      sec_sources: '04 / Archival Sources',
      btn_audio_play: '🎧 Audio Guide',
      btn_audio_stop: '⏹ Stop Guide',
      btn_audio_unsupported: 'Audio guide not supported in this browser',
      btn_copy_cite: 'Copy Plaque',
      btn_copy_json: 'Copy JSON',
      toast_copied: 'Copied to clipboard',
      abstract_label: 'Absurdity',
      count_fmt: (n, minY, maxY) => `${n} exhibits · ${minY}–${maxY}`,
      cat_map: {
        abstract: 'Hall I · Absurdism',
        homophone: 'Hall II · Puns',
        video: 'Hall III · Film',
        slang: 'Hall IV · Lexicon',
        image: 'Hall V · Visuals',
      },
      hall_short: {
        abstract: 'HALL I',
        homophone: 'HALL II',
        video: 'HALL III',
        slang: 'HALL IV',
        image: 'HALL V',
      },
      status_map: { immortal: 'TREASURE', classic: 'PERMANENT', trending: 'RECENT', dead: 'FOSSIL' },
    },
  };

  const state = {
    lang: localStorage.getItem('openmeme_lang') || 'zh',
    theme: localStorage.getItem('openmeme_theme') || 'light',
    view: 'gallery',
    region: 'ALL',
    category: 'ALL',
    query: '',
    items: (window.OPENMEME_DATA && window.OPENMEME_DATA.items) || [],
    activeId: null,
  };

  const byId = new Map(state.items.map((m) => [m.id, m]));

  const $ = (sel) => document.querySelector(sel);
  const galleryGrid = $('#gallery-grid');
  const emptyState = $('#empty-state');
  const timelineWrap = $('#timeline-wrap');
  const archiveMeta = $('#archive-meta');
  const searchInput = $('#search-input');
  const searchClear = $('#search-clear');
  const drawer = $('#detail-drawer');
  const drawerBackdrop = $('#drawer-backdrop');
  const drawerId = $('#drawer-id');
  const drawerBody = $('#drawer-body');
  const modalBackdrop = $('#modal-backdrop');
  const toastEl = $('#toast');

  function t(key) {
    return I18N[state.lang][key];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('openmeme_theme', state.theme);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    localStorage.setItem('openmeme_lang', state.lang);
    $('#lang-toggle').textContent = state.lang === 'zh' ? 'EN' : '中';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang][key]) el.setAttribute('placeholder', I18N[state.lang][key]);
    });
    render();
    if (state.activeId) openDrawer(state.activeId);
  }

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    return state.items.filter((m) => {
      if (state.region !== 'ALL' && m.region !== state.region) return false;
      if (state.category !== 'ALL' && m.category !== state.category) return false;
      if (!q) return true;
      const haystack = [
        m.id,
        m.title,
        m.title_en,
        ...(m.aliases || []),
        ...(m.tags || []),
        m.summary_zh,
        m.summary_en,
        m.origin_story,
        ...(m.quotes || []),
        String(m.origin_year),
        m.origin_platform,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderPips(level) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const cls = i <= level ? (level === 5 && i === 5 ? 'abstract-pip is-max' : 'abstract-pip is-on') : 'abstract-pip';
      html += `<span class="${cls}"></span>`;
    }
    return html;
  }

  let currentDisplayList = [];

  function renderGallery(items) {
    if (items.length === 0) {
      currentDisplayList = [];
      galleryGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    const sorted = [...items].sort((a, b) => {
      const imgDiff = (b.image ? 1 : 0) - (a.image ? 1 : 0);
      if (imgDiff !== 0) return imgDiff;
      return b.origin_year - a.origin_year || a.id.localeCompare(b.id);
    });
    currentDisplayList = sorted;

    galleryGrid.innerHTML = sorted
      .map((m) => {
        const displayTitle = state.lang === 'zh' ? m.title : m.title_en || m.title;
        const subLine =
          state.lang === 'zh'
            ? m.aliases.length
              ? m.aliases.slice(0, 3).join(' · ')
              : m.title_en
            : m.title;
        const summary = state.lang === 'zh' ? m.summary_zh : m.summary_en || m.summary_zh;
        const shortId = m.id.replace(/^MEME-/, 'EXH. ');
        const hallCode = (t('hall_short') && t('hall_short')[m.category]) || 'HALL';
        const frameContent = m.image
          ? `<img src="${escapeHtml(m.image)}" alt="${escapeHtml(displayTitle)}" loading="lazy" />`
          : `<div class="exhibit-typo">
              <span class="exhibit-typo-mark">${escapeHtml(hallCode)} · ${m.origin_year}</span>
              <p class="exhibit-typo-quote">${escapeHtml((m.quotes && m.quotes[0]) || displayTitle)}</p>
              <span class="exhibit-typo-seal" aria-hidden="true">藏</span>
            </div>`;
        return `
          <article class="card" data-id="${escapeHtml(m.id)}" tabindex="0" role="button">
            <div class="exhibit-frame">
              <div class="exhibit-mat">${frameContent}</div>
            </div>
            <div class="card-inner">
              <div>
                <div class="card-top">
                  <span>${escapeHtml(shortId)}</span>
                  <span class="card-region">
                    <span class="card-dot ${m.status === 'immortal' ? 'is-immortal' : ''}"></span>
                    ${m.origin_year} · ${escapeHtml(hallCode)}
                  </span>
                </div>
                <h2 class="card-title">${escapeHtml(displayTitle)}</h2>
                <p class="card-sub">${escapeHtml(subLine)}</p>
                <p class="card-summary">${escapeHtml(summary)}</p>
              </div>
              <div class="card-footer">
                <span class="card-platform">${escapeHtml(m.origin_platform)}</span>
                <span class="abstract-dots" title="${t('abstract_label')} ${m.abstract_level}/5">
                  ${renderPips(m.abstract_level)}
                </span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderTimeline(items) {
    if (items.length === 0) {
      timelineWrap.innerHTML = `<div class="empty-state"><p class="empty-title">${t('empty_title')}</p></div>`;
      return;
    }
    const groups = new Map();
    for (const m of items) {
      if (!groups.has(m.origin_year)) groups.set(m.origin_year, []);
      groups.get(m.origin_year).push(m);
    }
    const years = Array.from(groups.keys()).sort((a, b) => b - a);
    timelineWrap.innerHTML = years
      .map((year) => {
        const list = groups.get(year);
        return `
          <div class="timeline-year-group">
            <div class="timeline-year-marker">
              <span class="timeline-year-dot"></span>
              <span class="timeline-year-label">${year}</span>
            </div>
            <div class="timeline-list">
              ${list
                .map((m) => {
                  const title = state.lang === 'zh' ? m.title : m.title_en || m.title;
                  const summary = state.lang === 'zh' ? m.summary_zh : m.summary_en || m.summary_zh;
                  const catLabel = t('cat_map')[m.category] || m.category;
                  const thumb = m.image
                    ? `<img class="timeline-thumb" src="${escapeHtml(m.image)}" alt="${escapeHtml(title)}" loading="lazy" />`
                    : '';
                  return `
                    <div class="timeline-item" data-id="${escapeHtml(m.id)}" tabindex="0" role="button">
                      ${thumb}
                      <div class="timeline-main">
                        <h3 class="timeline-item-title">${escapeHtml(title)}</h3>
                        <p class="timeline-item-desc">${escapeHtml(summary)}</p>
                      </div>
                      <span class="timeline-item-id">${escapeHtml(m.region)} · ${escapeHtml(catLabel)}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function render() {
    const items = getFilteredItems();
    if (items.length > 0) {
      const years = items.map((m) => m.origin_year);
      archiveMeta.textContent = t('count_fmt')(items.length, Math.min(...years), Math.max(...years));
    } else {
      archiveMeta.textContent = '0';
    }

    const isGuestbook = state.view === 'guestbook';
    $('.filter-bar').hidden = isGuestbook;
    $('#view-gallery').hidden = state.view !== 'gallery';
    $('#view-timeline').hidden = state.view !== 'timeline';
    $('#view-guestbook').hidden = !isGuestbook;

    if (state.view === 'gallery') renderGallery(items);
    if (state.view === 'timeline') renderTimeline(items);
    if (isGuestbook) loadGuestbookComments();
  }

  let commentsLoaded = false;
  async function loadGuestbookComments(force = false) {
    const listEl = $('#comments-list');
    if (commentsLoaded && !force) return;
    listEl.innerHTML = `<p class="comments-loading">${t('gb_loading')}</p>`;
    try {
      const res = await fetch('https://api.github.com/repos/quwo343-sketch/OpenMeme/issues/1/comments?per_page=50');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const comments = await res.json();
      commentsLoaded = true;
      if (!comments.length) {
        listEl.innerHTML = `<p class="comments-loading">${t('gb_empty')}</p>`;
        return;
      }
      listEl.innerHTML = comments
        .slice()
        .reverse()
        .map((c) => {
          const dt = (c.created_at || '').slice(0, 10);
          let author = c.user ? c.user.login : 'visitor';
          let body = c.body || '';
          // Pretty-format guest comments relayed via Cloudflare Worker
          const relayMatch = body.match(/^\*\*(.+?)\*\*\s*·\s*\*.*?\*\s*\n\n([\s\S]*)$/);
          if (relayMatch) {
            author = relayMatch[1];
            body = relayMatch[2];
          }
          const avatar = c.user && c.user.avatar_url
            ? `<img class="comment-avatar" src="${escapeHtml(c.user.avatar_url)}" alt="" loading="lazy" />`
            : '';
          return `
            <article class="comment-card">
              <div class="comment-meta">
                <span class="comment-author">${avatar}${escapeHtml(author)}</span>
                <span class="comment-time">${escapeHtml(dt)}</span>
              </div>
              <p class="comment-body">${escapeHtml(body)}</p>
            </article>
          `;
        })
        .join('');
    } catch {
      listEl.innerHTML = `<p class="comments-loading">${t('gb_empty')}</p>`;
    }
  }

  function stopAudioGuide() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    const btn = $('#audio-guide-btn');
    if (btn) {
      btn.classList.remove('is-playing');
      btn.textContent = t('btn_audio_play');
    }
  }

  function stepExhibit(delta) {
    const list = currentDisplayList.length ? currentDisplayList : state.items;
    if (!list.length || !state.activeId) return;
    const idx = list.findIndex((x) => x.id === state.activeId);
    if (idx === -1) return;
    const next = list[(idx + delta + list.length) % list.length];
    openDrawer(next.id);
  }

  function openDrawer(id) {
    const m = byId.get(id);
    if (!m) return;
    stopAudioGuide();
    state.activeId = id;

    const list = currentDisplayList.length ? currentDisplayList : state.items;
    const pos = list.findIndex((x) => x.id === id);
    const posStr = pos >= 0 ? ` · ${pos + 1} / ${list.length}` : '';
    drawerId.textContent = `${m.id}${posStr}`;

    const title = state.lang === 'zh' ? m.title : m.title_en || m.title;
    const secondaryTitle = state.lang === 'zh' ? m.title_en : m.title;
    const overviewText = state.lang === 'zh' ? m.summary_zh : m.summary_en || m.summary_zh;
    const statusLabel = t('status_map')[m.status] || m.status;
    const catLabel = t('cat_map')[m.category] || m.category;

    const figureHtml = m.image
      ? `<figure class="dossier-figure">
           <img src="${escapeHtml(m.image)}" alt="${escapeHtml(title)}" />
           <figcaption class="dossier-figure-cap">
             <span>${escapeHtml(m.id)}</span>
             <span>${escapeHtml(catLabel)} · ${m.origin_year}</span>
           </figcaption>
         </figure>`
      : `<div class="dossier-typo-frame"><p>${escapeHtml((m.quotes && m.quotes[0]) || title)}</p></div>`;

    const quotesHtml = (m.quotes || [])
      .map((q) => `<blockquote class="dossier-quote">${escapeHtml(q)}</blockquote>`)
      .join('');

    const sourcesHtml = (m.sources || [])
      .map(
        (s) => `
        <a class="source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(s.label || s.url)}</span>
          <span class="source-platform">${escapeHtml(s.platform || 'Link')} ↗</span>
        </a>`
      )
      .join('');

    drawerBody.innerHTML = `
      <div class="dossier-head">
        <div>
          <h2 class="dossier-title" id="drawer-title">${escapeHtml(title)}</h2>
          <p class="dossier-en">${escapeHtml(secondaryTitle)}</p>
          ${m.aliases.length ? `<p class="dossier-aliases">${m.aliases.map(escapeHtml).join(' · ')}</p>` : ''}
        </div>
        <span class="dossier-stamp">${escapeHtml(statusLabel)}</span>
      </div>

      ${figureHtml}

      <div class="dossier-meta-grid">
        <div class="meta-cell">
          <span class="meta-label">${t('meta_year')}</span>
          <span class="meta-val mono">${m.origin_year}</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">${t('meta_platform')}</span>
          <span class="meta-val">${escapeHtml(m.origin_platform)}</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">${t('meta_category')}</span>
          <span class="meta-val">${escapeHtml(catLabel)}</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">${t('meta_abstract')}</span>
          <span class="meta-val mono">${m.abstract_level} / 5</span>
        </div>
      </div>

      <div class="dossier-section">
        <h3 class="dossier-section-title">${t('sec_overview')}</h3>
        <p class="dossier-text">${escapeHtml(overviewText)}</p>
      </div>

      ${
        m.origin_story
          ? `<div class="dossier-section">
              <h3 class="dossier-section-title">${t('sec_origin')}</h3>
              <p class="dossier-text">${escapeHtml(m.origin_story)}</p>
            </div>`
          : ''
      }

      ${
        quotesHtml
          ? `<div class="dossier-section">
              <h3 class="dossier-section-title">${t('sec_quotes')}</h3>
              ${quotesHtml}
            </div>`
          : ''
      }

      ${
        sourcesHtml
          ? `<div class="dossier-section">
              <h3 class="dossier-section-title">${t('sec_sources')}</h3>
              <div class="source-list">${sourcesHtml}</div>
            </div>`
          : ''
      }

      <div class="dossier-actions">
        <button class="audio-guide-btn" id="audio-guide-btn">${t('btn_audio_play')}</button>
        <button class="action-btn" id="copy-cite">${t('btn_copy_cite')}</button>
        <button class="action-btn" id="copy-json">${t('btn_copy_json')}</button>
      </div>
    `;

    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    $('#audio-guide-btn').addEventListener('click', () => {
      if (!window.speechSynthesis) {
        showToast(t('btn_audio_unsupported'));
        return;
      }
      const btn = $('#audio-guide-btn');
      if (btn.classList.contains('is-playing')) {
        stopAudioGuide();
        return;
      }
      window.speechSynthesis.cancel();
      const script =
        state.lang === 'zh'
          ? `欢迎驻足展品：${m.title}。出土于${m.origin_year}年，${m.origin_platform}。${m.summary_zh} ${m.origin_story || ''}`
          : `Welcome to exhibit ${m.title_en}, circa ${m.origin_year}. ${m.summary_en || m.summary_zh}`;
      const utter = new SpeechSynthesisUtterance(script);
      utter.lang = state.lang === 'zh' ? 'zh-CN' : 'en-US';
      utter.rate = 0.96;
      utter.onend = stopAudioGuide;
      utter.onerror = stopAudioGuide;
      btn.classList.add('is-playing');
      btn.textContent = t('btn_audio_stop');
      window.speechSynthesis.speak(utter);
    });

    $('#copy-cite').addEventListener('click', () => {
      const cite = `[${m.id}] ${m.title} (${m.origin_year}) — ${m.summary_zh}`;
      copyText(cite);
    });

    $('#copy-json').addEventListener('click', () => {
      copyText(JSON.stringify(m, null, 2));
    });
  }

  function closeDrawer() {
    stopAudioGuide();
    state.activeId = null;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2000);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(t('toast_copied')));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('toast_copied'));
    }
  }

  // Event bindings
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.view = btn.getAttribute('data-view');
      render();
    });
  });

  $('#region-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-region]');
    if (!btn) return;
    $('#region-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.region = btn.getAttribute('data-region');
    render();
  });

  $('#category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    $('#category-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.category = btn.getAttribute('data-category');
    render();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    searchClear.hidden = !state.query;
    render();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    searchClear.hidden = true;
    searchInput.focus();
    render();
  });

  $('#random-btn').addEventListener('click', () => {
    const pool = getFilteredItems();
    const list = pool.length ? pool : state.items;
    if (!list.length) return;
    let pick = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && pick.id === state.activeId) {
      pick = list[(list.indexOf(pick) + 1) % list.length];
    }
    openDrawer(pick.id);
  });

  galleryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) openDrawer(card.getAttribute('data-id'));
  });

  galleryGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.card');
      if (card) {
        e.preventDefault();
        openDrawer(card.getAttribute('data-id'));
      }
    }
  });

  timelineWrap.addEventListener('click', (e) => {
    const item = e.target.closest('.timeline-item');
    if (item) openDrawer(item.getAttribute('data-id'));
  });

  $('#drawer-prev').addEventListener('click', () => stepExhibit(-1));
  $('#drawer-next').addEventListener('click', () => stepExhibit(1));
  $('#drawer-close').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  $('#open-submit').addEventListener('click', () => {
    modalBackdrop.hidden = false;
  });
  $('#modal-close').addEventListener('click', () => {
    modalBackdrop.hidden = true;
  });
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.hidden = true;
  });

  $('#lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    applyLanguage();
  });

  $('#theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
  });

  $('#brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    state.query = '';
    searchInput.value = '';
    searchClear.hidden = true;
    state.region = 'ALL';
    state.category = 'ALL';
    $('#region-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-region') === 'ALL'));
    $('#category-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-category') === 'ALL'));
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!modalBackdrop.hidden) modalBackdrop.hidden = true;
      else if (!drawer.hidden) closeDrawer();
    } else if (!drawer.hidden && e.key === 'ArrowLeft') {
      e.preventDefault();
      stepExhibit(-1);
    } else if (!drawer.hidden && e.key === 'ArrowRight') {
      e.preventDefault();
      stepExhibit(1);
    } else if (e.key === '/' && document.activeElement !== searchInput && drawer.hidden && modalBackdrop.hidden) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Cloudflare Worker relay endpoint for no-login public submissions
  const SUBMIT_ENDPOINT = '';

  let compressedImageDataUrl = '';
  const submitForm = $('#submit-form');
  const fileInput = $('#f-image-file');
  const urlImgInput = $('#f-image-url');
  const previewWrap = $('#upload-preview');
  const previewImg = $('#upload-preview-img');
  const uploadLabel = $('#upload-label');
  const formStatus = $('#form-status');
  const formSubmitBtn = $('#form-submit-btn');

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('read_failed'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('decode_failed'));
        img.onload = () => {
          const maxSide = 900;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const scale = maxSide / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function clearUploadedImage() {
    compressedImageDataUrl = '';
    fileInput.value = '';
    previewWrap.hidden = true;
    previewImg.src = '';
    uploadLabel.textContent = t('f_image_pick');
  }

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      compressedImageDataUrl = await compressImageFile(file);
      previewImg.src = compressedImageDataUrl;
      previewWrap.hidden = false;
      uploadLabel.textContent = file.name.slice(0, 16);
      urlImgInput.value = '';
    } catch {
      clearUploadedImage();
    }
  });

  $('#upload-remove').addEventListener('click', clearUploadedImage);

  function showFormStatus(type, msg) {
    formStatus.className = `form-status is-${type}`;
    formStatus.textContent = msg;
    formStatus.hidden = false;
  }

  submitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.hidden = true;

    const title = $('#f-title').value.trim();
    const summary = $('#f-summary').value.trim();
    const year = Number.parseInt($('#f-year').value, 10) || new Date().getFullYear();

    if (!title || !summary) {
      showFormStatus('error', t('f_err_required'));
      return;
    }

    if (!SUBMIT_ENDPOINT) {
      showFormStatus('error', t('f_err_unconfigured'));
      return;
    }

    formSubmitBtn.disabled = true;
    formSubmitBtn.textContent = t('f_submitting');

    try {
      const payload = {
        website: $('#f-honeypot').value,
        title,
        origin_year: year,
        region: $('#f-region').value,
        category: $('#f-category').value,
        origin_platform: $('#f-platform').value.trim() || '互联网',
        summary,
        origin_story: $('#f-origin').value.trim(),
        source_url: $('#f-source').value.trim(),
        author: $('#f-author').value.trim() || 'anonymous',
        image_url: urlImgInput.value.trim(),
        image_data: compressedImageDataUrl,
      };

      const res = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      showFormStatus('success', t('f_ok_msg'));
      submitForm.reset();
      $('#f-year').value = new Date().getFullYear();
      clearUploadedImage();
    } catch (err) {
      showFormStatus('error', err.message || 'Submit failed');
    } finally {
      formSubmitBtn.disabled = false;
      formSubmitBtn.textContent = t('f_submit_btn');
    }
  });

  const commentForm = $('#comment-form');
  const cStatus = $('#c-status');
  const cSubmitBtn = $('#c-submit-btn');

  commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    cStatus.hidden = true;
    const message = $('#c-msg').value.trim();
    const nickname = $('#c-nick').value.trim();
    if (!message) {
      cStatus.className = 'form-status is-error';
      cStatus.textContent = t('gb_need_msg');
      cStatus.hidden = false;
      return;
    }
    if (!SUBMIT_ENDPOINT) {
      cStatus.className = 'form-status is-error';
      cStatus.textContent = t('gb_relay_hint');
      cStatus.hidden = false;
      return;
    }
    cSubmitBtn.disabled = true;
    try {
      const endpoint = SUBMIT_ENDPOINT.replace(/\/$/, '') + '/comment';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website: $('#c-honeypot').value, nickname, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      cStatus.className = 'form-status is-success';
      cStatus.textContent = t('gb_ok');
      cStatus.hidden = false;
      $('#c-msg').value = '';
      loadGuestbookComments(true);
    } catch (err) {
      cStatus.className = 'form-status is-error';
      cStatus.textContent = err.message || 'Error';
      cStatus.hidden = false;
    } finally {
      cSubmitBtn.disabled = false;
    }
  });

  // Auto-detect GitHub repository URL when deployed on *.github.io/<repo>/
  function resolveRepoUrl() {
    const host = window.location.hostname || '';
    if (host.endsWith('.github.io')) {
      const owner = host.replace(/\.github\.io$/, '');
      const seg = (window.location.pathname || '/').split('/').filter(Boolean)[0] || 'OpenMeme';
      return `https://github.com/${owner}/${seg}`;
    }
    return 'https://github.com/quwo343-sketch/OpenMeme';
  }

  const repoUrl = resolveRepoUrl();
  const submitLink = $('#github-submit-link');
  const repoLink = $('#github-repo-link');
  if (submitLink) {
    submitLink.href = `${repoUrl}/issues/new?template=submit-meme.yml`;
  }
  if (repoLink) {
    repoLink.href = repoUrl;
  }

  applyTheme();
  applyLanguage();
})();
