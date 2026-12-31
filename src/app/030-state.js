// 상태 관리 · 영속 저장 · 필터 및 진행률 계산
  const STORAGE_THEME_KEY = 'agy_guide_theme';
  const STORAGE_DONE_KEY = 'agy_guide_completed_v1';

  Object.assign(state, {
    theme: 'light',
    level: 'all',
    query: '',
    selectedId: TIPS[0].id,
    mobileDetailOpen: false,
    mobileSearchOpen: false,
    captureGuideMode: false,
    activeHotspot: 1,
    activeOverlay: null, // null | 'menu' | 'commands' | 'captures' | 'lightbox'
    lightboxSrc: '',
    lightboxAlt: '',
    completed: new Set(),
    imageStatus: {} // { [tipId]: 'checking' | 'loaded' | 'missing' }
  });

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPersistedState() {
    try {
      if (typeof localStorage === 'undefined') return;
      const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
      }
      const rawDone = localStorage.getItem(STORAGE_DONE_KEY);
      if (rawDone) {
        const parsed = JSON.parse(rawDone);
        if (Array.isArray(parsed)) {
          const validIds = new Set(TIPS.map(t => t.id));
          state.completed = new Set(parsed.filter(id => validIds.has(id)));
        }
      }
    } catch (_) {}
  }

  function saveCompletedState() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(Array.from(state.completed)));
      }
    } catch (_) {}
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    if (typeof document !== 'undefined' && document.documentElement) {
      if (state.theme === 'dark') {
        document.documentElement.dataset.theme = 'dark';
      } else {
        delete document.documentElement.dataset.theme;
      }
      const meta = document.getElementById('meta-theme-color');
      if (meta) {
        meta.setAttribute('content', state.theme === 'dark' ? '#0A0C10' : '#2563EB');
      }
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_THEME_KEY, state.theme);
      }
    } catch (_) {}
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function toggleCompleted(tipId) {
    if (!TIPS.some(t => t.id === tipId)) return false;
    let added = false;
    if (state.completed.has(tipId)) {
      state.completed.delete(tipId);
    } else {
      state.completed.add(tipId);
      added = true;
    }
    saveCompletedState();
    return added;
  }

  function resetCompleted() {
    state.completed.clear();
    saveCompletedState();
  }

  function getFilteredTips(level = state.level, query = state.query) {
    return TIPS.filter(tip => {
      if (level !== 'all' && tip.level !== level) return false;
      const haystack = [
        tip.step,
        tip.levelLabel,
        tip.title,
        tip.oneLiner,
        tip.avoid,
        tip.prefer,
        tip.prompt,
        tip.points.join(' ')
      ].join(' ');
      return matchesSearchQuery(haystack, query);
    });
  }

  function getProgressSummary(completedSet = state.completed) {
    const byLevel = {
      basic: { done: 0, total: 0 },
      mid: { done: 0, total: 0 },
      adv: { done: 0, total: 0 }
    };
    let done = 0;
    for (const tip of TIPS) {
      const bucket = byLevel[tip.level];
      if (bucket) bucket.total++;
      if (completedSet.has(tip.id)) {
        done++;
        if (bucket) bucket.done++;
      }
    }
    const total = TIPS.length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, percent, byLevel };
  }

  function getSelectedTip() {
    return TIPS.find(t => t.id === state.selectedId) || TIPS[0];
  }

  function getCaptureSummary() {
    let ready = 0;
    for (const tip of TIPS) {
      if (state.imageStatus[tip.id] === 'loaded') ready++;
    }
    return { ready, total: TIPS.length };
  }

  function isMobileViewport() {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 859px)').matches
      : false;
  }
