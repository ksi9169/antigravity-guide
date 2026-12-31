import test from 'node:test';
import assert from 'node:assert/strict';
import { loadAppHooks } from './helpers/app-sandbox.mjs';

const HOOK_NAMES = [
  'LEVELS',
  'TIPS',
  'COMMANDS',
  'state',
  'getFilteredTips',
  'getProgressSummary',
  'toggleCompleted',
  'resetCompleted',
  'applyTheme',
  'toggleTheme',
  'escapeHtml'
];

test('기본 4 · 중급 3 · 고급 3 총 10개 노하우와 캡처 파일 규격을 유지한다', () => {
  const { hooks } = loadAppHooks(HOOK_NAMES);
  assert.equal(hooks.TIPS.length, 10);

  const counts = { basic: 0, mid: 0, adv: 0 };
  const ids = new Set();
  const files = new Set();

  for (const tip of hooks.TIPS) {
    counts[tip.level]++;
    assert.ok(!ids.has(tip.id), `중복 id: ${tip.id}`);
    ids.add(tip.id);

    assert.match(tip.captureFile, /^captures\/\d{2}-[a-z0-9-]+\.png$/);
    assert.ok(!files.has(tip.captureFile), `중복 파일 경로: ${tip.captureFile}`);
    files.add(tip.captureFile);

    assert.equal(tip.points.length, 3, `${tip.id} 핵심 포인트는 3줄이어야 함`);
    assert.ok(tip.avoid.length > 5);
    assert.ok(tip.prefer.length > 5);
    assert.ok(tip.prompt.length > 5);
    assert.ok(tip.hotspots.length >= 2);
  }

  assert.deepEqual(counts, { basic: 4, mid: 3, adv: 3 });
  assert.equal(hooks.COMMANDS.length, 8);
});

test('UI 레이블과 제목에 설명용 괄호를 사용하지 않는다', () => {
  const { hooks } = loadAppHooks(HOOK_NAMES);
  for (const lv of hooks.LEVELS) {
    assert.doesNotMatch(lv.label, /[()]/);
  }
  for (const tip of hooks.TIPS) {
    assert.doesNotMatch(tip.title, /[()]/);
    assert.doesNotMatch(tip.levelLabel, /[()]/);
  }
  for (const cmd of hooks.COMMANDS) {
    assert.doesNotMatch(cmd.levelLabel, /[()]/);
  }
});

test('난이도 필터와 한글 초성 검색이 정확히 동작한다', () => {
  const { hooks } = loadAppHooks(HOOK_NAMES);

  assert.equal(hooks.getFilteredTips('basic', '').length, 4);
  assert.equal(hooks.getFilteredTips('mid', '').length, 3);
  assert.equal(hooks.getFilteredTips('adv', '').length, 3);

  const captureMatches = hooks.getFilteredTips('all', 'ㅋㅊ');
  assert.ok(captureMatches.some(t => t.id === '03-mention-capture'));

  const planMatches = hooks.getFilteredTips('all', '/plan');
  assert.ok(planMatches.some(t => t.id === '02-plan-command'));

  const handoffMatches = hooks.getFilteredTips('adv', 'ㅇㅅㅇㄱ');
  assert.ok(handoffMatches.some(t => t.id === '10-handoff-deploy'));
});

test('실습 완료 토글과 진행률 계산 및 localStorage 저장이 동작한다', () => {
  const { hooks, localStorage } = loadAppHooks(HOOK_NAMES);

  assert.equal(hooks.getProgressSummary().done, 0);
  assert.equal(hooks.toggleCompleted('01-workspace-sandbox'), true);
  assert.equal(hooks.toggleCompleted('06-ui-mockup'), true);
  assert.equal(hooks.toggleCompleted('10-handoff-deploy'), true);

  const summary = hooks.getProgressSummary();
  assert.equal(summary.done, 3);
  assert.equal(summary.total, 10);
  assert.equal(summary.percent, 30);
  assert.equal(summary.byLevel.basic.done, 1);
  assert.equal(summary.byLevel.mid.done, 1);
  assert.equal(summary.byLevel.adv.done, 1);

  const saved = JSON.parse(localStorage.getItem('agy_guide_completed_v1'));
  assert.equal(saved.length, 3);

  assert.equal(hooks.toggleCompleted('06-ui-mockup'), false);
  assert.equal(hooks.getProgressSummary().done, 2);

  hooks.resetCompleted();
  assert.equal(hooks.getProgressSummary().done, 0);
});

test('라이트 · 다크 테마 전환이 상태와 저장소에 반영된다', () => {
  const { hooks, localStorage } = loadAppHooks(HOOK_NAMES);

  hooks.applyTheme('light');
  assert.equal(hooks.state.theme, 'light');
  assert.equal(localStorage.getItem('agy_guide_theme'), 'light');

  hooks.toggleTheme();
  assert.equal(hooks.state.theme, 'dark');
  assert.equal(localStorage.getItem('agy_guide_theme'), 'dark');
});
