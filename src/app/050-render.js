// 인라인 SVG 아이콘 및 화면 · 모달 렌더링
  const ICONS = {
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    more: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>',
    terminal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    camera: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    chevRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    chevLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    zoom: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>'
  };

  let toastTimer = null;
  let cleanupBackdrop = null;

  function showToast(message) {
    if (typeof document === 'undefined') return;
    let el = document.getElementById('app-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'app-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 1800);
  }

  function copyTextToClipboard(text, successMsg) {
    const done = () => showToast(successMsg || '복사되었습니다');
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      return;
    }
    fallbackCopy(text, done);
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onDone();
    } catch (_) {
      showToast('복사에 실패했습니다');
    }
  }

  function renderTipListHtml() {
    const filtered = getFilteredTips();
    if (filtered.length === 0) {
      return `
        <div class="empty-state">
          <span>일치하는 노하우가 없습니다</span>
          <button type="button" class="ghost-btn" data-action="clear-filters">필터 초기화</button>
        </div>
      `;
    }

    const groups = [
      { id: 'basic', label: '기본', desc: '처음 시작 4가지' },
      { id: 'mid', label: '중급', desc: '완성도 높이기 3가지' },
      { id: 'adv', label: '고급', desc: '시스템 확장 3가지' }
    ];

    let html = '';
    for (const grp of groups) {
      const items = filtered.filter(t => t.level === grp.id);
      if (items.length === 0) continue;
      const doneInGroup = items.filter(t => state.completed.has(t.id)).length;
      html += `
        <div class="level-group-head">
          <span>${grp.label} · ${grp.desc}</span>
          <span class="level-group-meta">${doneInGroup}/${items.length}</span>
        </div>
      `;
      for (const tip of items) {
        const isDone = state.completed.has(tip.id);
        const isSelected = tip.id === state.selectedId;
        html += `
          <div class="tip-row ${isSelected ? 'is-selected' : ''}" data-action="select-tip" data-id="${tip.id}" role="button" tabindex="0">
            <button
              type="button"
              class="check-btn ${isDone ? 'is-done' : ''}"
              data-action="toggle-complete"
              data-id="${tip.id}"
              aria-label="${escapeHtml(tip.title)} 완료 체크"
              aria-pressed="${isDone ? 'true' : 'false'}"
            >${ICONS.check}</button>
            <div class="tip-row-body">
              <div class="tip-row-title">${escapeHtml(tip.step)}. ${escapeHtml(tip.title)}</div>
              <div class="tip-row-sub">${escapeHtml(tip.oneLiner)}</div>
            </div>
            <span class="tip-row-chevron">${ICONS.chevRight}</span>
          </div>
        `;
      }
    }
    return html;
  }

  function renderDetailHtml() {
    const tip = getSelectedTip();
    const isDone = state.completed.has(tip.id);
    const idx = TIPS.findIndex(t => t.id === tip.id);
    const prevTip = TIPS[idx - 1] || null;
    const nextTip = TIPS[idx + 1] || null;
    const cap = getCaptureSummary();

    return `
      <div class="detail-mobile-bar">
        <button type="button" class="back-btn" data-action="close-detail">
          ${ICONS.chevLeft}
          <span>목록</span>
        </button>
        <span class="level-pill is-${tip.level}">${tip.levelLabel} · ${tip.step}</span>
        <button
          type="button"
          class="icon-btn ${state.captureGuideMode ? 'is-active' : ''}"
          data-action="toggle-capture-guide"
          aria-label="촬영 가이드 전환"
          title="촬영 가이드 전환"
        >${ICONS.camera}</button>
      </div>

      <div class="pc-toolbar">
        <div class="pc-toolbar-left">
          <span class="level-pill is-${tip.level}">${tip.levelLabel}</span>
          <span class="step-code">${tip.step} / ${TIPS.length}</span>
        </div>
        <div class="pc-toolbar-right">
          <button type="button" class="icon-btn ${state.captureGuideMode ? 'is-active' : ''}" data-action="toggle-capture-guide">
            ${ICONS.camera}
            <span>${state.captureGuideMode ? '실사진 보기' : '촬영 가이드'}</span>
          </button>
          <button type="button" class="icon-btn" data-action="open-overlay" data-overlay="captures">
            <span>촬영표 ${cap.ready}/${cap.total}</span>
          </button>
          <button type="button" class="icon-btn" data-action="open-overlay" data-overlay="commands">
            ${ICONS.terminal}
            <span>명령어표</span>
          </button>
          <button type="button" class="icon-btn" data-action="toggle-theme" aria-label="테마 전환">
            ${state.theme === 'dark' ? ICONS.sun : ICONS.moon}
            <span>${state.theme === 'dark' ? '라이트' : '다크'}</span>
          </button>
        </div>
      </div>

      <article class="detail-content">
        <header class="detail-head">
          <div class="detail-meta-row">
            <div class="detail-meta-left">
              <span class="level-pill is-${tip.level}">${tip.levelLabel}</span>
              <span class="step-code">STEP ${tip.step}</span>
            </div>
            <span class="read-time">${escapeHtml(tip.readMin)}</span>
          </div>
          <h2 class="detail-title">${escapeHtml(tip.title)}</h2>
          <p class="detail-lead">${escapeHtml(tip.oneLiner)}</p>
        </header>

        ${renderCaptureStage(tip)}

        <section class="section-block">
          <h3 class="section-title">핵심 포인트</h3>
          <ul class="point-list">
            ${tip.points.map((pt, i) => `
              <li class="point-item">
                <span class="point-index">${i + 1}</span>
                <span>${escapeHtml(pt)}</span>
              </li>
            `).join('')}
          </ul>
        </section>

        <section class="section-block">
          <h3 class="section-title">실전 비교</h3>
          <div class="compare-stack">
            <div class="compare-row is-avoid">
              <span class="compare-tag">흔한 실수</span>
              <span class="compare-copy">${escapeHtml(tip.avoid)}</span>
            </div>
            <div class="compare-row is-prefer">
              <span class="compare-tag">추천 방법</span>
              <span class="compare-copy">${escapeHtml(tip.prefer)}</span>
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h3 class="section-title">그대로 써보는 프롬프트</h3>
            <button type="button" class="copy-btn" data-action="copy-prompt" data-id="${tip.id}">
              ${ICONS.copy}
              <span>복사하기</span>
            </button>
          </div>
          <pre class="prompt-box">${escapeHtml(tip.prompt)}</pre>
        </section>

        <footer class="detail-footer">
          <button type="button" class="primary-btn ${isDone ? 'is-done' : ''}" data-action="toggle-complete" data-id="${tip.id}">
            ${ICONS.check}
            <span>${isDone ? '실습 완료됨' : '따라해 봤어요'}</span>
          </button>
          <div class="nav-step-group">
            <button type="button" class="ghost-btn" data-action="step-tip" data-delta="-1" ${prevTip ? '' : 'disabled'}>이전</button>
            <button type="button" class="ghost-btn" data-action="step-tip" data-delta="1" ${nextTip ? '' : 'disabled'}>다음</button>
          </div>
        </footer>
      </article>
    `;
  }

  function renderOverlayHtml() {
    if (!state.activeOverlay) return '';

    if (state.activeOverlay === 'lightbox') {
      return `
        <div class="lightbox-backdrop" id="active-overlay-backdrop" role="dialog" aria-modal="true" aria-label="실사진 확대 보기">
          <img class="lightbox-img" src="${escapeHtml(state.lightboxSrc)}" alt="${escapeHtml(state.lightboxAlt)}" />
          <button type="button" class="lightbox-close" data-action="close-overlay">닫기</button>
        </div>
      `;
    }

    let title = '';
    let body = '';

    if (state.activeOverlay === 'menu') {
      const cap = getCaptureSummary();
      title = '도구 및 화면 설정';
      body = `
        <div class="menu-list">
          <button type="button" class="menu-item" data-action="open-overlay" data-overlay="commands">
            <span>명령어 빠른표</span>
            <span class="menu-item-sub">${COMMANDS.length}개</span>
          </button>
          <button type="button" class="menu-item" data-action="toggle-theme">
            <span>화면 테마</span>
            <span class="menu-item-sub">${state.theme === 'dark' ? '다크 사용 중' : '라이트 사용 중'}</span>
          </button>
          <button type="button" class="menu-item" data-action="toggle-capture-guide">
            <span>촬영 가이드 모드</span>
            <span class="menu-item-sub">${state.captureGuideMode ? '켜짐' : '꺼짐'}</span>
          </button>
          <button type="button" class="menu-item" data-action="open-overlay" data-overlay="captures">
            <span>실사진 촬영 체크리스트</span>
            <span class="menu-item-sub">${cap.ready} / ${cap.total} 준비됨</span>
          </button>
          <button type="button" class="menu-item is-danger" data-action="reset-progress">
            <span>실습 완료 기록 초기화</span>
          </button>
        </div>
      `;
    } else if (state.activeOverlay === 'commands') {
      title = '명령어 빠른표';
      body = COMMANDS.map(cmd => `
        <div class="sheet-row">
          <div class="sheet-row-main">
            <div class="sheet-row-top">
              <span class="cmd-token">${escapeHtml(cmd.token)}</span>
              <span class="level-pill is-${cmd.level}">${cmd.levelLabel}</span>
            </div>
            <div class="sheet-row-desc">${escapeHtml(cmd.desc)}</div>
          </div>
          <button type="button" class="copy-btn" data-action="copy-command" data-token="${escapeHtml(cmd.token)}">복사</button>
        </div>
      `).join('');
    } else if (state.activeOverlay === 'captures') {
      const cap = getCaptureSummary();
      title = `실사진 촬영 체크리스트 · ${cap.ready}/${cap.total}`;
      body = TIPS.map(tip => {
        const ready = state.imageStatus[tip.id] === 'loaded';
        return `
          <div class="sheet-row" data-action="jump-tip" data-id="${tip.id}" role="button" tabindex="0">
            <div class="sheet-row-main">
              <div class="sheet-row-top">
                <span class="level-pill is-${tip.level}">${tip.levelLabel}</span>
                <span class="cmd-token">${escapeHtml(tip.captureFile)}</span>
              </div>
              <div class="sheet-row-desc">${escapeHtml(tip.step)}. ${escapeHtml(tip.title)}</div>
            </div>
            <span class="status-tag ${ready ? 'is-ready' : 'is-needed'}">${ready ? '준비됨' : '촬영 필요'}</span>
          </div>
        `;
      }).join('');
    }

    return `
      <div class="modal-backdrop" id="active-overlay-backdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="modal-sheet">
          <div class="modal-head">
            <h3 class="modal-title">${escapeHtml(title)}</h3>
            <button type="button" class="icon-btn" data-action="close-overlay" aria-label="닫기">${ICONS.close}</button>
          </div>
          <div class="modal-body">${body}</div>
        </div>
      </div>
    `;
  }

  function renderApp() {
    if (typeof document === 'undefined') return;
    const root = document.getElementById('app');
    if (!root) return;

    const prog = getProgressSummary();
    const hasMenuFlag = state.theme === 'dark' || state.captureGuideMode;

    root.innerHTML = `
      <div class="app-shell">
        <header class="mobile-header">
          <h1 class="brand-title">${escapeHtml(APP_NAME)}</h1>
          <div class="header-actions">
            <button
              type="button"
              class="icon-btn ${state.mobileSearchOpen ? 'is-active' : ''}"
              data-action="toggle-mobile-search"
              aria-label="검색"
            >${ICONS.search}</button>
            <button
              type="button"
              class="icon-btn ${hasMenuFlag ? 'has-active-flag' : ''}"
              data-action="open-overlay"
              data-overlay="menu"
              aria-label="더보기 메뉴"
            >${ICONS.more}</button>
          </div>
        </header>

        ${state.mobileSearchOpen ? `
          <div class="search-strip">
            <div class="search-input-wrap">
              <span class="search-icon">${ICONS.search}</span>
              <input
                id="mobile-search-input"
                class="search-input"
                type="search"
                value="${escapeHtml(state.query)}"
                placeholder="초성 · 키워드 검색 예: ㅍㄹ, 캡처"
                autocomplete="off"
              />
              ${state.query ? `<button type="button" class="search-clear" data-action="clear-search" aria-label="검색어 지우기">${ICONS.close}</button>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="workspace-grid">
          <aside class="sidebar-pane">
            <div class="pc-sidebar-head">
              <div class="pc-brand-row">
                <h1 class="brand-title">${escapeHtml(APP_NAME)}</h1>
                <span class="progress-count">${prog.done} / ${prog.total}</span>
              </div>

              <div class="progress-strip">
                <div class="progress-top">
                  <span class="progress-label">실습 진행률</span>
                  <span class="progress-count" id="progress-count-badge">${prog.done} / ${prog.total} 완료</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" id="progress-fill-bar" style="width: ${prog.percent}%;"></div>
                </div>
                <div class="level-mini-stats" id="level-mini-stats">
                  <span>기본 ${prog.byLevel.basic.done}/${prog.byLevel.basic.total}</span>
                  <span>중급 ${prog.byLevel.mid.done}/${prog.byLevel.mid.total}</span>
                  <span>고급 ${prog.byLevel.adv.done}/${prog.byLevel.adv.total}</span>
                </div>
              </div>

              <div class="pc-search-wrap">
                <div class="search-input-wrap">
                  <span class="search-icon">${ICONS.search}</span>
                  <input
                    id="pc-search-input"
                    class="search-input"
                    type="search"
                    value="${escapeHtml(state.query)}"
                    placeholder="초성 · 키워드 검색 예: ㅍㄹ, 캡처"
                    autocomplete="off"
                  />
                  ${state.query ? `<button type="button" class="search-clear" data-action="clear-search" aria-label="검색어 지우기">${ICONS.close}</button>` : ''}
                </div>
              </div>
            </div>

            <div class="divider-band"></div>

            <nav class="chip-bar" id="level-chip-bar" aria-label="난이도 필터">
              ${LEVELS.map(lv => `
                <button
                  type="button"
                  class="filter-chip ${state.level === lv.id ? 'is-active' : ''}"
                  data-action="select-level"
                  data-level="${lv.id}"
                  aria-pressed="${state.level === lv.id ? 'true' : 'false'}"
                >${escapeHtml(lv.label)}</button>
              `).join('')}
            </nav>

            <div class="tip-list-scroll" id="tip-list-container">
              ${renderTipListHtml()}
            </div>
          </aside>

          <section class="reader-pane ${state.mobileDetailOpen ? 'is-mobile-open' : ''}" id="reader-pane">
            ${renderDetailHtml()}
          </section>
        </div>

        ${renderOverlayHtml()}
      </div>
    `;

    bindOverlayBackdrop();
    const chipBar = document.getElementById('level-chip-bar');
    if (chipBar) scrollActivePillIntoView(chipBar);
  }

  function updateListAndProgressOnly() {
    const listEl = document.getElementById('tip-list-container');
    if (listEl) listEl.innerHTML = renderTipListHtml();
  }

  function bindOverlayBackdrop() {
    if (cleanupBackdrop) {
      cleanupBackdrop();
      cleanupBackdrop = null;
    }
    const backdrop = document.getElementById('active-overlay-backdrop');
    if (backdrop) {
      cleanupBackdrop = bindBackdropClose(backdrop, () => closeOverlay());
    }
  }
