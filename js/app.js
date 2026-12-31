import { FLAGSHIP_META, FLAGSHIP_NAMES, INITIAL_REPOS, LIVE_PYPI, PERSIAN_NAMES } from './catalog.js';

const CACHE_KEY = 'hm_hub_repos_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const EXCLUDED = new Set(['mrhamidrezam', 'mrhamidrezam.github.io', 'blueprints', 'avalai-dashboard-private-backup']);

const I18N = {
  fa: {
    navSite: 'وب‌سایت',
    heroTitle: 'ابزارها، کتابخانه‌ها و استودیوهای متن‌باز',
    heroSub: 'مجموعه پروژه‌های سبک، سریع و بدون وابستگی اضافی برای توسعه‌دهندگان ایرانی و جهانی — شامل ابزارهای کاملاً محلی در مرورگر، پکیج‌های PyPI و کتابخانه‌های PHP 8.4+.',
    statTotal: 'پروژه عمومی',
    statWeb: 'ابزار وب زنده',
    statPy: 'پکیج Python / PyPI',
    statPhp: 'پکیج PHP 8.4+',
    featuredTitle: 'پروژه‌های منتخب',
    featuredNote: '۶ ابزار پرکاربرد و پرچم‌دار',
    allTitle: 'فهرست کامل',
    fAll: 'همه',
    fWeb: 'وب / آنلاین',
    fPy: 'Python / PyPI',
    fPhp: 'PHP 8.4+',
    fFa: 'فارسی / ایران',
    searchPlaceholder: 'جستجو در نام یا توضیحات...',
    liveDemo: 'اجرای زنده',
    docs: 'مستندات',
    repo: 'کد منبع',
    pypi: 'PyPI',
    empty: 'پروژه‌ای با این فیلتر پیدا نشد.',
    footerCopy: '© 2026 حمیدرضا مقدم کوهی — خودکار از گیت‌هاب همگام‌سازی می‌شود',
    syncedLive: 'به‌روزشده از GitHub API',
    snapshotMode: 'نسخه کش‌شده'
  },
  en: {
    navSite: 'Website',
    heroTitle: 'Open-source tools, packages & local AI studios',
    heroSub: 'Lightweight, zero-dependency software built for Persian and global developers — private in-browser web apps, Python 3.12+ PyPI packages, and PHP 8.4+ libraries.',
    statTotal: 'Public repos',
    statWeb: 'Live web tools',
    statPy: 'Python / PyPI',
    statPhp: 'PHP 8.4+ libs',
    featuredTitle: 'Featured Projects',
    featuredNote: '6 flagship utilities',
    allTitle: 'All Repositories',
    fAll: 'All',
    fWeb: 'Web / Live',
    fPy: 'Python / PyPI',
    fPhp: 'PHP 8.4+',
    fFa: 'Persian / Iran',
    searchPlaceholder: 'Filter by name or description...',
    liveDemo: 'Live app',
    docs: 'Docs',
    repo: 'Source',
    pypi: 'PyPI',
    empty: 'No matching repositories found.',
    footerCopy: '© 2026 Hamidreza Moghaddam Kohi — synced automatically with GitHub',
    syncedLive: 'Synced live from GitHub API',
    snapshotMode: 'Showing snapshot'
  }
};

let lang = 'fa';
let theme = 'light';
let activeFilter = 'all';
let repos = [...INITIAL_REPOS];
let syncStateKey = '';

try {
  const savedLang = localStorage.getItem('hm_hub_lang');
  if (savedLang === 'en' || savedLang === 'fa') lang = savedLang;
  const savedTheme = localStorage.getItem('hm_hub_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') theme = savedTheme;
} catch {
  // ignore storage errors
}

const el = (id) => document.getElementById(id);
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;

function esc(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function langDotClass(language) {
  const l = String(language || '').toLowerCase();
  if (l === 'python') return 'lang-py';
  if (l === 'javascript' || l === 'html' || l === 'typescript') return 'lang-js';
  if (l === 'php') return 'lang-php';
  return 'lang-other';
}

function isWebLive(r) {
  const home = r.homepage || '';
  return home.includes('github.io') || r.language === 'JavaScript' || r.language === 'HTML';
}

function isPersianRepo(r) {
  if (PERSIAN_NAMES.has(r.name)) return true;
  if (/[\u0600-\u06FF]/.test(r.description || '')) return true;
  const topics = r.topics || [];
  return topics.some((tp) => ['persian', 'iran', 'jalali', 'shamsi', 'avalai', 'farsi'].includes(String(tp).toLowerCase()));
}

function applyLocaleAndTheme() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = theme;
  document.title = lang === 'fa'
    ? 'حمیدرضا مقدم — فهرست ابزارها و پروژه‌های متن‌باز'
    : 'Hamidreza Moghaddam — Open-Source Tools Directory';
  el('btnLang').textContent = lang === 'fa' ? 'EN' : 'FA';
  if (theme === 'dark') {
    el('iconMoon').setAttribute('hidden', '');
    el('iconSun').removeAttribute('hidden');
  } else {
    el('iconSun').setAttribute('hidden', '');
    el('iconMoon').removeAttribute('hidden');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#121210' : '#FAF9F6');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
  });
  if (syncStateKey) el('syncStatus').textContent = t(syncStateKey);
}

function renderStats() {
  const webCount = repos.filter((r) => (r.homepage || '').includes('github.io')).length;
  const pyCount = repos.filter((r) => r.language === 'Python').length;
  const phpCount = repos.filter((r) => r.language === 'PHP').length;
  el('statTotal').textContent = String(repos.length);
  el('statWeb').textContent = String(webCount);
  el('statPy').textContent = String(pyCount);
  el('statPhp').textContent = String(phpCount);
}

function renderFeatured() {
  const byName = new Map(repos.map((r) => [r.name, r]));
  el('featuredGrid').innerHTML = FLAGSHIP_NAMES.map((name) => {
    const meta = FLAGSHIP_META[name];
    const repo = byName.get(name);
    const title = lang === 'fa' ? meta.labelFa : meta.labelEn;
    const tag = lang === 'fa' ? meta.tagFa : meta.tagEn;
    const desc = lang === 'fa' ? meta.descFa : meta.descEn;
    const ghUrl = `https://github.com/mrhamidrezam/${name}`;
    const isPyOrPhp = repo?.language === 'Python' || repo?.language === 'PHP';
    const primaryLabel = isPyOrPhp ? t('docs') : t('liveDemo');

    const links = [];
    if (meta.demo) {
      links.push(`<a class="btn-chip primary" href="${esc(meta.demo)}" target="_blank" rel="noopener">${esc(primaryLabel)}</a>`);
    }
    if (meta.pypi) {
      links.push(`<a class="btn-chip${!meta.demo ? ' primary' : ''}" href="${esc(meta.pypi)}" target="_blank" rel="noopener">${esc(t('pypi'))}</a>`);
    }
    links.push(`<a class="btn-chip" href="${esc(ghUrl)}" target="_blank" rel="noopener">${esc(t('repo'))}</a>`);

    return (
      `<article class="f-card">` +
        `<div class="f-top">` +
          `<h3 class="f-title">${esc(title)}</h3>` +
          `<span class="f-tag">${esc(tag)}</span>` +
        `</div>` +
        `<p class="f-desc" dir="auto">${esc(desc)}</p>` +
        `<div class="card-links">${links.join('')}</div>` +
      `</article>`
    );
  }).join('');
}

function renderRepoGrid() {
  const query = el('repoSearch').value.trim().toLowerCase();
  const filtered = repos.filter((r) => {
    if (activeFilter === 'web' && !isWebLive(r)) return false;
    if (activeFilter === 'python' && r.language !== 'Python') return false;
    if (activeFilter === 'php' && r.language !== 'PHP') return false;
    if (activeFilter === 'persian' && !isPersianRepo(r)) return false;
    if (!query) return true;
    return (
      r.name.toLowerCase().includes(query) ||
      (r.description || '').toLowerCase().includes(query) ||
      (r.language || '').toLowerCase().includes(query)
    );
  });

  if (!filtered.length) {
    el('repoGrid').innerHTML = `<div class="empty-state">${esc(t('empty'))}</div>`;
    return;
  }

  el('repoGrid').innerHTML = filtered
    .map((r) => {
      const ghUrl = `https://github.com/mrhamidrezam/${r.name}`;
      const hasHome = Boolean(r.homepage && r.homepage.startsWith('http'));
      const hasPypi = LIVE_PYPI.has(r.name);
      const links = [];
      if (hasHome) {
        const lbl = r.language === 'Python' || r.language === 'PHP' ? t('docs') : t('liveDemo');
        links.push(`<a class="btn-chip primary" href="${esc(r.homepage)}" target="_blank" rel="noopener">${esc(lbl)}</a>`);
      }
      if (hasPypi && !String(r.homepage).includes('pypi.org')) {
        links.push(`<a class="btn-chip" href="https://pypi.org/project/${esc(r.name)}/" target="_blank" rel="noopener">${esc(t('pypi'))}</a>`);
      }
      links.push(`<a class="btn-chip" href="${esc(ghUrl)}" target="_blank" rel="noopener">${esc(t('repo'))}</a>`);

      const starsHtml = r.stars > 0 ? `<span>★ ${r.stars}</span>` : '';
      return (
        `<article class="r-card">` +
          `<div class="r-head">` +
            `<a class="r-name" href="${esc(ghUrl)}" target="_blank" rel="noopener" dir="ltr">${esc(r.name)}</a>` +
            `<div class="r-meta" dir="ltr"><span><i class="lang-dot ${langDotClass(r.language)}"></i>${esc(r.language || 'Other')}</span>${starsHtml}</div>` +
          `</div>` +
          `<p class="r-desc" dir="auto">${esc(r.description || '—')}</p>` +
          `<div class="card-links">${links.join('')}</div>` +
        `</article>`
      );
    })
    .join('');
}

async function syncFromGitHub() {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.items)) {
        repos = cached.items;
        renderStats();
        renderFeatured();
        renderRepoGrid();
        syncStateKey = 'syncedLive';
        el('syncStatus').textContent = t(syncStateKey);
        return;
      }
    }
  } catch {
    // ignore cache errors
  }

  try {
    const res = await fetch('https://api.github.com/users/mrhamidrezam/repos?per_page=100&sort=pushed', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Invalid payload');

    const fresh = data
      .filter((r) => !r.fork && !r.archived && !EXCLUDED.has(r.name))
      .map((r) => ({
        name: r.name,
        description: (r.description || '').trim(),
        language: r.language || 'Other',
        homepage: (r.homepage || '').trim(),
        stars: Number(r.stargazers_count || 0),
        topics: Array.isArray(r.topics) ? r.topics : [],
        pushedAt: r.pushed_at || ''
      }));

    if (fresh.length) {
      repos = fresh;
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), items: fresh }));
      } catch {
        // ignore quota errors
      }
      renderStats();
      renderFeatured();
      renderRepoGrid();
      syncStateKey = 'syncedLive';
      el('syncStatus').textContent = t(syncStateKey);
    }
  } catch {
    syncStateKey = 'snapshotMode';
    el('syncStatus').textContent = t(syncStateKey);
  }
}

el('btnLang').addEventListener('click', () => {
  lang = lang === 'fa' ? 'en' : 'fa';
  try { localStorage.setItem('hm_hub_lang', lang); } catch {}
  applyLocaleAndTheme();
  renderFeatured();
  renderRepoGrid();
});

el('btnTheme').addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('hm_hub_theme', theme); } catch {}
  applyLocaleAndTheme();
});

el('filterTabs').addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-filter]');
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach((b) => {
    const isAct = b === btn;
    b.classList.toggle('active', isAct);
    b.setAttribute('aria-selected', String(isAct));
  });
  renderRepoGrid();
});

el('repoSearch').addEventListener('input', renderRepoGrid);

applyLocaleAndTheme();
renderStats();
renderFeatured();
renderRepoGrid();
syncFromGitHub();
