import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconClose, IconShuffle } from '../components/common/Icons';
import { KubaiIcon } from '../components/common/KubaiIcons';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { ALL_QUESTIONS } from '../data/questions';
import { useStudyStore } from '../store/StudyStoreContext';
import type { ChapterName, QuestionType, TopicTag } from '../types/quiz';
import { playSound } from '../utils/sound';

type ScopeFilter = 'all' | 'new' | 'doubt' | 'review' | 'mistakes' | 'complexity' | 'bbst' | 'code' | 'unseen';

const SCOPE_LABELS: Record<ScopeFilter, string> = {
  all: '全部 133 题',
  unseen: '仅未掌握',
  review: '待复习队列',
  mistakes: '错题本专项',
  new: '仅补测新增 (37)',
  doubt: '存疑坑题 (11)',
  complexity: '复杂度专题',
  bbst: '平衡二叉树 BBST',
  code: '代码补全 / 阅读',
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
  const { state, recordAttempt, toggleMistakeBook, toggleReviewFlag, saveLastSession, resetQuestion } = useStudyStore();

  const shouldResume = searchParams.get('resume') === '1';
  const chapterParam = (searchParams.get('chapter') ?? 'all') as ChapterName | 'all';
  const typeParam = (searchParams.get('type') ?? 'all') as QuestionType | 'all';
  const scopeParam = (searchParams.get('scope') ?? 'all') as ScopeFilter;
  const focusQId = searchParams.get('q') ? Number(searchParams.get('q')) : null;
  const initialFlash = searchParams.get('flash') === '1';
  const initialShuffle = searchParams.get('shuffle') ? Number(searchParams.get('shuffle')) : 0;

  const [flashcardMode, setFlashcardMode] = useState<boolean>(() =>
    shouldResume && state.lastSession ? state.lastSession.flashcardMode : initialFlash,
  );
  const [shuffleSeed, setShuffleSeed] = useState<number>(initialShuffle);
  const [index, setIndex] = useState<number>(0);
  const [showShortcutModal, setShowShortcutModal] = useState<boolean>(false);

  const resumedOnce = useRef(false);
  const jumpedOnce = useRef(false);
  const readyToPersist = useRef(false);

  // Restore saved filters when arriving with ?resume=1
  useEffect(() => {
    if (!shouldResume || resumedOnce.current || !state.lastSession) return;
    resumedOnce.current = true;
    const s = state.lastSession;
    const next = new URLSearchParams();
    if (s.chapter && s.chapter !== 'all') next.set('chapter', s.chapter);
    if (s.rawType && s.rawType !== 'all') next.set('type', s.rawType);
    if (s.scope && s.scope !== 'all') next.set('scope', s.scope);
    setFlashcardMode(s.flashcardMode);
    setSearchParams(next, { replace: true });
  }, [shouldResume, state.lastSession, setSearchParams]);

  // Freeze queue IDs so answering a question in "unseen" or "mistakes" doesn't abruptly shift the index mid-card
  const queue = useMemo(() => {
    const list = ALL_QUESTIONS.filter((q) => {
      if (focusQId) return q.id === focusQId;
      if (chapterParam !== 'all' && q.chapter !== chapterParam) return false;
      if (typeParam !== 'all' && q.rawType !== typeParam) return false;
      if (scopeParam === 'new' && !q.isNew) return false;
      if (scopeParam === 'doubt' && !q.isDoubt) return false;
      if (scopeParam === 'review' && state.records[q.id]?.status !== 'review') return false;
      if (scopeParam === 'mistakes' && !state.records[q.id]?.inMistakeBook) return false;
      if (scopeParam === 'unseen' && state.records[q.id]?.status === 'mastered') return false;
      if (
        (scopeParam === 'complexity' || scopeParam === 'bbst' || scopeParam === 'code') &&
        !q.topics.includes(scopeParam as TopicTag)
      ) {
        return false;
      }
      return true;
    });
    return shuffleSeed > 0 ? seededShuffle(list, shuffleSeed) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterParam, typeParam, scopeParam, focusQId, shuffleSeed]);

  // Restore lastSession question index seamlessly (works on ?resume=1 AND browser reload!)
  useEffect(() => {
    if (jumpedOnce.current) return;
    if (focusQId) {
      jumpedOnce.current = true;
      readyToPersist.current = true;
      return;
    }
    const s = state.lastSession;
    const matches = s && s.chapter === chapterParam && s.rawType === typeParam && s.scope === scopeParam;
    if (matches) {
      const found = queue.findIndex((q) => q.id === s.questionId);
      if (found >= 0) setIndex(found);
      jumpedOnce.current = true;
      readyToPersist.current = true;
    } else if (!shouldResume) {
      jumpedOnce.current = true;
      readyToPersist.current = true;
    }
  }, [queue, state.lastSession, chapterParam, typeParam, scopeParam, focusQId, shouldResume]);

  const safeIndex = Math.min(index, Math.max(0, queue.length - 1));
  const current = queue[safeIndex];

  // Persist breakpoint session
  useEffect(() => {
    if (!readyToPersist.current || !current || focusQId) return;
    saveLastSession({
      questionId: current.id,
      chapter: chapterParam,
      rawType: typeParam,
      scope: scopeParam,
      viewMode: 'focus',
      flashcardMode,
    });
  }, [current?.id, chapterParam, typeParam, scopeParam, flashcardMode, focusQId, saveLastSession]);

  // `?` toggles shortcut help sheet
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
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showShortcutModal]);

  const goPrev = () => {
    if (safeIndex <= 0) return;
    playSound('nav');
    setIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    if (safeIndex >= queue.length - 1) return;
    playSound('nav');
    setIndex((i) => Math.min(queue.length - 1, i + 1));
  };

  const sessionTitle = focusQId
    ? `单题精练 · #${focusQId}`
    : [
        chapterParam !== 'all' ? chapterParam : null,
        typeParam !== 'all' ? typeParam : null,
        scopeParam !== 'all' ? SCOPE_LABELS[scopeParam] : null,
      ]
        .filter(Boolean)
        .join(' · ') || '全部 133 题沉浸刷题';

  const progressPct = queue.length > 0 ? Math.round(((safeIndex + 1) / queue.length) * 100) : 0;

  return (
    <div className="practice-shell">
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
        </div>

        <div className="practice-topbar-right">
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

      {/* Slim top reading progress bar */}
      {queue.length > 0 && (
        <div className="practice-progress-wrap">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="mono-num practice-progress-num">
            {safeIndex + 1} / {queue.length}
          </span>
        </div>
      )}

      {!current ? (
        <div className="question-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
          <h3 style={{ marginBottom: 8 }}>当前队列暂无题目</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
            该筛选范围下所有题已清空或无匹配项，回到题库大厅换一个范围吧。
          </p>
          <Link to="/quiz" className="btn-primary btn-sm">
            返回题库筛选大厅
          </Link>
        </div>
      ) : (
        <>
          <QuestionCard
            key={current.id}
            question={current}
            record={state.records[current.id]}
            flashcardMode={flashcardMode}
            enableShortcuts
            onAttempt={(ok, ans) => recordAttempt(current.id, ok, ans)}
            onToggleMistake={() => toggleMistakeBook(current.id)}
            onToggleReview={() => toggleReviewFlag(current.id)}
            onReset={() => resetQuestion(current.id)}
            onNextQuestion={goNext}
            onPrevQuestion={goPrev}
          />

          {/* Clean bottom stepper */}
          <div className="practice-footer-nav">
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={safeIndex <= 0}
              onClick={goPrev}
            >
              <IconArrowLeft size={14} /> 上一题 <kbd className="kbd-badge">←</kbd>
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
              <span><kbd>Space</kbd> 翻答案</span>
              <span><kbd>R</kbd> 待复习</span>
              <span><kbd>M</kbd> 错题本</span>
              <span><kbd>?</kbd> 全部快捷键</span>
            </div>

            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={safeIndex >= queue.length - 1}
              onClick={goNext}
            >
              下一题 <kbd className="kbd-badge">→</kbd> <IconArrowRight size={14} />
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
              <div className="shortcut-row"><span>切题（判分后 Enter 也可下一题）</span><span><kbd>←</kbd>/<kbd>P</kbd> 上一题 · <kbd>→</kbd>/<kbd>N</kbd>/<kbd>Enter</kbd> 下一题</span></div>
              <div className="shortcut-row"><span>聚焦输入 / 展开详讲 / 标记 / 重做</span><span><kbd>I</kbd> 输入 · <kbd>D</kbd> 详讲 · <kbd>R</kbd> 待复习 · <kbd>M</kbd> 错题 · <kbd>X</kbd> 重做</span></div>
              <div className="shortcut-row"><span>全局搜索 / 关闭弹窗</span><span><kbd>⌘/Ctrl + K</kbd> 搜索 · <kbd>Esc</kbd> 关闭或退出输入框</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
