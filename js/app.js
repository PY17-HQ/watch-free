// ===== 随意看剧 - 主应用逻辑 =====

// --- 全局状态 ---
const state = {
  currentView: 'home',
  currentCategory: 'all',
  searchQuery: '',
  favorites: loadFavorites(),
};

// --- DOM 缓存 ---
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  mainContent: $('#mainContent'),
  playerOverlay: $('#playerOverlay'),
  playerFrame: $('#playerFrame'),
  playerTitle: $('#playerTitle'),
  playerInfo: $('#playerInfo'),
  playerFavBtn: $('#playerFavBtn'),
  playerCloseBtn: $('#playerCloseBtn'),
  favCount: $('#favCount'),
  searchInput: $('#searchInput'),
  searchBtn: $('#searchBtn'),
  mobileSearchInput: $('#mobileSearchInput'),
  mobileSearchBtn: $('#mobileSearchBtn'),
  menuToggle: $('#menuToggle'),
  mobileMenu: $('#mobileMenu'),
  toast: $('#toast'),
};

// --- 收藏管理 (localStorage) ---
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem('watch-free-favorites') || '[]');
  } catch { return []; }
}

function saveFavorites() {
  localStorage.setItem('watch-free-favorites', JSON.stringify(state.favorites));
}

function isFavorited(videoId) {
  return state.favorites.includes(videoId);
}

function toggleFavorite(videoId) {
  const idx = state.favorites.indexOf(videoId);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
  } else {
    state.favorites.unshift(videoId);
  }
  saveFavorites();
  updateFavCount();
  return !(idx > -1); // true = added, false = removed
}

function updateFavCount() {
  const count = state.favorites.length;
  dom.favCount.textContent = count;
  dom.favCount.style.display = count > 0 ? 'inline' : 'none';
}

// --- Toast 提示 ---
let toastTimer;
function showToast(msg, duration = 2000) {
  clearTimeout(toastTimer);
  dom.toast.textContent = msg;
  dom.toast.classList.add('show');
  toastTimer = setTimeout(() => dom.toast.classList.remove('show'), duration);
}

// --- 路由 ---
function getRoute() {
  const hash = location.hash.slice(1) || '/';
  const [path, ...rest] = hash.split('?');
  const params = {};
  if (rest.length) {
    rest[0].split('&').forEach(p => {
      const [k, v] = p.split('=');
      params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }

  if (path === '/' || path === '') return { view: 'home' };
  if (path.startsWith('/category/')) {
    return { view: 'category', cat: path.split('/')[2] };
  }
  if (path === '/favorites') return { view: 'favorites' };
  if (path === '/search') return { view: 'search', q: params.q || '' };
  return { view: 'home' };
}

function navigate(hash) {
  location.hash = hash;
}

// --- 更新导航高亮 ---
function updateNavHighlight(view, cat) {
  $$('[data-nav]').forEach(link => {
    const linkView = link.dataset.view;
    const linkCat = link.dataset.cat;
    link.classList.remove('active');
    if (linkView === view && (view !== 'category' || linkCat === cat)) {
      link.classList.add('active');
    }
  });
  // 首页特殊处理
  if (view === 'home') {
    const homeLink = document.querySelector('[data-view="home"]');
    if (homeLink) homeLink.classList.add('active');
  }
}

// --- 搜索处理 ---
function handleSearch(query) {
  const q = query.trim();
  state.searchQuery = q;
  if (q) {
    navigate(`/search?q=${encodeURIComponent(q)}`);
  } else {
    navigate('/');
  }
}

// --- 渲染函数 ---

// 生成海报渐变背景
function posterHTML(video) {
  const grad = video.posterGradient || 'linear-gradient(135deg, #1a1a2e 0%, #181830 100%)';
  const emoji = video.posterEmoji || '🎬';
  return `
    <div class="card-poster-bg" style="background: ${grad};">
      <span class="card-poster-text">${emoji}<br>${video.title}</span>
    </div>
  `;
}

// 视频卡片
function videoCardHTML(video) {
  const favorited = isFavorited(video.id);
  return `
    <div class="video-card" data-video-id="${video.id}" onclick="playVideo('${video.id}')">
      <div class="card-poster">
        ${posterHTML(video)}
        <div class="card-play-overlay">
          <div class="play-icon">▶</div>
        </div>
        <span class="card-badge">${CATEGORY_MAP[video.type]?.icon || ''} ${CATEGORY_MAP[video.type]?.name || video.type}</span>
        ${video.rating >= 9.2 ? '<span class="card-badge hd">高分</span>' : ''}
      </div>
      <div class="card-body">
        <div class="card-title" title="${video.title}">${video.title}</div>
        <div class="card-meta">
          <span>${video.year}</span>
          <span class="card-rating">⭐ ${video.rating}</span>
          <span>${video.episodes}集</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-type">${video.platform === 'bilibili' ? 'B站' : 'YouTube'}</span>
        <button class="card-fav-btn ${favorited ? 'favorited' : ''}"
                onclick="event.stopPropagation(); toggleFavCard('${video.id}')"
                title="${favorited ? '取消收藏' : '收藏'}">
          ${favorited ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  `;
}

// Hero 区域
function heroHTML() {
  const featured = VIDEO_DATA.filter(v => v.featured).slice(0, 5);
  return `
    <div class="hero">
      <div class="hero-bg"></div>
      <h1>🎬 随意看剧</h1>
      <p>聚合正版公开资源，嵌入Bilibili/YouTube播放，安全合法看剧</p>
      <div class="hero-categories">
        ${Object.entries(CATEGORY_MAP).filter(([k]) => k !== 'all').map(([key, cat]) => `
          <button class="hero-cat" onclick="navigate('/category/${key}')">
            <span class="cat-icon">${cat.icon}</span>${cat.name}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

// 区块
function sectionHTML(title, icon, videos, showMoreLink = '') {
  if (!videos.length) return '';
  return `
    <div class="section-header">
      <h2 class="section-title"><span class="icon">${icon}</span>${title}</h2>
      ${showMoreLink ? `<a href="${showMoreLink}" class="filter-chip" data-nav>查看更多 →</a>` : ''}
    </div>
    <div class="video-grid">
      ${videos.map(v => videoCardHTML(v)).join('')}
    </div>
  `;
}

// 筛选栏
function filterBarHTML(currentType, countText = '') {
  const types = [
    { key: 'all', name: '全部', icon: '🏠' },
    { key: 'drama', name: '国产剧', icon: '📺' },
    { key: 'anime', name: '动画片', icon: '🎨' },
    { key: 'movie', name: '电影', icon: '🎬' },
  ];
  return `
    <div class="filter-bar">
      ${types.map(t => `
        <button class="filter-chip ${currentType === t.key ? 'active' : ''}"
                onclick="navigate('/category/${t.key}')">
          ${t.icon} ${t.name}
        </button>
      `).join('')}
      <span class="result-count">${countText}</span>
    </div>
  `;
}

// 空状态
function emptyStateHTML(icon, title, desc, btnText, btnAction) {
  return `
    <div class="empty-state">
      <div class="empty-icon">${icon}</div>
      <div class="empty-title">${title}</div>
      <div class="empty-desc">${desc}</div>
      ${btnText ? `<button class="empty-btn" onclick="${btnAction}">${btnText}</button>` : ''}
    </div>
  `;
}

// --- 页面渲染 ---

function renderHome() {
  const featured = VIDEO_DATA.filter(v => v.featured).slice(0, 6);
  const dramas = VIDEO_DATA.filter(v => v.type === 'drama').slice(0, 8);
  const animes = VIDEO_DATA.filter(v => v.type === 'anime').slice(0, 8);
  const movies = VIDEO_DATA.filter(v => v.type === 'movie').slice(0, 4);
  const recent = [...VIDEO_DATA].sort((a, b) => b.year - a.year).slice(0, 8);

  dom.mainContent.innerHTML = `
    ${heroHTML()}
    ${sectionHTML('🔥 高分推荐', '⭐', featured)}
    ${sectionHTML('📺 国产剧', '🎭', dramas, '#/category/drama')}
    ${sectionHTML('✨ 动画片', '🎨', animes, '#/category/anime')}
    ${sectionHTML('🍿 电影', '🎬', movies, '#/category/movie')}
    ${sectionHTML('🆕 最近上新', '📅', recent)}
  `;
}

function renderCategory(cat) {
  const catInfo = CATEGORY_MAP[cat] || CATEGORY_MAP.all;
  let videos;
  if (cat === 'all') {
    videos = [...VIDEO_DATA];
  } else {
    videos = VIDEO_DATA.filter(v => v.type === cat);
  }

  const countText = `共 ${videos.length} 部`;

  dom.mainContent.innerHTML = `
    <div style="padding-top: 32px;">
      <div class="section-header">
        <h2 class="section-title">
          <span class="icon">${catInfo.icon}</span>${catInfo.name}
        </h2>
      </div>
      ${filterBarHTML(cat, countText)}
      ${videos.length > 0 ? `
        <div class="video-grid">
          ${videos.map(v => videoCardHTML(v)).join('')}
        </div>
      ` : emptyStateHTML('🔍', '暂无内容', '该分类下还没有收录内容', '返回首页', "navigate('/')")}
    </div>
  `;
}

function renderSearch(query) {
  const q = query.toLowerCase();
  const results = VIDEO_DATA.filter(v =>
    v.title.toLowerCase().includes(q) ||
    v.tags.some(t => t.toLowerCase().includes(q)) ||
    v.description.toLowerCase().includes(q) ||
    (CATEGORY_MAP[v.type]?.name || '').includes(q)
  );

  state.searchQuery = query;
  // 同步搜索框内容
  dom.searchInput.value = query;
  if (dom.mobileSearchInput) dom.mobileSearchInput.value = query;

  dom.mainContent.innerHTML = `
    <div style="padding-top: 32px;">
      <div class="section-header">
        <h2 class="section-title">
          <span class="icon">🔍</span>搜索结果：「${escapeHTML(query)}」
        </h2>
      </div>
      ${results.length > 0 ? `
        <p style="color: var(--text-muted); margin-bottom: 24px;">找到 ${results.length} 部相关作品</p>
        <div class="video-grid">
          ${results.map(v => videoCardHTML(v)).join('')}
        </div>
      ` : emptyStateHTML('😢', '没有找到相关内容', '试试其他关键词吧~', '浏览全部', "navigate('/category/all')")}
    </div>
  `;
}

function renderFavorites() {
  const favVideos = state.favorites
    .map(id => VIDEO_DATA.find(v => v.id === id))
    .filter(Boolean);

  dom.mainContent.innerHTML = `
    <div style="padding-top: 32px;">
      <div class="section-header">
        <h2 class="section-title">
          <span class="icon">❤️</span>我的收藏
        </h2>
        ${favVideos.length > 0 ? `<span style="color: var(--text-muted); font-size: 0.9rem;">共 ${favVideos.length} 部</span>` : ''}
      </div>
      ${favVideos.length > 0 ? `
        <div class="video-grid">
          ${favVideos.map(v => videoCardHTML(v)).join('')}
        </div>
      ` : emptyStateHTML('💝', '收藏夹是空的', '看到喜欢的剧就点个心收藏吧~', '去逛逛', "navigate('/')")}
    </div>
  `;
}

// --- HTML 转义 ---
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- 播放器 ---
function playVideo(videoId) {
  const video = VIDEO_DATA.find(v => v.id === videoId);
  if (!video) return;

  const url = getEmbedUrl(video);
  if (!url) {
    showToast('⚠️ 该视频暂无播放链接');
    return;
  }

  dom.playerTitle.textContent = video.title;
  dom.playerFrame.src = url;
  dom.playerInfo.innerHTML = `
    <span>${CATEGORY_MAP[video.type]?.icon || ''} ${CATEGORY_MAP[video.type]?.name || video.type}</span>
    <span>⭐ ${video.rating}</span>
    <span>📅 ${video.year}</span>
    <span>📺 ${video.episodes}集</span>
    <span>📍 ${video.platform === 'bilibili' ? 'Bilibili' : 'YouTube'}</span>
  `;

  // 收藏按钮状态
  updatePlayerFavBtn(videoId);

  // 存储当前播放视频ID
  dom.playerOverlay.dataset.videoId = videoId;

  dom.playerOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  dom.playerOverlay.classList.remove('open');
  dom.playerFrame.src = '';
  document.body.style.overflow = '';
}

function updatePlayerFavBtn(videoId) {
  const favorited = isFavorited(videoId);
  dom.playerFavBtn.textContent = favorited ? '❤️' : '🤍';
  dom.playerFavBtn.classList.toggle('favorited', favorited);
  dom.playerFavBtn.title = favorited ? '取消收藏' : '收藏';
}

// 收藏切换（卡片上的按钮）
function toggleFavCard(videoId) {
  const added = toggleFavorite(videoId);
  const video = VIDEO_DATA.find(v => v.id === videoId);
  showToast(added ? `❤️ 已收藏「${video?.title || ''}」` : `💔 已取消收藏「${video?.title || ''}」`);

  // 更新当前视图中的卡片按钮
  const cardBtn = document.querySelector(`.card-fav-btn[onclick*="${videoId}"]`);
  if (cardBtn) {
    cardBtn.textContent = added ? '❤️' : '🤍';
    cardBtn.classList.toggle('favorited', added);
  }

  // 更新播放器按钮
  if (dom.playerOverlay.dataset.videoId === videoId) {
    updatePlayerFavBtn(videoId);
  }
}

// --- 事件处理 ---
function handleRoute() {
  const route = getRoute();
  state.currentView = route.view;
  if (route.cat) state.currentCategory = route.cat;

  switch (route.view) {
    case 'home':
      renderHome();
      updateNavHighlight('home');
      break;
    case 'category':
      renderCategory(route.cat || 'all');
      updateNavHighlight('category', route.cat);
      break;
    case 'search':
      renderSearch(route.q || '');
      updateNavHighlight('search');
      break;
    case 'favorites':
      renderFavorites();
      updateNavHighlight('favorites');
      break;
    default:
      renderHome();
      updateNavHighlight('home');
  }

  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupEvents() {
  // 路由变化
  window.addEventListener('hashchange', handleRoute);

  // 关闭播放器
  dom.playerCloseBtn.addEventListener('click', closePlayer);
  dom.playerOverlay.addEventListener('click', (e) => {
    if (e.target === dom.playerOverlay) closePlayer();
  });

  // 播放器收藏按钮
  dom.playerFavBtn.addEventListener('click', () => {
    const videoId = dom.playerOverlay.dataset.videoId;
    if (videoId) toggleFavCard(videoId);
  });

  // 键盘快捷键
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.playerOverlay.classList.contains('open')) {
        closePlayer();
      }
    }
  });

  // 搜索（桌面端）
  dom.searchBtn.addEventListener('click', () => {
    handleSearch(dom.searchInput.value);
  });
  dom.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch(dom.searchInput.value);
  });

  // 搜索（移动端）
  if (dom.mobileSearchBtn) {
    dom.mobileSearchBtn.addEventListener('click', () => {
      handleSearch(dom.mobileSearchInput.value);
      dom.mobileMenu.classList.remove('open');
    });
  }
  if (dom.mobileSearchInput) {
    dom.mobileSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleSearch(dom.mobileSearchInput.value);
        dom.mobileMenu.classList.remove('open');
      }
    });
  }

  // 移动端菜单
  dom.menuToggle.addEventListener('click', () => {
    dom.mobileMenu.classList.toggle('open');
  });

  // 移动端菜单链接点击后关闭菜单
  dom.mobileMenu.querySelectorAll('a[data-nav]').forEach(link => {
    link.addEventListener('click', () => {
      dom.mobileMenu.classList.remove('open');
    });
  });

  // 搜索结果页面的搜索框同步
  dom.searchInput.addEventListener('input', () => {
    // 如果用户在搜索框清空内容，自动跳回首页
    if (dom.searchInput.value === '' && state.currentView === 'search') {
      navigate('/');
    }
  });
}

// --- 初始化 ---
function init() {
  setupEvents();
  updateFavCount();
  handleRoute();
}

// 启动应用
document.addEventListener('DOMContentLoaded', init);
