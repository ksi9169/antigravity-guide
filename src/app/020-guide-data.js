// 기본 · 중급 · 고급 3단계 핵심 노하우 10선 및 명령어 빠른표 데이터
  const LEVELS = [
    { id: 'all', label: '전체', desc: '기본부터 고급까지 한눈에 보기' },
    { id: 'basic', label: '기본', desc: '오늘 처음 켜서 바로 따라 하는 4가지' },
    { id: 'mid', label: '중급', desc: '삽질을 줄이고 완성도를 높이는 3가지' },
    { id: 'adv', label: '고급', desc: '나만의 시스템과 자동화로 확장하는 3가지' }
  ];

  const TIPS = [
    {
      id: '01-workspace-sandbox',
      step: '01',
      level: 'basic',
      levelLabel: '기본',
      title: '작업 폴더부터 열고 안전 권한 맞추기',
      oneLiner: '폴더와 샌드박스를 먼저 고정해야 파일이 엉뚱한 곳에 안 생깁니다.',
      readMin: '1분',
      captureFile: 'captures/01-workspace-sandbox.png',
      captureGuide: '좌측 Projects에서 작업 폴더가 선택된 화면과 Settings의 Terminal Sandbox · 계획 승인 항목이 보이게 캡처하세요.',
      points: [
        '대화를 시작하기 전에 좌측 Projects에서 작업할 폴더 하나만 정확히 엽니다.',
        'Settings에서 Terminal Sandbox와 계획 검토 승인 옵션을 켜 두면 실수 실행을 막아줍니다.',
        '한 대화 창에서는 하나의 프로젝트만 다뤄야 맥락이 섞이지 않습니다.'
      ],
      avoid: '폴더를 열지 않은 채 바로 파일 생성을 시켜 바탕화면이나 상위 폴더가 어지러워짐',
      prefer: '항상 작업 폴더를 먼저 열고 구조 파악 1줄 요청으로 대화를 시작함',
      prompt: '현재 열린 폴더 구조를 먼저 훑어보고, 주요 파일 역할을 3줄로 정리해 줘.',
      hotspots: [
        { num: 1, x: 16, y: 28, label: '작업 폴더 선택', detail: '대화 전 Projects 영역에서 대상 폴더를 먼저 고정합니다.' },
        { num: 2, x: 74, y: 54, label: '샌드박스와 승인 설정', detail: '안전 실행과 계획 검토 승인을 켜 두면 안심하고 맡길 수 있습니다.' }
      ]
    },
    {
      id: '02-plan-command',
      step: '02',
      level: 'basic',
      levelLabel: '기본',
      title: '바로 짜지 말고 /plan 먼저 붙이기',
      oneLiner: '코드 작성 전 1분 계획 확인이 30분 삽질을 막아줍니다.',
      readMin: '1분',
      captureFile: 'captures/02-plan-command.png',
      captureGuide: '채팅 입력창에 /plan을 입력한 모습과 우측 패널에 열린 구현 계획서 승인 버튼을 함께 캡처하세요.',
      points: [
        '새 화면이나 큰 수정 요청 끝에 /plan을 붙이면 파일을 건드리기 전에 계획서부터 받습니다.',
        '계획서에서 원하지 않는 방향을 미리 빼면 나중에 크게 되돌릴 일이 사라집니다.',
        '내용이 마음에 들 때만 승인 버튼을 눌러 코딩으로 넘깁니다.'
      ],
      avoid: '긴 요구사항을 한 번에 던지고 바로 코드를 덮어쓰게 둬서 원치 않는 파일까지 바뀜',
      prefer: '요청 끝에 /plan을 붙여 바뀔 파일과 화면 설계를 먼저 합의하고 실행함',
      prompt: '할 일 목록에 마감일 필터를 추가하려고 해. 기존 스타일을 유지하면서 어떻게 고칠지 먼저 설계해 줘. /plan',
      hotspots: [
        { num: 1, x: 34, y: 78, label: '슬래시 명령 /plan', detail: '입력창에 /를 치면 내장 워크플로우가 바로 뜹니다.' },
        { num: 2, x: 78, y: 38, label: '구현 계획서 승인', detail: '바뀔 범위를 눈으로 확인한 뒤 승인해야 안전합니다.' }
      ]
    },
    {
      id: '03-mention-capture',
      step: '03',
      level: 'basic',
      levelLabel: '기본',
      title: '긴 설명 대신 @멘션과 캡처 붙여넣기',
      oneLiner: '말로 열 줄 푸는 것보다 파일 지정과 캡처 한 장이 훨씬 정확합니다.',
      readMin: '1분',
      captureFile: 'captures/03-mention-capture.png',
      captureGuide: '입력창에 @파일명 칩과 클립보드로 붙여넣은 화면 캡처 썸네일이 같이 보이는 상태를 캡처하세요.',
      points: [
        '입력창에 @를 쳐서 고칠 파일을 직접 짚으면 엉뚱한 파일을 건드리지 않습니다.',
        '화면 깨짐이나 참고 디자인은 글로 설명하지 말고 캡처해 바로 붙여넣습니다.',
        '바꿀 위치에 빨간 표시 하나만 그려 올리면 의도가 즉시 전달됩니다.'
      ],
      avoid: '오른쪽 위 파란 버튼 옆 글자가 좀 이상해요처럼 위치와 파일을 말로만 설명함',
      prefer: '@파일명을 짚고 화면 캡처를 Cmd+V 또는 Ctrl+V로 바로 첨부해 요청함',
      prompt: '@styles.css 첨부한 캡처처럼 모바일에서 상단 버튼이 두 줄로 깨져. 한 줄로 깔끔하게 정리해 줘.',
      hotspots: [
        { num: 1, x: 28, y: 66, label: '화면 캡처 첨부', detail: '스크린샷을 복사해 입력창에 바로 붙여넣으면 시각 맥락이 전달됩니다.' },
        { num: 2, x: 54, y: 78, label: '@파일 멘션', detail: '정확한 대상 파일을 지정해 탐색 시간과 수정 오차를 줄입니다.' }
      ]
    },
    {
      id: '04-error-paste',
      step: '04',
      level: 'basic',
      levelLabel: '기본',
      title: '에러는 해석 말고 원문 그대로 던지기',
      oneLiner: '추측해서 요약하는 것보다 터미널 빨간 줄 복사가 훨씬 빠릅니다.',
      readMin: '1분',
      captureFile: 'captures/04-error-paste.png',
      captureGuide: '터미널이나 브라우저 콘솔의 빨간 에러 원문을 붙여넣은 메시지와 수정 Diff 화면을 캡처하세요.',
      points: [
        '저장 안 돼요 대신 콘솔이나 터미널의 에러 원문 전체를 그대로 복사해 붙입니다.',
        '어떤 버튼을 눌렀을 때 발생했는지 직전 행동 한 줄만 덧붙이면 충분합니다.',
        '같은 오류가 두 번 반복되면 바로 고치지 말고 원인 1줄 설명부터 먼저 받습니다.'
      ],
      avoid: '에러 메시지를 자기 말로 요약하거나 안 된다고만 보내서 추측 수정을 반복함',
      prefer: '에러 원문과 직전 클릭 행동 1줄을 함께 보내 원인을 한 번에 짚어냄',
      prompt: '저장 버튼을 누르면 아래 에러가 나. 원인을 한 줄로 먼저 설명하고 바로 고쳐 줘.\n[여기에 에러 원문 붙여넣기]',
      hotspots: [
        { num: 1, x: 38, y: 34, label: '에러 로그 원문', detail: '파일 이름과 줄 번호가 들어간 원문이 가장 정확한 단서입니다.' },
        { num: 2, x: 76, y: 64, label: '수정 Diff 확인', detail: '바뀐 줄만 한눈에 비교하고 문제가 없는지 검토합니다.' }
      ]
    },
    {
      id: '05-grill-constraints',
      step: '05',
      level: 'mid',
      levelLabel: '중급',
      title: '/grill-me로 정리하고 안 할 것 못 박기',
      oneLiner: '할 일만큼 하지 말아야 할 제약을 한 줄 적어야 과잉 설계가 멈춥니다.',
      readMin: '1분',
      captureFile: 'captures/05-grill-constraints.png',
      captureGuide: '/grill-me로 질문 하나씩 주고받는 화면이나 제약 조건 한 줄을 명시한 프롬프트 화면을 캡처하세요.',
      points: [
        '아이디어가 흐릴 땐 /grill-me를 쳐서 AI가 한 번에 하나씩 질문하며 빈틈을 채우게 합니다.',
        '외부 라이브러리 설치 금지, 로그인 미포함처럼 안 할 것을 꼭 한 줄 못 박습니다.',
        '제약이 분명할수록 군더더기 없는 가볍고 빠른 코드가 나옵니다.'
      ],
      avoid: '멋지게 알아서 만들어 줘라고만 요청해 무거운 패키지와 불필요한 기능이 잔뜩 붙음',
      prefer: '/grill-me로 범위를 좁히고 안 넣을 기능과 기술 제약을 먼저 선언함',
      prompt: '우리 팀 출석 체크 웹앱을 만들려고 해. 로그인과 DB는 빼고 가볍게 갈 거야. 놓친 결정사항을 질문해 줘. /grill-me',
      hotspots: [
        { num: 1, x: 32, y: 42, label: '인터뷰 질문 카드', detail: '중요한 설계 결정을 하나씩 짚어 누락을 미리 막아줍니다.' },
        { num: 2, x: 64, y: 76, label: '제약 조건 명시', detail: '안 할 것을 한 줄로 적으면 불필요한 복잡도가 사라집니다.' }
      ]
    },
    {
      id: '06-ui-mockup',
      step: '06',
      level: 'mid',
      levelLabel: '중급',
      title: '코딩 전에 클릭형 UI 시안부터 눈으로 고르기',
      oneLiner: '프로젝트를 만들기 전에 HTML 시안 2종을 먼저 눌러보면 디자인 재작업이 사라집니다.',
      readMin: '1분',
      captureFile: 'captures/06-ui-mockup.png',
      captureGuide: '우측 아티팩트 패널에 라이트 · 다크와 모바일 360px · PC 전환이 되는 UI 시안이 열린 화면을 캡처하세요.',
      points: [
        '새 앱이나 큰 화면 개편 전에는 클릭해 볼 수 있는 단일 HTML 시안 2종을 먼저 요청합니다.',
        '모바일 360px 폭과 PC 폭을 직접 눌러 보며 여백과 정보 순서를 먼저 확정합니다.',
        '눈으로 고른 뒤 실제 코딩에 들어가면 디자인 때문에 뒤집는 일이 거의 없습니다.'
      ],
      avoid: '말로만 깔끔하게 해 달라고 했다가 완성 후 분위기가 달라 전체 화면을 다시 뜯어고침',
      prefer: '실제 코드 작성 전에 2가지 무드의 클릭형 UI 시안을 비교 선택하고 진행함',
      prompt: '코드를 바로 짜지 말고, 라이트와 다크 2가지 무드에 모바일 360px 전환이 되는 클릭형 HTML UI 시안부터 먼저 보여줘.',
      hotspots: [
        { num: 1, x: 64, y: 20, label: '무드 · 폭 전환 바', detail: '라이트와 다크, 모바일 360px과 PC 화면을 한 자리에서 비교합니다.' },
        { num: 2, x: 68, y: 58, label: '클릭형 미리보기', detail: '탭과 모달을 직접 눌러 본 뒤 확정하고 본 구현으로 넘어갑니다.' }
      ]
    },
    {
      id: '07-compact-esc',
      step: '07',
      level: 'mid',
      levelLabel: '중급',
      title: '꼬이면 즉시 Esc, 길어지면 /compact와 새 대화',
      oneLiner: '대화가 길어질수록 맥락이 흐려집니다. 멈출 타이밍과 갈아탈 타이밍이 실력입니다.',
      readMin: '1분',
      captureFile: 'captures/07-compact-esc.png',
      captureGuide: '긴 대화에서 /compact를 입력한 화면과 좌측 상단 새 대화 버튼을 함께 캡처하세요.',
      points: [
        '에이전트가 엉뚱한 파일을 고치기 시작하면 끝까지 기다리지 말고 즉시 Esc로 멈춥니다.',
        '같은 작업을 이어가는데 대화가 길어졌다면 /compact로 핵심 맥락만 남기고 정리합니다.',
        '기능 하나가 마무리되어 커밋했다면 완전히 새 대화를 여는 편이 가장 빠르고 정확합니다.'
      ],
      avoid: '틀어진 방향으로 끝까지 돌게 두거나 대화 하나에 수십 개 기능을 계속 누적함',
      prefer: '어긋나면 즉시 Esc로 교정하고, 기능 단위마다 /compact 또는 새 대화로 리셋함',
      prompt: '/compact 지금까지 확정한 화면 구조와 남은 할 일만 간결하게 남기고 대화를 정리해 줘.',
      hotspots: [
        { num: 1, x: 16, y: 18, label: '새 대화 시작', detail: '주제가 바뀌거나 기능 커밋이 끝나면 새 창으로 깔끔하게 넘어갑니다.' },
        { num: 2, x: 56, y: 76, label: '/compact 압축', detail: '같은 흐름을 이어갈 때 불필요한 로그를 비워 정확도를 되살립니다.' }
      ]
    },
    {
      id: '08-rules-skills-learn',
      step: '08',
      level: 'adv',
      levelLabel: '고급',
      title: '반복 지시는 규칙 · 스킬 · /learn으로 영구 저장',
      oneLiner: '두 번 이상 반복해서 잔소리한 기준은 규칙과 스킬로 저장해 두면 다음부터 알아서 지킵니다.',
      readMin: '1분',
      captureFile: 'captures/08-rules-skills-learn.png',
      captureGuide: '좌측 Skills & Customizations 목록과 방금 고친 습관을 저장하는 /learn 입력 화면을 캡처하세요.',
      points: [
        '괄호 레이블 금지, API 키 은닉, 모바일 우선 같은 내 기준을 프로젝트 규칙 문서에 고정합니다.',
        '새 앱 만들기나 검수처럼 여러 단계가 정해진 일은 스킬로 묶어 한 번에 호출합니다.',
        '어렵게 해결한 문제나 교정한 습관은 대화 끝에 /learn 한 줄로 자동 반영합니다.'
      ],
      avoid: '새 프로젝트를 열 때마다 매번 똑같은 디자인 · 보안 · 코딩 조건을 다시 타이핑함',
      prefer: '규칙과 스킬에 기준을 저장하고 /learn으로 시행착오를 자산으로 누적함',
      prompt: '방금 수정한 모바일 여백 규칙과 검증 순서를 다음 작업에도 자동 적용되도록 정리해 줘. /learn',
      hotspots: [
        { num: 1, x: 16, y: 44, label: 'Skills · Rules 메뉴', detail: '전역과 프로젝트 단위의 규칙 · 스킬을 한곳에서 관리합니다.' },
        { num: 2, x: 58, y: 76, label: '/learn 자동 축적', detail: '방금 교정한 노하우를 영구 지침으로 바로 옮겨 담습니다.' }
      ]
    },
    {
      id: '09-verify-browser',
      step: '09',
      level: 'adv',
      levelLabel: '고급',
      title: '/browser 360px 화면 점검과 자동 검증 루프',
      oneLiner: '다 됐다는 말만 믿지 말고 빌드 · 보안 점검 · 실브라우저 확인까지 에이전트에게 맡깁니다.',
      readMin: '1분',
      captureFile: 'captures/09-verify-browser.png',
      captureGuide: '브라우저에서 모바일 360px 화면을 확인하는 모습과 doctor · 테스트 통과 터미널 출력을 함께 캡처하세요.',
      points: [
        '수정 직후 빌드와 자동 테스트, 시크릿 노출 점검을 한 번에 돌리게 시킵니다.',
        '/browser로 실제 로컬 화면을 열어 모바일 360px 가로 넘침과 버튼 동작을 확인합니다.',
        '콘솔 에러나 레이아웃 깨짐이 잡히면 즉시 고치고 다시 통과 증거를 확인합니다.'
      ],
      avoid: '완료했습니다 답변만 보고 바로 배포했다가 모바일 화면 깨짐이나 콘솔 오류를 뒤늦게 발견함',
      prefer: '빌드 · doctor · 테스트와 /browser 실화면 점검을 한 세트로 끝까지 통과시킴',
      prompt: '빌드와 테스트를 실행하고, 로컬 서버를 띄워 모바일 360px 화면과 콘솔 오류가 없는지 직접 확인해 줘. /browser',
      hotspots: [
        { num: 1, x: 34, y: 46, label: '360px 실화면 점검', detail: '가로 스크롤과 버튼 줄바꿈, 모달 닫힘을 실제 브라우저로 확인합니다.' },
        { num: 2, x: 76, y: 68, label: '자동 점검 통과 로그', detail: '빌드 · 테스트 · 보안 스캔이 모두 0 오류인지 근거로 남깁니다.' }
      ]
    },
    {
      id: '10-handoff-deploy',
      step: '10',
      level: 'adv',
      levelLabel: '고급',
      title: 'GEMINI.md 인수인계와 한 줄 커밋 · 배포',
      oneLiner: '작업 끝 1분 정리로 집과 학교 어느 PC에서 열어도 이어서 해줘 한 마디가 통합니다.',
      readMin: '1분',
      captureFile: 'captures/10-handoff-deploy.png',
      captureGuide: '프로젝트 루트 GEMINI.md의 최근 작업 · 다음 할 일 섹션과 Git 커밋 · 배포 완료 로그를 함께 캡처하세요.',
      points: [
        '작업이 끝나면 GEMINI.md에 최근 완료 3건, 핵심 설계 이유, 다음 할 일을 짧게 갱신합니다.',
        '잘 동작하는 순간마다 작은 단위로 Git 커밋을 남겨 언제든 안전하게 되돌리게 합니다.',
        'GitHub 푸시와 Cloudflare 배포까지 마지막 한 줄 요청으로 깔끔하게 마무리합니다.'
      ],
      avoid: '다른 컴퓨터에서 새 대화를 열 때마다 프로젝트 구조와 진행 상황을 처음부터 다시 설명함',
      prefer: 'GEMINI.md 인수인계 노트를 상시 갱신하고 커밋 · 배포까지 한 흐름으로 마감함',
      prompt: '오늘 작업한 내용과 다음 할 일을 GEMINI.md에 최신화하고, 변경사항을 검토한 뒤 커밋까지 진행해 줘.',
      hotspots: [
        { num: 1, x: 34, y: 38, label: 'GEMINI.md 인수인계', detail: '어느 PC에서 이어서 해줘라고 말해도 같은 맥락으로 바로 착수합니다.' },
        { num: 2, x: 74, y: 72, label: '커밋 · 배포 안전망', detail: '검증된 상태를 커밋해 두면 다음 실험이 훨씬 과감하고 안전해집니다.' }
      ]
    }
  ];

  const COMMANDS = [
    { token: '/plan', level: 'basic', levelLabel: '기본', desc: '코드를 고치기 전에 구현 계획서부터 작성해 승인받기' },
    { token: '@파일명', level: 'basic', levelLabel: '기본', desc: '수정할 파일이나 폴더를 정확히 짚어 맥락으로 첨부' },
    { token: '/grill-me', level: 'mid', levelLabel: '중급', desc: '애매한 아이디어를 질문 하나로씩 다듬어 요구사항 확정' },
    { token: '/compact', level: 'mid', levelLabel: '중급', desc: '길어진 대화의 핵심만 남기고 압축해 응답 속도 · 정확도 회복' },
    { token: 'Esc', level: 'mid', levelLabel: '중급', desc: '에이전트가 틀어진 방향으로 갈 때 즉시 중단하고 한 줄 교정' },
    { token: '/goal', level: 'adv', levelLabel: '고급', desc: '복잡한 다단계 목표를 끝까지 검증하며 자율 완주' },
    { token: '/browser', level: 'adv', levelLabel: '고급', desc: '브라우저 에이전트를 띄워 화면 레이아웃과 클릭 동작을 직접 검증' },
    { token: '/learn', level: 'adv', levelLabel: '고급', desc: '방금 해결한 수정 패턴이나 내 기준을 규칙 · 스킬로 영구 저장' }
  ];
