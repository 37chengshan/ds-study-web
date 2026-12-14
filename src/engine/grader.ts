import type { BlankGradeResult, GradeOutcome, StudyQuestion } from '../types/quiz';

/**
 * Normalize user input and accepted answers for lenient matching:
 * - full-width punctuation & spaces -> ASCII
 * - Unicode minus/multiply/superscripts/subscripts -> canonical ASCII
 * - trim, collapse whitespace, lowercase
 */
export function normalizeAnswer(input: string, isCode = false): string {
  let s = input
    .replace(/\u3000/g, ' ')
    .replace(/[（]/g, '(')
    .replace(/[）]/g, ')')
    .replace(/[，、]/g, ',')
    .replace(/[；]/g, ';')
    .replace(/[：]/g, ':')
    .replace(/[−–—－]/g, '-')
    .replace(/[×·＊]/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/ⁿ/g, '^n')
    .replace(/₂/g, '2')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/。$/g, '')
    .trim();

  if (isCode) {
    // Normalize code whitespace around operators and punctuation
    s = s
      .replace(/\s+/g, ' ')
      .replace(/\s*([=+\-*/<>!,;()[\]])\s*/g, '$1')
      .replace(/;+$/g, ';');
    return s;
  }

  s = s.toLowerCase().replace(/\s+/g, '');
  // Normalize common Big-O notation variants: o(log2(n)) / o(log_2(n)) / o(log2n) / o(log(n)) / o(logn)
  s = s
    .replace(/log_2/g, 'log2')
    .replace(/o\(n\*n\)/g, 'o(n^2)')
    .replace(/o\(log2?\(?n\)?\)/g, 'o(log2n)')
    .replace(/o\(n\*?log2?\(?n\)?\)/g, 'o(nlog2n)')
    .replace(/^log2?\(?n\)?$/g, 'log2n')
    .replace(/^n\*?log2?\(?n\)?$/g, 'nlog2n')
    .replace(/o\(n\+n\)=o\(n\)/g, 'o(n)')
    .replace(/2\*m-1/g, '2m-1');

  return s;
}

export function gradeObjectiveChoice(question: StudyQuestion, selectedKey: string): GradeOutcome {
  const expected = question.correctChoiceKey ?? '';
  const correct = selectedKey.trim().toUpperCase() === expected.trim().toUpperCase();
  return {
    correct,
    partialRatio: correct ? 1 : 0,
    strictNotices: question.strictExamNote ? [question.strictExamNote] : [],
  };
}

export function gradeBlanks(question: StudyQuestion, userValues: string[]): GradeOutcome {
  const blanks = question.blanks ?? [];
  const isCode = question.rawType === '代码补全' || question.id === 47;
  const strictNotices: string[] = [];

  if (blanks.length === 0) {
    const raw = (userValues[0] ?? '').trim();
    const ok = normalizeAnswer(raw, isCode) === normalizeAnswer(question.answerText, isCode);
    return {
      correct: ok,
      partialRatio: ok ? 1 : 0,
      strictNotices: question.strictExamNote ? [question.strictExamNote] : [],
    };
  }

  let rightCount = 0;
  const seenDistinctByGroup = new Map<string, Set<string>>();
  const blankResults: BlankGradeResult[] = blanks.map((b, idx) => {
    const userVal = (userValues[idx] ?? '').trim();
    const normUser = normalizeAnswer(userVal, isCode);
    let matched = normUser.length > 0 && b.accepted.some((acc) => normalizeAnswer(acc, isCode) === normUser);
    let duplicateViolation = false;
    if (matched && b.distinctGroup) {
      let used = seenDistinctByGroup.get(b.distinctGroup);
      if (!used) {
        used = new Set<string>();
        seenDistinctByGroup.set(b.distinctGroup, used);
      }
      if (used.has(normUser)) {
        matched = false;
        duplicateViolation = true;
      } else {
        used.add(normUser);
      }
    }
    if (matched) rightCount++;

    let strictWarning = duplicateViolation
      ? '同一题组内的两个要素不可重复填写相同内容'
      : b.strictWarning;
    if (matched && b.strictAnswer && !strictWarning) {
      const exactUser = userVal.replace(/\s+/g, '');
      const exactStrict = b.strictAnswer.replace(/\s+/g, '');
      if (exactUser !== exactStrict) {
        strictWarning = `语义正确；注意超星机考严格标准写法为「${b.strictAnswer}」`;
      }
    }
    if (strictWarning) {
      strictNotices.push(`${b.label}：${strictWarning}`);
    }

    return {
      index: b.index,
      label: b.label,
      userValue: userVal,
      correct: matched,
      strictWarning,
      expected: b.strictAnswer ?? b.accepted[0] ?? '',
    };
  });

  if (question.strictExamNote && !strictNotices.includes(question.strictExamNote)) {
    strictNotices.push(question.strictExamNote);
  }

  return {
    correct: rightCount === blanks.length,
    partialRatio: blanks.length > 0 ? rightCount / blanks.length : 0,
    blankResults,
    strictNotices,
  };
}

export function evaluateShortKeywords(question: StudyQuestion, userText: string): GradeOutcome {
  const keywords = question.rubricKeywords ?? [];
  const norm = userText.toLowerCase().replace(/\s+/g, '');
  const matchedKeywords: string[] = [];
  const missedKeywords: string[] = [];

  for (const kw of keywords) {
    const variants = kw.split('|');
    const hit = variants.some((v) => norm.includes(v.toLowerCase().replace(/\s+/g, '')));
    if (hit) matchedKeywords.push(variants[0]);
    else missedKeywords.push(variants[0]);
  }

  const ratio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0;
  return {
    correct: ratio >= 0.8 && keywords.length > 0,
    partialRatio: ratio,
    matchedKeywords,
    missedKeywords,
    strictNotices: question.strictExamNote ? [question.strictExamNote] : [],
  };
}
