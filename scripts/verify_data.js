/* Automated integrity & logic tests for HSK 1 Final Exam Review App */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.resolve(__dirname, "..");

function createSandbox() {
  const store = {};
  return {
    window: {},
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
    },
    console,
    setTimeout,
  };
}

const ctx = createSandbox();
ctx.window = ctx;
vm.createContext(ctx);

const files = [
  "js/speech.js",
  "js/data-lessons-1-6.js",
  "js/data-lessons-7-11.js",
  "js/data-lessons-12-15.js",
  "js/data-pdf-special.js",
  "js/data-mock-exam.js",
];

for (const rel of files) {
  const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
  vm.runInContext(code, ctx, { filename: rel });
}

const lessons = [
  ...ctx.HSK1_LESSONS_1_6,
  ...ctx.HSK1_LESSONS_7_11,
  ...ctx.HSK1_LESSONS_12_15,
];

assert.strictEqual(lessons.length, 15, "Must have all 15 lessons");

let totalVocab = 0;
let totalGrammar = 0;
let totalDialogues = 0;
let totalGrammarMcq = 0;
let totalFillMcq = 0;
let totalReadingMcq = 0;
let totalListeningMcq = 0;
let totalWriting = 0;

lessons.forEach((l, idx) => {
  assert.strictEqual(l.id, idx + 1, `Lesson id mismatch at ${idx}`);
  assert(l.vocab.length >= 12, `Lesson ${l.id} vocab too short`);
  totalVocab += l.vocab.length;
  totalGrammar += l.grammar.length;
  totalDialogues += l.dialogues.length;

  l.grammarMcq.forEach((q, qi) => {
    assert(q.ans >= 0 && q.ans < q.opts.length, `Invalid grammarMcq ans in L${l.id} Q${qi}`);
    totalGrammarMcq++;
  });
  l.fillMcq.forEach((q, qi) => {
    assert(q.ans >= 0 && q.ans < q.opts.length, `Invalid fillMcq ans in L${l.id} Q${qi}`);
    totalFillMcq++;
  });
  l.readingMcq.forEach((q, qi) => {
    assert(q.ans >= 0 && q.ans < q.opts.length, `Invalid readingMcq ans in L${l.id} Q${qi}`);
    totalReadingMcq++;
  });
  l.listeningMcq.forEach((q, qi) => {
    assert(q.ans >= 0 && q.ans < q.opts.length, `Invalid listeningMcq ans in L${l.id} Q${qi}`);
    assert(q.dialogueIdx >= 0 && q.dialogueIdx < l.dialogues.length, `Invalid dialogueIdx in L${l.id} Q${qi}`);
    totalListeningMcq++;
  });
  totalWriting +=
    l.writing.reorder.length +
    l.writing.viToZh.length +
    l.writing.zhToVi.length +
    l.writing.completeDialogue.length;
});

const pdf = ctx.HSK1_PDF_SPECIAL;
assert(pdf.extraVocab.length >= 25, "PDF extra vocab incomplete");
assert.strictEqual(pdf.degreeScale.length, 7, "PDF degree scale must have 7 steps");
pdf.pdfMcq.forEach((q, i) => {
  assert(q.ans >= 0 && q.ans < q.opts.length, `Invalid pdfMcq ans at ${i}`);
});

const exam = ctx.HSK1_MOCK_EXAM;
exam.part1Listening.forEach((q, i) => assert(q.ans >= 0 && q.ans < q.opts.length, `Exam P1 ${i}`));
exam.part4Reading.forEach((q, i) => assert(q.ans >= 0 && q.ans < q.opts.length, `Exam P4 ${i}`));
assert.strictEqual(exam.part2Matching.questions.length, 5);
assert.strictEqual(exam.part3FillBank.questions.length, 5);
assert.strictEqual(exam.part5EssayFinal.length, 5);

// Validate SpeechEngine text cleaner
assert.strictEqual(ctx.SpeechEngine.cleanChineseText("🔊你好！（　）"), "你好！，");

// Check app.js parses cleanly with Node syntax check
const appCode = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
new vm.Script(appCode, { filename: "js/app.js" });

console.log("ALL INTEGRITY TESTS PASSED!");
console.log({
  lessons: lessons.length,
  lessonVocabEntries: totalVocab,
  pdfExtraVocab: pdf.extraVocab.length,
  grammarPoints: totalGrammar,
  dialogues: totalDialogues,
  grammarMcq: totalGrammarMcq + pdf.pdfMcq.length,
  fillMcq: totalFillMcq,
  readingMcq: totalReadingMcq,
  listeningMcq: totalListeningMcq,
  writingExercises: totalWriting + pdf.pdfWriting.length,
  mockExamObjective:
    exam.part1Listening.length +
    exam.part2Matching.questions.length +
    exam.part3FillBank.questions.length +
    exam.part4Reading.length,
  mockExamEssay: exam.part5EssayFinal.length,
});
