// 이벤트 위임 · 뒤로가기 연동 · 앱 부팅
  function openMobileDetail() {
    if (!isMobileViewport()) return;
    if (!state.mobileDetailOpen) {
      state.mobileDetailOpen = true;
      BackNav.pushView('tip-detail', () => {
        state.mobileDetailOpen = false;
        renderApp();
      });
    }
  }

  function closeMobileDetail(fromBack) {
    if (!state.mobileDetailOpen) return;
    state.mobileDetailOpen = false;
    if (!fromBack) BackNav.popView('tip-detail');
    renderApp();
  }

  function openOverlay(name) {
    const wasOpen = Boolean(state.activeOverlay);
    state.activeOverlay = name;
    if (!wasOpen) {
      BackNav.pushOverlay('modal', () => {
        state.activeOverlay = null;
        renderApp();
      });
    }
    renderApp();
  }

  function closeOverlay(fromBack) {
    if (!state.activeOverlay) return;
    state.activeOverlay = null;
    if (!fromBack) BackNav.popOverlay('modal');
    renderApp();
  }

  function handleAction(actionEl, ev) {
    const action = actionEl.dataset.action;
    if (!action) return;

    if (action === 'toggle-mobile-search') {
      state.mobileSearchOpen = !state.mobileSearchOpen;
      if (!state.mobileSearchOpen && state.query) state.query = '';
      renderApp();
      if (state.mobileSearchOpen) {
        const input = document.getElementById('mobile-search-input');
        if (input) input.focus();
      }
      return;
    }

    if (action === 'clear-search') {
      state.query = '';
      renderApp();
      return;
    }

    if (action === 'clear-filters') {
      state.level = 'all';
      state.query = '';
      renderApp();
      return;
    }

    if (action === 'select-level') {
      state.level = actionEl.dataset.level || 'all';
      const list = getFilteredTips();
      if (list.length > 0 && !list.some(t => t.id === state.selectedId)) {
        state.selectedId = list[0].id;
        state.activeHotspot = 1;
      }
      renderApp();
      return;
    }

    if (action === 'toggle-complete') {
      if (ev) ev.stopPropagation();
      const id = actionEl.dataset.id;
      const added = toggleCompleted(id);
      showToast(added ? '실습 완료로 기록되었습니다' : '완료 체크를 해제했습니다');
      renderApp();
      return;
    }

    if (action === 'select-tip') {
      const id = actionEl.dataset.id;
      if (!id) return;
      state.selectedId = id;
      state.activeHotspot = 1;
      openMobileDetail();
      renderApp();
      const pane = document.getElementById('reader-pane');
      if (pane) pane.scrollTop = 0;
      return;
    }

    if (action === 'jump-tip') {
      const id = actionEl.dataset.id;
      if (!id) return;
      state.selectedId = id;
      state.activeHotspot = 1;
      state.activeOverlay = null;
      BackNav.popOverlay('modal');
      openMobileDetail();
      renderApp();
      const pane = document.getElementById('reader-pane');
      if (pane) pane.scrollTop = 0;
      return;
    }

    if (action === 'close-detail') {
      closeMobileDetail(false);
      return;
    }

    if (action === 'step-tip') {
      const delta = Number(actionEl.dataset.delta || 0);
      const idx = TIPS.findIndex(t => t.id === state.selectedId);
      const next = TIPS[idx + delta];
      if (!next) return;
      state.selectedId = next.id;
      state.activeHotspot = 1;
      renderApp();
      const pane = document.getElementById('reader-pane');
      if (pane) pane.scrollTop = 0;
      return;
    }

    if (action === 'select-hotspot') {
      state.activeHotspot = Number(actionEl.dataset.num || 1);
      renderApp();
      return;
    }

    if (action === 'copy-prompt') {
      const tip = TIPS.find(t => t.id === actionEl.dataset.id);
      if (tip) copyTextToClipboard(tip.prompt, '프롬프트가 복사되었습니다');
      return;
    }

    if (action === 'copy-command') {
      const token = actionEl.dataset.token || '';
      if (token) copyTextToClipboard(token, `${token} 복사됨`);
      return;
    }

    if (action === 'toggle-theme') {
      toggleTheme();
      showToast(state.theme === 'dark' ? '다크 모드로 전환했습니다' : '라이트 모드로 전환했습니다');
      renderApp();
      return;
    }

    if (action === 'toggle-capture-guide') {
      state.captureGuideMode = !state.captureGuideMode;
      showToast(state.captureGuideMode ? '촬영 가이드 모드를 켰습니다' : '실사진 우선 보기로 전환했습니다');
      renderApp();
      return;
    }

    if (action === 'open-overlay') {
      const target = actionEl.dataset.overlay;
      if (target) openOverlay(target);
      return;
    }

    if (action === 'close-overlay') {
      closeOverlay(false);
      return;
    }

    if (action === 'open-lightbox') {
      state.lightboxSrc = actionEl.dataset.src || '';
      state.lightboxAlt = actionEl.dataset.alt || '';
      if (state.lightboxSrc) openOverlay('lightbox');
      return;
    }

    if (action === 'reset-progress') {
      resetCompleted();
      closeOverlay(false);
      showToast('실습 기록을 초기화했습니다');
    }
  }

  function bindGlobalEvents() {
    if (typeof document === 'undefined') return;
    const root = document.getElementById('app');
    if (!root) return;

    root.addEventListener('click', ev => {
      const target = ev.target && ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (target) handleAction(target, ev);
    });

    root.addEventListener('keydown', ev => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const target = ev.target && ev.target.closest ? ev.target.closest('[role="button"][data-action]') : null;
      if (!target || target.tagName === 'BUTTON') return;
      ev.preventDefault();
      handleAction(target, ev);
    });

    root.addEventListener('input', ev => {
      const el = ev.target;
      if (!el || (el.id !== 'mobile-search-input' && el.id !== 'pc-search-input')) return;
      state.query = el.value;
      updateListAndProgressOnly();
    });

    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && state.activeOverlay) {
        ev.preventDefault();
        closeOverlay(false);
      }
    });
  }

  function boot() {
    if (state.initialized) return;
    state.initialized = true;
    loadPersistedState();
    applyTheme(state.theme);
    bindGlobalEvents();
    BackNav.enableExitGuard({
      onPrompt: () => showToast('한 번 더 누르면 종료합니다')
    });
    renderApp();
    probeAllCaptures(() => {
      const activeId = document.activeElement ? document.activeElement.id : '';
      if (activeId === 'mobile-search-input' || activeId === 'pc-search-input') return;
      renderApp();
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
