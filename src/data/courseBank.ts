import {
  ENGR_CHAPTER_LIST,
  ENGR_CHAPTER_STATS,
  ENGR_MOCK_PRESETS,
  ENGR_QUESTION_TYPE_LIST,
} from './engrCatalog';
import { ENGR_QUESTION_BY_ID, ENGR_QUESTIONS } from './engrQuestions';
import { ALL_QUESTIONS, CHAPTER_LIST, CHAPTER_STATS, QUESTION_BY_ID, QUESTION_TYPE_LIST } from './questions';
import type { ChapterName, CourseId, QuestionType, StudyQuestion } from '../types/quiz';

export { ENGR_MOCK_PRESETS, ENGR_QUESTIONS };

export const ALL_COMBINED_QUESTIONS: readonly StudyQuestion[] = [
  ...ALL_QUESTIONS,
  ...ENGR_QUESTIONS,
];

export function getCourseMeta(course: CourseId) {
  if (course === 'engr3200') {
    return {
      id: 'engr3200' as const,
      shortName: 'ENGR3200',
      fullName: 'ENGR3200 · C++ & Python',
      codeLabel: `ENGR · ${ENGR_QUESTIONS.length}Q`,
      quizNavLabel: `${ENGR_QUESTIONS.length} 题背题`,
      quizNavShort: '背题',
      guidesNavLabel: '讲义与追踪',
      guidesNavShort: '精讲',
      footerText: 'ENGR3200 Advanced Engineering Programming · 11 讲 + 41 源码审计 + 70 题 + 4 套代码步进追踪 · 支持离线单文件与 GitHub Pages',
    };
  }
  return {
    id: 'ds' as const,
    shortName: '数据结构',
    fullName: '数据结构 · 两卷合并',
    codeLabel: `DS · ${ALL_QUESTIONS.length}Q`,
    quizNavLabel: `${ALL_QUESTIONS.length} 题背题`,
    quizNavShort: '背题',
    guidesNavLabel: '专题精讲',
    guidesNavShort: '精讲',
    footerText: '数据结构两卷合并 · 133 题完整背题站与核心专题详讲 · 支持离线单文件与 GitHub Pages',
  };
}

export function getQuestionsForCourse(course: CourseId): readonly StudyQuestion[] {
  return course === 'engr3200' ? ENGR_QUESTIONS : ALL_QUESTIONS;
}

export function getChaptersForCourse(course: CourseId): readonly ChapterName[] {
  return course === 'engr3200' ? ENGR_CHAPTER_LIST : CHAPTER_LIST;
}

export function getChapterStatsForCourse(course: CourseId): ReadonlyArray<{ name: ChapterName; count: number }> {
  return course === 'engr3200' ? ENGR_CHAPTER_STATS : CHAPTER_STATS;
}

export function getQuestionTypesForCourse(course: CourseId): readonly QuestionType[] {
  return course === 'engr3200' ? ENGR_QUESTION_TYPE_LIST : QUESTION_TYPE_LIST;
}

export function getQuestionById(id: number): StudyQuestion | undefined {
  return QUESTION_BY_ID.get(id) ?? ENGR_QUESTION_BY_ID.get(id);
}

export function getCourseForQuestionId(id: number): CourseId {
  return ENGR_QUESTION_BY_ID.has(id) ? 'engr3200' : 'ds';
}

export function parseCourseParam(value: string | null | undefined): CourseId | null {
  if (value === 'ds' || value === 'engr3200') return value;
  return null;
}
