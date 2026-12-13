/* ==========================================================================
   HSK 1 Final Exam Review — Main Application Controller
   Student: Huỳnh Ngọc Nhật Linh · Lớp: CHI 101 K
   Responsive Desktop + Mobile SPA with Full Pronunciation Support
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // SVG Icon Library (Crisp Vector Icons — No Emoji Chrome)
  // --------------------------------------------------------------------------
  const ICONS = {
    volume: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"></path></svg>`,
    book: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    checkSquare: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`,
    pen: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
    award: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    stop: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12"></rect></svg>`
  };

  // --------------------------------------------------------------------------
  // Combine All Data Sources
  // --------------------------------------------------------------------------
  const ALL_LESSONS = []
    .concat(window.HSK1_LESSONS_1_6 || [])
    .concat(window.HSK1_LESSONS_7_11 || [])
    .concat(window.HSK1_LESSONS_12_15 || []);

  const PDF_SPECIAL = window.HSK1_PDF_SPECIAL;
  const MOCK_EXAM = window.HSK1_MOCK_EXAM;

  // --------------------------------------------------------------------------
  // Application State & Sandbox-Safe Storage Persistence
  // --------------------------------------------------------------------------
  const STORAGE_KEY = "hsk1_chi101k_progress_v1";
  const memStorage = {};

  function safeGet(key, fallback) {
    try {
      const v = window.localStorage && window.localStorage.getItem(key);
      return v !== null && v !== undefined ? v : (key in memStorage ? memStorage[key] : fallback);
    } catch (_) {
      return key in memStorage ? memStorage[key] : fallback;
    }
  }

  function safeSet(key, val) {
    memStorage[key] = String(val);
    try {
      if (window.localStorage) window.localStorage.setItem(key, String(val));
    } catch (_) {}
  }

  function loadProgress() {
    try {
      const raw = safeGet(STORAGE_KEY, null);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      masteredVocab: {},
      mcqCorrect: 0,
      mcqTotal: 0,
      essayDone: {},
      lastExamScore: null
    };
  }

  const state = {
    view: "home",              // home | outline | mcq | essay | exam
    scope: "all",              // all | b1-6 | b7-15 | pdf | 1..15
    outlineTab: "vocab",       // vocab | flashcard | grammar | dialogues | hanzi
    mcqTab: "vocab",           // vocab | grammar | fill | dialogue
    vocabQuizMode: "listen",   // listen | viToHz | hzToVi
    essayTab: "reorder",       // reorder | viToZh | zhToVi | dialogue
    searchQuery: "",
    onlyUnmastered: false,
    showPinyin: safeGet("hsk1_show_pinyin", "1") !== "0",
    showVi: safeGet("hsk1_show_vi", "1") !== "0",
    theme: safeGet("hsk1_theme", "light"),
    progress: loadProgress(),
    // Ephemeral UI states
    flashcardIdx: 0,
    flashcardFlipped: false,
    flashcardDeck: [],
    vocabQuizQuestions: [],
    vocabQuizAnswers: {},
    staticQuizAnswers: {},
    reorderSelected: {},
    reorderChecked: {},
    essayChecked: {},
    examAnswers: {},
    examSubmitted: false
  };

  function saveProgress() {
    safeSet(STORAGE_KEY, JSON.stringify(state.progress));
  }

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hasChinese(str) {
    return /[\u4e00-\u9fff]/.test(String(str || ""));
  }

  function extractChineseForSpeech(str) {
    if (!str) return "";
    // Remove Pinyin in parentheses like "小语 (Xiǎoyǔ)" -> "小语"
    const cleaned = String(str)
      .replace(/\([^)]*\)/g, " ")
      .replace(/[A-D]\.\s*/g, "")
      .replace(/\[.*?\]/g, "")
      .trim();
    const matches = cleaned.match(/[\u4e00-\u9fff0-9，。！？、；：]+/g);
    return matches ? matches.join(" ") : cleaned;
  }

  function normalizeChineseCompare(str) {
    return String(str || "")
      .replace(/[\s，。！？、,.!?;；:："'“”‘’（）()\-—]/g, "")
      .trim()
      .toLowerCase();
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function speakBtnHtml(zhText, label, extraClass) {
    const safe = esc(extractChineseForSpeech(zhText));
    if (!safe) return "";
    const aria = esc("Nghe phát âm: " + safe);
    return `<button type="button" class="speak-btn ${extraClass || ""}" data-speak="${safe}" aria-label="${aria}" title="Bấm để nghe phát âm">${ICONS.volume}${label ? `<span>${esc(label)}</span>` : ""}</button>`;
  }

  // --------------------------------------------------------------------------
  // Scope Data Resolvers
  // --------------------------------------------------------------------------
  function getFilteredLessons() {
    if (state.scope === "all") return ALL_LESSONS;
    if (state.scope === "b1-6") return ALL_LESSONS.filter((l) => l.id <= 6);
    if (state.scope === "b7-15") return ALL_LESSONS.filter((l) => l.id >= 7);
    if (state.scope === "pdf") return ALL_LESSONS.filter((l) => l.id === 6);
    const num = parseInt(state.scope, 10);
    return ALL_LESSONS.filter((l) => l.id === num);
  }

  function getScopedVocab() {
    const items = [];
    const seen = new Set();

    const addItem = (v, sourceCode) => {
      const key = `${v.hz}|${v.py}`;
      if (seen.has(key)) return;
      seen.add(key);
      items.push(Object.assign({}, v, { source: sourceCode, key }));
    };

    if (state.scope === "pdf") {
      (PDF_SPECIAL.extraVocab || []).forEach((v) => addItem(v, "PDF Slide"));
      return items;
    }

    getFilteredLessons().forEach((lesson) => {
      lesson.vocab.forEach((v) => addItem(v, lesson.code));
    });

    if (state.scope === "all" || state.scope === "b1-6" || String(state.scope) === "6") {
      (PDF_SPECIAL.extraVocab || []).forEach((v) => addItem(v, "PDF Slide"));
    }

    return items;
  }

  function getScopedGrammarMcq() {
    const list = [];
    if (state.scope === "pdf") {
      return PDF_SPECIAL.pdfMcq.map((q, i) => Object.assign({}, q, { id: `pdf-g-${i}`, source: "Chuyên đề PDF" }));
    }
    getFilteredLessons().forEach((l) => {
      (l.grammarMcq || []).forEach((q, i) => {
        list.push(Object.assign({}, q, { id: `l${l.id}-g-${i}`, source: l.code }));
      });
    });
    if (state.scope === "all" || state.scope === "b1-6" || String(state.scope) === "6") {
      PDF_SPECIAL.pdfMcq.forEach((q, i) => {
        list.push(Object.assign({}, q, { id: `pdf-g-${i}`, source: "Chuyên đề PDF" }));
      });
    }
    return list;
  }

  function getScopedFillMcq() {
    const list = [];
    getFilteredLessons().forEach((l) => {
      (l.fillMcq || []).forEach((q, i) => {
        list.push(Object.assign({}, q, { id: `l${l.id}-f-${i}`, source: l.code }));
      });
    });
    return list;
  }

  function getScopedWriting(type) {
    const list = [];
    if (state.scope === "pdf" && type === "viToZh") {
      return PDF_SPECIAL.pdfWriting.map((w, i) => Object.assign({}, w, { id: `pdf-w-${i}`, source: "Chuyên đề PDF" }));
    }
    getFilteredLessons().forEach((l) => {
      const arr = (l.writing && l.writing[type]) || [];
      arr.forEach((item, i) => {
        list.push(Object.assign({}, item, { id: `l${l.id}-${type}-${i}`, source: l.code }));
      });
    });
    if (type === "viToZh" && (state.scope === "all" || state.scope === "b1-6" || String(state.scope) === "6")) {
      PDF_SPECIAL.pdfWriting.forEach((w, i) => {
        list.push(Object.assign({}, w, { id: `pdf-w-${i}`, source: "Chuyên đề PDF" }));
      });
    }
    return list;
  }

  function buildVocabQuiz(count = 10) {
    const pool = getScopedVocab();
    const allVocab = ALL_LESSONS.flatMap((l) => l.vocab).concat(PDF_SPECIAL.extraVocab || []);
    const chosen = shuffle(pool).slice(0, Math.min(count, pool.length));
    state.vocabQuizAnswers = {};
    state.vocabQuizQuestions = chosen.map((word, idx) => {
      const distractors = shuffle(
        allVocab.filter((w) => w.hz !== word.hz && w.vi !== word.vi)
      ).slice(0, 3);
      const options = shuffle([word].concat(distractors));
      const ansIdx = options.findIndex((o) => o.hz === word.hz);
      return {
        id: `vq-${idx}-${word.hz}`,
        word,
        options,
        ans: ansIdx
      };
    });
  }

  function rebuildFlashcardDeck() {
    const list = getScopedVocab();
    state.flashcardDeck = list;
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
  }

  // --------------------------------------------------------------------------
  // Theme & Global Display Controls
  // --------------------------------------------------------------------------
  function applyGlobalPrefs() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.classList.toggle("hide-pinyin", !state.showPinyin);
    document.body.classList.toggle("hide-vi", !state.showVi);

    const btnPinyin = document.getElementById("btnTogglePinyin");
    const btnVi = document.getElementById("btnToggleVi");
    const btnTheme = document.getElementById("btnToggleTheme");
    if (btnPinyin) {
      btnPinyin.classList.toggle("active", state.showPinyin);
      btnPinyin.setAttribute("aria-pressed", String(state.showPinyin));
    }
    if (btnVi) {
      btnVi.classList.toggle("active", state.showVi);
      btnVi.setAttribute("aria-pressed", String(state.showVi));
    }
    if (btnTheme) {
      btnTheme.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
      btnTheme.setAttribute("aria-label", state.theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");
    }
  }

  // --------------------------------------------------------------------------
  // Render Shell Navigation (Sidebar + Mobile Bottom Nav + Audio Bar + Scope Strip)
  // --------------------------------------------------------------------------
  function renderNavigation() {
    const mainNavItems = [
      { id: "home", label: "Tổng quan", icon: ICONS.home },
      { id: "outline", label: "Đề cương", icon: ICONS.book, badge: `${getAllVocabCount()} từ` },
      { id: "mcq", label: "Trắc nghiệm", icon: ICONS.checkSquare },
      { id: "essay", label: "Tự luận", icon: ICONS.pen },
      { id: "exam", label: "Thi thử", icon: ICONS.award, badge: "HSK 1" }
    ];

    const sidebarNav = document.getElementById("sidebarMainNav");
    if (sidebarNav) {
      sidebarNav.innerHTML = mainNavItems
        .map(
          (item) => `
          <button type="button" class="nav-item ${state.view === item.id ? "active" : ""}" data-view="${item.id}">
            ${item.icon}
            <span>${item.label}</span>
            ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
          </button>`
        )
        .join("");
    }

    const sidebarLessons = document.getElementById("sidebarLessons");
    if (sidebarLessons) {
      const quickScopes = [
        { key: "all", num: "ALL", title: "Tất cả (Bài 1–15 + PDF)" },
        { key: "b1-6", num: "1–6", title: "Trọng tâm Bài 1–6 + PDF" },
        { key: "pdf", num: "PDF", title: "Chuyên đề 16 trang PDF" },
        { key: "b7-15", num: "7–15", title: "Mở rộng Bài 7–15" }
      ];
      const lessonButtons = ALL_LESSONS.map((l) => ({
        key: String(l.id),
        num: `B${l.id}`,
        title: `${l.titleZh}`
      }));

      sidebarLessons.innerHTML = quickScopes
        .concat(lessonButtons)
        .map(
          (item) => `
          <button type="button" class="lesson-nav-btn ${String(state.scope) === item.key ? "active" : ""}" data-scope="${item.key}">
            <span class="lesson-num-pill">${item.num}</span>
            <span class="lesson-nav-title hanzi">${esc(item.title)}</span>
          </button>`
        )
        .join("");
    }

    const bottomNav = document.getElementById("bottomNav");
    if (bottomNav) {
      bottomNav.innerHTML = mainNavItems
        .map(
          (item) => `
          <button type="button" class="bottom-nav-btn ${state.view === item.id ? "active" : ""}" data-view="${item.id}">
            ${item.icon}
            <span>${item.label}</span>
          </button>`
        )
        .join("");
    }
  }

  function getAllVocabCount() {
    const s = new Set();
    ALL_LESSONS.forEach((l) => l.vocab.forEach((v) => s.add(v.hz)));
    (PDF_SPECIAL.extraVocab || []).forEach((v) => s.add(v.hz));
    return s.size;
  }

  function renderScopeStrip() {
    if (state.view === "home" || state.view === "exam") return "";
    const pills = [
      { key: "all", label: "Tất cả (1–15 + PDF)" },
      { key: "b1-6", label: "Trọng tâm Bài 1–6" },
      { key: "pdf", label: "Chuyên đề PDF (16 trang)", isPdf: true },
      { key: "b7-15", label: "Bài 7–15" }
    ].concat(
      ALL_LESSONS.map((l) => ({ key: String(l.id), label: `Bài ${l.id}` }))
    );

    return `
      <div class="scope-strip" role="region" aria-label="Chọn phạm vi ôn tập">
        ${pills
          .map(
            (p) => `
            <button type="button" class="scope-pill ${p.isPdf ? "pdf-pill" : ""} ${String(state.scope) === p.key ? "active" : ""}" data-scope="${p.key}">
              ${esc(p.label)}
            </button>`
          )
          .join("")}
      </div>`;
  }

  // --------------------------------------------------------------------------
  // VIEW 1: HOME / DASHBOARD
  // --------------------------------------------------------------------------
  function renderHome() {
    const totalVocab = getAllVocabCount();
    const masteredCount = Object.values(state.progress.masteredVocab || {}).filter(Boolean).length;
    const vocabPct = totalVocab ? Math.round((masteredCount / totalVocab) * 100) : 0;
    const mcqAcc =
      state.progress.mcqTotal > 0
        ? Math.round((state.progress.mcqCorrect / state.progress.mcqTotal) * 100) + "%"
        : "Chưa làm";
    const essayDoneCount = Object.values(state.progress.essayDone || {}).filter(Boolean).length;

    return `
      <section class="hero-banner">
        <div class="hero-top">
          <div>
            <h1 class="hero-title">Đề cương Ôn thi Cuối kỳ HSK 1</h1>
            <p class="hero-desc">
              Tổng hợp 100% kiến thức từ <strong>Bài 1–6</strong> (Link 1), <strong>Bài 1–15 & Đề thi thử</strong> (Link 2) và <strong>16 trang Slide PDF Bài khóa 3</strong>. Mọi từ vựng, câu ví dụ và từng phương án A/B/C/D đều có loa phát âm chuẩn tiếng Trung.
            </p>
          </div>
          <div class="student-tag">
            <span>Huỳnh Ngọc Nhật Linh · CHI 101 K</span>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-val">${masteredCount} / ${totalVocab}</div>
            <div class="stat-label">Từ vựng đã thuộc (${vocabPct}%)</div>
            <div class="progress-track"><div class="progress-fill" style="width:${vocabPct}%"></div></div>
          </div>
          <div class="stat-card">
            <div class="stat-val">15 Bài + PDF</div>
            <div class="stat-label">45 hội thoại · 42 điểm ngữ pháp</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${mcqAcc}</div>
            <div class="stat-label">Độ chính xác Trắc nghiệm (${state.progress.mcqCorrect}/${state.progress.mcqTotal})</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${state.progress.lastExamScore !== null ? state.progress.lastExamScore + "/10" : essayDoneCount + " câu"}</div>
            <div class="stat-label">${state.progress.lastExamScore !== null ? "Điểm Thi thử gần nhất" : "Bài Tự luận đã luyện"}</div>
          </div>
        </div>

        <div class="row-actions" style="margin-top: 16px;">
          <button type="button" class="btn btn-primary" data-jump-view="mcq" data-jump-scope="b1-6">
            ${ICONS.volume} Luyện Nghe & Trắc nghiệm ngay
          </button>
          <button type="button" class="btn btn-success" data-jump-view="outline" data-jump-scope="pdf" data-jump-subtab="grammar">
            ${ICONS.book} Xem Chuyên đề 16 trang PDF
          </button>
          <button type="button" class="btn btn-secondary" data-jump-view="essay" data-jump-scope="b1-6">
            ${ICONS.pen} Luyện Tự luận (Sắp xếp & Dịch)
          </button>
          <button type="button" class="btn btn-secondary" data-jump-view="exam">
            ${ICONS.award} Làm Đề thi thử HSK 1
          </button>
        </div>
      </section>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Lộ trình 15 Bài học (新HSK教程 1 · Trọng tâm Bài 1–6 & Mở rộng Bài 7–15)</h2>
          <span class="tag tag-primary">Bấm loa trên từng bài để nghe tiêu đề</span>
        </div>
        <div class="lesson-grid">
          ${ALL_LESSONS.map(
            (l) => `
            <div class="lesson-card">
              <div class="lesson-card-head">
                <span class="tag ${l.id <= 6 ? "tag-primary" : "tag-secondary"}">${l.code}${l.id === 6 ? " · Có PDF" : ""}</span>
                ${speakBtnHtml(l.titleZh)}
              </div>
              <div>
                <div class="lesson-card-hanzi">${esc(l.titleZh)}</div>
                <div class="lesson-card-vi vi-toggleable">${esc(l.titleVi)}</div>
              </div>
              <div class="muted">${l.vocab.length} từ mới · ${l.grammar.length} ngữ pháp · ${l.dialogues.length} hội thoại</div>
              <div class="lesson-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-jump-view="outline" data-jump-scope="${l.id}" data-jump-subtab="vocab">Đề cương</button>
                <button type="button" class="btn btn-secondary btn-sm" data-jump-view="mcq" data-jump-scope="${l.id}">Trắc nghiệm</button>
                <button type="button" class="btn btn-secondary btn-sm" data-jump-view="essay" data-jump-scope="${l.id}">Tự luận</button>
              </div>
            </div>`
          ).join("")}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 2: OUTLINE (ĐỀ CƯƠNG: TỪ VỰNG, FLASHCARD, NGỮ PHÁP, HỘI THOẠI, CHỮ HÁN)
  // --------------------------------------------------------------------------
  function renderOutline() {
    const tabs = [
      { id: "vocab", label: "Bảng từ vựng" },
      { id: "flashcard", label: "Flashcard lật thẻ" },
      { id: "grammar", label: "Ngữ pháp & Bảng PDF" },
      { id: "dialogues", label: "Hội thoại (课文)" },
      { id: "hanzi", label: "Chữ Hán & Mẹo nhớ" }
    ];

    let body = "";
    if (state.outlineTab === "vocab") body = renderOutlineVocab();
    else if (state.outlineTab === "flashcard") body = renderOutlineFlashcard();
    else if (state.outlineTab === "grammar") body = renderOutlineGrammar();
    else if (state.outlineTab === "dialogues") body = renderOutlineDialogues();
    else if (state.outlineTab === "hanzi") body = renderOutlineHanzi();

    return `
      ${renderScopeStrip()}
      <div class="subtabs" role="tablist">
        ${tabs
          .map(
            (t) => `
            <button type="button" role="tab" aria-selected="${state.outlineTab === t.id}" class="subtab-btn ${state.outlineTab === t.id ? "active" : ""}" data-outline-tab="${t.id}">
              ${t.label}
            </button>`
          )
          .join("")}
      </div>
      ${body}
    `;
  }

  function renderOutlineVocab() {
    let list = getScopedVocab();
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (v) =>
          v.hz.toLowerCase().includes(q) ||
          v.py.toLowerCase().includes(q) ||
          v.vi.toLowerCase().includes(q)
      );
    }
    if (state.onlyUnmastered) {
      list = list.filter((v) => !state.progress.masteredVocab[v.key]);
    }

    return `
      <div class="toolbar">
        <input type="search" id="vocabSearchInput" class="search-input" placeholder="Tìm chữ Hán, Pinyin hoặc nghĩa tiếng Việt..." value="${esc(state.searchQuery)}" aria-label="Tìm kiếm từ vựng">
        <button type="button" class="ctrl-chip ${state.onlyUnmastered ? "active" : ""}" id="btnOnlyUnmastered">
          Chỉ hiện từ chưa thuộc
        </button>
        <span class="tag tag-secondary">${list.length} từ</span>
      </div>

      ${
        list.length === 0
          ? `<div class="empty-state">Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.</div>`
          : `<div class="vocab-grid">
              ${list
                .map((v) => {
                  const isMastered = !!state.progress.masteredVocab[v.key];
                  return `
                    <article class="vocab-card ${isMastered ? "mastered" : ""}">
                      <div class="vocab-top">
                        <div>
                          <div class="vocab-word-group">
                            <span class="vocab-hanzi">${esc(v.hz)}</span>
                            <span class="pinyin pinyin-toggleable">${esc(v.py)}</span>
                            <span class="tag">${esc(v.pos)}</span>
                            <span class="tag tag-secondary">${esc(v.source)}</span>
                          </div>
                          <div class="vocab-meaning vi-toggleable" style="margin-top:4px;">${esc(v.vi)}</div>
                        </div>
                        <div class="vocab-actions">
                          ${speakBtnHtml(v.hz)}
                          <button type="button" class="icon-btn" data-toggle-master="${esc(v.key)}" aria-label="${isMastered ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}" title="${isMastered ? "Đã thuộc" : "Đánh dấu đã thuộc"}" style="${isMastered ? "background:var(--success);color:#fff;border-color:var(--success);" : ""}">
                            ${ICONS.check}
                          </button>
                        </div>
                      </div>
                      ${
                        v.exZh
                          ? `<div class="vocab-example">
                              <div>
                                <div class="hanzi">${esc(v.exZh)}</div>
                                <div class="muted vi-toggleable">${esc(v.exVi || "")}</div>
                              </div>
                              ${speakBtnHtml(v.exZh)}
                            </div>`
                          : ""
                      }
                    </article>`;
                })
                .join("")}
            </div>`
      }
    `;
  }

  function renderOutlineFlashcard() {
    if (state.flashcardDeck.length === 0) rebuildFlashcardDeck();
    const deck = state.flashcardDeck;
    if (deck.length === 0) return `<div class="empty-state">Không có thẻ từ trong phạm vi này.</div>`;

    const idx = Math.min(state.flashcardIdx, deck.length - 1);
    const card = deck[idx];
    const isMastered = !!state.progress.masteredVocab[card.key];

    return `
      <div class="flashcard-stage">
        <div class="row-actions" style="justify-content:space-between; margin-bottom:12px;">
          <span class="tag tag-secondary">Thẻ ${idx + 1} / ${deck.length} · ${esc(card.source)}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btnShuffleCards">${ICONS.refresh} Xáo trộn bộ thẻ</button>
        </div>

        <div class="flashcard-box ${state.flashcardFlipped ? "flipped" : ""}" id="flashcardBox" role="button" tabindex="0" aria-label="Bấm để lật thẻ từ vựng">
          <div class="hanzi-lg">${esc(card.hz)}</div>
          <div onclick="event.stopPropagation()">
            ${speakBtnHtml(card.hz, "Nghe phát âm", "speak-btn-lg")}
          </div>
          ${
            state.flashcardFlipped
              ? `
                <div class="pinyin" style="font-size:1.25rem;">${esc(card.py)} <span class="tag">${esc(card.pos)}</span></div>
                <div style="font-size:1.15rem; font-weight:700;">${esc(card.vi)}</div>
                ${
                  card.exZh
                    ? `<div class="vocab-example" style="width:100%; text-align:left;" onclick="event.stopPropagation()">
                        <div>
                          <div class="hanzi">${esc(card.exZh)}</div>
                          <div class="muted">${esc(card.exVi || "")}</div>
                        </div>
                        ${speakBtnHtml(card.exZh)}
                      </div>`
                    : ""
                }
              `
              : `<div class="muted">Bấm vào thẻ để lật xem Pinyin, nghĩa tiếng Việt và ví dụ</div>`
          }
        </div>

        <div class="flashcard-nav">
          <button type="button" class="btn btn-secondary" id="btnCardPrev">← Thẻ trước</button>
          <button type="button" class="btn ${isMastered ? "btn-success" : "btn-secondary"}" data-toggle-master="${esc(card.key)}">
            ${ICONS.check} ${isMastered ? "Đã thuộc" : "Đánh dấu đã thuộc"}
          </button>
          <button type="button" class="btn btn-primary" id="btnCardNext">Thẻ tiếp →</button>
        </div>
      </div>
    `;
  }

  function renderOutlineGrammar() {
    const showPdfBlock =
      state.scope === "all" ||
      state.scope === "b1-6" ||
      state.scope === "pdf" ||
      String(state.scope) === "6";

    let html = "";

    if (showPdfBlock) {
      html += `
        <div class="grammar-box" style="border-left:4px solid var(--success);">
          <div class="card-header">
            <h3 class="grammar-title" style="margin:0;">Chuyên đề PDF (Slide 3–5): Thang Phó từ chỉ mức độ & Cấu trúc 非常 + A / V(tâm lí)</h3>
            <span class="tag tag-success">Trọng tâm PDF</span>
          </div>
          <p class="grammar-explain">Thang tăng dần mức độ với tính từ (bấm vào từng bậc để nghe phát âm chuẩn):</p>
          <div class="degree-scale">
            ${PDF_SPECIAL.degreeScale
              .map(
                (s) => `
                <div class="degree-step ${s.highlight ? "highlight" : ""}">
                  <div class="hanzi" style="font-size:1.15rem;font-weight:700;">${esc(s.zh)}</div>
                  <div class="pinyin pinyin-toggleable">${esc(s.py)}</div>
                  <div class="muted vi-toggleable">${esc(s.vi)}</div>
                  ${speakBtnHtml(s.zh)}
                </div>`
              )
              .join("")}
          </div>
          <div class="example-list">
            <div class="example-row">
              <div>
                <div class="hanzi">我非常喜欢妈妈做的菜。</div>
                <div class="pinyin pinyin-toggleable">Wǒ fēicháng xǐhuan māma zuò de cài.</div>
                <div class="vi-text vi-toggleable">Tôi vô cùng thích đồ ăn mẹ nấu.</div>
              </div>
              ${speakBtnHtml("我非常喜欢妈妈做的菜。")}
            </div>
            <div class="example-row">
              <div>
                <div class="hanzi">我非常喜欢吃面条。</div>
                <div class="pinyin pinyin-toggleable">Wǒ fēicháng xǐhuan chī miàntiáo.</div>
                <div class="vi-text vi-toggleable">Tôi vô cùng thích ăn mì.</div>
              </div>
              ${speakBtnHtml("我非常喜欢吃面条。")}
            </div>
          </div>
        </div>

        <div class="grammar-box" style="border-left:4px solid var(--success);">
          <div class="card-header">
            <h3 class="grammar-title" style="margin:0;">Chuyên đề PDF (Slide 6–8): Phân biệt 这里 / 那里 vs 这边 / 那边</h3>
            <span class="tag tag-success">Hay ra thi</span>
          </div>
          <div class="compare-table-wrap">
            <table class="compare-table">
              <thead>
                <tr>
                  ${PDF_SPECIAL.locationComparison.headers.map((h) => `<th>${esc(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${PDF_SPECIAL.locationComparison.rows
                  .map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="example-list">
            <div class="example-row">
              <div>
                <div class="hanzi">请坐这里。</div>
                <div class="pinyin pinyin-toggleable">Qǐng zuò zhèlǐ.</div>
                <div class="vi-text vi-toggleable">Mời ngồi ở đây (vị trí cái ghế cố định, cụ thể).</div>
              </div>
              ${speakBtnHtml("请坐这里。")}
            </div>
          </div>
        </div>

        <div class="grammar-box" style="border-left:4px solid var(--success);">
          <div class="card-header">
            <h3 class="grammar-title" style="margin:0;">Chuyên đề PDF (Slide 9–15): Đại từ nghi vấn 怎么 + V & Phương tiện giao thông</h3>
            <span class="tag tag-success">Trọng tâm PDF</span>
          </div>
          <div class="vocab-grid">
            ${PDF_SPECIAL.zenmePatterns
              .map(
                (p) => `
                <div class="example-row">
                  <div>
                    <div class="hanzi" style="font-size:1.05rem;">${esc(p.zh)}</div>
                    <div class="pinyin pinyin-toggleable">${esc(p.py)}</div>
                    <div class="muted vi-toggleable">${esc(p.vi)}</div>
                  </div>
                  ${speakBtnHtml(p.zh)}
                </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    const lessons = getFilteredLessons();
    lessons.forEach((l) => {
      l.grammar.forEach((g) => {
        html += `
          <div class="grammar-box">
            <div class="card-header">
              <h3 class="grammar-title" style="margin:0;">${esc(l.code)} — ${esc(g.title)}</h3>
              <span class="tag">${esc(l.titleZh)}</span>
            </div>
            <p class="grammar-explain">${esc(g.explain)}</p>
            <div class="example-list">
              ${g.examples
                .map(
                  (ex) => `
                  <div class="example-row">
                    <div>
                      <div class="hanzi" style="font-size:1.05rem;">${esc(ex.zh)}</div>
                      <div class="pinyin pinyin-toggleable">${esc(ex.py)}</div>
                      <div class="vi-text vi-toggleable">${esc(ex.vi)}</div>
                    </div>
                    ${speakBtnHtml(ex.zh)}
                  </div>`
                )
                .join("")}
            </div>
          </div>`;
      });
    });

    return html || `<div class="empty-state">Chưa có mục ngữ pháp trong phạm vi này.</div>`;
  }

  function renderOutlineDialogues() {
    const lessons = getFilteredLessons();
    let html = "";
    lessons.forEach((l) => {
      l.dialogues.forEach((d, dIdx) => {
        const dKey = `dlg-l${l.id}-${dIdx}`;
        html += `
          <div class="card" id="${dKey}">
            <div class="card-header">
              <div>
                <h3 class="card-title">${esc(l.code)} · ${esc(d.title)}</h3>
                <div class="muted">${esc(d.context)}</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-play-dialogue="${l.id}:${dIdx}" data-target="${dKey}">
                ${ICONS.play} Nghe cả hội thoại
              </button>
            </div>
            <div>
              ${d.lines
                .map(
                  (line) => `
                  <div class="dialogue-line">
                    <div>
                      <div class="speaker-name">${esc(line.sp)}</div>
                      <div class="hanzi" style="font-size:1.08rem;">${esc(line.zh)}</div>
                      <div class="pinyin pinyin-toggleable">${esc(line.py)}</div>
                      <div class="vi-text vi-toggleable">${esc(line.vi)}</div>
                    </div>
                    ${speakBtnHtml(line.zh)}
                  </div>`
                )
                .join("")}
            </div>
            ${d.note ? `<div class="culture-note"><strong>Ghi chú:</strong> ${esc(d.note)}</div>` : ""}
          </div>`;
      });
    });
    return html;
  }

  function renderOutlineHanzi() {
    const guides = [];
    ALL_LESSONS.forEach((l) => {
      if (l.hanziGuide) {
        l.hanziGuide.forEach((h) => guides.push(Object.assign({}, h, { source: l.code })));
      }
    });
    return `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Chữ Hán trọng tâm (Bộ thủ & Mẹo nhớ — Bài 6 / PDF & Bài 15)</h2>
          <span class="tag tag-primary">${guides.length} chữ</span>
        </div>
        <p class="muted" style="margin-top:0;">Bấm nút loa trên từng chữ Hán để nghe phát âm chuẩn và ghi nhớ theo bộ thủ.</p>
        <div class="hanzi-grid">
          ${guides
            .map(
              (h) => `
              <div class="hanzi-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <div class="hanzi-char-box">${esc(h.ch)}</div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                    <span class="tag">${esc(h.source)}</span>
                    ${speakBtnHtml(h.ch)}
                  </div>
                </div>
                <div class="pinyin" style="font-size:1.05rem;">${esc(h.py)}</div>
                <div style="font-size:0.82rem;"><strong>Bộ thủ:</strong> ${esc(h.rad)}</div>
                <div class="muted" style="font-size:0.82rem;">${esc(h.tip)}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 3: MULTIPLE CHOICE (TRẮC NGHIỆM — CÓ LOA TỪNG ĐÁP ÁN!)
  // --------------------------------------------------------------------------
  function renderMcq() {
    const tabs = [
      { id: "vocab", label: "Nghe & Chọn từ (4 chọn 1)" },
      { id: "grammar", label: "Trắc nghiệm Ngữ pháp" },
      { id: "fill", label: "Điền từ trong câu" },
      { id: "dialogue", label: "Đọc & Nghe hội thoại" }
    ];

    let body = "";
    if (state.mcqTab === "vocab") body = renderMcqVocab();
    else if (state.mcqTab === "grammar") body = renderMcqGrammar();
    else if (state.mcqTab === "fill") body = renderMcqFill();
    else if (state.mcqTab === "dialogue") body = renderMcqDialogue();

    return `
      ${renderScopeStrip()}
      <div class="subtabs" role="tablist">
        ${tabs
          .map(
            (t) => `
            <button type="button" role="tab" aria-selected="${state.mcqTab === t.id}" class="subtab-btn ${state.mcqTab === t.id ? "active" : ""}" data-mcq-tab="${t.id}">
              ${t.label}
            </button>`
          )
          .join("")}
      </div>
      ${body}
    `;
  }

  function renderMcqVocab() {
    if (state.vocabQuizQuestions.length === 0) buildVocabQuiz(10);
    const qs = state.vocabQuizQuestions;
    const answeredCount = Object.keys(state.vocabQuizAnswers).length;
    const correctCount = qs.filter((q) => state.vocabQuizAnswers[q.id] === q.ans).length;

    const modeButtons = [
      { id: "listen", label: "Chế độ Nghe → Chọn chữ/nghĩa" },
      { id: "viToHz", label: "Nhìn nghĩa → Chọn chữ Hán" },
      { id: "hzToVi", label: "Nhìn chữ Hán → Chọn nghĩa" }
    ];

    return `
      <div class="card">
        <div class="row-actions" style="justify-content:space-between;">
          <div class="row-actions">
            ${modeButtons
              .map(
                (m) => `
                <button type="button" class="ctrl-chip ${state.vocabQuizMode === m.id ? "active" : ""}" data-vquiz-mode="${m.id}">
                  ${m.label}
                </button>`
              )
              .join("")}
          </div>
          <div class="row-actions">
            <span class="tag tag-success">Đúng: ${correctCount}/${answeredCount}</span>
            <button type="button" class="btn btn-primary btn-sm" id="btnNewVocabQuiz">${ICONS.refresh} Tạo bộ 10 câu mới</button>
          </div>
        </div>
        <p class="muted" style="margin:10px 0 0;">Mẹo: Bạn có thể bấm nút loa ngay cạnh <strong>từng phương án A, B, C, D</strong> để nghe phát âm của từ đó trước khi chọn đáp án!</p>
      </div>

      ${qs
        .map((q, idx) => {
          const picked = state.vocabQuizAnswers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.ans;
          const letters = ["A", "B", "C", "D"];

          let promptHtml = "";
          if (state.vocabQuizMode === "listen") {
            promptHtml = `
              <div class="row-actions">
                <span class="quiz-q-num">${idx + 1}</span>
                ${speakBtnHtml(q.word.hz, "Bấm nghe từ cần tìm", "speak-btn-lg")}
                <span class="tag">${esc(q.word.source)} · ${esc(q.word.pos)}</span>
              </div>
              <div class="muted" style="margin-top:6px;">Nghe phát âm và chọn chữ Hán + nghĩa đúng:</div>
            `;
          } else if (state.vocabQuizMode === "viToHz") {
            promptHtml = `
              <div class="row-actions">
                <span class="quiz-q-num">${idx + 1}</span>
                <strong style="font-size:1.08rem;">"${esc(q.word.vi)}"</strong>
                <span class="tag">${esc(q.word.pos)} · ${esc(q.word.source)}</span>
                ${speakBtnHtml(q.word.hz, "Nghe gợi ý")}
              </div>
              <div class="muted" style="margin-top:4px;">Chọn chữ Hán đúng (bấm loa cạnh từng đáp án nếu chưa biết cách đọc):</div>
            `;
          } else {
            promptHtml = `
              <div class="row-actions">
                <span class="quiz-q-num">${idx + 1}</span>
                <span class="hanzi" style="font-size:1.55rem;font-weight:700;">${esc(q.word.hz)}</span>
                <span class="pinyin pinyin-toggleable">${esc(q.word.py)}</span>
                ${speakBtnHtml(q.word.hz, "Nghe phát âm")}
                <span class="tag">${esc(q.word.source)}</span>
              </div>
              <div class="muted" style="margin-top:4px;">Từ trên có nghĩa tiếng Việt là gì?</div>
            `;
          }

          return `
            <div class="quiz-question-card">
              <div style="margin-bottom:12px;">${promptHtml}</div>
              <div class="quiz-options-grid cols-2">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = "";
                    if (isAnswered) {
                      if (oIdx === q.ans) cls = "correct";
                      else if (oIdx === picked) cls = "wrong";
                    }
                    const optLabel =
                      state.vocabQuizMode === "hzToVi"
                        ? `<span>${esc(opt.vi)}</span>`
                        : `<div>
                            <div class="hanzi" style="font-size:1.25rem;font-weight:700;">${esc(opt.hz)}</div>
                            <div class="pinyin pinyin-toggleable" style="font-size:0.82rem;">${esc(opt.py)}</div>
                            ${state.vocabQuizMode === "listen" && isAnswered ? `<div class="muted">${esc(opt.vi)}</div>` : ""}
                          </div>`;
                    return `
                      <div class="option-row">
                        <button type="button" class="option-btn ${cls}" data-vquiz-pick="${esc(q.id)}:${oIdx}">
                          <span class="option-letter">${letters[oIdx]}</span>
                          ${optLabel}
                        </button>
                        ${speakBtnHtml(opt.hz)}
                      </div>`;
                  })
                  .join("")}
              </div>
              ${
                isAnswered
                  ? `<div class="feedback-box ${isCorrect ? "ok" : "bad"}">
                      <div><strong>${isCorrect ? "Chính xác!" : "Chưa chính xác."}</strong> Đáp án: <span class="hanzi">${esc(q.word.hz)}</span> (<span class="pinyin">${esc(q.word.py)}</span>) — <strong>${esc(q.word.vi)}</strong></div>
                      ${q.word.exZh ? `<div class="row-actions"><span>Ví dụ: <span class="hanzi">${esc(q.word.exZh)}</span> — ${esc(q.word.exVi)}</span> ${speakBtnHtml(q.word.exZh)}</div>` : ""}
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderMcqGrammar() {
    const list = getScopedGrammarMcq();
    if (list.length === 0) return `<div class="empty-state">Không có câu hỏi ngữ pháp trong phạm vi này.</div>`;
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="toolbar">
        <span class="tag tag-secondary">${list.length} câu hỏi ngữ pháp (có giải thích & loa phát âm)</span>
        <button type="button" class="btn btn-secondary btn-sm" id="btnResetStaticQuiz">${ICONS.refresh} Làm lại các câu đã chọn</button>
      </div>
      ${list
        .map((q, idx) => {
          const picked = state.staticQuizAnswers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.ans;
          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <strong>${esc(q.q)}</strong>
                  <span class="tag" style="margin-left:6px;">${esc(q.source)}</span>
                </div>
                ${hasChinese(q.q) ? speakBtnHtml(q.q) : ""}
              </div>
              <div class="quiz-options-grid">
                ${q.opts
                  .map((opt, oIdx) => {
                    let cls = "";
                    if (isAnswered) {
                      if (oIdx === q.ans) cls = "correct";
                      else if (oIdx === picked) cls = "wrong";
                    }
                    return `
                      <div class="option-row">
                        <button type="button" class="option-btn ${cls}" data-squiz-pick="${esc(q.id)}:${oIdx}:${q.ans}">
                          <span class="option-letter">${letters[oIdx]}</span>
                          <span class="${hasChinese(opt) ? "hanzi" : ""}">${esc(opt)}</span>
                        </button>
                        ${hasChinese(opt) ? speakBtnHtml(opt) : ""}
                      </div>`;
                  })
                  .join("")}
              </div>
              ${
                isAnswered
                  ? `<div class="feedback-box ${isCorrect ? "ok" : "bad"}">
                      <div><strong>${isCorrect ? "Đúng rồi!" : "Chưa đúng."}</strong> Đáp án đúng: <strong>${letters[q.ans]}. ${esc(q.opts[q.ans])}</strong></div>
                      <div>${esc(q.explain || "")}</div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderMcqFill() {
    const list = getScopedFillMcq();
    if (list.length === 0) return `<div class="empty-state">Hãy chọn phạm vi Tất cả, Bài 1–6 hoặc từng bài cụ thể để luyện điền từ.</div>`;
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="toolbar">
        <span class="tag tag-secondary">${list.length} câu điền từ vào ngữ cảnh</span>
        <button type="button" class="btn btn-secondary btn-sm" id="btnResetStaticQuiz">${ICONS.refresh} Làm lại</button>
      </div>
      ${list
        .map((q, idx) => {
          const picked = state.staticQuizAnswers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.ans;
          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <span class="hanzi" style="font-size:1.15rem;font-weight:600;">${esc(q.sentence)}</span>
                  <span class="tag" style="margin-left:6px;">${esc(q.source)}</span>
                  <div class="muted vi-toggleable" style="margin-top:4px;">Nghĩa: ${esc(q.vi)}</div>
                </div>
                ${speakBtnHtml(q.fullZh, "Nghe cả câu")}
              </div>
              <div class="quiz-options-grid cols-2">
                ${q.opts
                  .map((opt, oIdx) => {
                    let cls = "";
                    if (isAnswered) {
                      if (oIdx === q.ans) cls = "correct";
                      else if (oIdx === picked) cls = "wrong";
                    }
                    return `
                      <div class="option-row">
                        <button type="button" class="option-btn ${cls}" data-squiz-pick="${esc(q.id)}:${oIdx}:${q.ans}">
                          <span class="option-letter">${letters[oIdx]}</span>
                          <span class="hanzi">${esc(opt)}</span>
                        </button>
                        ${speakBtnHtml(opt)}
                      </div>`;
                  })
                  .join("")}
              </div>
              ${
                isAnswered
                  ? `<div class="feedback-box ${isCorrect ? "ok" : "bad"}">
                      <div class="row-actions">
                        <strong>${isCorrect ? "Chính xác!" : "Chưa đúng."}</strong>
                        <span>Câu hoàn chỉnh: <strong class="hanzi">${esc(q.fullZh)}</strong> (${esc(q.vi)})</span>
                        ${speakBtnHtml(q.fullZh)}
                      </div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderMcqDialogue() {
    const lessons = getFilteredLessons();
    const letters = ["A", "B", "C", "D"];
    let html = "";

    lessons.forEach((l) => {
      const qs = (l.listeningMcq || []).map((q, i) => ({
        id: `l${l.id}-lst-${i}`,
        kind: "Nghe hội thoại",
        dialogueIdx: q.dialogueIdx,
        q: q.q,
        vi: q.vi,
        opts: q.opts,
        ans: q.ans
      })).concat(
        (l.readingMcq || []).map((q, i) => ({
          id: `l${l.id}-rd-${i}`,
          kind: "Đọc hiểu",
          dialogueIdx: null,
          q: q.q,
          vi: "",
          opts: q.opts,
          ans: q.ans
        }))
      );

      if (qs.length === 0) return;

      html += `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${esc(l.code)} — ${esc(l.titleZh)} (${esc(l.titleVi)})</h3>
            <span class="tag tag-secondary">${qs.length} câu hỏi</span>
          </div>
          ${qs
            .map((item, idx) => {
              const picked = state.staticQuizAnswers[item.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === item.ans;
              const dlg = item.dialogueIdx !== null ? l.dialogues[item.dialogueIdx] : null;
              return `
                <div class="quiz-question-card" style="background:var(--surface-2);">
                  <div class="quiz-q-head">
                    <div>
                      <span class="tag ${item.kind === "Nghe hội thoại" ? "tag-primary" : "tag-secondary"}">${item.kind}</span>
                      <div style="margin-top:6px;">
                        <span class="quiz-q-num">${idx + 1}</span>
                        <strong class="${hasChinese(item.q) ? "hanzi" : ""}">${esc(item.q)}</strong>
                      </div>
                      ${item.vi ? `<div class="muted vi-toggleable" style="margin-top:3px;">${esc(item.vi)}</div>` : ""}
                    </div>
                    <div class="row-actions">
                      ${dlg ? `<button type="button" class="btn btn-primary btn-sm" data-play-dialogue="${l.id}:${item.dialogueIdx}">${ICONS.play} Nghe hội thoại</button>` : ""}
                      ${hasChinese(item.q) ? speakBtnHtml(item.q) : ""}
                    </div>
                  </div>
                  <div class="quiz-options-grid">
                    ${item.opts
                      .map((opt, oIdx) => {
                        let cls = "";
                        if (isAnswered) {
                          if (oIdx === item.ans) cls = "correct";
                          else if (oIdx === picked) cls = "wrong";
                        }
                        return `
                          <div class="option-row">
                            <button type="button" class="option-btn ${cls}" style="background:var(--surface);" data-squiz-pick="${esc(item.id)}:${oIdx}:${item.ans}">
                              <span class="option-letter">${letters[oIdx]}</span>
                              <span class="${hasChinese(opt) ? "hanzi" : ""}">${esc(opt)}</span>
                            </button>
                            ${hasChinese(opt) ? speakBtnHtml(opt) : ""}
                          </div>`;
                      })
                      .join("")}
                  </div>
                  ${
                    isAnswered
                      ? `<div class="feedback-box ${isCorrect ? "ok" : "bad"}">
                          <strong>${isCorrect ? "Chính xác!" : "Chưa đúng."}</strong> Đáp án: <strong>${letters[item.ans]}. ${esc(item.opts[item.ans])}</strong>
                        </div>`
                      : ""
                  }
                </div>`;
            })
            .join("")}
        </div>`;
    });

    return html || `<div class="empty-state">Không có câu hỏi hội thoại trong phạm vi này.</div>`;
  }

  // --------------------------------------------------------------------------
  // VIEW 4: ESSAY / WRITING (TỰ LUẬN: SẮP XẾP CÂU, DỊCH VIỆT-TRUNG, TRUNG-VIỆT, HỘI THOẠI)
  // --------------------------------------------------------------------------
  function renderEssay() {
    const tabs = [
      { id: "reorder", label: "1. Sắp xếp thành câu" },
      { id: "viToZh", label: "2. Dịch Việt → Trung" },
      { id: "zhToVi", label: "3. Dịch Trung → Việt" },
      { id: "dialogue", label: "4. Hoàn thành hội thoại" }
    ];

    let body = "";
    if (state.essayTab === "reorder") body = renderEssayReorder();
    else if (state.essayTab === "viToZh") body = renderEssayViToZh();
    else if (state.essayTab === "zhToVi") body = renderEssayZhToVi();
    else if (state.essayTab === "dialogue") body = renderEssayDialogue();

    return `
      ${renderScopeStrip()}
      <div class="subtabs" role="tablist">
        ${tabs
          .map(
            (t) => `
            <button type="button" role="tab" aria-selected="${state.essayTab === t.id}" class="subtab-btn ${state.essayTab === t.id ? "active" : ""}" data-essay-tab="${t.id}">
              ${t.label}
            </button>`
          )
          .join("")}
      </div>
      ${body}
    `;
  }

  function renderEssayReorder() {
    const list = getScopedWriting("reorder");
    if (list.length === 0) return `<div class="empty-state">Hãy chọn phạm vi Tất cả, Bài 1–6 hoặc từng bài cụ thể để luyện sắp xếp câu.</div>`;

    return `
      <div class="card">
        <p class="muted" style="margin:0;">Bấm lần lượt các thẻ từ bên dưới để ghép thành câu tiếng Trung đúng ngữ pháp. Bấm vào thẻ đã chọn để gỡ ra. Có thể bấm nút loa từng từ hoặc nghe đáp án chuẩn!</p>
      </div>
      ${list
        .map((item, idx) => {
          const pickedIndices = state.reorderSelected[item.id] || [];
          // Deterministic shuffle per item id
          if (!item._shuffled) {
            item._shuffled = item.tokens.map((t, ti) => ({ t, ti })).sort((a, b) => {
              const ha = (a.t.charCodeAt(0) * 31 + idx * 7 + a.ti * 13) % 97;
              const hb = (b.t.charCodeAt(0) * 31 + idx * 7 + b.ti * 13) % 97;
              return ha - hb;
            });
          }
          const builtText = pickedIndices.map((sIdx) => item._shuffled[sIdx].t).join("");
          const checkRes = state.reorderChecked[item.id];

          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <strong>Nghĩa tiếng Việt:</strong> <span class="vi-text">${esc(item.vi)}</span>
                  <span class="tag" style="margin-left:6px;">${esc(item.source)}</span>
                </div>
                ${speakBtnHtml(item.answer, "Nghe gợi ý")}
              </div>

              <div class="answer-dropzone" aria-label="Câu bạn đang ghép">
                ${
                  pickedIndices.length === 0
                    ? `<span class="muted">Bấm vào các thẻ từ bên dưới để xếp câu...</span>`
                    : pickedIndices
                        .map(
                          (sIdx, pos) => `
                          <button type="button" class="word-chip selected-chip" data-reorder-remove="${esc(item.id)}:${pos}">
                            ${esc(item._shuffled[sIdx].t)}
                          </button>`
                        )
                        .join("")
                }
              </div>

              <div class="word-bank">
                ${item._shuffled
                  .map((tok, sIdx) => {
                    const isUsed = pickedIndices.includes(sIdx);
                    return `
                      <button type="button" class="word-chip ${isUsed ? "used" : ""}" data-reorder-add="${esc(item.id)}:${sIdx}">
                        ${esc(tok.t)}
                      </button>`;
                  })
                  .join("")}
              </div>

              <div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-reorder-check="${esc(item.id)}" data-expected="${esc(item.answer)}">Kiểm tra</button>
                <button type="button" class="btn btn-secondary btn-sm" data-reorder-clear="${esc(item.id)}">Xóa xếp lại</button>
                <button type="button" class="btn btn-secondary btn-sm" data-reorder-reveal="${esc(item.id)}">${ICONS.eye} Xem đáp án</button>
              </div>

              ${
                checkRes
                  ? `<div class="feedback-box ${checkRes === "ok" ? "ok" : checkRes === "reveal" ? "info" : "bad"}">
                      <div>
                        <strong>${checkRes === "ok" ? "Chính xác tuyệt đối!" : checkRes === "reveal" ? "Đáp án chuẩn:" : "Chưa khớp thứ tự."}</strong>
                        ${checkRes === "bad" ? ` Bạn xếp: <span class="hanzi">${esc(builtText || "(trống)")}</span>` : ""}
                      </div>
                      <div class="row-actions">
                        <span class="hanzi" style="font-size:1.15rem;font-weight:700;">${esc(item.answer)}</span>
                        <span class="pinyin">${esc(item.py)}</span>
                        ${speakBtnHtml(item.answer, "Nghe chuẩn")}
                      </div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderEssayViToZh() {
    const list = getScopedWriting("viToZh");
    if (list.length === 0) return `<div class="empty-state">Không có bài dịch Việt → Trung trong phạm vi này.</div>`;

    return `
      <div class="card">
        <p class="muted" style="margin:0;">Nhập bản dịch tiếng Trung (chữ Hán hoặc Pinyin) vào ô bên dưới, sau đó bấm <strong>Kiểm tra / Xem đáp án</strong> để đối chiếu và nghe phát âm chuẩn.</p>
      </div>
      ${list
        .map((item, idx) => {
          const check = state.essayChecked[item.id];
          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <strong>${esc(item.vi)}</strong>
                  <span class="tag" style="margin-left:6px;">${esc(item.source)}</span>
                </div>
                ${speakBtnHtml(item.zh, "Nghe mẫu")}
              </div>
              <input type="text" class="essay-input hanzi" id="inp-${esc(item.id)}" value="${esc((check && check.userVal) || "")}" placeholder="Gõ chữ Hán hoặc Pinyin của bạn vào đây...">
              <div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-essay-check-zh="${esc(item.id)}" data-expected-zh="${esc(item.zh)}" data-expected-py="${esc(item.py)}">Kiểm tra & Xem đáp án</button>
              </div>
              ${
                check
                  ? `<div class="feedback-box ${check.status}">
                      <div><strong>${check.status === "ok" ? "Rất tốt! Khớp đáp án chuẩn." : "Đáp án gợi ý để đối chiếu:"}</strong></div>
                      <div class="row-actions">
                        <span class="hanzi" style="font-size:1.2rem;font-weight:700;">${esc(item.zh)}</span>
                        <span class="pinyin">${esc(item.py)}</span>
                        ${speakBtnHtml(item.zh, "Nghe phát âm")}
                      </div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderEssayZhToVi() {
    const list = getScopedWriting("zhToVi");
    if (list.length === 0) return `<div class="empty-state">Không có bài dịch Trung → Việt trong phạm vi này.</div>`;

    return `
      <div class="card">
        <p class="muted" style="margin:0;">Nghe hoặc đọc câu tiếng Trung, nhập nghĩa tiếng Việt của bạn rồi bấm <strong>Xem đáp án chuẩn</strong> để tự đối chiếu.</p>
      </div>
      ${list
        .map((item, idx) => {
          const check = state.essayChecked[item.id];
          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <span class="hanzi" style="font-size:1.25rem;font-weight:700;">${esc(item.zh)}</span>
                  <span class="tag" style="margin-left:6px;">${esc(item.source)}</span>
                  <div class="pinyin pinyin-toggleable" style="margin-top:4px;">${esc(item.py)}</div>
                </div>
                ${speakBtnHtml(item.zh, "Nghe câu", "speak-btn-lg")}
              </div>
              <input type="text" class="essay-input" id="inp-${esc(item.id)}" value="${esc((check && check.userVal) || "")}" placeholder="Nhập bản dịch tiếng Việt của bạn...">
              <div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-essay-reveal-vi="${esc(item.id)}">${ICONS.eye} Xem đáp án dịch chuẩn</button>
              </div>
              ${
                check
                  ? `<div class="feedback-box info">
                      <div><strong>Đáp án chuẩn:</strong> ${esc(item.vi)}</div>
                      <div class="pinyin">${esc(item.py)}</div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  function renderEssayDialogue() {
    const list = getScopedWriting("completeDialogue");
    if (list.length === 0) return `<div class="empty-state">Không có bài hoàn thành hội thoại trong phạm vi này.</div>`;

    return `
      <div class="card">
        <p class="muted" style="margin:0;">Đọc câu thoại A và điền câu đáp B phù hợp ngữ cảnh thi nói/viết. Có nút nghe câu A và xem gợi ý + đáp án mẫu.</p>
      </div>
      ${list
        .map((item, idx) => {
          const check = state.essayChecked[item.id];
          return `
            <div class="quiz-question-card">
              <div class="quiz-q-head">
                <div>
                  <span class="quiz-q-num">${idx + 1}</span>
                  <span class="tag">${esc(item.source)}</span>
                  <div class="hanzi" style="font-size:1.1rem;margin-top:6px;">${esc(item.promptA)}</div>
                  <div class="hanzi" style="font-size:1.1rem;color:var(--primary);">${esc(item.promptB)}</div>
                  <div class="muted" style="margin-top:4px;">Gợi ý tình huống: ${esc(item.hint)}</div>
                </div>
                ${speakBtnHtml(item.promptA, "Nghe câu A")}
              </div>
              <input type="text" class="essay-input hanzi" id="inp-${esc(item.id)}" value="${esc((check && check.userVal) || "")}" placeholder="Nhập câu trả lời tiếng Trung vào chỗ trống...">
              <div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-essay-check-zh="${esc(item.id)}" data-expected-zh="${esc(item.answer)}" data-expected-py="${esc(item.py)}">Kiểm tra & Xem gợi ý đáp án</button>
              </div>
              ${
                check
                  ? `<div class="feedback-box ${check.status}">
                      <div><strong>${check.status === "ok" ? "Chính xác!" : "Đáp án gợi ý chuẩn:"}</strong></div>
                      <div class="row-actions">
                        <span class="hanzi" style="font-size:1.15rem;font-weight:700;">${esc(item.answer)}</span>
                        <span class="pinyin">${esc(item.py)}</span>
                        ${speakBtnHtml(item.answer, "Nghe đáp án")}
                      </div>
                    </div>`
                  : ""
              }
            </div>`;
        })
        .join("")}
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW 5: FINAL MOCK EXAM (ĐỀ THI THỬ CUỐI KỲ HSK 1)
  // --------------------------------------------------------------------------
  function renderExam() {
    const letters = ["A", "B", "C"];
    const totalObj =
      MOCK_EXAM.part1Listening.length +
      MOCK_EXAM.part2Matching.questions.length +
      MOCK_EXAM.part3FillBank.questions.length +
      MOCK_EXAM.part4Reading.length;

    let score = 0;
    if (state.examSubmitted) {
      MOCK_EXAM.part1Listening.forEach((q) => {
        if (state.examAnswers[q.id] === q.ans) score++;
      });
      MOCK_EXAM.part2Matching.questions.forEach((q) => {
        if (state.examAnswers[`M${q.num}`] === q.ans) score++;
      });
      MOCK_EXAM.part3FillBank.questions.forEach((q) => {
        if (state.examAnswers[`F${q.num}`] === q.ans) score++;
      });
      MOCK_EXAM.part4Reading.forEach((q) => {
        if (state.examAnswers[`R${q.num}`] === q.ans) score++;
      });
    }
    const score10 = ((score / totalObj) * 10).toFixed(1);

    return `
      <div class="hero-banner">
        <h1 class="hero-title">${esc(MOCK_EXAM.title)}</h1>
        <p class="hero-desc">${esc(MOCK_EXAM.subtitle)}</p>
        <div class="row-actions" style="margin-top:12px;">
          <span class="tag tag-primary">21 câu Trắc nghiệm chuẩn HSK 1</span>
          <span class="tag tag-success">5 câu Tự luận cuối kỳ</span>
          <span class="tag tag-secondary">Mẹo: Tắt Pinyin trên thanh tiêu đề để thi thử giống thật!</span>
        </div>
      </div>

      ${
        state.examSubmitted
          ? `<div class="score-summary-bar">
              <div>
                <div style="font-size:1.3rem;font-weight:800;color:var(--primary);">Kết quả Trắc nghiệm: ${score} / ${totalObj} câu (${score10} / 10 điểm)</div>
                <div class="muted">Xem đáp án chi tiết, dịch nghĩa và bấm loa nghe lại từng câu bên dưới.</div>
              </div>
              <button type="button" class="btn btn-secondary" id="btnResetExam">${ICONS.refresh} Làm lại đề thi</button>
            </div>`
          : ""
      }

      <!-- PART 1: LISTENING -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Phần 1 · Nghe hiểu chọn đáp án đúng (6 câu)</h2>
          <span class="tag tag-primary">Bấm loa nghe câu & từng phương án</span>
        </div>
        ${MOCK_EXAM.part1Listening
          .map((q, idx) => {
            const picked = state.examAnswers[q.id];
            return `
              <div class="quiz-question-card" style="background:var(--surface-2);">
                <div class="quiz-q-head">
                  <div>
                    <span class="quiz-q-num">${idx + 1}</span>
                    <strong>${esc(q.question)}</strong>
                    ${
                      state.examSubmitted
                        ? `<div class="hanzi" style="margin-top:6px;">Lời đọc: ${esc(q.audioText)}</div>
                           <div class="pinyin pinyin-toggleable">${esc(q.py)}</div>
                           <div class="muted vi-toggleable">${esc(q.vi)}</div>`
                        : ""
                    }
                  </div>
                  ${speakBtnHtml(q.audioText, "Nghe đề bài", "speak-btn-lg")}
                </div>
                <div class="quiz-options-grid">
                  ${q.opts
                    .map((opt, oIdx) => {
                      let cls = picked === oIdx ? "selected" : "";
                      if (state.examSubmitted) {
                        if (oIdx === q.ans) cls = "correct";
                        else if (picked === oIdx) cls = "wrong";
                      }
                      return `
                        <div class="option-row">
                          <button type="button" class="option-btn ${cls}" style="background:var(--surface);" data-exam-pick="${esc(q.id)}:${oIdx}">
                            <span class="option-letter">${letters[oIdx]}</span>
                            <div>
                              <span class="hanzi" style="font-weight:700;">${esc(opt.zh)}</span>
                              <span class="pinyin pinyin-toggleable" style="margin-left:6px;">${esc(opt.py)}</span>
                              <span class="muted vi-toggleable" style="margin-left:6px;">(${esc(opt.vi)})</span>
                            </div>
                          </button>
                          ${speakBtnHtml(opt.zh)}
                        </div>`;
                    })
                    .join("")}
                </div>
                ${
                  state.examSubmitted
                    ? `<div class="feedback-box ${picked === q.ans ? "ok" : "bad"}">
                        <strong>${picked === q.ans ? "Đúng!" : "Sai."}</strong> ${esc(q.explain)}
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>

      <!-- PART 2: MATCHING Q&A -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Phần 2 · Nối câu đối đáp (Câu 26–30 chuẩn Đề thi thử)</h2>
        </div>
        <div class="vocab-grid" style="margin-bottom:14px;">
          ${MOCK_EXAM.part2Matching.bank
            .map(
              (b) => `
              <div class="example-row">
                <div>
                  <span class="tag tag-secondary">${b.key}</span>
                  <span class="hanzi" style="font-weight:700;margin-left:6px;">${esc(b.zh)}</span>
                  <span class="pinyin pinyin-toggleable" style="margin-left:6px;">${esc(b.py)}</span>
                  <span class="muted vi-toggleable" style="margin-left:6px;">— ${esc(b.vi)}</span>
                </div>
                ${speakBtnHtml(b.zh)}
              </div>`
            )
            .join("")}
        </div>
        ${MOCK_EXAM.part2Matching.questions
          .map((q) => {
            const key = `M${q.num}`;
            const picked = state.examAnswers[key];
            return `
              <div class="quiz-question-card" style="background:var(--surface-2);">
                <div class="quiz-q-head">
                  <div>
                    <span class="quiz-q-num">${q.num}</span>
                    <span class="hanzi" style="font-size:1.12rem;font-weight:700;">${esc(q.zh)}</span>
                    <div class="pinyin pinyin-toggleable">${esc(q.py)}</div>
                    <div class="muted vi-toggleable">${esc(q.vi)}</div>
                  </div>
                  ${speakBtnHtml(q.zh)}
                </div>
                <div class="row-actions">
                  ${MOCK_EXAM.part2Matching.bank
                    .map((b) => {
                      let cls = picked === b.key ? "selected" : "";
                      if (state.examSubmitted) {
                        if (b.key === q.ans) cls = "correct";
                        else if (picked === b.key) cls = "wrong";
                      }
                      return `<button type="button" class="option-btn ${cls}" style="flex:0 0 auto;min-width:60px;justify-content:center;background:var(--surface);" data-exam-pick-str="${key}:${b.key}"><strong>${b.key}</strong></button>`;
                    })
                    .join("")}
                </div>
                ${
                  state.examSubmitted
                    ? `<div class="feedback-box ${picked === q.ans ? "ok" : "bad"}">
                        <strong>${picked === q.ans ? "Đúng!" : "Đáp án đúng: " + q.ans}</strong> — ${esc(q.explain)}
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>

      <!-- PART 3: WORD BANK FILL -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Phần 3 · Chọn từ trong khung điền vào chỗ trống (Câu 31–35)</h2>
        </div>
        <div class="vocab-grid" style="margin-bottom:14px;">
          ${MOCK_EXAM.part3FillBank.bank
            .map(
              (b) => `
              <div class="example-row">
                <div>
                  <span class="tag tag-secondary">${b.key}</span>
                  <span class="hanzi" style="font-weight:700;margin-left:6px;">${esc(b.zh)}</span>
                  <span class="pinyin pinyin-toggleable" style="margin-left:6px;">${esc(b.py)}</span>
                  <span class="muted vi-toggleable" style="margin-left:6px;">(${esc(b.vi)})</span>
                </div>
                ${speakBtnHtml(b.zh)}
              </div>`
            )
            .join("")}
        </div>
        ${MOCK_EXAM.part3FillBank.questions
          .map((q) => {
            const key = `F${q.num}`;
            const picked = state.examAnswers[key];
            return `
              <div class="quiz-question-card" style="background:var(--surface-2);">
                <div class="quiz-q-head">
                  <div>
                    <span class="quiz-q-num">${q.num}</span>
                    <span class="hanzi" style="font-size:1.12rem;font-weight:700;">${esc(q.zh)}</span>
                    <div class="pinyin pinyin-toggleable">${esc(q.py)}</div>
                    <div class="muted vi-toggleable">${esc(q.vi)}</div>
                  </div>
                  ${speakBtnHtml(q.fullZh, "Nghe câu hoàn chỉnh")}
                </div>
                <div class="row-actions">
                  ${MOCK_EXAM.part3FillBank.bank
                    .map((b) => {
                      let cls = picked === b.key ? "selected" : "";
                      if (state.examSubmitted) {
                        if (b.key === q.ans) cls = "correct";
                        else if (picked === b.key) cls = "wrong";
                      }
                      return `<button type="button" class="option-btn ${cls}" style="flex:0 0 auto;background:var(--surface);" data-exam-pick-str="${key}:${b.key}"><strong>${b.key}.</strong> <span class="hanzi">${esc(b.zh)}</span></button>`;
                    })
                    .join("")}
                </div>
                ${
                  state.examSubmitted
                    ? `<div class="feedback-box ${picked === q.ans ? "ok" : "bad"}">
                        <strong>${picked === q.ans ? "Đúng!" : "Đáp án đúng: " + q.ans}</strong> — <span class="hanzi">${esc(q.fullZh)}</span> (${esc(q.explain)})
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>

      <!-- PART 4: READING COMPREHENSION -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Phần 4 · Đọc hiểu tình huống (Câu 36–40 chuẩn Đề thi thử)</h2>
        </div>
        ${MOCK_EXAM.part4Reading
          .map((q) => {
            const key = `R${q.num}`;
            const picked = state.examAnswers[key];
            return `
              <div class="quiz-question-card" style="background:var(--surface-2);">
                <div class="quiz-q-head">
                  <div>
                    <span class="quiz-q-num">${q.num}</span>
                    <span class="hanzi" style="font-size:1.12rem;font-weight:700;">${esc(q.passage)}</span>
                    <div class="pinyin pinyin-toggleable">${esc(q.py)}</div>
                    <div class="muted vi-toggleable">${esc(q.vi)}</div>
                    <div style="margin-top:6px;font-weight:700;">${esc(q.question)}</div>
                  </div>
                  ${speakBtnHtml(q.passage)}
                </div>
                <div class="quiz-options-grid">
                  ${q.opts
                    .map((opt, oIdx) => {
                      let cls = picked === oIdx ? "selected" : "";
                      if (state.examSubmitted) {
                        if (oIdx === q.ans) cls = "correct";
                        else if (picked === oIdx) cls = "wrong";
                      }
                      return `
                        <div class="option-row">
                          <button type="button" class="option-btn ${cls}" style="background:var(--surface);" data-exam-pick="${key}:${oIdx}">
                            <span class="option-letter">${letters[oIdx]}</span>
                            <div>
                              <span class="hanzi" style="font-weight:700;">${esc(opt.zh)}</span>
                              <span class="pinyin pinyin-toggleable" style="margin-left:6px;">${esc(opt.py)}</span>
                              <span class="muted vi-toggleable" style="margin-left:6px;">(${esc(opt.vi)})</span>
                            </div>
                          </button>
                          ${speakBtnHtml(opt.zh)}
                        </div>`;
                    })
                    .join("")}
                </div>
                ${
                  state.examSubmitted
                    ? `<div class="feedback-box ${picked === q.ans ? "ok" : "bad"}">
                        <strong>${picked === q.ans ? "Đúng!" : "Sai."}</strong> ${esc(q.explain)}
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>

      <!-- PART 5: FINAL ESSAY -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Phần 5 · Tự luận trọng tâm cuối kỳ (5 câu)</h2>
          <span class="tag tag-success">Tự gõ & đối chiếu đáp án</span>
        </div>
        ${MOCK_EXAM.part5EssayFinal
          .map((e, idx) => {
            const val = state.examAnswers[e.id] || "";
            return `
              <div class="quiz-question-card" style="background:var(--surface-2);">
                <div style="margin-bottom:8px;">
                  <span class="quiz-q-num">TL${idx + 1}</span>
                  <span class="tag">${esc(e.type)}</span>
                  <div style="margin-top:6px;font-weight:700;">${esc(e.prompt)}</div>
                </div>
                <textarea class="essay-textarea hanzi" data-exam-essay="${e.id}" placeholder="Viết câu trả lời tiếng Trung của bạn tại đây...">${esc(val)}</textarea>
                ${
                  state.examSubmitted
                    ? `<div class="feedback-box info">
                        <div class="row-actions">
                          <strong>Đáp án chuẩn:</strong>
                          <span class="hanzi" style="font-size:1.15rem;font-weight:700;">${esc(e.answer)}</span>
                          <span class="pinyin">${esc(e.py)}</span>
                          ${speakBtnHtml(e.answer, "Nghe đáp án")}
                        </div>
                        <div class="muted">Ghi chú ngữ pháp: ${esc(e.hint)}</div>
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>

      <div class="row-actions" style="justify-content:center; margin: 20px 0;">
        ${
          !state.examSubmitted
            ? `<button type="button" class="btn btn-primary" id="btnSubmitExam" style="min-width:240px;">${ICONS.check} Nộp bài & Chấm điểm ngay</button>`
            : `<button type="button" class="btn btn-secondary" id="btnResetExamBottom">${ICONS.refresh} Làm lại đề thi thử</button>`
        }
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Main Render Loop
  // --------------------------------------------------------------------------
  function render() {
    applyGlobalPrefs();
    renderNavigation();

    const mainEl = document.getElementById("mainView");
    if (!mainEl) return;

    if (state.view === "home") mainEl.innerHTML = renderHome();
    else if (state.view === "outline") mainEl.innerHTML = renderOutline();
    else if (state.view === "mcq") mainEl.innerHTML = renderMcq();
    else if (state.view === "essay") mainEl.innerHTML = renderEssay();
    else if (state.view === "exam") mainEl.innerHTML = renderExam();
  }

  // --------------------------------------------------------------------------
  // Event Delegation (Clean, Single Listener Architecture)
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Global header toggles
    document.getElementById("btnTogglePinyin")?.addEventListener("click", () => {
      state.showPinyin = !state.showPinyin;
      safeSet("hsk1_show_pinyin", state.showPinyin ? "1" : "0");
      applyGlobalPrefs();
    });

    document.getElementById("btnToggleVi")?.addEventListener("click", () => {
      state.showVi = !state.showVi;
      safeSet("hsk1_show_vi", state.showVi ? "1" : "0");
      applyGlobalPrefs();
    });

    document.getElementById("btnToggleTheme")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      safeSet("hsk1_theme", state.theme);
      applyGlobalPrefs();
    });

    // Audio speed buttons
    document.querySelectorAll("[data-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = parseFloat(btn.getAttribute("data-speed"));
        window.SpeechEngine.setRate(rate);
        document.querySelectorAll("[data-speed]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
      });
    });

    document.getElementById("btnStopAudio")?.addEventListener("click", () => {
      window.SpeechEngine.stop();
    });

    document.getElementById("voiceSelect")?.addEventListener("change", (e) => {
      window.SpeechEngine.setVoice(e.target.value);
    });

    // Global click delegation
    document.addEventListener("click", (e) => {
      // 1. Pronunciation speaker buttons (highest priority, stop propagation)
      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        e.stopPropagation();
        window.SpeechEngine.speak(speakBtn.getAttribute("data-speak"), speakBtn);
        return;
      }

      // 2. Play entire dialogue
      const dlgBtn = e.target.closest("[data-play-dialogue]");
      if (dlgBtn) {
        const [lid, dIdx] = dlgBtn.getAttribute("data-play-dialogue").split(":").map(Number);
        const lesson = ALL_LESSONS.find((l) => l.id === lid);
        if (lesson && lesson.dialogues[dIdx]) {
          const targetId = dlgBtn.getAttribute("data-target");
          const container = targetId ? document.getElementById(targetId) : null;
          window.SpeechEngine.playDialogue(lesson.dialogues[dIdx].lines, container, dlgBtn);
        }
        return;
      }

      // 3. View switching
      const viewBtn = e.target.closest("[data-view]");
      if (viewBtn) {
        window.SpeechEngine.stop();
        state.view = viewBtn.getAttribute("data-view");
        if (state.view === "mcq" && state.vocabQuizQuestions.length === 0) buildVocabQuiz(10);
        if (state.view === "outline" && state.outlineTab === "flashcard") rebuildFlashcardDeck();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // 4. Jump CTA buttons (from Home cards)
      const jumpBtn = e.target.closest("[data-jump-view]");
      if (jumpBtn) {
        window.SpeechEngine.stop();
        state.view = jumpBtn.getAttribute("data-jump-view");
        const sc = jumpBtn.getAttribute("data-jump-scope");
        if (sc) state.scope = sc;
        const sub = jumpBtn.getAttribute("data-jump-subtab");
        if (sub && state.view === "outline") state.outlineTab = sub;
        buildVocabQuiz(10);
        rebuildFlashcardDeck();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // 5. Scope selection
      const scopeBtn = e.target.closest("[data-scope]");
      if (scopeBtn) {
        window.SpeechEngine.stop();
        state.scope = scopeBtn.getAttribute("data-scope");
        if (state.view === "home") state.view = "outline";
        buildVocabQuiz(10);
        rebuildFlashcardDeck();
        render();
        return;
      }

      // 6. Outline subtabs
      const oTab = e.target.closest("[data-outline-tab]");
      if (oTab) {
        state.outlineTab = oTab.getAttribute("data-outline-tab");
        if (state.outlineTab === "flashcard") rebuildFlashcardDeck();
        render();
        return;
      }

      // 7. MCQ subtabs
      const mTab = e.target.closest("[data-mcq-tab]");
      if (mTab) {
        state.mcqTab = mTab.getAttribute("data-mcq-tab");
        if (state.mcqTab === "vocab" && state.vocabQuizQuestions.length === 0) buildVocabQuiz(10);
        render();
        return;
      }

      // 8. Essay subtabs
      const eTab = e.target.closest("[data-essay-tab]");
      if (eTab) {
        state.essayTab = eTab.getAttribute("data-essay-tab");
        render();
        return;
      }

      // 9. Mastered vocab toggle
      const masterBtn = e.target.closest("[data-toggle-master]");
      if (masterBtn) {
        e.stopPropagation();
        const k = masterBtn.getAttribute("data-toggle-master");
        state.progress.masteredVocab[k] = !state.progress.masteredVocab[k];
        saveProgress();
        render();
        return;
      }

      // 10. Unmastered filter
      if (e.target.closest("#btnOnlyUnmastered")) {
        state.onlyUnmastered = !state.onlyUnmastered;
        render();
        return;
      }

      // 11. Flashcard interactions
      if (e.target.closest("#flashcardBox")) {
        state.flashcardFlipped = !state.flashcardFlipped;
        render();
        return;
      }
      if (e.target.closest("#btnCardPrev")) {
        state.flashcardIdx = (state.flashcardIdx - 1 + state.flashcardDeck.length) % state.flashcardDeck.length;
        state.flashcardFlipped = false;
        render();
        return;
      }
      if (e.target.closest("#btnCardNext")) {
        state.flashcardIdx = (state.flashcardIdx + 1) % state.flashcardDeck.length;
        state.flashcardFlipped = false;
        render();
        return;
      }
      if (e.target.closest("#btnShuffleCards")) {
        state.flashcardDeck = shuffle(state.flashcardDeck);
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        render();
        return;
      }

      // 12. Vocab MCQ mode & answer picking
      const vMode = e.target.closest("[data-vquiz-mode]");
      if (vMode) {
        state.vocabQuizMode = vMode.getAttribute("data-vquiz-mode");
        buildVocabQuiz(10);
        render();
        return;
      }
      if (e.target.closest("#btnNewVocabQuiz")) {
        buildVocabQuiz(10);
        render();
        return;
      }
      const vPick = e.target.closest("[data-vquiz-pick]");
      if (vPick) {
        const [qid, oIdxStr] = vPick.getAttribute("data-vquiz-pick").split(":");
        if (state.vocabQuizAnswers[qid] !== undefined) return;
        const oIdx = parseInt(oIdxStr, 10);
        state.vocabQuizAnswers[qid] = oIdx;
        const qObj = state.vocabQuizQuestions.find((q) => q.id === qid);
        if (qObj) {
          state.progress.mcqTotal += 1;
          if (oIdx === qObj.ans) state.progress.mcqCorrect += 1;
          saveProgress();
        }
        render();
        return;
      }

      // 13. Static MCQ answer picking (Grammar / Fill / Dialogue)
      const sPick = e.target.closest("[data-squiz-pick]");
      if (sPick) {
        const [qid, oIdxStr, ansStr] = sPick.getAttribute("data-squiz-pick").split(":");
        if (state.staticQuizAnswers[qid] !== undefined) return;
        const oIdx = parseInt(oIdxStr, 10);
        const ans = parseInt(ansStr, 10);
        state.staticQuizAnswers[qid] = oIdx;
        state.progress.mcqTotal += 1;
        if (oIdx === ans) state.progress.mcqCorrect += 1;
        saveProgress();
        render();
        return;
      }
      if (e.target.closest("#btnResetStaticQuiz")) {
        state.staticQuizAnswers = {};
        render();
        return;
      }

      // 14. Essay: Reorder chips
      const rAdd = e.target.closest("[data-reorder-add]");
      if (rAdd) {
        const [id, sIdxStr] = rAdd.getAttribute("data-reorder-add").split(":");
        const sIdx = parseInt(sIdxStr, 10);
        if (!state.reorderSelected[id]) state.reorderSelected[id] = [];
        if (!state.reorderSelected[id].includes(sIdx)) {
          state.reorderSelected[id].push(sIdx);
          delete state.reorderChecked[id];
          render();
        }
        return;
      }
      const rRem = e.target.closest("[data-reorder-remove]");
      if (rRem) {
        const [id, posStr] = rRem.getAttribute("data-reorder-remove").split(":");
        const pos = parseInt(posStr, 10);
        if (state.reorderSelected[id]) {
          state.reorderSelected[id].splice(pos, 1);
          delete state.reorderChecked[id];
          render();
        }
        return;
      }
      const rClear = e.target.closest("[data-reorder-clear]");
      if (rClear) {
        const id = rClear.getAttribute("data-reorder-clear");
        state.reorderSelected[id] = [];
        delete state.reorderChecked[id];
        render();
        return;
      }
      const rReveal = e.target.closest("[data-reorder-reveal]");
      if (rReveal) {
        const id = rReveal.getAttribute("data-reorder-reveal");
        state.reorderChecked[id] = "reveal";
        render();
        return;
      }
      const rCheck = e.target.closest("[data-reorder-check]");
      if (rCheck) {
        const id = rCheck.getAttribute("data-reorder-check");
        const expected = rCheck.getAttribute("data-expected");
        const list = getScopedWriting("reorder");
        const item = list.find((it) => it.id === id);
        const picked = state.reorderSelected[id] || [];
        const built = item && item._shuffled ? picked.map((sIdx) => item._shuffled[sIdx].t).join("") : "";
        const ok = normalizeChineseCompare(built) === normalizeChineseCompare(expected);
        state.reorderChecked[id] = ok ? "ok" : "bad";
        if (ok) {
          state.progress.essayDone[id] = true;
          saveProgress();
        }
        render();
        return;
      }

      // 15. Essay: Viet -> Zh & Dialogue Completion check
      const eCheckZh = e.target.closest("[data-essay-check-zh]");
      if (eCheckZh) {
        const id = eCheckZh.getAttribute("data-essay-check-zh");
        const expZh = eCheckZh.getAttribute("data-expected-zh");
        const expPy = eCheckZh.getAttribute("data-expected-py");
        const inp = document.getElementById(`inp-${id}`);
        const userVal = inp ? inp.value.trim() : "";
        const normUser = normalizeChineseCompare(userVal);
        const isMatch =
          normUser.length > 0 &&
          (normUser === normalizeChineseCompare(expZh) || normUser === normalizeChineseCompare(expPy));
        state.essayChecked[id] = { userVal, status: isMatch ? "ok" : "info" };
        state.progress.essayDone[id] = true;
        saveProgress();
        render();
        return;
      }

      // 16. Essay: Zh -> Viet reveal
      const eRevealVi = e.target.closest("[data-essay-reveal-vi]");
      if (eRevealVi) {
        const id = eRevealVi.getAttribute("data-essay-reveal-vi");
        const inp = document.getElementById(`inp-${id}`);
        state.essayChecked[id] = { userVal: inp ? inp.value.trim() : "", status: "info" };
        state.progress.essayDone[id] = true;
        saveProgress();
        render();
        return;
      }

      // 17. Mock Exam picking & submit
      const exPick = e.target.closest("[data-exam-pick]");
      if (exPick && !state.examSubmitted) {
        const [k, v] = exPick.getAttribute("data-exam-pick").split(":");
        state.examAnswers[k] = parseInt(v, 10);
        render();
        return;
      }
      const exPickStr = e.target.closest("[data-exam-pick-str]");
      if (exPickStr && !state.examSubmitted) {
        const [k, v] = exPickStr.getAttribute("data-exam-pick-str").split(":");
        state.examAnswers[k] = v;
        render();
        return;
      }
      if (e.target.closest("#btnSubmitExam")) {
        state.examSubmitted = true;
        const totalObj =
          MOCK_EXAM.part1Listening.length +
          MOCK_EXAM.part2Matching.questions.length +
          MOCK_EXAM.part3FillBank.questions.length +
          MOCK_EXAM.part4Reading.length;
        let sc = 0;
        MOCK_EXAM.part1Listening.forEach((q) => { if (state.examAnswers[q.id] === q.ans) sc++; });
        MOCK_EXAM.part2Matching.questions.forEach((q) => { if (state.examAnswers[`M${q.num}`] === q.ans) sc++; });
        MOCK_EXAM.part3FillBank.questions.forEach((q) => { if (state.examAnswers[`F${q.num}`] === q.ans) sc++; });
        MOCK_EXAM.part4Reading.forEach((q) => { if (state.examAnswers[`R${q.num}`] === q.ans) sc++; });
        state.progress.lastExamScore = ((sc / totalObj) * 10).toFixed(1);
        saveProgress();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (e.target.closest("#btnResetExam") || e.target.closest("#btnResetExamBottom")) {
        state.examAnswers = {};
        state.examSubmitted = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    });

    // Live input handlers
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "vocabSearchInput") {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInp = document.getElementById("vocabSearchInput");
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(pos, pos);
        }
      }
      if (e.target && e.target.hasAttribute("data-exam-essay")) {
        state.examAnswers[e.target.getAttribute("data-exam-essay")] = e.target.value;
      }
    });
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    window.SpeechEngine.init();
    window.SpeechEngine.onVoicesReady((voices) => {
      const sel = document.getElementById("voiceSelect");
      const statusText = document.getElementById("audioStatusText");
      const statusDot = document.getElementById("audioStatusDot");
      if (sel) {
        if (voices.length > 0) {
          sel.innerHTML = voices
            .map(
              (v) =>
                `<option value="${esc(v.voiceURI)}" ${v.voiceURI === window.SpeechEngine.selectedVoiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`
            )
            .join("");
          sel.style.display = "inline-block";
          if (statusText) statusText.textContent = "Phát âm tiếng Trung (zh-CN) sẵn sàng";
          if (statusDot) statusDot.classList.remove("warn");
        } else {
          sel.style.display = "none";
          if (statusText) statusText.textContent = "Dùng giọng đọc mặc định zh-CN của thiết bị";
          if (statusDot) statusDot.classList.add("warn");
        }
      }
    });

    // Sync initial speed button highlight
    document.querySelectorAll("[data-speed]").forEach((btn) => {
      const r = parseFloat(btn.getAttribute("data-speed"));
      btn.classList.toggle("active", Math.abs(r - window.SpeechEngine.rate) < 0.05);
    });

    bindEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
