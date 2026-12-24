(() => {
  const I18N = {
    zh: {
      nav_gallery: '画廊',
      nav_timeline: '编年史',
      btn_submit: '投稿入馆',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL ARCHIVE · EST. 2026',
      hero_title: '人类互联网梗档案馆',
      hero_subtitle: '收录人类的一切抽象、谐音、名场面与黑话。用 Git 永久存档，开源共建。',
      search_placeholder: '搜索梗名、谐音、台词、标签或年份…',
      btn_random: '随机一梗',
      filter_all: '全部',
      filter_cn: '华语',
      filter_global: '全球',
      cat_all: '不限类型',
      cat_abstract: '抽象',
      cat_homophone: '谐音空耳',
      cat_video: '视频名场面',
      cat_slang: '黑话文学',
      cat_image: '图像表情',
      empty_title: '档案馆暂无此条记录',
      empty_desc: '换个关键词试试，或提交 PR 把这条梗供奉进馆。',
      footer_tagline: '人类互联网梗开源档案馆 · MIT / CC BY-SA 4.0',
      footer_contribute: '投稿规范',
      modal_title: '向档案馆投稿一条新梗',
      modal_intro: 'OpenMeme 是一个由 Git 驱动的开源公共档案。抽象、谐音、影视名场面、表情包与黑话来者不拒：',
      step1_title: '普通网友（无需懂代码）',
      step1_desc: '在 GitHub 仓库的 Issues 中点击 “Submit a Meme”，按表单填写梗名、年份、出处与原片链接即可。',
      step2_title: '开发者（直接提 PR）',
      step2_desc: '在 memes/cn/ 或 memes/global/ 下新增 Markdown 档案，运行 node scripts/build.mjs --check 校验通过后提交 PR。',
      step3_title: '入馆红线',
      step3_desc: '收录人类一切公共文化梗与幽默演变；谢绝网暴素人、泄露隐私或恶意人身攻击内容。',
      modal_cta_issue: '前往 GitHub 表单投稿（支持拖图）↗',
      modal_cta_repo: '访问 GitHub 仓库',
      meta_year: '起源年份',
      meta_platform: '发源平台',
      meta_category: '类型',
      meta_abstract: '抽象指数',
      sec_overview: '01 / 释义',
      sec_origin: '02 / 起源考据',
      sec_quotes: '03 / 圣经台词与名场面',
      sec_sources: '04 / 原片与出处档案',
      btn_copy_cite: '复制馆藏引用',
      btn_copy_json: '复制 JSON 数据',
      toast_copied: '已复制到剪贴板',
      abstract_label: '抽象度',
      count_fmt: (n, minY, maxY) => `${n} 件馆藏 · ${minY}–${maxY}`,
      cat_map: {
        abstract: '抽象',
        homophone: '谐音空耳',
        video: '视频名场面',
        slang: '黑话文学',
        image: '图像表情',
      },
      status_map: { immortal: '镇馆殿堂', classic: '经典馆藏', trending: '当代热梗', dead: '历史化石' },
    },
    en: {
      nav_gallery: 'Gallery',
      nav_timeline: 'Timeline',
      btn_submit: 'Submit',
      hero_eyebrow: 'OPEN-SOURCE CULTURAL ARCHIVE · EST. 2026',
      hero_title: 'The Open Archive of Human Memes',
      hero_subtitle: 'Archiving all human internet culture—absurdism, puns, viral clips, and slang. Git-versioned and community-curated.',
      search_placeholder: 'Search titles, puns, quotes, tags, or years…',
      btn_random: 'Random',
      filter_all: 'All',
      filter_cn: 'Chinese',
      filter_global: 'Global',
      cat_all: 'All Types',
      cat_abstract: 'Absurdist',
      cat_homophone: 'Puns',
      cat_video: 'Video',
      cat_slang: 'Slang',
      cat_image: 'Image',
      empty_title: 'No matching artifacts found',
      empty_desc: 'Try another query, or open a PR to induct this meme into the archive.',
      footer_tagline: 'Open-Source Archive of Human Memes · MIT / CC BY-SA 4.0',
      footer_contribute: 'Contributing',
      modal_title: 'Submit a Meme to the Archive',
      modal_intro: 'OpenMeme is a Git-powered public archive collecting absurdism, puns, viral videos, templates, and slang:',
      step1_title: 'No-Code Submission',
      step1_desc: 'Open a "Submit a Meme" GitHub Issue using the structured form—no Git experience needed.',
      step2_title: 'Pull Request (Developers)',
      step2_desc: 'Add a Markdown dossier under memes/cn/ or memes/global/, run node scripts/build.mjs --check, and open a PR.',
      step3_title: 'Archival Guidelines',
      step3_desc: 'We document shared internet culture, humor, and language. No harassment, doxxing, or private individuals.',
      modal_cta_issue: 'Submit via GitHub Form (Drag & Drop Image) ↗',
      modal_cta_repo: 'View Repository',
      meta_year: 'Year',
      meta_platform: 'Origin',
      meta_category: 'Type',
      meta_abstract: 'Absurdity',
      sec_overview: '01 / Overview',
      sec_origin: '02 / Cultural Archaeology',
      sec_quotes: '03 / Iconic Quotes',
      sec_sources: '04 / Primary Sources',
      btn_copy_cite: 'Copy Citation',
      btn_copy_json: 'Copy JSON',
      toast_copied: 'Copied to clipboard',
      abstract_label: 'Absurdity',
      count_fmt: (n, minY, maxY) => `${n} artifacts · ${minY}–${maxY}`,
      cat_map: {
        abstract: 'Absurdist',
        homophone: 'Puns',
        video: 'Video',
        slang: 'Slang',
        image: 'Image',
      },
      status_map: { immortal: 'IMMORTAL', classic: 'CLASSIC', trending: 'TRENDING', dead: 'FOSSIL' },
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

  function renderGallery(items) {
    if (items.length === 0) {
      galleryGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    // Showcase illustrated flagship artifacts first in Gallery view while keeping chronological order within groups
    const sorted = [...items].sort((a, b) => {
      const imgDiff = (b.image ? 1 : 0) - (a.image ? 1 : 0);
      if (imgDiff !== 0) return imgDiff;
      return b.origin_year - a.origin_year || a.id.localeCompare(b.id);
    });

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
        const shortId = m.id.replace(/^MEME-/, 'NO. ');
        const catLabel = t('cat_map')[m.category] || m.category;
        const mediaHtml = m.image
          ? `<div class="card-media"><img src="${escapeHtml(m.image)}" alt="${escapeHtml(displayTitle)}" loading="lazy" /></div>`
          : '';
        return `
          <article class="card" data-id="${escapeHtml(m.id)}" tabindex="0" role="button">
            ${mediaHtml}
            <div class="card-inner">
              <div>
                <div class="card-top">
                  <span>${escapeHtml(shortId)}</span>
                  <span class="card-region">
                    <span class="card-dot ${m.status === 'immortal' ? 'is-immortal' : ''}"></span>
                    ${m.origin_year} · ${escapeHtml(catLabel)}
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

    $('#view-gallery').hidden = state.view !== 'gallery';
    $('#view-timeline').hidden = state.view !== 'timeline';

    if (state.view === 'gallery') renderGallery(items);
    if (state.view === 'timeline') renderTimeline(items);
  }

  function openDrawer(id) {
    const m = byId.get(id);
    if (!m) return;
    state.activeId = id;

    drawerId.textContent = m.id;
    const title = state.lang === 'zh' ? m.title : m.title_en || m.title;
    const secondaryTitle = state.lang === 'zh' ? m.title_en : m.title;
    const overviewText = state.lang === 'zh' ? m.summary_zh : m.summary_en || m.summary_zh;
    const statusLabel = t('status_map')[m.status] || m.status;
    const catLabel = t('cat_map')[m.category] || m.category;

    const figureHtml = m.image
      ? `<figure class="dossier-figure"><img src="${escapeHtml(m.image)}" alt="${escapeHtml(title)}" /></figure>`
      : '';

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
          <span class="meta-val">${escapeHtml(catLabel)} · ${escapeHtml(m.region)}</span>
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
        <button class="action-btn" id="copy-cite">${t('btn_copy_cite')}</button>
        <button class="action-btn" id="copy-json">${t('btn_copy_json')}</button>
      </div>
    `;

    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    $('#copy-cite').addEventListener('click', () => {
      const cite = `[${m.id}] ${m.title} (${m.origin_year}) — ${m.summary_zh}`;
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
    } else if (e.key === '/' && document.activeElement !== searchInput && drawer.hidden && modalBackdrop.hidden) {
      e.preventDefault();
      searchInput.focus();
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
    submitLink.href = repoUrl.endsWith('/new')
      ? repoUrl
      : `${repoUrl}/issues/new?template=submit-meme.yml`;
  }
  if (repoLink) {
    repoLink.href = repoUrl;
  }

  applyTheme();
  applyLanguage();
})();
