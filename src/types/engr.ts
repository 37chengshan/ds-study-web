import type { EngrChapterName } from './quiz';

export interface EngrLectureMeta {
  id: string;
  chapter: EngrChapterName;
  shortCode: string;
  titleEn: string;
  titleZh: string;
  subtitle: string;
  textbookRef: string;
  weightHint: string;
  icon:
    | 'compass'
    | 'code'
    | 'git-branch'
    | 'rotate-ccw'
    | 'blocks'
    | 'file-code'
    | 'layout-list'
    | 'book-stack'
    | 'cpu'
    | 'binary'
    | 'sparkles'
    | 'folder-search';
}

export interface EngrComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface EngrLectureNote {
  id: string;
  chapter: EngrChapterName;
  shortCode: string;
  titleEn: string;
  titleZh: string;
  sourceInfo: string;
  keyPoints: string[];
  snippetLabel?: string;
  snippetCode?: string;
  pitfalls: string[];
  comparisons?: EngrComparisonTable[];
  missingNote?: string;
}

export interface LangCompareRow {
  dimension: string;
  cpp: string;
  python: string;
  matlab: string;
  note?: string;
}

export interface EngrProgramEntry {
  id: string;
  path: string;
  group: 'cpp' | 'oop' | 'python' | 'data';
  chapter: EngrChapterName;
  title: string;
  focus: string;
  snippet: string;
  hasBug: boolean;
  bugNote?: string;
  keyTakeaway: string;
}

export interface TracerMemoryCell {
  label: string;
  value: string;
  address?: string;
  tone?: 'normal' | 'accent' | 'danger' | 'success' | 'muted' | 'freed';
  pointsTo?: string;
}

export interface TracerStep {
  step: number;
  activeLines: number[]; // 1-based line numbers
  title: string;
  explanation: string;
  output?: string;
  stack: TracerMemoryCell[];
  heap?: TracerMemoryCell[];
  watch?: Array<{ name: string; value: string; changed?: boolean }>;
  badge?: string;
  badgeTone?: 'normal' | 'warn' | 'danger' | 'success';
}

export interface CodeTracerScenario {
  id: string;
  tabLabel: string;
  title: string;
  sourceFile: string;
  summary: string;
  presetInput?: string;
  codeLines: string[];
  steps: TracerStep[];
}

export interface EngrMockPreset {
  id: 'engr-final' | 'engr-ptr-oop' | 'engr-py-review';
  title: string;
  meta: string;
  desc: string;
  minutes: number;
}
