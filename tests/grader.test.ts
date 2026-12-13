import { describe, expect, it } from 'vitest';
import { QUESTION_BY_ID } from '../src/data/questions';
import { evaluateShortKeywords, gradeBlanks, gradeObjectiveChoice, normalizeAnswer } from '../src/engine/grader';

describe('smart grading engine & Chaoxing strict pitfall warnings', () => {
  it('grades objective choice and judge questions accurately', () => {
    const q2 = QUESTION_BY_ID.get(2)!;
    expect(gradeObjectiveChoice(q2, 'A').correct).toBe(true);
    expect(gradeObjectiveChoice(q2, 'B').correct).toBe(false);

    const q88 = QUESTION_BY_ID.get(88)!;
    expect(gradeObjectiveChoice(q88, '错').correct).toBe(true);
    expect(gradeObjectiveChoice(q88, '对').correct).toBe(false);
  });

  it('normalizes full-width punctuation, superscripts, and Big-O variants leniently', () => {
    expect(normalizeAnswer('O(n²)')).toBe(normalizeAnswer('O(n^2)'));
    expect(normalizeAnswer('O(nlog₂n)')).toBe(normalizeAnswer('O(n×log(n))'));
    expect(normalizeAnswer('p = p->next ;', true)).toBe(normalizeAnswer('p=p->next;', true));
  });

  it('flags Chaoxing strict pitfalls on #58, #81, and #38 while grading leniently', () => {
    const q58 = QUESTION_BY_ID.get(58)!;
    const res58 = gradeBlanks(q58, ['线性', '顺序', 'O(n^2)', 'O(n^3)']);
    expect(res58.correct).toBe(true);
    expect(res58.strictNotices.some((n) => n.includes('n^2'))).toBe(true);

    const q81 = QUESTION_BY_ID.get(81)!;
    const res81 = gradeBlanks(q81, ['首地址', 'O(n)', 'O(log(n))', 'O(n^2)', 'O(nlog2n)', '堆排序', 'O(n)']);
    expect(res81.correct).toBe(true);
    expect(res81.strictNotices.some((n) => n.includes('log(n)'))).toBe(true);

    const q38 = QUESTION_BY_ID.get(38)!;
    const res38 = gradeBlanks(q38, ['i++, j++;']);
    expect(res38.correct).toBe(true);
    expect(res38.strictNotices.some((n) => n.includes('++i, ++j;'))).toBe(true);
  });

  it('grades calculation questions (#122, #126) and short-answer keyword hits (#113)', () => {
    const q122 = QUESTION_BY_ID.get(122)!;
    expect(gradeBlanks(q122, ['O(n)', 'O(nlog2n)']).correct).toBe(true);
    expect(gradeBlanks(q122, ['O(1)', 'O(nlog2n)']).correct).toBe(false);

    const q113 = QUESTION_BY_ID.get(113)!;
    const res113 = evaluateShortKeywords(q113, '每个节点最大度为2，中序遍历有序，左右子树高度差不大于1');
    expect(res113.correct).toBe(true);
    expect(res113.matchedKeywords).toHaveLength(3);
  });
});
