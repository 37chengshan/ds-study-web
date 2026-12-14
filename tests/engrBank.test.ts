import { describe, expect, it } from 'vitest';
import { ENGR_CHAPTER_LIST, ENGR_LECTURE_META, ENGR_MOCK_PRESETS } from '../src/data/engrCatalog';
import { ENGR_LANG_COMPARE_ROWS, ENGR_LECTURE_NOTES, ENGR_PROGRAMS } from '../src/data/engrGuides';
import { ENGR_QUESTION_BY_ID, ENGR_QUESTIONS } from '../src/data/engrQuestions';
import { ENGR_TRACERS } from '../src/data/engrTracers';
import { evaluateShortKeywords, gradeBlanks, gradeObjectiveChoice, normalizeAnswer } from '../src/engine/grader';
import { ALL_QUESTIONS } from '../src/data/questions';
import { ALL_COMBINED_QUESTIONS } from '../src/data/courseBank';

describe('ENGR3200 course integration & data integrity', () => {
  it('contains 70 unique ENGR3200 questions (1001..1070) with zero ID collision against DS (1..133)', () => {
    expect(ENGR_QUESTIONS).toHaveLength(70);
    const dsIds = new Set(ALL_QUESTIONS.map((q) => q.id));
    for (let id = 1001; id <= 1070; id++) {
      expect(ENGR_QUESTION_BY_ID.has(id), `Missing ENGR question #${id}`).toBe(true);
      expect(dsIds.has(id), `ID collision with DS on #${id}`).toBe(false);
    }
    expect(ALL_COMBINED_QUESTIONS).toHaveLength(203);
    expect(ENGR_CHAPTER_LIST).toHaveLength(12);
    expect(ENGR_LECTURE_META).toHaveLength(12);
    expect(ENGR_MOCK_PRESETS).toHaveLength(3);
  });

  it('validates answer structures & grader round-trip for every ENGR3200 question', () => {
    for (const q of ENGR_QUESTIONS) {
      expect(q.course).toBe('engr3200');
      expect(q.stemParagraphs.length, `Empty stem on #${q.id}`).toBeGreaterThan(0);
      expect(q.answerText.length, `Empty answer on #${q.id}`).toBeGreaterThan(0);

      if (q.rawType === '选择') {
        expect(q.choiceOptions?.length, `Options != 4 on #${q.id}`).toBe(4);
        expect(['A', 'B', 'C', 'D']).toContain(q.correctChoiceKey);
        expect(gradeObjectiveChoice(q, q.correctChoiceKey!).correct, `Choice failed #${q.id}`).toBe(true);
      } else if (q.rawType === '判断') {
        expect(['对', '错']).toContain(q.correctChoiceKey);
        expect(gradeObjectiveChoice(q, q.correctChoiceKey!).correct, `Judge failed #${q.id}`).toBe(true);
      } else if (q.rawType === '填空' || q.rawType === '代码补全') {
        expect(q.blanks?.length, `Missing blanks on #${q.id}`).toBeGreaterThan(0);
        const canonical = q.blanks!.map((b) => b.strictAnswer ?? b.accepted[0]);
        expect(gradeBlanks(q, canonical).correct, `Blank round-trip failed #${q.id}`).toBe(true);
      } else if (q.rawType === '简答') {
        expect(q.rubricKeywords?.length, `Missing rubric keywords on #${q.id}`).toBeGreaterThan(0);
        const sample = q.rubricKeywords!.map((k) => k.split('|')[0]).join(' ');
        expect(evaluateShortKeywords(q, sample).correct, `Short keyword failed #${q.id}`).toBe(true);
      }
    }
    expect(normalizeAnswer('delete [] d;', true)).toBe(normalizeAnswer('delete[] d;', true));
  });

  it('validates lecture notes, 3-language compare table, program entries, and tracer line bounds', () => {
    expect(ENGR_LECTURE_NOTES.length).toBeGreaterThanOrEqual(11);
    expect(ENGR_LANG_COMPARE_ROWS).toHaveLength(13);
    expect(ENGR_PROGRAMS.length).toBeGreaterThanOrEqual(34);
    expect(ENGR_TRACERS).toHaveLength(4);

    for (const tracer of ENGR_TRACERS) {
      expect(tracer.codeLines.length).toBeGreaterThan(0);
      expect(tracer.steps.length).toBeGreaterThan(0);
      for (const step of tracer.steps) {
        for (const ln of step.activeLines) {
          expect(ln, `Invalid line ${ln} in ${tracer.id}`).toBeGreaterThanOrEqual(1);
          expect(ln, `Line ${ln} out of bounds in ${tracer.id}`).toBeLessThanOrEqual(tracer.codeLines.length);
        }
      }
    }
  });
});
