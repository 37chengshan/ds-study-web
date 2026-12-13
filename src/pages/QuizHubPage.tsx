import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { IconArrowLeft, IconArrowRight, IconShuffle } from '../components/common/Icons';
import { ALL_QUESTIONS, CHAPTER_LIST, QUESTION_TYPE_LIST } from '../data/questions';
import { useStudyStore } from '../store/StudyStoreContext';
import type { ChapterName, QuestionType, TopicTag } from '../types/quiz';
import { playSound } from '../utils/sound';

type ScopeFilter = 'all' | 'new' | 'doubt' | 'review' | 'complexity' | 'bbst' | 'code' | 'unseen';
const LIST_PAGE_SIZE = 15;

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

export function QuizHubPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, recordAttempt, toggleMistakeBook, toggleReviewFlag, saveLastSession, resetQuestion } = useStudyStore();

  const chapterParam = (searchParams.get('chapter') ?? 'all') as ChapterName | 'all';
  const typeParam = (searchParams.get('type') ?? 'all') as QuestionType | 'all';
  const scopeParam = (searchParams.get('scope') ?? 'all') as ScopeFilter;
  const focusQId = searchParams.get('q') ? Number(searchParams.get('q')) : null;
  const shouldResume = searchParams.get('resume') === '1';

  const [keyword, setKeyword] = useState('');
  const [viewMode, setViewMode] = useState<'focus' | 'list'>(() =>
    shouldResume && state.lastSession ? state.lastSession.viewMode : 'focus',
  );
  const [flashcardMode, setFlashcardMode] = useState<boolean>(() =>
    shouldResume && state.lastSession ? state.lastSession.flashcardMode : false,
  );
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [listPage, setListPage] = useState<number>(1);
  const [showAllList, setShowAllList] = useState<boolean>(false);
  const resumedOnce = useRef(false);
  const readyToPersistSession = useRef(false);

  // Restore saved filters when arriving with ?resume=1
  useEffect(() => {
    if (!shouldResume || resumedOnce.current || !state.lastSession) return;
    resumedOnce.current = true;
    const s = state.lastSession;
    const next = new URLSearchParams();
    if (s.chapter && s.chapter !== 'all') next.set('chapter', s.chapter);
    if (s.rawType && s.rawType !== 'all') next.set('type', s.rawType);
    if (s.scope && s.scope !== 'all') next.set('scope', s.scope);
    setViewMode(s.viewMode);
    setFlashcardMode(s.flashcardMode);
    setSearchParams(next, { replace: true });
  }, [shouldResume, state.lastSession, setSearchParams]);

  const setFilterParam = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    next.delete('resume');
    if (val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next, { replace: true });
    setFocusIndex(0);
    setListPage(1);
  };

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const list = ALL_QUESTIONS.filter((q) => {
      if (focusQId && q.id === focusQId) return true;
      if (focusQId) return false;
      if (chapterParam !== 'all' && q.chapter !== chapterParam) return false;
      if (typeParam !== 'all' && q.rawType !== typeParam) return false;
      if (scopeParam === 'new' && !q.isNew) return false;
      if (scopeParam === 'doubt' && !q.isDoubt) return false;
      if (scopeParam === 'review' && state.records[q.id]?.status !== 'review') return false;
      if (scopeParam === 'unseen' && state.records[q.id]?.status === 'mastered') return false;
      if (
        (scopeParam === 'complexity' || scopeParam === 'bbst' || scopeParam === 'code') &&
        !q.topics.includes(scopeParam as TopicTag)
      ) {
        return false;
      }
      if (kw) {
        const hay = `${q.id} ${q.chapter} ${q.stemParagraphs.join(' ')} ${q.codeBlock ?? ''} ${q.answerText}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    return shuffleSeed > 0 ? seededShuffle(list, shuffleSeed) : list;
  }, [chapterParam, typeParam, scopeParam, focusQId, keyword, shuffleSeed, state.records]);

  // Auto-restore saved focusIndex whenever filters match lastSession (handles both ?resume=1 and browser refresh!)
  const jumpedToResumeId = useRef(false);
  useEffect(() => {
    if (jumpedToResumeId.current) return;
    if (focusQId) {
      jumpedToResumeId.current = true;
      readyToPersistSession.current = true;
      return;
    }
    const s = state.lastSession;
    const filtersMatch =
      s &&
      s.chapter === chapterParam &&
      s.rawType === typeParam &&
      s.scope === scopeParam;
    if (filtersMatch) {
      const idx = filtered.findIndex((q) => q.id === s.questionId);
      if (idx >= 0) {
        setFocusIndex(idx);
        setListPage(Math.floor(idx / LIST_PAGE_SIZE) + 1);
      }
      jumpedToResumeId.current = true;
      readyToPersistSession.current = true;
    } else if (!shouldResume) {
      jumpedToResumeId.current = true;
      readyToPersistSession.current = true;
    }
  }, [filtered, state.lastSession, chapterParam, typeParam, scopeParam, focusQId, shouldResume]);

  const safeIndex = Math.min(focusIndex, Math.max(0, filtered.length - 1));
  const currentQuestion = filtered[safeIndex];

  // Persist breakpoint session only after initial resume hydration completes
  useEffect(() => {
    if (!readyToPersistSession.current || !currentQuestion || focusQId) return;
    saveLastSession({
      questionId: currentQuestion.id,
      chapter: chapterParam,
      rawType: typeParam,
      scope: scopeParam,
      viewMode,
      flashcardMode,
    });
  }, [currentQuestion?.id, chapterParam, typeParam, scopeParam, viewMode, flashcardMode, focusQId, saveLastSession]);

  useEffect(() => {
    if (viewMode !== 'focus') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setFocusIndex((i) => Math.min(filtered.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, filtered.length]);

  const totalListPages = Math.max(1, Math.ceil(filtered.length / LIST_PAGE_SIZE));
  const safeListPage = Math.min(listPage, totalListPages);
  const visibleListItems = showAllList
    ? filtered
    : filtered.slice((safeListPage - 1) * LIST_PAGE_SIZE, safeListPage * LIST_PAGE_SIZE);

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">INTERACTIVE QUESTION BANK</div>
          <h1 className="page-title">
            133 题 <em>先答后判</em> 背题中心
          </h1>
          <p className="page-subtitle">
            默认先作答再判错并显示官方答案，进度与断点实时自动保存；也可一键切换「速背闪卡」免打字极速过题（键盘 ← / → 切题）。
          </p>
        </div>
        {focusQId && (
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('q');
              setSearchParams(next, { replace: true });
            }}
          >
            退出单题直达，返回全题库
          </button>
        )}
      </section>

      {!focusQId && (
        <section className="filter-panel" aria-label="题库筛选面板">
          <div className="filter-row">
            <span className="filter-label">章节</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`filter-chip${chapterParam === 'all' ? ' is-active' : ''}`}
                onClick={() => setFilterParam('chapter', 'all')}
              >
                全部 133
              </button>
              {CHAPTER_LIST.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  className={`filter-chip${chapterParam === ch ? ' is-active' : ''}`}
                  onClick={() => setFilterParam('chapter', ch)}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row">
            <span className="filter-label">题型</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`filter-chip${typeParam === 'all' ? ' is-active' : ''}`}
                onClick={() => setFilterParam('type', 'all')}
              >
                全部题型
              </button>
              {QUESTION_TYPE_LIST.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`filter-chip${typeParam === t ? ' is-active' : ''}`}
                  onClick={() => setFilterParam('type', t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row">
            <span className="filter-label">专题</span>
            <div className="filter-chips">
              {(
                [
                  ['all', '不限'],
                  ['unseen', '仅未掌握'],
                  ['review', '仅待复习'],
                  ['new', '仅补测新增 (37)'],
                  ['doubt', '仅存疑 (11)'],
                  ['complexity', '复杂度专题'],
                  ['bbst', '平衡二叉树 BBST'],
                  ['code', '代码补全/阅读'],
                ] as Array<[ScopeFilter, string]>
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className={`filter-chip${scopeParam === k ? ' is-active' : ''}`}
                  onClick={() => setFilterParam('scope', k)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="quiz-toolbar">
        <div className="quiz-toolbar-group">
          <div className="mode-switch" role="group" aria-label="浏览模式">
            <button
              type="button"
              className={`mode-switch-btn${viewMode === 'focus' ? ' is-active' : ''}`}
              onClick={() => setViewMode('focus')}
            >
              单题专注
            </button>
            <button
              type="button"
              className={`mode-switch-btn${viewMode === 'list' ? ' is-active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              列表浏览
            </button>
          </div>

          <div className="mode-switch" role="group" aria-label="背题模式">
            <button
              type="button"
              className={`mode-switch-btn${!flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(false)}
            >
              智能作答判分
            </button>
            <button
              type="button"
              className={`mode-switch-btn${flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(true)}
            >
              速背闪卡
            </button>
          </div>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => {
              playSound('nav');
              setShuffleSeed((s) => (s > 0 ? 0 : Date.now() % 100000));
              setFocusIndex(0);
              setListPage(1);
            }}
            title={shuffleSeed > 0 ? '点击恢复原题顺序' : '点击随机打乱当前筛选题目'}
          >
            <IconShuffle size={14} />
            <span>{shuffleSeed > 0 ? '已乱序' : '随机乱序'}</span>
          </button>
        </div>

        <div className="quiz-toolbar-group">
          <input
            type="search"
            className="inline-search"
            placeholder="过滤当前列表（题号/关键词）..."
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setFocusIndex(0);
              setListPage(1);
            }}
          />
          <span className="mono-num" style={{ fontSize: 12.5, color: 'var(--muted)' }}>
            共 {filtered.length} 题
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="question-card" style={{ textAlign: 'center', color: 'var(--muted)', padding: '36px 20px' }}>
          当前筛选条件下没有题目，试试切回「全部」或清空关键词。
        </div>
      ) : viewMode === 'focus' && currentQuestion ? (
        <>
          <div className="focus-nav">
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={safeIndex <= 0}
              onClick={() => {
                playSound('nav');
                setFocusIndex((i) => Math.max(0, i - 1));
              }}
            >
              <IconArrowLeft size={14} /> 上一题
            </button>

            <span className="focus-counter mono-num">
              第 {safeIndex + 1} / {filtered.length} 题（原卷 #{currentQuestion.id}）
            </span>

            <button
              type="button"
              className="btn-primary btn-sm"
              disabled={safeIndex >= filtered.length - 1}
              onClick={() => {
                playSound('nav');
                setFocusIndex((i) => Math.min(filtered.length - 1, i + 1));
              }}
            >
              下一题 <IconArrowRight size={14} />
            </button>
          </div>

          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            record={state.records[currentQuestion.id]}
            flashcardMode={flashcardMode}
            onAttempt={(ok, ans) => recordAttempt(currentQuestion.id, ok, ans)}
            onToggleMistake={() => toggleMistakeBook(currentQuestion.id)}
            onToggleReview={() => toggleReviewFlag(currentQuestion.id)}
            onReset={() => resetQuestion(currentQuestion.id)}
          />
        </>
      ) : (
        <>
          {visibleListItems.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              record={state.records[q.id]}
              flashcardMode={flashcardMode}
              onAttempt={(ok, ans) => recordAttempt(q.id, ok, ans)}
              onToggleMistake={() => toggleMistakeBook(q.id)}
              onToggleReview={() => toggleReviewFlag(q.id)}
              onReset={() => resetQuestion(q.id)}
            />
          ))}
          {filtered.length > LIST_PAGE_SIZE && (
            <div className="focus-nav" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn-secondary btn-sm"
                disabled={showAllList || safeListPage <= 1}
                onClick={() => {
                  setListPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <IconArrowLeft size={14} /> 上一页
              </button>
              <div className="q-meta">
                {!showAllList && (
                  <span className="focus-counter mono-num">
                    第 {safeListPage} / {totalListPages} 页（每页 {LIST_PAGE_SIZE} 题）
                  </span>
                )}
                <button
                  type="button"
                  className="btn-ghost btn-sm"
                  onClick={() => setShowAllList((v) => !v)}
                >
                  {showAllList ? '切回分页流畅模式' : `展开全部 ${filtered.length} 题`}
                </button>
              </div>
              <button
                type="button"
                className="btn-secondary btn-sm"
                disabled={showAllList || safeListPage >= totalListPages}
                onClick={() => {
                  setListPage((p) => Math.min(totalListPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                下一页 <IconArrowRight size={14} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
