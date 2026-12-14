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

    const res113Bad = evaluateShortKeywords(q113, '中序有序，高度差不大于2');
    expect(res113Bad.correct).toBe(false);
  });

  it('validates #32 stem order, distinct-pair constraint, #37/#55/#71/#76 variants, and log_2 normalization', () => {
    expect(normalizeAnswer('O(log_2(n))')).toBe(normalizeAnswer('O(log₂n)'));
    expect(normalizeAnswer('O(n*n)')).toBe(normalizeAnswer('O(n^2)'));

    const q32 = QUESTION_BY_ID.get(32)!;
    const valid32 = [
      '2', '实部', '虚部',
      '2', '维数 n', '首地址',
      '3', '首地址', '行数', '列数',
      '1', '首地址',
      '2', '权值', '首地址',
      '2', '首地址', '数据量',
    ];
    expect(gradeBlanks(q32, valid32).correct).toBe(true);

    // Duplicate entries in paired blanks must fail
    const dup32 = [...valid32];
    dup32[2] = '实部';
    dup32[17] = '首地址';
    const dupRes = gradeBlanks(q32, dup32);
    expect(dupRes.correct).toBe(false);
    expect(dupRes.blankResults?.[2].correct).toBe(false);
    expect(dupRes.blankResults?.[17].correct).toBe(false);

    const q37 = QUESTION_BY_ID.get(37)!;
    expect(gradeBlanks(q37, ['完全二叉树']).correct).toBe(true);
    expect(gradeBlanks(q37, ['完全二叉']).correct).toBe(true);

    const q55 = QUESTION_BY_ID.get(55)!;
    expect(gradeBlanks(q55, ['z.i=(c2.r*c1.i-c2.i*c1.r)/x;']).correct).toBe(true);

    const q71 = QUESTION_BY_ID.get(71)!;
    expect(gradeBlanks(q71, ['while(pb){AppNode(a,pb);pb=pb->next;a.p->tail->next=NULL;}']).correct).toBe(true);

    const q76 = QUESTION_BY_ID.get(76)!;
    expect(gradeBlanks(q76, ['m.p[i*m.col+j]+=a.p[i*a.col+k]*b.p[k*b.col+j];']).correct).toBe(true);
  });
});
