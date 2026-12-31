// 실사진 자동 감지 · 번호 핀 콜아웃 · 촬영 가이드 폴백 렌더러
  function probeAllCaptures(onStatusChange) {
    if (typeof Image === 'undefined') return;
    for (const tip of TIPS) {
      state.imageStatus[tip.id] = 'checking';
      const img = new Image();
      img.onload = () => {
        state.imageStatus[tip.id] = 'loaded';
        if (typeof onStatusChange === 'function') onStatusChange(tip.id, 'loaded');
      };
      img.onerror = () => {
        state.imageStatus[tip.id] = 'missing';
        if (typeof onStatusChange === 'function') onStatusChange(tip.id, 'missing');
      };
      img.src = tip.captureFile;
    }
  }

  function renderCaptureStage(tip) {
    const imgLoaded = state.imageStatus[tip.id] === 'loaded';
    const showRealShot = imgLoaded && !state.captureGuideMode;
    const activePin = tip.hotspots.find(h => h.num === state.activeHotspot) || tip.hotspots[0];

    if (showRealShot) {
      return `
        <div class="capture-wrap">
          <div class="capture-stage">
            <img
              class="capture-img"
              src="${escapeHtml(tip.captureFile)}"
              alt="${escapeHtml(tip.title)} 실사진 캡처"
              data-action="open-lightbox"
              data-src="${escapeHtml(tip.captureFile)}"
              data-alt="${escapeHtml(tip.title)}"
              decoding="async"
            />
            ${tip.hotspots.map(h => `
              <button
                type="button"
                class="hotspot-pin ${activePin && activePin.num === h.num ? 'is-active' : ''}"
                style="left: ${h.x}%; top: ${h.y}%;"
                data-action="select-hotspot"
                data-num="${h.num}"
                aria-label="포인트 ${h.num} ${escapeHtml(h.label)}"
              >${h.num}</button>
            `).join('')}
            <button
              type="button"
              class="capture-zoom-btn"
              data-action="open-lightbox"
              data-src="${escapeHtml(tip.captureFile)}"
              data-alt="${escapeHtml(tip.title)}"
            >
              ${ICONS.zoom}
              <span>크게 보기</span>
            </button>
          </div>
          ${activePin ? `
            <div class="hotspot-caption">
              <span class="hotspot-num">${activePin.num}</span>
              <div class="hotspot-text">
                <span class="hotspot-label">${escapeHtml(activePin.label)}</span>
                <span class="hotspot-detail">${escapeHtml(activePin.detail)}</span>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="capture-wrap">
        <div class="capture-guide-card">
          <div class="capture-guide-top">
            <span class="capture-path-chip">${escapeHtml(tip.captureFile)}</span>
            <span class="capture-ratio">16:10 권장</span>
          </div>
          <div>
            <p class="capture-guide-title">${imgLoaded ? '촬영 기준 확인' : '실사진 촬영 자리'}</p>
            <p class="capture-guide-desc">${escapeHtml(tip.captureGuide)}</p>
          </div>
          <div class="capture-guide-pins">
            ${tip.hotspots.map(h => `
              <button
                type="button"
                class="guide-pin-pill ${activePin && activePin.num === h.num ? 'is-active' : ''}"
                data-action="select-hotspot"
                data-num="${h.num}"
              >${h.num}. ${escapeHtml(h.label)}</button>
            `).join('')}
          </div>
        </div>
        ${activePin ? `
          <div class="hotspot-caption">
            <span class="hotspot-num">${activePin.num}</span>
            <div class="hotspot-text">
              <span class="hotspot-label">${escapeHtml(activePin.label)}</span>
              <span class="hotspot-detail">${escapeHtml(activePin.detail)}</span>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }
