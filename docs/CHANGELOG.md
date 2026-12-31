# 변경 이력 (CHANGELOG)

## `v0.1.0` (2026-12-31)
- **초기 MVP 구현 (`antigravity-guide`)**: `vibe-starter-kit` 유형 A(바닐라 무의존 정적 웹앱) 기반 스캐폴딩 및 핵심 기능 일괄 구현.
- **기본(4)·중급(3)·고급(3) 3단계 핵심 노하우 10선 (`src/app/020-guide-data.js`)**: 사용자 실전 워크플로우(`Plan-First`·클릭형 UI 시안·규칙/스킬/학습·`doctor`/브라우저 검증·`GEMINI.md` 멀티 PC 인수인계)와 공식 안티그래비티 베스트 프랙티스 통합. 각 카드당 핵심 3줄·흔한 실수 vs 추천 방법 1줄 대비·복사 프롬프트 제공.
- **실사진 자동 감지 및 촬영 가이드 폴백 (`src/app/040-capture-stage.js`, `captures/README.md`)**: `captures/01-*.png` ~ `10-*.png` 배치 시 자동 실사진 + 번호 핀 콜아웃 + 확대 라이트박스 활성화, 미배치 시 깨진 이미지 없이 촬영 가이드 카드로 표시.
- **인터랙션 및 UX (`src/app/030-state.js`, `050-render.js`, `990-boot.js`)**: 시안 A 에디토리얼 라이트 기본 + 다크 모드 전환(`localStorage` 및 FOUC 방지), 한글 초성 즉시 검색(IME 조합 보존), `전체/기본/중급/고급` 칩 필터, 실습 완료 체크 및 단계별 진행률, 명령어 빠른표(8종) 및 실사진 촬영 체크리스트 시트, `BackNav` 뒤로가기 및 `bindBackdropClose` 연동.
- **품질 및 테스트 (`tests/guide.test.mjs`)**: 데이터 규격·무괄호 UI 레이블·초성 검색·진행률·테마 전환 단위 테스트 5건 추가(전체 16/16 PASS, `doctor` 6/6 OK).
