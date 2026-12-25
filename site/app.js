(() => {
  const I18N = {
    zh: {
      nav_gallery: '展厅',
      nav_timeline: '编年史',
      nav_guestbook: '留言墙',
      btn_submit: '投稿入馆',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL MUSEUM · EST. 2026',
      hero_title: '人类互联网梗博物馆',
      hero_subtitle: '永久开放 · 爱与和平 · 绝不盈利',
      search_placeholder: '搜展品…',
      btn_random: '随机',
      filter_all: '全部馆藏',
      filter_cn: '华语',
      filter_global: '全球',
      cat_all: '不限类型',
      cat_abstract: '抽象',
      cat_homophone: '谐音',
      cat_video: '影像',
      cat_slang: '黑话',
      cat_image: '图像',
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
      ledger_dept: 'OPENMEME MUSEUM · ARCHIVE DEPARTMENT',
      ledger_seal: '入藏登记',
      modal_title: '藏品入库登记表',
      modal_intro: '永久开放 · 全球投稿 · 绝不盈利 · 经馆长盖章后正式装裱上墙',
      f_title: '展品名称',
      p_title: '例如：华强买瓜',
      f_year: '出土年代',
      f_region: '馆藏区域',
      f_frame: '选配装裱画框（点击挑选）',
      f_platform: '出土地（发源平台）',
      p_platform: 'B站 / 抖音 / 贴吧 / YouTube…',
      f_summary: '展品释义',
      p_summary: '简明解释这个梗的含义与流行场景…',
      f_origin: '文物考据 / 经典铭文（可选）',
      p_origin: '起源背景、代表性台词或名场面…',
      f_source: '原始出处链接（可选）',
      f_author: '捐赠人署名（可选）',
      p_author: '匿名捐赠者',
      f_image: '附赠展品原图（可选，自动压缩）',
      f_image_pick: '选择本地图片',
      p_image_url: '或粘贴原图网址 https://...',
      f_submit_btn: '加盖馆印 · 递交入库登记',
      f_submitting: '正在递交登记表…',
      f_dev_hint: '持有 GitHub 账号？',
      modal_cta_issue: '前往 GitHub 表单登记 ↗',
      modal_cta_repo: '馆藏仓库',
      f_err_required: '请至少填写「梗名」和「释义」。',
      f_err_unconfigured: '免登录中转服务尚未部署，请暂时点击下方 GitHub 链接投稿。',
      f_ok_msg: '🎉 投稿已成功送达档案馆！馆长审核通过后将自动展示在首页。',
      meta_year: '年代',
      meta_platform: '出处',
      meta_category: '介质',
      meta_abstract: '抽象当量',
      sec_overview: '释义',
      sec_origin: '文物考据',
      sec_quotes: '馆藏铭文',
      sec_sources: '原始出处',
      plaque_collection: 'OpenMeme 永久公藏',
      stanchion_label: 'PERMANENT COLLECTION · 请静赏展品',
      btn_copy_cite: '复制展品铭牌',
      btn_copy_json: '复制 JSON',
      toast_copied: '已复制到剪贴板',
      abstract_label: '抽象当量',
      count_fmt: (n, minY, maxY) => `共 ${n} 件展品 · ${minY}–${maxY}`,
      cat_map: {
        abstract: '抽象艺术',
        homophone: '谐音空耳',
        video: '数字影像',
        slang: '网络文献',
        image: '平面图像',
      },
      status_map: { immortal: '镇馆之宝', classic: '永久馆藏', trending: '当代新藏', dead: '时代化石' },
    },
    en: {
      nav_gallery: 'Halls',
      nav_timeline: 'Chronology',
      nav_guestbook: 'Guestbook',
      btn_submit: 'Donate Exhibit',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL MUSEUM · EST. 2026',
      hero_title: 'The Museum of Human Memes',
      hero_subtitle: 'Permanently Open · Love & Peace · Non-Profit',
      search_placeholder: 'Search…',
      btn_random: 'Random',
      filter_all: 'All',
      filter_cn: 'Chinese',
      filter_global: 'Global',
      cat_all: 'All',
      cat_abstract: 'Absurdist',
      cat_homophone: 'Puns',
      cat_video: 'Film',
      cat_slang: 'Lexicon',
      cat_image: 'Visuals',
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
      ledger_dept: 'OPENMEME MUSEUM · ARCHIVE DEPARTMENT',
      ledger_seal: 'ACCESSION',
      modal_title: 'Artifact Accession Ledger',
      modal_intro: 'Permanently open & non-profit. Select a palace frame and register your meme for exhibition.',
      f_title: 'Exhibit Title',
      p_title: 'e.g. Distracted Boyfriend',
      f_year: 'Circa',
      f_region: 'Collection',
      f_frame: 'Choose Palace Frame',
      f_platform: 'Provenance (Platform)',
      p_platform: 'YouTube / TikTok / Reddit…',
      f_summary: 'Overview',
      p_summary: 'Briefly explain what this meme means and how people use it…',
      f_origin: 'Curatorial Note / Quotes (optional)',
      p_origin: 'Where did it start? Any classic quotes?',
      f_source: 'Source URL (optional)',
      f_author: 'Donor Credit (optional)',
      p_author: 'Anonymous Donor',
      f_image: 'Exhibit Image (optional, auto-compressed)',
      f_image_pick: 'Choose Image',
      p_image_url: 'Or paste image URL https://...',
      f_submit_btn: 'Stamp & Submit Accession Form',
      f_submitting: 'Filing accession record…',
      f_dev_hint: 'Have a GitHub account?',
      modal_cta_issue: 'Register via GitHub Form ↗',
      modal_cta_repo: 'Repository',
      f_err_required: 'Please fill in both Meme Title and Overview.',
      f_err_unconfigured: 'Relay endpoint is not configured yet. Please use the GitHub link below.',
      f_ok_msg: '🎉 Submitted! Once approved by the curator, it will automatically appear in the gallery.',
      meta_year: 'Circa',
      meta_platform: 'Provenance',
      meta_category: 'Medium',
      meta_abstract: 'Absurdity',
      sec_overview: 'Overview',
      sec_origin: 'Curatorial Note',
      sec_quotes: 'Inscriptions',
      sec_sources: 'Archival Sources',
      plaque_collection: 'OpenMeme Permanent Collection',
      stanchion_label: 'PERMANENT COLLECTION · GALLERY VIEW',
      btn_copy_cite: 'Copy Plaque',
      btn_copy_json: 'Copy JSON',
      toast_copied: 'Copied to clipboard',
      abstract_label: 'Absurdity',
      count_fmt: (n, minY, maxY) => `${n} exhibits · ${minY}–${maxY}`,
      cat_map: {
        abstract: 'Absurdist Artifact',
        homophone: 'Phonetic Pun',
        video: 'Digital Moving Image',
        slang: 'Internet Lexicon',
        image: 'Visual Print',
      },
      status_map: { immortal: 'TREASURE', classic: 'PERMANENT', trending: 'RECENT', dead: 'FOSSIL' },
    },
  };

  const state = {
    lang: localStorage.getItem('openmeme_lang') || 'zh',
    theme: localStorage.getItem('openmeme_theme_v2') || 'dark',
    view: 'gallery',
    region: 'ALL',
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
    localStorage.setItem('openmeme_theme_v2', state.theme);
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
    renderFramePicker();
    syncAllSegments();
    if (state.activeId) openDrawer(state.activeId);
  }

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    return state.items.filter((m) => {
      if (state.region !== 'ALL' && m.region !== state.region) return false;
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

  // 6 Ultra-HD RealESRGAN Palace Frames (exact insets updated automatically after cutout)
  const MUSEUM_FRAMES = [
    { name: 'louis16', label_zh: '路易十六', label_en: 'Louis XVI', file: './assets/museum/frame_louis16.webp', inset: '15.46% 12.15% 15.83% 12.01%' },
    { name: 'baroque', label_zh: '巴洛克金', label_en: 'Baroque', file: './assets/museum/frame_baroque.webp', inset: '16.67% 13.26% 16.85% 13.19%' },
    { name: 'rococo', label_zh: '洛可可', label_en: 'Rococo', file: './assets/museum/frame_rococo.webp', inset: '13.80% 10.69% 13.89% 10.56%' },
    { name: 'ebony', label_zh: '维多利亚', label_en: 'Ebony', file: './assets/museum/frame_ebony.webp', inset: '9.44% 7.29% 9.54% 7.22%' },
    { name: 'artdeco', label_zh: '巴黎黑金', label_en: 'Art Deco', file: './assets/museum/frame_artdeco.webp', inset: '8.43% 6.53% 8.61% 6.39%' },
    { name: 'florentine', label_zh: '佛罗伦萨', label_en: 'Florentine', file: './assets/museum/frame_florentine.webp', inset: '12.13% 9.38% 12.41% 9.31%' },
  ];

  function pickFrameForMeme(m) {
    if (m.frame) {
      const explicit = MUSEUM_FRAMES.find((f) => f.name === m.frame);
      if (explicit) return explicit;
    }
    let hash = 0;
    for (let i = 0; i < m.id.length; i++) {
      hash = (hash * 31 + m.id.charCodeAt(i)) >>> 0;
    }
    return MUSEUM_FRAMES[hash % MUSEUM_FRAMES.length];
  }

  function renderFramePicker() {
    const picker = $('#frame-picker');
    if (!picker) return;
    const selected = $('#f-frame').value || 'louis16';
    picker.innerHTML = MUSEUM_FRAMES.map(
      (f) => `
        <button type="button" class="frame-opt ${f.name === selected ? 'is-selected' : ''}" data-frame="${f.name}">
          <img src="${f.file}" alt="${state.lang === 'zh' ? f.label_zh : f.label_en}" />
          <span>${state.lang === 'zh' ? f.label_zh : f.label_en}</span>
        </button>
      `
    ).join('');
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
        const shortId = m.id.replace(/^MEME-/, '');
        const frame = pickFrameForMeme(m);
        const frameContent = m.image
          ? `<img src="${escapeHtml(m.image)}" alt="${escapeHtml(displayTitle)}" loading="lazy" />`
          : `<div class="exhibit-typo">
              <span class="exhibit-typo-year">${m.origin_year}</span>
              <p class="exhibit-typo-quote">${escapeHtml((m.quotes && m.quotes[0]) || displayTitle)}</p>
              <span class="exhibit-typo-seal" aria-hidden="true">藏</span>
            </div>`;
        const treasureDot = m.status === 'immortal' ? `<span class="plaque-treasure-dot" aria-hidden="true"></span>` : '';
        return `
          <article class="card" data-id="${escapeHtml(m.id)}" tabindex="0" role="button">
            <div class="exhibit-frame" style="--frame-inset: ${frame.inset}">
              <div class="exhibit-aperture">${frameContent}</div>
              <img class="exhibit-frame-img" src="${frame.file}" alt="" aria-hidden="true" loading="lazy" />
            </div>
            <div class="exhibit-plaque">
              <h2 class="plaque-title">${treasureDot}${escapeHtml(displayTitle)}</h2>
              <p class="plaque-subline">${m.origin_year} · ${escapeHtml(shortId)}</p>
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
                      <span class="timeline-item-id">${escapeHtml(m.origin_platform)}</span>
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
    state.activeId = id;

    const list = currentDisplayList.length ? currentDisplayList : state.items;
    const pos = list.findIndex((x) => x.id === id);
    const posStr = pos >= 0 ? ` · ${pos + 1} / ${list.length}` : '';
    drawerId.textContent = `OPENMEME MUSEUM · ${m.id}${posStr}`;

    const title = state.lang === 'zh' ? m.title : m.title_en || m.title;
    const secondaryTitle = state.lang === 'zh' ? m.title_en : m.title;
    const overviewText = state.lang === 'zh' ? m.summary_zh : m.summary_en || m.summary_zh;
    const statusLabel = t('status_map')[m.status] || m.status;
    const catLabel = t('cat_map')[m.category] || m.category;
    const regionLabel = m.region === 'CN' ? (state.lang === 'zh' ? '华语互联网' : 'Chinese Internet') : (state.lang === 'zh' ? '全球互联网' : 'Global Internet');

    const artworkHtml = m.image
      ? `<img src="${escapeHtml(m.image)}" alt="${escapeHtml(title)}" />`
      : `<div class="exhibit-typo">
           <span class="exhibit-typo-year">${m.origin_year}</span>
           <p class="exhibit-typo-quote">${escapeHtml((m.quotes && m.quotes[0]) || title)}</p>
           <span class="exhibit-typo-seal" aria-hidden="true">藏</span>
         </div>`;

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

    const frame = pickFrameForMeme(m);
    const specTokens = [regionLabel, ...(m.aliases || []).slice(0, 3)].map(
      (tok) => `<span class="spec-token">${escapeHtml(tok)}</span>`
    ).join('<span class="spec-sep" aria-hidden="true">·</span>');

    drawerBody.innerHTML = `
      <div class="mona-wall-piece">
        <div class="mona-lamp-wrap" aria-hidden="true">
          <img class="mona-lamp-img" src="./assets/museum/lamp_brass.webp" alt="" />
        </div>
        <div class="mona-lamp-glow" aria-hidden="true"></div>
        <div class="mona-frame" style="--frame-inset: ${frame.inset}">
          <div class="exhibit-aperture">${artworkHtml}</div>
          <img class="exhibit-frame-img" src="${frame.file}" alt="" aria-hidden="true" />
        </div>
        <div class="mona-stanchion">${t('stanchion_label')}</div>
      </div>

      <article class="mona-plaque-panel">
        <div class="mona-plaque-top">
          <div>
            <p class="mona-plaque-creator">${escapeHtml(m.origin_platform)} · ${m.origin_year}</p>
            <h2 class="mona-plaque-title" id="drawer-title">${escapeHtml(title)}</h2>
            <p class="mona-plaque-en">${escapeHtml(secondaryTitle)}</p>
            <p class="mona-plaque-specs">${specTokens}</p>
          </div>
          <span class="dossier-stamp">${escapeHtml(statusLabel)}</span>
        </div>

        <div class="mona-divider"></div>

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

        <p class="mona-credit-line">
          ${t('plaque_collection')} · ${escapeHtml(m.id)}<br />
          ${t('meta_abstract')}: ${m.abstract_level} / 5
        </p>

        <div class="dossier-actions">
          <button class="action-btn" id="copy-cite">${t('btn_copy_cite')}</button>
          <button class="action-btn" id="copy-json">${t('btn_copy_json')}</button>
        </div>
      </article>
    `;

    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    $('#copy-cite').addEventListener('click', () => {
      const cite = `[${m.id}] ${m.title} (${m.origin_year}, ${m.origin_platform}) — ${m.summary_zh}`;
      copyText(cite);
    });

    $('#copy-json').addEventListener('click', () => {
      copyText(JSON.stringify(m, null, 2));
    });
  }

  function closeDrawer() {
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

  // Apple-style Sliding Segmented Control Indicator (GPU transform + spring curve)
  function ensureSegmentIndicator(container) {
    if (!container) return null;
    let ind = container.querySelector('.seg-indicator');
    if (!ind) {
      ind = document.createElement('span');
      ind.className = 'seg-indicator';
      ind.setAttribute('aria-hidden', 'true');
      container.prepend(ind);
    }
    return ind;
  }

  function syncSegmentIndicator(container, activeSelector) {
    if (!container) return;
    const ind = ensureSegmentIndicator(container);
    const active = container.querySelector(activeSelector);
    if (!ind || !active) return;
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (aRect.width > 0 && cRect.width > 0) {
      const left = aRect.left - cRect.left;
      ind.style.width = `${aRect.width}px`;
      ind.style.transform = `translateX(${left}px)`;
      ind.style.opacity = '1';
    }
  }

  function syncAllSegments() {
    const viewNav = $('.view-nav');
    const regFilters = $('#region-filters');
    syncSegmentIndicator(viewNav, '.nav-tab.is-active');
    syncSegmentIndicator(regFilters, '.filter-pill.is-active');
    requestAnimationFrame(() => {
      syncSegmentIndicator(viewNav, '.nav-tab.is-active');
      syncSegmentIndicator(regFilters, '.filter-pill.is-active');
    });
  }

  // Observe layout & viewport changes on segmented tracks so pill never drifts across breakpoints
  if (typeof ResizeObserver !== 'undefined') {
    const segRo = new ResizeObserver(syncAllSegments);
    if ($('.view-nav')) segRo.observe($('.view-nav'));
    if ($('#region-filters')) segRo.observe($('#region-filters'));
  }

  // Scroll-condensing floating Liquid Glass topbar
  const topbarEl = $('.topbar');
  if (topbarEl) {
    const onScroll = () => {
      topbarEl.classList.toggle('is-condensed', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  window.addEventListener('resize', syncAllSegments, { passive: true });

  // Event bindings
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.view = btn.getAttribute('data-view');
      render();
      syncAllSegments();
    });
  });

  $('#region-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-region]');
    if (!btn) return;
    $('#region-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.region = btn.getAttribute('data-region');
    render();
    syncAllSegments();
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

  const themeToggleBtn = $('#theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      applyTheme();
    });
  }

  $('#brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    state.query = '';
    searchInput.value = '';
    searchClear.hidden = true;
    state.region = 'ALL';
    $('#region-filters').querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-region') === 'ALL'));
    render();
    syncAllSegments();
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

  // Cloudflare Worker relay endpoint for no-login public submissions & guestbook
  const SUBMIT_ENDPOINT = 'https://openmeme-submit-relay.quwo343.workers.dev';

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
        frame: $('#f-frame').value || 'louis16',
        origin_platform: $('#f-platform').value.trim() || '互联网',
        summary,
        origin_story: $('#f-origin').value.trim(),
        source_url: $('#f-source').value.trim(),
        author: $('#f-author').value.trim() || '匿名捐赠者',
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

  const framePickerEl = $('#frame-picker');
  if (framePickerEl) {
    framePickerEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-frame]');
      if (!btn) return;
      $('#f-frame').value = btn.getAttribute('data-frame');
      renderFramePicker();
    });
  }

  renderFramePicker();
  applyTheme();
  applyLanguage();
  syncAllSegments();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllSegments);
  }
})();
