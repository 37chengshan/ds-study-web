#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const SOURCE_HTML = process.argv[2] || '/Users/cc/Downloads/数据结构_两卷合并_去重与存疑.html';
const OUT_FILE = path.resolve(process.cwd(), 'src/data/rawQuestions.generated.ts');

const CHAPTER_ORDER = [
  '绪论',
  '线性表',
  '栈和队列',
  '串、数组与广义表',
  '树和二叉树',
  '查找',
  '排序',
  '跨章综合填空',
  '设计题',
];

const EXPECTED_CHAPTER_COUNTS = {
  '绪论': 26,
  '线性表': 8,
  '栈和队列': 10,
  '串、数组与广义表': 5,
  '树和二叉树': 26,
  '查找': 27,
  '排序': 21,
  '跨章综合填空': 9,
  '设计题': 1,
};

const EXPECTED_TYPE_COUNTS = {
  '选择': 25,
  '填空': 48,
  '代码补全': 8,
  '判断': 20,
  '简答': 20,
  '计算': 11,
  '设计': 1,
};

const html = fs.readFileSync(SOURCE_HTML, 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;

const main = doc.querySelector('main');
if (!main) throw new Error('No <main> element found in source HTML');

let currentChapter = '';
const items = [];

for (const child of Array.from(main.children)) {
  if (child.tagName === 'H2' && CHAPTER_ORDER.includes(child.id)) {
    currentChapter = child.id;
    continue;
  }
  if (!child.classList.contains('q')) continue;
  if (!currentChapter) throw new Error('Question encountered before chapter heading');

  const noText = child.querySelector('.no')?.textContent?.trim() ?? '';
  const id = Number(noText);
  if (!Number.isInteger(id) || id < 1) throw new Error(`Invalid question id: ${noText}`);

  const isNew = child.getAttribute('data-new') === '1';
  const isDoubt = child.getAttribute('data-doubt') === '1';
  const rawType = child.getAttribute('data-g') ?? '';

  const tags = Array.from(child.querySelectorAll('.qh .tag'));
  let sourceTag = '';
  let scoreLabel = '';
  let isOfficial = false;
  for (const t of tags) {
    const cls = t.className;
    const txt = t.textContent?.trim() ?? '';
    if (cls.includes('dup') || cls.includes('new')) sourceTag = txt;
    else if (cls.includes('off')) isOfficial = true;
    else if (cls.includes('doubt')) continue;
    else scoreLabel = txt;
  }

  const scoreMatch = scoreLabel.match(/([\d.]+)\s*分/);
  const score = scoreMatch ? Number(scoreMatch[1]) : 1;

  const stemEls = Array.from(child.querySelectorAll(':scope > .stem'));
  let codeBlock = '';
  const stemParagraphs = [];
  let optionsRaw = '';

  stemEls.forEach((el, idx) => {
    const clone = el.cloneNode(true);
    const codeEl = clone.querySelector('.code');
    if (codeEl) {
      codeBlock = codeEl.textContent?.replace(/\r\n/g, '\n').trimEnd() ?? '';
      codeEl.remove();
    }
    const text = clone.textContent?.replace(/\r\n/g, '\n').trim() ?? '';
    if (rawType === '选择' && idx === stemEls.length - 1 && /^[A-D]\./.test(text)) {
      optionsRaw = text;
    } else if (text) {
      const pNodes = Array.from(clone.querySelectorAll('p'));
      if (pNodes.length > 0) {
        for (const p of pNodes) {
          const pt = p.textContent?.trim();
          if (pt) stemParagraphs.push(pt);
        }
      } else {
        for (const line of text.split('\n')) {
          const lt = line.trim();
          if (lt) stemParagraphs.push(lt);
        }
      }
    }
  });

  // Parse multiple-choice options A/B/C/D
  let choiceOptions = [];
  if (rawType === '选择' && optionsRaw) {
    const parts = optionsRaw.split(/(?=[A-D]\.\s*)/).map((s) => s.trim()).filter(Boolean);
    choiceOptions = parts.map((p) => {
      const m = p.match(/^([A-D])\.\s*([\s\S]+)$/);
      return m ? { key: m[1], text: m[2].replace(/\u3000+$/, '').trim() } : { key: '', text: p };
    });
    if (choiceOptions.length !== 4) {
      throw new Error(`Expected 4 options for Q#${id}, got ${choiceOptions.length}: ${optionsRaw}`);
    }
  }

  const ansEl = child.querySelector('.ans');
  let answerText = '';
  if (ansEl) {
    const clone = ansEl.cloneNode(true);
    clone.querySelector('.k')?.remove();
    answerText = clone.textContent?.trim() ?? '';
  }

  const tipEl = child.querySelector('.tip');
  let tipKind = '';
  let tipText = '';
  if (tipEl) {
    tipKind = tipEl.querySelector('.k')?.textContent?.trim() ?? '';
    const clone = tipEl.cloneNode(true);
    clone.querySelector('.k')?.remove();
    // Preserve <br> as newline
    clone.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
    tipText = clone.textContent?.trim() ?? '';
  }

  items.push({
    id,
    chapter: currentChapter,
    rawType,
    score,
    scoreLabel,
    sourceTag,
    isNew,
    isDoubt,
    isOfficial,
    stemParagraphs,
    codeBlock: codeBlock || undefined,
    choiceOptions: choiceOptions.length > 0 ? choiceOptions : undefined,
    answerText,
    tipKind: tipKind || undefined,
    tipText: tipText || undefined,
  });
}

// Verify integrity strictly
if (items.length !== 133) {
  throw new Error(`Expected 133 questions, got ${items.length}`);
}

const byChapter = {};
const byType = {};
const idSet = new Set();
for (const q of items) {
  if (idSet.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`);
  idSet.add(q.id);
  byChapter[q.chapter] = (byChapter[q.chapter] || 0) + 1;
  byType[q.rawType] = (byType[q.rawType] || 0) + 1;
}

for (const [k, v] of Object.entries(EXPECTED_CHAPTER_COUNTS)) {
  if (byChapter[k] !== v) throw new Error(`Chapter ${k} mismatch: expected ${v}, got ${byChapter[k]}`);
}
for (const [k, v] of Object.entries(EXPECTED_TYPE_COUNTS)) {
  if (byType[k] !== v) throw new Error(`Type ${k} mismatch: expected ${v}, got ${byType[k]}`);
}
for (let i = 1; i <= 133; i++) {
  if (!idSet.has(i)) throw new Error(`Missing question id #${i}`);
}

const content = `/* Auto-generated from 数据结构_两卷合并_去重与存疑.html via scripts/parse-source-html.mjs — DO NOT EDIT MANUALLY */

export interface RawChoiceOption {
  key: string;
  text: string;
}

export interface RawSourceQuestion {
  id: number;
  chapter: string;
  rawType: '选择' | '填空' | '代码补全' | '判断' | '简答' | '计算' | '设计';
  score: number;
  scoreLabel: string;
  sourceTag: string;
  isNew: boolean;
  isDoubt: boolean;
  isOfficial: boolean;
  stemParagraphs: string[];
  codeBlock?: string;
  choiceOptions?: RawChoiceOption[];
  answerText: string;
  tipKind?: string;
  tipText?: string;
}

export const RAW_SOURCE_QUESTIONS: RawSourceQuestion[] = ${JSON.stringify(items, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, content, 'utf8');
console.log(`Parsed ${items.length} questions losslessly -> ${OUT_FILE}`);
console.log('Chapters:', byChapter);
console.log('Types:', byType);
console.log('New:', items.filter((q) => q.isNew).length, 'Doubt:', items.filter((q) => q.isDoubt).length, 'Official:', items.filter((q) => q.isOfficial).length);
