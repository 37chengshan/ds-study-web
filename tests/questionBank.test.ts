import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS, QUESTION_BY_ID } from '../src/data/questions';

describe('133-question bank lossless integrity & answer verification', () => {
  it('contains all 133 unique question IDs from 1 to 133', () => {
    expect(ALL_QUESTIONS).toHaveLength(133);
    for (let id = 1; id <= 133; id++) {
      expect(QUESTION_BY_ID.has(id), `Missing question #${id}`).toBe(true);
    }
  });

  it('matches exact chapter & type distribution from source HTML', () => {
    const byChapter = new Map<string, number>();
    const byType = new Map<string, number>();
    for (const q of ALL_QUESTIONS) {
      byChapter.set(q.chapter, (byChapter.get(q.chapter) ?? 0) + 1);
      byType.set(q.rawType, (byType.get(q.rawType) ?? 0) + 1);
    }
    expect(Object.fromEntries(byChapter)).toEqual({
      '绪论': 26,
      '线性表': 8,
      '栈和队列': 10,
      '串、数组与广义表': 5,
      '树和二叉树': 26,
      '查找': 27,
      '排序': 21,
      '跨章综合填空': 9,
      '设计题': 1,
    });
    expect(Object.fromEntries(byType)).toEqual({
      '选择': 25,
      '填空': 48,
      '代码补全': 8,
      '判断': 20,
      '简答': 20,
      '计算': 11,
      '设计': 1,
    });
    expect(ALL_QUESTIONS.filter((q) => q.isNew)).toHaveLength(37);
    expect(ALL_QUESTIONS.filter((q) => q.isDoubt)).toHaveLength(11);
    expect(ALL_QUESTIONS.filter((q) => q.isOfficial)).toHaveLength(31);
    expect(QUESTION_BY_ID.get(79)?.duplicateOf).toBe(78);
  });

  it('has valid answer structures for every single question type', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.stemParagraphs.length, `Empty stem on #${q.id}`).toBeGreaterThan(0);
      expect(q.answerText.length, `Empty answer on #${q.id}`).toBeGreaterThan(0);

      if (q.rawType === '选择') {
        expect(q.choiceOptions?.length, `Options != 4 on #${q.id}`).toBe(4);
        expect(['A', 'B', 'C', 'D']).toContain(q.correctChoiceKey);
        expect(q.choiceOptions?.some((o) => o.key === q.correctChoiceKey)).toBe(true);
      } else if (q.rawType === '判断') {
        expect(['对', '错']).toContain(q.correctChoiceKey);
      } else if (q.rawType === '填空' || q.rawType === '代码补全' || q.rawType === '计算') {
        expect(q.blanks?.length, `Missing blanks on #${q.id}`).toBeGreaterThan(0);
        for (const b of q.blanks ?? []) {
          expect(b.accepted.length, `Empty accepted list on #${q.id} blank ${b.index}`).toBeGreaterThan(0);
        }
      } else if (q.rawType === '简答' || q.rawType === '设计') {
        expect(q.rubricKeywords?.length, `Missing rubric keywords on #${q.id}`).toBeGreaterThan(0);
      }
    }
  });

  it('verifies exact blank counts for all multi-blank mega questions', () => {
    const expectedBlanks: Record<number, number> = {
      30: 6,
      32: 18,
      33: 6,
      48: 4,
      52: 2,
      57: 18,
      58: 4,
      59: 3,
      62: 10,
      65: 10,
      67: 14,
      73: 7,
      75: 4,
      77: 5,
      81: 7,
    };
    for (const [idStr, count] of Object.entries(expectedBlanks)) {
      const q = QUESTION_BY_ID.get(Number(idStr))!;
      expect(q.blanks?.length, `Blank count mismatch on #${idStr}`).toBe(count);
    }
  });
});
