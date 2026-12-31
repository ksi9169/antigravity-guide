# 코드 위치 지도 (CODEMAP)

> `npm run codemap`으로 자동 생성됩니다. 상세 함수 줄 번호는 `npm run find -- <키워드>`로 조회하세요.

## JavaScript 모듈

| 파일 | 줄 수 | 역할 | 주요 함수 |
|---|---:|---|---|
| `src/app/000-header.js` | 8L | IIFE 시작·상수·상태 선언 | - |
| `src/app/010-utils.js` | 191L | 공용 보안 마스킹(maskPersonalInfo) 및 지수 백오프 재시도(fetchWithRetry) | `maskPersonalInfo`, `fetchWithRetry`, `extractChoseong`, `matchesSearchQuery`, `formatDateYMD`, `getTodayKST`, `createExpandedStore`, `persist` 외 2개 |
| `src/app/015-modal-nav.js` | 174L | 시스템 뒤로가기(BackNav) 및 모달 드래그 오닫힘 방지(bindBackdropClose) | `safePushState`, `safeHistoryBack`, `armExitGuardOnce`, `handleBack`, `onPopState`, `ensureListening`, `pushEntry`, `popEntry` 외 6개 |
| `src/app/020-guide-data.js` | 251L | 기본 · 중급 · 고급 3단계 핵심 노하우 10선 및 명령어 빠른표 데이터 | - |
| `src/app/030-state.js` | 151L | 상태 관리 · 영속 저장 · 필터 및 진행률 계산 | `escapeHtml`, `loadPersistedState`, `saveCompletedState`, `applyTheme`, `toggleTheme`, `toggleCompleted`, `resetCompleted`, `getFilteredTips` 외 4개 |
| `src/app/040-capture-stage.js` | 104L | 실사진 자동 감지 · 번호 핀 콜아웃 · 촬영 가이드 폴백 렌더러 | `probeAllCaptures`, `renderCaptureStage` |
| `src/app/050-render.js` | 452L | 인라인 SVG 아이콘 및 화면 · 모달 렌더링 | `showToast`, `copyTextToClipboard`, `done`, `fallbackCopy`, `renderTipListHtml`, `renderDetailHtml`, `renderOverlayHtml`, `renderApp` 외 2개 |
| `src/app/990-boot.js` | 245L | 이벤트 위임 · 뒤로가기 연동 · 앱 부팅 | `openMobileDetail`, `closeMobileDetail`, `openOverlay`, `closeOverlay`, `handleAction`, `bindGlobalEvents`, `boot` |
## CSS 모듈 (캐스케이드 순서)

| 파일 | 줄 수 | 역할 |
|---|---:|---|
| `src/styles/000-base.css` | 51L | 기본 레이아웃·폰트·색상 토큰 |
| `src/styles/010-theme.css` | 100L | 시안 A 에디토리얼 라이트 기본 토큰 + 시안 B 스튜디오 다크 토큰 |
| `src/styles/020-layout.css` | 389L | 모바일 360px 우선 풀블리드 + PC 2단 마스터-디테일 레이아웃 |
| `src/styles/030-components.css` | 842L | 리스트·상세 리더·실사진 무대·모달 컴포넌트 |
