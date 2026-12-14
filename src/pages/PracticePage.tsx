import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconClose, IconShuffle } from '../components/common/Icons';
import { KubaiIcon } from '../components/common/KubaiIcons';
import { QuestionCard, type QuestionDraft } from '../components/quiz/QuestionCard';
import { getQuestionsForCourse, getCourseForQuestionId, parseCourseParam } from '../data/courseBank';
import { useStudyStore } from '../store/StudyStoreContext';
import type { ChapterName, QuestionType, TopicTag } from '../types/quiz';
import { playSound } from '../utils/sound';

type ScopeFilter = 'all' | 'new' | 'doubt' | 'review' | 'mistakes' | 'unseen' | TopicTag;
type PageSizeOption = 1 | 2 | 3;

const PAGE_SIZE_STORAGE_KEY = 'ds-study-web:practice-page-size:v1';

function loadSavedPageSize(): PageSizeOption {
  try {
    const raw = Number(globalThis.localStorage?.getItem(PAGE_SIZE_STORAGE_KEY));
    if (raw === 1 || raw === 2 || raw === 3) return raw;
  } catch {
    // ignore storage errors
  }
  return 2;
}

const SCOPE_LABELS: Record<ScopeFilter, string> = {
  all: '全部题目',
  unseen: '仅未掌握',
  review: '待复习队列',
  mistakes: '错题本专项',
  new: '仅补测新增',
  doubt: '存疑 / 陷阱题',
  complexity: '复杂度专题',
  bbst: '平衡二叉树 BBST',
  code: '代码补全 / 追踪',
  design: '设计题',
  pointer: '指针与动态内存',
  oop: '结构体与 OOP',
  io: '文件 IO 流',
  python: 'Python 对比',
  finalreview: 'FinalReview 精读',
  pitfall: '易错排雷',
};

function seededShuffle<T>(arr: readonly T[], seed: number): T[] {
  const out = [...arr];
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    state,
    activeCourse,
    setActiveCourse,
    recordAttempt,
    toggleMistakeBook,
    toggleReviewFlag,
    getLastSessionForCourse,
    saveLastSession,
    resetQuestion,
  } = useStudyStore();

  const shouldResume = searchParams.get('resume') === '1';
  const focusQId = searchParams.get('q') ? Number(searchParams.get('q')) : null;
  const effectiveCourse =
    parseCourseParam(searchParams.get('course')) ??
    (focusQId ? getCourseForQuestionId(focusQId) : activeCourse);
  const courseQuestions = useMemo(() => getQuestionsForCourse(effectiveCourse), [effectiveCourse]);
  const lastSession = getLastSessionForCourse(effectiveCourse);

  useEffect(() => {
    if (effectiveCourse !== activeCourse) {
      setActiveCourse(effectiveCourse);
    }
  }, [effectiveCourse, activeCourse, setActiveCourse]);

  const chapterParam = (searchParams.get('chapter') ?? 'all') as ChapterName | 'all';
  const typeParam = (searchParams.get('type') ?? 'all') as QuestionType | 'all';
  const scopeParam = (searchParams.get('scope') ?? 'all') as ScopeFilter;
  const initialFlash = searchParams.get('flash') === '1';
  const initialShuffle = searchParams.get('shuffle') ? Number(searchParams.get('shuffle')) : 0;

  const [flashcardMode, setFlashcardMode] = useState<boolean>(() =>
    shouldResume && lastSession ? lastSession.flashcardMode : initialFlash,
  );
  const [pageSize, setPageSize] = useState<PageSizeOption>(loadSavedPageSize);
  const [shuffleSeed, setShuffleSeed] = useState<number>(initialShuffle);
  const [index, setIndex] = useState<number>(0);
  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const [sessionDrafts, setSessionDrafts] = useState<Record<number, QuestionDraft>>({});
  const [showShortcutModal, setShowShortcutModal] = useState<boolean>(false);
  const [jumpOpen, setJumpOpen] = useState<boolean>(false);
  const [jumpText, setJumpText] = useState<string>('');

  const resumedOnce = useRef(false);
  const jumpedOnce = useRef(false);
  const readyToPersist = useRef(false);
  const prevFilterSig = useRef<string>(`${effectiveCourse}|${chapterParam}|${typeParam}|${scopeParam}|${focusQId ?? ''}`);
  const stageTopRef = useRef<HTMLDivElement | null>(null);

  // Restore saved filters when arriving with ?resume=1
  useEffect(() => {
    if (!shouldResume || resumedOnce.current || !lastSession) return;
    resumedOnce.current = true;
    const s = lastSession;
    const next = new URLSearchParams();
    next.set('course', effectiveCourse);
    if (s.chapter && s.chapter !== 'all') next.set('chapter', s.chapter);
    if (s.rawType && s.rawType !== 'all') next.set('type', s.rawType);
    if (s.scope && s.scope !== 'all') next.set('scope', s.scope);
    setFlashcardMode(s.flashcardMode);
    setSearchParams(next, { replace: true });
  }, [shouldResume, lastSession, effectiveCourse, setSearchParams]);

  // Freeze queue IDs so answering a question in "unseen" or "mistakes" doesn't abruptly shift the index mid-card
  const queue = useMemo(() => {
    const list = courseQuestions.filter((q) => {
      if (focusQId) return q.id === focusQId;
      if (chapterParam !== 'all' && q.chapter !== chapterParam) return false;
      if (typeParam !== 'all' && q.rawType !== typeParam) return false;
      if (scopeParam === 'new' && !q.isNew) return false;
      if (scopeParam === 'doubt' && !q.isDoubt) return false;
      if (scopeParam === 'review' && state.records[q.id]?.status !== 'review') return false;
      if (scopeParam === 'mistakes' && !state.records[q.id]?.inMistakeBook) return false;
      if (scopeParam === 'unseen' && state.records[q.id]?.status === 'mastered') return false;
      if (
        scopeParam !== 'all' &&
        scopeParam !== 'new' &&
        scopeParam !== 'doubt' &&
        scopeParam !== 'review' &&
        scopeParam !== 'mistakes' &&
        scopeParam !== 'unseen' &&
        !q.topics.includes(scopeParam as TopicTag)
      ) {
        return false;
      }
      return true;
    });
    return shuffleSeed > 0 ? seededShuffle(list, shuffleSeed) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseQuestions, chapterParam, typeParam, scopeParam, focusQId, shuffleSeed]);

  // Reset page index when filters change after initial mount
  useEffect(() => {
    const sig = `${effectiveCourse}|${chapterParam}|${typeParam}|${scopeParam}|${focusQId ?? ''}`;
    if (prevFilterSig.current !== sig) {
      prevFilterSig.current = sig;
      setIndex(0);
      setActiveQuestionId(null);
    }
  }, [effectiveCourse, chapterParam, typeParam, scopeParam, focusQId]);

  // Restore lastSession question index seamlessly (works on ?resume=1 AND browser reload!)
  useEffect(() => {
    if (jumpedOnce.current) return;
    if (focusQId) {
      jumpedOnce.current = true;
      readyToPersist.current = true;
      return;
    }
    const s = lastSession;
    const matches = s && s.chapter === chapterParam && s.rawType === typeParam && s.scope === scopeParam;
    if (matches) {
      const found = queue.findIndex((q) => q.id === s.questionId);
      if (found >= 0) {
        setIndex(found);
        setActiveQuestionId(queue[found].id);
      }
      jumpedOnce.current = true;
      readyToPersist.current = true;
    } else if (!shouldResume) {
      jumpedOnce.current = true;
      readyToPersist.current = true;
    }
  }, [queue, lastSession, chapterParam, typeParam, scopeParam, focusQId, shouldResume]);

  const effectivePageSize = focusQId ? 1 : pageSize;
  const safeIndex = Math.min(index, Math.max(0, queue.length - 1));
  const pageStart = Math.floor(safeIndex / effectivePageSize) * effectivePageSize;
  const visibleQuestions = useMemo(
    () => queue.slice(pageStart, pageStart + effectivePageSize),
    [queue, pageStart, effectivePageSize],
  );
  const resolvedActiveId = visibleQuestions.some((q) => q.id === activeQuestionId)
    ? activeQuestionId!
    : visibleQuestions[0]?.id ?? null;
  const current = visibleQuestions.find((q) => q.id === resolvedActiveId) ?? visibleQuestions[0];

  // Persist page size preference
  const handleChangePageSize = (nextSize: PageSizeOption) => {
    playSound('nav');
    setPageSize(nextSize);
    try {
      globalThis.localStorage?.setItem(PAGE_SIZE_STORAGE_KEY, String(nextSize));
    } catch {
      // ignore storage errors
    }
  };

  // Persist breakpoint session
  useEffect(() => {
    if (!readyToPersist.current || !current || focusQId) return;
    saveLastSession(
      {
        questionId: current.id,
        chapter: chapterParam,
        rawType: typeParam,
        scope: scopeParam,
        viewMode: 'focus',
        flashcardMode,
      },
      effectiveCourse,
    );
  }, [current?.id, chapterParam, typeParam, scopeParam, flashcardMode, focusQId, effectiveCourse, saveLastSession]);

  const scrollToStageTop = useCallback(() => {
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const goPrevPage = useCallback(() => {
    if (pageStart <= 0) return;
    playSound('nav');
    const prevStart = Math.max(0, pageStart - effectivePageSize);
    setIndex(prevStart);
    setActiveQuestionId(queue[prevStart]?.id ?? null);
    scrollToStageTop();
  }, [pageStart, effectivePageSize, queue, scrollToStageTop]);

  const goNextPage = useCallback(() => {
    const nextStart = pageStart + effectivePageSize;
    if (nextStart >= queue.length) return;
    playSound('nav');
    setIndex(nextStart);
    setActiveQuestionId(queue[nextStart]?.id ?? null);
    scrollToStageTop();
  }, [pageStart, effectivePageSize, queue, scrollToStageTop]);

  const handleCardNext = useCallback(
    (fromId: number) => {
      const posInPage = visibleQuestions.findIndex((q) => q.id === fromId);
      if (posInPage >= 0 && posInPage < visibleQuestions.length - 1) {
        const nextCard = visibleQuestions[posInPage + 1];
        playSound('nav');
        setActiveQuestionId(nextCard.id);
        const el = document.querySelector(`[data-question-id="${nextCard.id}"]`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      goNextPage();
    },
    [visibleQuestions, goNextPage],
  );

  const handleCardPrev = useCallback(
    (fromId: number) => {
      const posInPage = visibleQuestions.findIndex((q) => q.id === fromId);
      if (posInPage > 0) {
        const prevCard = visibleQuestions[posInPage - 1];
        playSound('nav');
        setActiveQuestionId(prevCard.id);
        const el = document.querySelector(`[data-question-id="${prevCard.id}"]`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      goPrevPage();
    },
    [visibleQuestions, goPrevPage],
  );

  const handleJumpToQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = Number(jumpText.replace(/^#/, '').trim());
    if (!Number.isInteger(targetId)) return;
    const found = queue.findIndex((q) => q.id === targetId);
    if (found >= 0) {
      playSound('nav');
      setIndex(found);
      setActiveQuestionId(queue[found].id);
      setJumpOpen(false);
      setJumpText('');
      scrollToStageTop();
    }
  };

  // `?` toggles shortcut help sheet; `J`/`K` switches active card on multi-card pages
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShowShortcutModal((v) => !v);
      } else if (e.key === 'Escape' && showShortcutModal) {
        e.preventDefault();
        setShowShortcutModal(false);
      } else if (e.key === 'Escape' && jumpOpen) {
        e.preventDefault();
        setJumpOpen(false);
      } else if (!e.metaKey && !e.ctrlKey && !e.altKey && visibleQuestions.length > 1) {
        const lower = e.key.toLowerCase();
        if (lower === 'j' && resolvedActiveId !== null) {
          const idx = visibleQuestions.findIndex((q) => q.id === resolvedActiveId);
          if (idx >= 0 && idx < visibleQuestions.length - 1) {
            e.preventDefault();
            setActiveQuestionId(visibleQuestions[idx + 1].id);
          }
        } else if (lower === 'k' && resolvedActiveId !== null) {
          const idx = visibleQuestions.findIndex((q) => q.id === resolvedActiveId);
          if (idx > 0) {
            e.preventDefault();
            setActiveQuestionId(visibleQuestions[idx - 1].id);
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showShortcutModal, jumpOpen, visibleQuestions, resolvedActiveId]);

  const sessionTitle = focusQId
    ? `单题精练 · #${focusQId}`
    : [
        chapterParam !== 'all' ? chapterParam : null,
        typeParam !== 'all' ? typeParam : null,
        scopeParam !== 'all' ? SCOPE_LABELS[scopeParam] : null,
      ]
        .filter(Boolean)
        .join(' · ') || `全部 ${courseQuestions.length} 题沉浸刷题`;

  const pageEnd = Math.min(queue.length, pageStart + visibleQuestions.length);
  const progressPct = queue.length > 0 ? Math.round((pageEnd / queue.length) * 100) : 0;
  const pageCount = Math.max(1, Math.ceil(queue.length / effectivePageSize));
  const currentPageNo = Math.floor(pageStart / effectivePageSize) + 1;
  const pageRangeLabel =
    visibleQuestions.length > 1
      ? `${pageStart + 1}–${pageEnd} / ${queue.length}`
      : `${pageStart + 1} / ${queue.length}`;

  return (
    <div className="practice-shell" ref={stageTopRef}>
      {/* Ultra-clean distraction-free top bar — ZERO filter clutter */}
      <div className="practice-topbar">
        <div className="practice-topbar-left">
          <Link to="/quiz" className="btn-ghost btn-sm" onClick={() => playSound('nav')}>
            <IconArrowLeft size={14} /> 筛选题库
          </Link>
          <span className="practice-scope-pill">
            <KubaiIcon name="playing-cards" size={14} tone="accent" />
            <span>{sessionTitle}</span>
          </span>
          {focusQId && (
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => {
                playSound('nav');
                const found = courseQuestions.findIndex((q) => q.id === focusQId);
                setSearchParams(new URLSearchParams({ course: effectiveCourse }), { replace: true });
                if (found >= 0) {
                  setIndex(found);
                  setActiveQuestionId(courseQuestions[found].id);
                }
              }}
              title={`退出单题聚焦，回到完整 ${courseQuestions.length} 题队列继续连刷`}
            >
              继续连刷全部
            </button>
          )}
        </div>

        <div className="practice-topbar-right">
          {!focusQId && (
            <div className="mode-switch" role="group" aria-label="每页显示题数">
              {([1, 2, 3] as PageSizeOption[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`mode-switch-btn${pageSize === sz ? ' is-active' : ''}`}
                  onClick={() => handleChangePageSize(sz)}
                  title={`每页同时显示 ${sz} 道题`}
                >
                  {sz}题/页
                </button>
              ))}
            </div>
          )}

          <div className="mode-switch" role="group" aria-label="作答模式">
            <button
              type="button"
              className={`mode-switch-btn${!flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(false)}
            >
              作答判分
            </button>
            <button
              type="button"
              className={`mode-switch-btn${flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(true)}
            >
              速背闪卡
            </button>
          </div>

          {!focusQId && queue.length > 1 && (
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => {
                playSound('nav');
                setShuffleSeed((s) => (s > 0 ? 0 : Date.now() % 100000));
                setIndex(0);
                setActiveQuestionId(null);
              }}
              title={shuffleSeed > 0 ? '恢复原序' : '随机打乱当前队列'}
            >
              <IconShuffle size={13} />
              <span className="theme-pill-label">{shuffleSeed > 0 ? '已乱序' : '乱序'}</span>
            </button>
          )}

          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => setShowShortcutModal(true)}
            title="查看全部键盘快捷键（?）"
            aria-label="查看键盘快捷键"
          >
            <span className="mono-num">快捷键 ?</span>
          </button>
        </div>
      </div>

      {/* Slim top reading progress bar with quick jump */}
      {queue.length > 0 && (
        <div className="practice-progress-wrap">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          {jumpOpen ? (
            <form className="practice-jump-form" onSubmit={handleJumpToQuestion}>
              <input
                type="text"
                inputMode="numeric"
                className="practice-jump-input mono-num"
                placeholder="题号如 57"
                value={jumpText}
                autoFocus
                onChange={(e) => setJumpText(e.target.value)}
              />
              <button type="submit" className="btn-ghost btn-sm">跳转</button>
              <button type="button" className="btn-ghost btn-sm" onClick={() => setJumpOpen(false)}>取消</button>
            </form>
          ) : (
            <button
              type="button"
              className="practice-progress-btn mono-num"
              onClick={() => !focusQId && setJumpOpen(true)}
              title={focusQId ? undefined : '点击按题号快速跳转'}
            >
              {pageRangeLabel}
              {pageCount > 1 && <span className="practice-page-pill">第 {currentPageNo}/{pageCount} 页</span>}
            </button>
          )}
        </div>
      )}

      {!current ? (
        <div className="practice-cards-stage">
          <div className="practice-cards-inner">
            <div className="question-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
              <h3 style={{ marginBottom: 8 }}>当前队列暂无题目</h3>
              <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
                该筛选范围下所有题已清空或无匹配项，回到题库大厅换一个范围吧。
              </p>
              <Link to="/quiz" className="btn-primary btn-sm">
                返回题库筛选大厅
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="practice-cards-stage">
            <div
              key={`${pageStart}-${effectivePageSize}-${shuffleSeed}-${chapterParam}-${typeParam}-${scopeParam}`}
              className="practice-cards-inner"
            >
              {visibleQuestions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  record={state.records[q.id]}
                  flashcardMode={flashcardMode}
                  enableShortcuts
                  isActiveCard={q.id === resolvedActiveId}
                  showActiveOutline={visibleQuestions.length > 1}
                  draft={sessionDrafts[q.id]}
                  onDraftChange={(d) =>
                    setSessionDrafts((prev) => ({ ...prev, [q.id]: d }))
                  }
                  onActivate={() => setActiveQuestionId(q.id)}
                  onAttempt={(ok, ans) => recordAttempt(q.id, ok, ans)}
                  onToggleMistake={() => toggleMistakeBook(q.id)}
                  onToggleReview={() => toggleReviewFlag(q.id)}
                  onReset={() => {
                    setSessionDrafts((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    });
                    resetQuestion(q.id);
                  }}
                  onNextQuestion={() => handleCardNext(q.id)}
                  onPrevQuestion={() => handleCardPrev(q.id)}
                />
              ))}
            </div>
          </div>

          {/* Clean bottom stepper */}
          <div className="practice-footer-nav">
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={pageStart <= 0}
              onClick={goPrevPage}
            >
              <IconArrowLeft size={14} /> {effectivePageSize > 1 ? '上一页' : '上一题'} <kbd className="kbd-badge">←</kbd>
            </button>

            <div className="shortcut-ribbon mono-num">
              {current.rawType === '选择' && <span><kbd>A–D</kbd>/<kbd>1–4</kbd> 选答</span>}
              {current.rawType === '判断' && <span><kbd>1</kbd> 对 · <kbd>2</kbd> 错</span>}
              {(current.rawType === '填空' || current.rawType === '代码补全' || current.rawType === '计算') && (
                <span><kbd>I</kbd> 聚焦输入 · <kbd>Enter</kbd> 下一空/提交 · <kbd>⌘↵</kbd> 直接交</span>
              )}
              {(current.rawType === '简答' || current.rawType === '设计') && (
                <span><kbd>⌘↵</kbd>/<kbd>Space</kbd> 看答案 · <kbd>1</kbd> 掌握 · <kbd>2</kbd> 错题</span>
              )}
              {visibleQuestions.length > 1 && <span><kbd>J</kbd>/<kbd>K</kbd> 切本页焦点题</span>}
              <span><kbd>Space</kbd> 翻答案</span>
              <span><kbd>R</kbd> 待复习</span>
              <span><kbd>M</kbd> 错题本</span>
              <span><kbd>?</kbd> 全部快捷键</span>
            </div>

            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={pageStart + effectivePageSize >= queue.length}
              onClick={goNextPage}
            >
              {effectivePageSize > 1 ? '下一页' : '下一题'} <kbd className="kbd-badge">→</kbd> <IconArrowRight size={14} />
            </button>
          </div>
        </>
      )}

      {/* Keyboard Shortcuts Help Modal */}
      {showShortcutModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="沉浸答题快捷键说明" onClick={() => setShowShortcutModal(false)}>
          <div className="shortcut-modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-modal-head">
              <div>
                <h3>键盘快捷键速查</h3>
                <p className="settings-sub">沉浸答题页全程支持纯键盘极速刷题（输入框内按 ESC 即可退出输入焦点）</p>
              </div>
              <button type="button" className="tweaks-close-btn" onClick={() => setShowShortcutModal(false)} aria-label="关闭快捷键说明">
                <IconClose size={16} />
              </button>
            </div>
            <div className="shortcut-modal-body">
              <div className="shortcut-row"><span>单选题直接选择并判分</span><span><kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> 或 <kbd>1</kbd>–<kbd>4</kbd></span></div>
              <div className="shortcut-row"><span>判断题选择「对」/「错」</span><span><kbd>1</kbd>/<kbd>T</kbd> 对 · <kbd>2</kbd>/<kbd>F</kbd> 错</span></div>
              <div className="shortcut-row"><span>填空 / 代码 / 计算：切空与提交</span><span><kbd>Enter</kbd> 跳下一空/末空提交 · <kbd>⌘/Ctrl + Enter</kbd> 随时提交</span></div>
              <div className="shortcut-row"><span>简答 / 闪卡：展开答案与自评</span><span><kbd>Space</kbd> 看答案 · <kbd>1</kbd> 已掌握并下一题 · <kbd>2</kbd> 记错题并下一题</span></div>
              <div className="shortcut-row"><span>切题 / 翻页（判分后 Enter 下一题）</span><span><kbd>←</kbd>/<kbd>P</kbd> 上一页 · <kbd>→</kbd>/<kbd>N</kbd>/<kbd>Enter</kbd> 下一页 · <kbd>J</kbd>/<kbd>K</kbd> 切本页焦点</span></div>
              <div className="shortcut-row"><span>聚焦输入 / 展开详讲 / 标记 / 重做</span><span><kbd>I</kbd> 输入 · <kbd>D</kbd> 详讲 · <kbd>R</kbd> 待复习 · <kbd>M</kbd> 错题 · <kbd>X</kbd> 重做</span></div>
              <div className="shortcut-row"><span>全局搜索 / 关闭弹窗</span><span><kbd>⌘/Ctrl + K</kbd> 搜索 · <kbd>Esc</kbd> 关闭或退出输入框</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
