/* End-to-End Functional & DOM Render Test for HSK 1 Final Exam Review App */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.resolve(__dirname, "..");

// Minimal DOM harness to execute app.js and verify every rendered view & interaction
function createMockElement(id) {
  const attrs = {};
  const classes = new Set();
  const listeners = {};
  return {
    id,
    innerHTML: "",
    textContent: "",
    value: "",
    style: {},
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, force) => (force === undefined ? (classes.has(c) ? classes.delete(c) : classes.add(c)) : force ? classes.add(c) : classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    setAttribute: (k, v) => { attrs[k] = String(v); },
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    hasAttribute: (k) => k in attrs,
    addEventListener: (ev, fn) => {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(fn);
    },
    dispatchClick() {
      (listeners.click || []).forEach((fn) => fn({ target: this, stopPropagation() {} }));
    },
    closest: () => null,
    querySelectorAll: () => [],
  };
}

const elements = {};
[
  "mainView",
  "sidebarMainNav",
  "sidebarLessons",
  "bottomNav",
  "btnTogglePinyin",
  "btnToggleVi",
  "btnToggleTheme",
  "btnStopAudio",
  "voiceSelect",
  "audioStatusText",
  "audioStatusDot",
].forEach((id) => {
  elements[id] = createMockElement(id);
});

const docListeners = {};
const bodyEl = createMockElement("body");
const htmlEl = createMockElement("html");
const storage = {};

const ctx = {
  console,
  setTimeout,
  alert: () => {},
  localStorage: {
    getItem: (k) => (k in storage ? storage[k] : null),
    setItem: (k, v) => { storage[k] = String(v); },
  },
  document: {
    readyState: "complete",
    documentElement: htmlEl,
    body: bodyEl,
    getElementById: (id) => elements[id] || null,
    querySelectorAll: () => [],
    addEventListener: (ev, fn) => {
      if (!docListeners[ev]) docListeners[ev] = [];
      docListeners[ev].push(fn);
    },
  },
  scrollTo: () => {},
};
ctx.window = ctx;
vm.createContext(ctx);

[
  "js/speech.js",
  "js/data-lessons-1-6.js",
  "js/data-lessons-7-11.js",
  "js/data-lessons-12-15.js",
  "js/data-pdf-special.js",
  "js/data-mock-exam.js",
  "js/app.js",
].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
});

function clickClosest(attrName, attrVal) {
  const fakeNode = {
    getAttribute: (k) => (k === attrName ? attrVal : null),
    closest: (sel) => (sel === `[${attrName}]` ? fakeNode : null),
  };
  (docListeners.click || []).forEach((fn) => fn({ target: fakeNode, stopPropagation() {} }));
}

// 1. Verify initial Home view
assert(elements.mainView.innerHTML.includes("Huỳnh Ngọc Nhật Linh"), "Student name missing on Home");
assert(elements.mainView.innerHTML.includes("CHI 101 K"), "Class name missing on Home");
assert(elements.mainView.innerHTML.includes("大兴机场见"), "Lesson 15 missing on Home");
assert(elements.sidebarLessons.innerHTML.includes("B15"), "Sidebar must list up to Lesson 15");
assert(elements.bottomNav.innerHTML.includes("Thi thử"), "Mobile bottom nav missing");

// 2. Verify Outline view & all 5 subtabs
clickClosest("data-view", "outline");
assert(elements.mainView.innerHTML.includes("vocab-grid"), "Vocab grid did not render");
assert(elements.mainView.innerHTML.includes("data-speak="), "Speaker buttons missing in Vocab");

clickClosest("data-outline-tab", "flashcard");
assert(elements.mainView.innerHTML.includes("flashcardBox"), "Flashcard did not render");

clickClosest("data-outline-tab", "grammar");
assert(elements.mainView.innerHTML.includes("这里 / 那里"), "PDF comparison table missing in Grammar");
assert(elements.mainView.innerHTML.includes("degree-scale"), "PDF degree scale missing in Grammar");

clickClosest("data-outline-tab", "dialogues");
assert(elements.mainView.innerHTML.includes("data-play-dialogue="), "Dialogue audio player missing");

clickClosest("data-outline-tab", "hanzi");
assert(elements.mainView.innerHTML.includes("Bộ thủ:"), "Hanzi radicals guide missing");

// 3. Verify MCQ view & speaker button on EVERY quiz option A/B/C/D
clickClosest("data-view", "mcq");
const mcqHtml = elements.mainView.innerHTML;
const optionCount = (mcqHtml.match(/class="option-row"/g) || []).length;
const speakInMcq = (mcqHtml.match(/data-speak="/g) || []).length;
assert(optionCount === 40, `Expected 40 options (10 Qs x 4), got ${optionCount}`);
assert(speakInMcq >= 50, `Expected speaker buttons on all 40 options + 10 prompts, got ${speakInMcq}`);

clickClosest("data-mcq-tab", "grammar");
assert(elements.mainView.innerHTML.includes("Chuyên đề PDF"), "PDF grammar MCQs missing");

clickClosest("data-mcq-tab", "fill");
assert(elements.mainView.innerHTML.includes("Nghe cả câu"), "Fill-in-blank audio missing");

clickClosest("data-mcq-tab", "dialogue");
assert(elements.mainView.innerHTML.includes("Nghe hội thoại"), "Dialogue quiz audio missing");

// 4. Verify Essay view & all 4 subtabs
clickClosest("data-view", "essay");
assert(elements.mainView.innerHTML.includes("data-reorder-add="), "Reorder chips missing");

clickClosest("data-essay-tab", "viToZh");
assert(elements.mainView.innerHTML.includes("Tôi vô cùng thích đồ ăn mẹ nấu"), "PDF translation missing");

clickClosest("data-essay-tab", "zhToVi");
assert(elements.mainView.innerHTML.includes("Nghe câu"), "Zh->Vi audio missing");

clickClosest("data-essay-tab", "dialogue");
assert(elements.mainView.innerHTML.includes("Nghe câu A"), "Dialogue completion audio missing");

// 5. Verify Final Mock Exam view & submission
clickClosest("data-view", "exam");
assert(elements.mainView.innerHTML.includes("Phần 1"), "Exam Part 1 missing");
assert(elements.mainView.innerHTML.includes("Phần 5"), "Exam Part 5 Essay missing");
const submitNode = { closest: (sel) => (sel === "#btnSubmitExam" ? submitNode : null) };
(docListeners.click || []).forEach((fn) => fn({ target: submitNode, stopPropagation() {} }));
assert(elements.mainView.innerHTML.includes("Kết quả Trắc nghiệm:"), "Exam grading bar did not appear");

// 6. Verify Pinyin, Vi, Dark Mode toggles
elements.btnTogglePinyin.dispatchClick();
assert(bodyEl.classList.contains("hide-pinyin"), "Pinyin toggle failed");
elements.btnToggleVi.dispatchClick();
assert(bodyEl.classList.contains("hide-vi"), "Vietnamese toggle failed");
elements.btnToggleTheme.dispatchClick();
assert.strictEqual(htmlEl.getAttribute("data-theme"), "dark", "Dark mode toggle failed");

// 7. Verify Single-File Bundle HTML integrity
const bundleHtml = fs.readFileSync(path.join(ROOT, "dist/HSK1-DeCuong-OnThi.html"), "utf8");
assert(bundleHtml.includes("HSK1_LESSONS_1_6") && bundleHtml.includes("HSK1_MOCK_EXAM"), "Bundle missing JS data");
assert(!bundleHtml.includes('<script src="js/'), "Bundle still has external script tags");
assert(!bundleHtml.includes('<link rel="stylesheet" href="styles/'), "Bundle still has external CSS tags");

// 8. Verify Sandbox Isolated iframe mode (window.localStorage getter throws SecurityError!)
const sandboxElements = {};
[
  "mainView", "sidebarMainNav", "sidebarLessons", "bottomNav",
  "btnTogglePinyin", "btnToggleVi", "btnToggleTheme", "btnStopAudio",
  "voiceSelect", "audioStatusText", "audioStatusDot"
].forEach((id) => { sandboxElements[id] = createMockElement(id); });

const sandboxCtx = {
  console,
  setTimeout,
  alert: () => {},
  document: {
    readyState: "complete",
    documentElement: createMockElement("html"),
    body: createMockElement("body"),
    getElementById: (id) => sandboxElements[id] || null,
    querySelectorAll: () => [],
    addEventListener: () => {},
  },
  scrollTo: () => {},
};
Object.defineProperty(sandboxCtx, "localStorage", {
  get() {
    throw new Error("SecurityError: The document is sandboxed and lacks the 'allow-same-origin' flag.");
  },
});
sandboxCtx.window = sandboxCtx;
vm.createContext(sandboxCtx);

const scriptBlocks = [...bundleHtml.matchAll(/<script>\r?\n([\s\S]*?)\r?\n<\/script>/g)].map((m) => m[1]);
assert(scriptBlocks.length === 7, `Expected 7 inlined scripts in bundle, got ${scriptBlocks.length}`);
scriptBlocks.forEach((code, i) => {
  vm.runInContext(code, sandboxCtx, { filename: `bundle-script-${i}.js` });
});
assert(sandboxElements.mainView.innerHTML.includes("Đề cương Ôn thi Cuối kỳ HSK 1"), "Sandbox Isolated mode failed to render Home!");
assert(sandboxElements.sidebarMainNav.innerHTML.includes("Trắc nghiệm"), "Sandbox Isolated mode failed to render Sidebar!");
assert(sandboxElements.bottomNav.innerHTML.includes("Tự luận"), "Sandbox Isolated mode failed to render Mobile Nav!");

console.log("ALL END-TO-END UI, AUDIO, QUIZ, ESSAY, EXAM, BUNDLE & SANDBOX-ISOLATED TESTS PASSED!");
