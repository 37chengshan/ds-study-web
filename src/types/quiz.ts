export type ThemeMode = 'light' | 'minimal' | 'eyecare' | 'dark';

export type CourseId = 'ds' | 'engr3200';

export type QuestionType =
  | '选择'
  | '填空'
  | '代码补全'
  | '判断'
  | '简答'
  | '计算'
  | '设计';

export type DsChapterName =
  | '绪论'
  | '线性表'
  | '栈和队列'
  | '串、数组与广义表'
  | '树和二叉树'
  | '查找'
  | '排序'
  | '跨章综合填空'
  | '设计题';

export type EngrChapterName =
  | 'L1 C++ 入门'
  | 'L2 基础语法与 IO'
  | 'L3 分支结构'
  | 'L4 循环与校验'
  | 'L5 函数与参数传递'
  | 'L6 文件 IO 流'
  | 'L7A 数组'
  | 'L7B 字符串与 Vector'
  | 'L8 结构体与类 OOP'
  | 'Pointers 指针与动态内存'
  | 'Python 速成与对比'
  | '课程源码精读';

export type ChapterName = DsChapterName | EngrChapterName;

export type TopicTag =
  | 'complexity'
  | 'bbst'
  | 'code'
  | 'design'
  | 'pointer'
  | 'oop'
  | 'io'
  | 'python'
  | 'finalreview'
  | 'pitfall';

export interface ChoiceOption {
  key: string;
  text: string;
}

export interface BlankSpec {
  index: number;          // 1-based blank index
  label: string;          // e.g. "第 1 空" or "1) 入队"
  accepted: string[];     // canonical + accepted lenient variants
  strictAnswer?: string;  // exact Chaoxing/exam string when different or tricky
  strictWarning?: string; // specific Chaoxing pitfall warning
  options?: string[];     // quick-pick chip options when question provides choices/letters
  distinctGroup?: string; // blanks sharing a group must have distinct normalized answers
}

export interface StudyQuestion {
  id: number;
  course?: CourseId;
  chapter: ChapterName;
  rawType: QuestionType;
  score: number;
  scoreLabel: string;
  sourceTag: string;
  isNew: boolean;
  isDoubt: boolean;
  isOfficial: boolean;
  duplicateOf?: number;       // e.g. #79 -> 78
  stemParagraphs: string[];
  codeBlock?: string;
  choiceOptions?: ChoiceOption[];
  correctChoiceKey?: string;  // 'A'|'B'|'C'|'D' or '对'|'错'
  blanks?: BlankSpec[];       // for 填空 / 代码补全 / 计算
  rubricKeywords?: string[];  // for 简答 / 设计 keyword-hit hints
  answerText: string;
  tipKind?: string;
  tipText?: string;
  topics: TopicTag[];
  deepExplanation?: string;   // Project 1 zero-skip deep explanation
  strictExamNote?: string;    // Highlighted exam scoring pitfall
}

export type MasteryStatus = 'unseen' | 'mastered' | 'mistake' | 'review';

export interface QuestionRecord {
  status: MasteryStatus;
  attempts: number;
  wrongCount: number;
  inMistakeBook: boolean;
  lastAnswer?: string | string[];
  lastCorrect?: boolean;
  updatedAt: number;
}

export interface LastSessionState {
  questionId: number;
  chapter: string;
  rawType: string;
  scope: string;
  viewMode: 'focus' | 'list';
  flashcardMode: boolean;
  updatedAt: number;
}

export interface DailyStat {
  attempted: number;
  correct: number;
}

export interface MockExamHistoryEntry {
  id: string;
  course?: CourseId;
  presetId: string;
  presetTitle: string;
  correctCount: number;
  total: number;
  pct: number;
  durationSec: number;
  wrongIds: number[];
  finishedAt: number;
}

export interface StudyProgressState {
  version: number;
  theme: ThemeMode;
  records: Record<number, QuestionRecord>;
  streak: number;
  bestStreak: number;
  lastSession?: LastSessionState;
  lastSessionByCourse?: Partial<Record<CourseId, LastSessionState>>;
  dailyStats: Record<string, DailyStat>; // YYYY-MM-DD -> stats
  mockHistory: MockExamHistoryEntry[];
}

export interface BlankGradeResult {
  index: number;
  label: string;
  userValue: string;
  correct: boolean;
  strictWarning?: string;
  expected: string;
}

export interface GradeOutcome {
  correct: boolean;
  partialRatio: number; // 0..1
  blankResults?: BlankGradeResult[];
  matchedKeywords?: string[];
  missedKeywords?: string[];
  strictNotices: string[];
}
