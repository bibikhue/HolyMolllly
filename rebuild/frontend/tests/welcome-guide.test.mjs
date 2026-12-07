import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { shouldShowWelcomeGuide, rememberWelcomeGuide, WELCOME_GUIDE_STORAGE_KEY } from "../src/components/welcomeGuideStorage.js";
import { welcomeGuideMessages } from "../src/i18n/welcomeGuideMessages.js";

const originalWindow = globalThis.window;
afterEach(() => {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
});
function storage(initial = {}) {
  const entries = new Map(Object.entries(initial));
  return { getItem: (key) => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) };
}

test("첫 방문에서는 안내를 표시한다", () => {
  globalThis.window = { localStorage: storage(), sessionStorage: storage() };
  assert.equal(shouldShowWelcomeGuide(), true);
});

test("완료·건너뛰기를 기억하면 다음 방문에 자동 표시하지 않는다", () => {
  globalThis.window = { localStorage: storage(), sessionStorage: storage() };
  rememberWelcomeGuide();
  assert.equal(window.localStorage.getItem(WELCOME_GUIDE_STORAGE_KEY), "seen");
  assert.equal(shouldShowWelcomeGuide(), false);
});

test("이전에 안내를 닫은 브라우저도 다시 표시하지 않는다", () => {
  globalThis.window = { localStorage: storage({ [WELCOME_GUIDE_STORAGE_KEY]: "seen" }), sessionStorage: storage() };
  assert.equal(shouldShowWelcomeGuide(), false);
});

test("영구 저장 공간이 가득 차면 탭의 세션에 저장해 반복 표시를 막는다", () => {
  globalThis.window = {
    localStorage: { getItem: () => null, setItem: () => { throw new Error("Quota exceeded"); } },
    sessionStorage: storage(),
  };
  rememberWelcomeGuide();
  assert.equal(window.sessionStorage.getItem(WELCOME_GUIDE_STORAGE_KEY), "seen");
  assert.equal(shouldShowWelcomeGuide(), false);
});

test("저장소 접근이 모두 차단돼도 안내를 열고 닫는 데 예외가 발생하지 않는다", () => {
  globalThis.window = Object.defineProperties({}, {
    localStorage: { get() { throw new Error("Storage blocked"); } },
    sessionStorage: { get() { throw new Error("Storage blocked"); } },
  });
  assert.equal(shouldShowWelcomeGuide(), true);
  assert.doesNotThrow(rememberWelcomeGuide);
});

test("새 안내 문구는 사이트의 다섯 언어를 모두 제공한다", () => {
  for (const row of welcomeGuideMessages) {
    assert.equal(row.length, 5, row[0]);
    assert.ok(row.every((value) => value.trim()), row[0]);
  }
});
