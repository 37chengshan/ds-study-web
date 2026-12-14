import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PET_MISTAKE_TEXT, emitPetReaction, getPetCheerText } from '../utils/petCompanion';
import { playSound } from '../utils/sound';
import { applyTweaks, loadTweaks, parseTweaks } from '../utils/tweaks';
import type {
  CourseId, LastSessionState, MasteryStatus, MockExamHistoryEntry, QuestionRecord, StudyProgressState, ThemeMode,
} from '../types/quiz';

export const PROGRESS_STORAGE_KEY = 'ds-study-web:progress:v1';
export const ACTIVE_COURSE_STORAGE_KEY = 'ds-study-web:active-course:v1';
const THEME_ORDER: ThemeMode[] = ['light', 'minimal', 'eyecare', 'dark'];
const VALID_THEMES = new Set<ThemeMode>(THEME_ORDER);

function loadActiveCourse(): CourseId {
  try {
    const raw = globalThis.localStorage?.getItem(ACTIVE_COURSE_STORAGE_KEY);
    if (raw === 'ds' || raw === 'engr3200') return raw;
  } catch {
    // ignore storage errors
  }
  return 'ds';
}

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const DEFAULT_PROGRESS_STATE: StudyProgressState = {
  version: 2,
  theme: 'light',
  records: {},
  streak: 0,
  bestStreak: 0,
  dailyStats: {},
  mockHistory: [],
};

export function sanitizeProgressState(raw: unknown): StudyProgressState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PROGRESS_STATE };
  const parsed = raw as Partial<StudyProgressState>;
  const theme = VALID_THEMES.has(parsed.theme as ThemeMode) ? (parsed.theme as ThemeMode) : 'light';
  return {
    version: 2,
    theme,
    records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
    streak: typeof parsed.streak === 'number' && parsed.streak >= 0 ? parsed.streak : 0,
    bestStreak: typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0 ? parsed.bestStreak : 0,
    lastSession: parsed.lastSession && typeof parsed.lastSession === 'object' ? parsed.lastSession : undefined,
    lastSessionByCourse:
      parsed.lastSessionByCourse && typeof parsed.lastSessionByCourse === 'object'
        ? parsed.lastSessionByCourse
        : undefined,
    dailyStats: parsed.dailyStats && typeof parsed.dailyStats === 'object' ? parsed.dailyStats : {},
    mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory.slice(0, 30) : [],
  };
}

function loadProgress(): StudyProgressState {
  try {
    const raw = globalThis.localStorage?.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS_STATE };
    return sanitizeProgressState(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PROGRESS_STATE };
  }
}

function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const colors: Record<ThemeMode, string> = {
      light: '#EEEDE9',
      minimal: '#FFFFFF',
      eyecare: '#DCE8D8',
      dark: '#1F1E1B',
    };
    meta.setAttribute('content', colors[theme]);
  }
}

interface StudyStoreValue {
  state: StudyProgressState;
  activeCourse: CourseId;
  setActiveCourse: (course: CourseId) => void;
  storageAvailable: boolean;
  setTheme: (theme: ThemeMode) => void;
  cycleTheme: () => void;
  recordAttempt: (questionId: number, correct: boolean, answer?: string | string[], silent?: boolean) => void;
  setStatus: (questionId: number, status: MasteryStatus) => void;
  toggleMistakeBook: (questionId: number, force?: boolean) => void;
  toggleReviewFlag: (questionId: number) => void;
  getLastSessionForCourse: (course: CourseId) => LastSessionState | undefined;
  saveLastSession: (session: Omit<LastSessionState, 'updatedAt'>, course?: CourseId) => void;
  recordMockHistory: (entry: Omit<MockExamHistoryEntry, 'id' | 'finishedAt'>) => void;
  resetQuestion: (questionId: number) => void;
  resetAllProgress: () => void;
  exportProgressJson: () => void;
  importProgressJson: (jsonText: string) => { ok: boolean; message: string };
}

const StudyStoreContext = createContext<StudyStoreValue | null>(null);

export function StudyStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StudyProgressState>(loadProgress);
  const [activeCourse, setActiveCourseState] = useState<CourseId>(loadActiveCourse);
  const [storageAvailable, setStorageAvailable] = useState(true);

  const setActiveCourse = useCallback((course: CourseId) => {
    setActiveCourseState(course);
    try {
      globalThis.localStorage?.setItem(ACTIVE_COURSE_STORAGE_KEY, course);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    applyThemeToDocument(state.theme);
    try {
      globalThis.localStorage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [state]);

  // Multi-tab live sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === PROGRESS_STORAGE_KEY && e.newValue) {
        try {
          setState(sanitizeProgressState(JSON.parse(e.newValue)));
        } catch {
          // ignore corrupted cross-tab payload
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const cycleTheme = useCallback(() => {
    setState((prev) => {
      const idx = THEME_ORDER.indexOf(prev.theme);
      return { ...prev, theme: THEME_ORDER[(idx + 1) % THEME_ORDER.length] };
    });
  }, []);

  const recordAttempt = useCallback((questionId: number, correct: boolean, answer?: string | string[], silent = false) => {
    setState((prev) => {
      const existing = prev.records[questionId];
      const nextStreak = correct ? prev.streak + 1 : 0;
      const nextBest = Math.max(prev.bestStreak, nextStreak);
      const nextRec: QuestionRecord = {
        status: correct ? 'mastered' : 'mistake',
        attempts: (existing?.attempts ?? 0) + 1,
        wrongCount: (existing?.wrongCount ?? 0) + (correct ? 0 : 1),
        inMistakeBook: correct ? (existing?.inMistakeBook ?? false) : true,
        lastAnswer: answer,
        lastCorrect: correct,
        updatedAt: Date.now(),
      };

      const tk = todayKey();
      const prevDay = prev.dailyStats[tk] ?? { attempted: 0, correct: 0 };
      const nextDaily = {
        ...prev.dailyStats,
        [tk]: {
          attempted: prevDay.attempted + 1,
          correct: prevDay.correct + (correct ? 1 : 0),
        },
      };

      if (!silent) {
        const petKind = loadTweaks().pet;
        if (correct) {
          playSound(nextStreak >= 3 ? 'streak' : 'correct', { stepIndex: Math.min(2, nextStreak - 1) });
          if (petKind !== 'off') {
            emitPetReaction({
              mood: 'cheer',
              text: nextStreak >= 3 ? `连对 ×${nextStreak}!` : getPetCheerText(petKind),
              combo: nextStreak,
            });
          }
        } else {
          playSound('error');
          if (petKind !== 'off') {
            emitPetReaction({ mood: 'mistake', text: PET_MISTAKE_TEXT });
          }
        }
      }

      return {
        ...prev,
        streak: nextStreak,
        bestStreak: nextBest,
        dailyStats: nextDaily,
        records: { ...prev.records, [questionId]: nextRec },
      };
    });
  }, []);

  const setStatus = useCallback((questionId: number, status: MasteryStatus) => {
    setState((prev) => {
      const existing = prev.records[questionId];
      const nextRec: QuestionRecord = {
        status,
        attempts: Math.max(1, existing?.attempts ?? 0),
        wrongCount: existing?.wrongCount ?? 0,
        inMistakeBook: status === 'mistake' ? true : status === 'mastered' ? false : (existing?.inMistakeBook ?? false),
        lastAnswer: existing?.lastAnswer,
        lastCorrect: status === 'mastered' ? true : status === 'mistake' ? false : existing?.lastCorrect,
        updatedAt: Date.now(),
      };
      return { ...prev, records: { ...prev.records, [questionId]: nextRec } };
    });
  }, []);

  const toggleMistakeBook = useCallback((questionId: number, force?: boolean) => {
    setState((prev) => {
      const existing = prev.records[questionId];
      const nextIn = force !== undefined ? force : !(existing?.inMistakeBook ?? false);
      const nextRec: QuestionRecord = {
        status: nextIn ? 'mistake' : (existing?.status === 'mistake' ? 'review' : (existing?.status ?? 'unseen')),
        attempts: existing?.attempts ?? 0,
        wrongCount: existing?.wrongCount ?? 0,
        inMistakeBook: nextIn,
        lastAnswer: existing?.lastAnswer,
        lastCorrect: existing?.lastCorrect,
        updatedAt: Date.now(),
      };
      return { ...prev, records: { ...prev.records, [questionId]: nextRec } };
    });
  }, []);

  const toggleReviewFlag = useCallback((questionId: number) => {
    setState((prev) => {
      const existing = prev.records[questionId];
      const nextStatus: MasteryStatus = existing?.status === 'review' ? (existing?.lastCorrect ? 'mastered' : 'unseen') : 'review';
      const nextRec: QuestionRecord = {
        status: nextStatus,
        attempts: existing?.attempts ?? 0,
        wrongCount: existing?.wrongCount ?? 0,
        inMistakeBook: existing?.inMistakeBook ?? false,
        lastAnswer: existing?.lastAnswer,
        lastCorrect: existing?.lastCorrect,
        updatedAt: Date.now(),
      };
      return { ...prev, records: { ...prev.records, [questionId]: nextRec } };
    });
  }, []);

  const getLastSessionForCourse = useCallback(
    (course: CourseId): LastSessionState | undefined => {
      return state.lastSessionByCourse?.[course] ?? (course === 'ds' ? state.lastSession : undefined);
    },
    [state.lastSessionByCourse, state.lastSession],
  );

  const saveLastSession = useCallback(
    (session: Omit<LastSessionState, 'updatedAt'>, course: CourseId = activeCourse) => {
      setState((prev) => {
        const existing = prev.lastSessionByCourse?.[course] ?? (course === 'ds' ? prev.lastSession : undefined);
        if (
          existing &&
          existing.questionId === session.questionId &&
          existing.chapter === session.chapter &&
          existing.rawType === session.rawType &&
          existing.scope === session.scope &&
          existing.viewMode === session.viewMode &&
          existing.flashcardMode === session.flashcardMode
        ) {
          return prev;
        }
        const saved: LastSessionState = { ...session, updatedAt: Date.now() };
        return {
          ...prev,
          lastSession: course === 'ds' ? saved : prev.lastSession,
          lastSessionByCourse: { ...(prev.lastSessionByCourse ?? {}), [course]: saved },
        };
      });
    },
    [activeCourse],
  );

  const recordMockHistory = useCallback((entry: Omit<MockExamHistoryEntry, 'id' | 'finishedAt'>) => {
    setState((prev) => {
      const full: MockExamHistoryEntry = {
        ...entry,
        id: `mock-${Date.now()}`,
        finishedAt: Date.now(),
      };
      return { ...prev, mockHistory: [full, ...prev.mockHistory].slice(0, 20) };
    });
  }, []);

  const resetQuestion = useCallback((questionId: number) => {
    setState((prev) => {
      const next = { ...prev.records };
      delete next[questionId];
      return { ...prev, records: next };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({ ...DEFAULT_PROGRESS_STATE, theme: prev.theme }));
  }, []);

  const exportProgressJson = useCallback(() => {
    const payload = {
      ...state,
      tweaks: loadTweaks(),
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ds-study-progress-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgressJson = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object' || typeof parsed.records !== 'object') {
        return { ok: false, message: 'JSON 格式无效，请确认是本站导出的备份文件' };
      }
      const next = sanitizeProgressState(parsed);
      setState(next);
      if (parsed.tweaks && typeof parsed.tweaks === 'object') {
        applyTweaks(parseTweaks(parsed.tweaks), true);
      }
      return {
        ok: true,
        message: `已恢复 ${Object.keys(next.records).length} 条做题记录与 ${next.mockHistory.length} 条模拟考成绩`,
      };
    } catch {
      return { ok: false, message: '解析失败，请确认是有效 JSON 文件' };
    }
  }, []);

  const value = useMemo<StudyStoreValue>(
    () => ({
      state,
      activeCourse,
      setActiveCourse,
      storageAvailable,
      setTheme,
      cycleTheme,
      recordAttempt,
      setStatus,
      toggleMistakeBook,
      toggleReviewFlag,
      getLastSessionForCourse,
      saveLastSession,
      recordMockHistory,
      resetQuestion,
      resetAllProgress,
      exportProgressJson,
      importProgressJson,
    }),
    [
      state,
      activeCourse,
      setActiveCourse,
      storageAvailable,
      setTheme,
      cycleTheme,
      recordAttempt,
      setStatus,
      toggleMistakeBook,
      toggleReviewFlag,
      getLastSessionForCourse,
      saveLastSession,
      recordMockHistory,
      resetQuestion,
      resetAllProgress,
      exportProgressJson,
      importProgressJson,
    ],
  );

  return <StudyStoreContext.Provider value={value}>{children}</StudyStoreContext.Provider>;
}

export function useStudyStore(): StudyStoreValue {
  const ctx = useContext(StudyStoreContext);
  if (!ctx) throw new Error('useStudyStore must be used within StudyStoreProvider');
  return ctx;
}
