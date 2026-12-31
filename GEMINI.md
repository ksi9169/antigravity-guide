# 안티그래비티 실전 노트 — 작업 맥락 및 인수인계 노트 (GEMINI.md)

## 1. 프로젝트 개요 및 배포 환경
- **프로젝트명**: `안티그래비티 실전 노트` (`antigravity-guide`) — 실사진 캡처와 핵심 노하우로 바로 따라 하는 안티그래비티 코딩 가이드
- **배포 도메인 (Cloudflare Workers)**: `https://antigravity-guide.h1s.workers.dev`
- **GitHub 원격 저장소**: `https://github.com/ksi9169/antigravity-guide`
- **기술 스택**: 바닐라 HTML/CSS/JS (외부 런타임 의존성 0개 · 유형 A) + Cloudflare Workers 정적 에셋

## 2. 최근 완료된 작업 내역
*(최근 3건만 한 줄씩 요약, 전체 이력은 [docs/CHANGELOG.md](docs/CHANGELOG.md) 참조)*
- `v0.1.0` (2026-12-31): 기본(4)·중급(3)·고급(3) 3단계 핵심 노하우 10선, 실사진 자동 감지·촬영 가이드 폴백(`captures/`), 번호 핀 콜아웃·라이트박스, 흔한 실수 vs 추천 방법 대비, 원클릭 프롬프트 복사, 명령어 빠른표(8종), 한글 초성 검색, 에디토리얼 라이트 기본 + 다크 모드 전환 MVP 완성 (`doctor` 6/6 · 단위 테스트 16/16 PASS).

## 3. 핵심 설계 철학 및 결정 맥락
- **길지 않고 실사진 중심**: 카드당 1분 컷 구성(실사진 + 번호 핀 → 핵심 3줄 → 흔한 실수 vs 추천 방법 1줄 대비 → 복사 프롬프트).
- **무코드 실사진 교체 구조**: `captures/01-workspace-sandbox.png` ~ `10-handoff-deploy.png`를 `captures/` 폴더에 넣으면 코드 수정 없이 자동으로 실사진 + 확대 라이트박스 모드로 전환된다. 아직 찍지 않은 항목은 깨진 이미지 없이 촬영 가이드 카드로 표시되며, `captures/README.md`는 `.assetsignore`의 `*.md` 규칙으로 배포 시 자동 제외된다.
- **UI·UX 원칙**: 시안 A(에디토리얼 라이트) 기본 + 다크 모드 전환(`localStorage` 저장 및 `<head>` FOUC 방지). 모바일 `360px` 풀블리드 플랫 리스트 + `8px` 구분띠 + `1px` 구분선 + 상세 시트(`BackNav` 뒤로가기 연동), PC `860px+` 2단 마스터-디테일. 무괄호 UI 레이블·자기소개 배지 금지·한글 IME 보존 검색(`#tip-list-container` 부분 갱신).

## 4. 다음 이어서 할 작업 (Next Steps)
- `captures/README.md` 체크리스트에 따라 안티그래비티 실제 화면 10장(`captures/01-*.png` ~ `10-*.png`) 촬영 후 배치
- 각 실사진 배치 후 번호 핀 좌표(`src/app/020-guide-data.js`의 `hotspots[].x/y`)를 실제 사진 위치에 맞게 미세 조정
- 모바일(`360px`) 및 PC 실브라우저에서 실사진·라이트박스·다크 모드 눈으로 최종 확인
- **다음 작업**: `captures/README.md`에 맞춰 실사진 10장(`captures/01-*.png` ~ `10-*.png`) 촬영·배치 후 `npx wrangler deploy` 및 `git push`로 반영

## 5. 코드 지도 및 작업 규칙
- **코드 지도**: `npm run codemap`으로 자동 생성되는 [docs/CODEMAP.md](docs/CODEMAP.md) 참조.
- **분할 소스 수정 원칙**: `app.js`·`styles.css`는 생성 파일이다. **수정은 `src/app/*.js`·`src/styles/*.css`에서만** 하고, 수정 후 `npm run build` → `npm test`를 실행한다.
- **신규 조각 추가**: `NNN-kebab-name.js` 형식으로 번호 사이에 끼워 넣는다. CSS 조각의 **순서 변경 및 조각 간 규칙 이동은 금지**하며, 새 스타일은 마지막 번호 뒤에 추가한다.
- **릴리스 버전 갱신**: `npm run version:bump -- --patch`로 `package.json` + `index.html ?v=`를 일괄 갱신한다.
- **디버깅·탐색**: 에러 줄 번호 역추적은 `npm run locate -- app.js:<줄>:<열>`, 함수 검색은 `npm run find -- <키워드>`.
- **새 PC 커밋 가드 활성화**: `npm run hooks:install`.
