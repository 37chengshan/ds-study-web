import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { evaluateShortKeywords, gradeBlanks, gradeObjectiveChoice } from '../../engine/grader';
import type { GradeOutcome, QuestionRecord, StudyQuestion } from '../../types/quiz';
import {
  IconAlert, IconBookmark, IconCheck, IconCheckCircle, IconChevronDown, IconEye, IconRotate, IconSpark,
} from '../common/Icons';

export interface QuestionDraft {
  selectedChoice: string;
  blankInputs: string[];
  shortInput: string;
  revealed: boolean;
  outcome: GradeOutcome | null;
  selfJudged?: 'mastered' | 'mistake';
}

interface QuestionCardProps {
  question: StudyQuestion;
  record?: QuestionRecord;
  flashcardMode?: boolean;
  examMode?: boolean;
  examSubmitted?: boolean;
  examAnswer?: string | string[];
  enableShortcuts?: boolean;
  isActiveCard?: boolean;
  showActiveOutline?: boolean;
  draft?: QuestionDraft;
  onDraftChange?: (draft: QuestionDraft) => void;
  onActivate?: () => void;
  onExamAnswerChange?: (answer: string | string[]) => void;
  onAttempt?: (correct: boolean, answer?: string | string[]) => void;
  onToggleMistake?: () => void;
  onToggleReview?: () => void;
  onReset?: () => void;
  onNextQuestion?: () => void;
  onPrevQuestion?: () => void;
}

export function QuestionCard({
  question,
  record,
  flashcardMode = false,
  examMode = false,
  examSubmitted = false,
  examAnswer,
  enableShortcuts = false,
  isActiveCard = true,
  showActiveOutline = false,
  draft,
  onDraftChange,
  onActivate,
  onExamAnswerChange,
  onAttempt,
  onToggleMistake,
  onToggleReview,
  onReset,
  onNextQuestion,
  onPrevQuestion,
}: QuestionCardProps) {
  const blankCount = question.blanks?.length ?? 1;
  const [selectedChoice, setSelectedChoice] = useState<string>(() => draft?.selectedChoice ?? '');
  const [blankInputs, setBlankInputs] = useState<string[]>(() =>
    draft && draft.blankInputs.length === blankCount ? draft.blankInputs : Array(blankCount).fill(''),
  );
  const [shortInput, setShortInput] = useState<string>(() => draft?.shortInput ?? '');
  const [revealed, setRevealed] = useState<boolean>(() => draft?.revealed ?? false);
  const [outcome, setOutcome] = useState<GradeOutcome | null>(() => draft?.outcome ?? null);
  const [selfJudged, setSelfJudged] = useState<'mastered' | 'mistake' | undefined>(() => draft?.selfJudged);
  const [deepOpen, setDeepOpen] = useState<boolean>(false);
  const blankRefs = useRef<Array<HTMLInputElement | null>>([]);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);

  const isObjective = question.rawType === '选择' || question.rawType === '判断';
  const isBlankType = question.rawType === '填空' || question.rawType === '代码补全' || question.rawType === '计算';
  const isOpenType = question.rawType === '简答' || question.rawType === '设计';
  const showAnswerBlock = revealed || (examMode && examSubmitted);

  // Sync reset when switching question or receiving external draft
  useEffect(() => {
    const count = question.blanks?.length ?? 1;
    if (examMode && examAnswer !== undefined) {
      if (Array.isArray(examAnswer)) {
        setBlankInputs(examAnswer.length === count ? examAnswer : Array(count).fill(''));
      } else {
        setSelectedChoice(examAnswer);
        setShortInput(examAnswer);
      }
      setRevealed(false);
      setOutcome(null);
      setSelfJudged(undefined);
    } else if (draft) {
      setSelectedChoice(draft.selectedChoice);
      setBlankInputs(draft.blankInputs.length === count ? draft.blankInputs : Array(count).fill(''));
      setShortInput(draft.shortInput);
      setRevealed(draft.revealed);
      setOutcome(draft.outcome);
      setSelfJudged(draft.selfJudged);
    } else {
      setSelectedChoice('');
      setBlankInputs(Array(count).fill(''));
      setShortInput('');
      setRevealed(false);
      setOutcome(null);
      setSelfJudged(undefined);
    }
    setDeepOpen(false);
    blankRefs.current = [];
  }, [question.id, examMode]);

  const emitDraft = useCallback(
    (patch: Partial<QuestionDraft>) => {
      if (!onDraftChange) return;
      onDraftChange({
        selectedChoice: patch.selectedChoice ?? selectedChoice,
        blankInputs: patch.blankInputs ?? blankInputs,
        shortInput: patch.shortInput ?? shortInput,
        revealed: patch.revealed ?? revealed,
        outcome: patch.outcome !== undefined ? patch.outcome : outcome,
        selfJudged: patch.selfJudged !== undefined ? patch.selfJudged : selfJudged,
      });
    },
    [onDraftChange, selectedChoice, blankInputs, shortInput, revealed, outcome, selfJudged],
  );

  // Compute outcome when Mock Exam is submitted
  useEffect(() => {
    if (!examMode || !examSubmitted) return;
    setRevealed(true);
    if (isObjective) {
      const val = typeof examAnswer === 'string' ? examAnswer : selectedChoice;
      setOutcome(gradeObjectiveChoice(question, val));
    } else if (isBlankType) {
      const vals = Array.isArray(examAnswer) ? examAnswer : blankInputs;
      setOutcome(gradeBlanks(question, vals));
    } else {
      const txt = typeof examAnswer === 'string' ? examAnswer : shortInput;
      setOutcome(evaluateShortKeywords(question, txt));
    }
  }, [examMode, examSubmitted]);

  const handleObjectivePick = useCallback((key: string) => {
    if (examMode && examSubmitted) return;
    setSelectedChoice(key);
    if (examMode) {
      onExamAnswerChange?.(key);
      return;
    }
    const res = gradeObjectiveChoice(question, key);
    setOutcome(res);
    setRevealed(true);
    emitDraft({ selectedChoice: key, outcome: res, revealed: true });
    onAttempt?.(res.correct, key);
  }, [examMode, examSubmitted, onExamAnswerChange, question, onAttempt, emitDraft]);

  const handleBlankChange = (idx: number, val: string) => {
    const next = [...blankInputs];
    next[idx] = val;
    setBlankInputs(next);
    if (examMode) onExamAnswerChange?.(next);
    else emitDraft({ blankInputs: next });
  };

  const handleSubmitBlanks = useCallback(() => {
    const res = gradeBlanks(question, blankInputs);
    setOutcome(res);
    setRevealed(true);
    emitDraft({ outcome: res, revealed: true });
    onAttempt?.(res.correct, blankInputs);
  }, [question, blankInputs, onAttempt, emitDraft]);

  const handleCheckShort = useCallback(() => {
    const res = evaluateShortKeywords(question, shortInput);
    setOutcome(res);
    setRevealed(true);
    emitDraft({ outcome: res, revealed: true });
  }, [question, shortInput, emitDraft]);

  const handleSelfJudge = useCallback((correct: boolean) => {
    const nextJudge = correct ? 'mastered' : 'mistake';
    setSelfJudged(nextJudge);
    emitDraft({ selfJudged: nextJudge, revealed: true });
    onAttempt?.(correct, isOpenType ? shortInput : blankInputs);
  }, [onAttempt, isOpenType, shortInput, blankInputs, emitDraft]);

  const handleRevealOnly = useCallback(() => {
    setRevealed(true);
    emitDraft({ revealed: true });
  }, [emitDraft]);

  const handleRedo = useCallback(() => {
    const emptyBlanks = Array(blankCount).fill('');
    setSelectedChoice('');
    setBlankInputs(emptyBlanks);
    setShortInput('');
    setRevealed(false);
    setOutcome(null);
    setSelfJudged(undefined);
    onDraftChange?.({
      selectedChoice: '',
      blankInputs: emptyBlanks,
      shortInput: '',
      revealed: false,
      outcome: null,
      selfJudged: undefined,
    });
    onReset?.();
  }, [blankCount, onReset, onDraftChange]);

  // Full keyboard shortcut listener when this card is active in Practice mode
  useEffect(() => {
    if (!enableShortcuts || examMode || !isActiveCard) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) return;
      // Ignore if a modal (Search / Settings / Shortcuts help) is open
      if (document.querySelector('.modal-backdrop')) return;

      const target = e.target as HTMLElement | null;
      const inInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      const key = e.key;
      const lower = key.toLowerCase();

      // Cmd/Ctrl + Enter submits from anywhere (including textarea / inputs!)
      if ((e.metaKey || e.ctrlKey) && key === 'Enter') {
        e.preventDefault();
        if (flashcardMode) {
          if (!showAnswerBlock) handleRevealOnly();
          else onNextQuestion?.();
          return;
        }
        if (isBlankType && !showAnswerBlock) {
          handleSubmitBlanks();
        } else if (isOpenType && !showAnswerBlock) {
          handleCheckShort();
        } else if (showAnswerBlock) {
          onNextQuestion?.();
        }
        return;
      }

      // Inside text inputs: only Escape blurs so user can immediately use global shortcuts
      if (inInput) {
        if (key === 'Escape') {
          target?.blur();
        }
        return;
      }

      if (e.metaKey || e.ctrlKey) return;

      // Navigation
      if (key === 'ArrowRight' || lower === 'n') {
        e.preventDefault();
        onNextQuestion?.();
        return;
      }
      if (key === 'ArrowLeft' || lower === 'p') {
        e.preventDefault();
        onPrevQuestion?.();
        return;
      }

      // Utility toggles
      if (lower === 'r' && onToggleReview) {
        e.preventDefault();
        onToggleReview();
        return;
      }
      if (lower === 'm' && onToggleMistake) {
        e.preventDefault();
        onToggleMistake();
        return;
      }
      if (lower === 'x' && showAnswerBlock) {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (lower === 'd' && showAnswerBlock && question.deepExplanation) {
        e.preventDefault();
        setDeepOpen((v) => !v);
        return;
      }

      // Flashcard mode shortcuts: Space reveal -> 1 mastered / 2 mistake / Enter next
      if (flashcardMode) {
        if (key === ' ' && !showAnswerBlock) {
          e.preventDefault();
          handleRevealOnly();
        } else if (showAnswerBlock && key === '1') {
          e.preventDefault();
          handleSelfJudge(true);
          onNextQuestion?.();
        } else if (showAnswerBlock && key === '2') {
          e.preventDefault();
          handleSelfJudge(false);
          onNextQuestion?.();
        } else if (key === 'Enter') {
          e.preventDefault();
          if (!showAnswerBlock) handleRevealOnly();
          else onNextQuestion?.();
        }
        return;
      }

      // Standard interactive mode
      if (isObjective) {
        if (!showAnswerBlock) {
          if (question.rawType === '选择') {
            const idxMap: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', a: 'A', b: 'B', c: 'C', d: 'D' };
            const mapped = idxMap[lower];
            if (mapped) {
              e.preventDefault();
              handleObjectivePick(mapped);
              return;
            }
          } else if (question.rawType === '判断') {
            if (key === '1' || lower === 't' || lower === 'y') {
              e.preventDefault();
              handleObjectivePick('对');
              return;
            }
            if (key === '2' || lower === 'f') {
              e.preventDefault();
              handleObjectivePick('错');
              return;
            }
          }
        }
        if (key === ' ' && !showAnswerBlock) {
          e.preventDefault();
          handleRevealOnly();
        } else if (key === 'Enter' && showAnswerBlock) {
          e.preventDefault();
          onNextQuestion?.();
        }
        return;
      }

      if (isBlankType) {
        if (key === 'Enter') {
          e.preventDefault();
          if (!showAnswerBlock) handleSubmitBlanks();
          else onNextQuestion?.();
        } else if (key === ' ' && !showAnswerBlock) {
          e.preventDefault();
          handleRevealOnly();
        } else if (lower === 'i' && !showAnswerBlock) {
          e.preventDefault();
          blankRefs.current[0]?.focus();
        }
        return;
      }

      if (isOpenType) {
        if (!showAnswerBlock && (key === 'Enter' || key === ' ')) {
          e.preventDefault();
          handleCheckShort();
        } else if (showAnswerBlock && key === '1') {
          e.preventDefault();
          handleSelfJudge(true);
          onNextQuestion?.();
        } else if (showAnswerBlock && key === '2') {
          e.preventDefault();
          handleSelfJudge(false);
          onNextQuestion?.();
        } else if (showAnswerBlock && key === 'Enter') {
          e.preventDefault();
          onNextQuestion?.();
        } else if (lower === 'i' && !showAnswerBlock) {
          e.preventDefault();
          textareaRef.current?.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    enableShortcuts,
    examMode,
    isActiveCard,
    flashcardMode,
    showAnswerBlock,
    isObjective,
    isBlankType,
    isOpenType,
    question.rawType,
    question.deepExplanation,
    handleObjectivePick,
    handleSubmitBlanks,
    handleCheckShort,
    handleSelfJudge,
    handleRevealOnly,
    handleRedo,
    onNextQuestion,
    onPrevQuestion,
    onToggleReview,
    onToggleMistake,
  ]);

  const cardStateClass =
    revealed && outcome && !isOpenType
      ? outcome.correct
        ? ' is-correct'
        : ' is-wrong'
      : selfJudged === 'mastered'
        ? ' is-correct'
        : selfJudged === 'mistake'
          ? ' is-wrong'
          : '';
  const focusCardClass = showActiveOutline && isActiveCard ? ' is-focused-card' : '';
  const showCardBadges = enableShortcuts && isActiveCard;
  const isMultiColBlanks = (question.blanks?.length ?? 0) >= 4;

  return (
    <article
      ref={cardRef}
      className={`question-card${cardStateClass}${focusCardClass}`}
      data-question-id={question.id}
      onPointerDownCapture={onActivate}
      onFocusCapture={onActivate}
    >
      <div className="q-header">
        <div className="q-meta">
          <span className="q-number">#{question.id}</span>
          <span className="tag-chip">{question.chapter}</span>
          <span className="tag-chip">{question.scoreLabel || question.rawType}</span>
          {question.isNew && <span className="tag-chip is-new">仅补测</span>}
          {question.isOfficial && <span className="tag-chip is-official">官方答案</span>}
          {question.isDoubt && <span className="tag-chip is-doubt">存疑口径</span>}
          {question.duplicateOf && <span className="tag-chip is-doubt">同 #{question.duplicateOf} 副本</span>}
        </div>
        {!examMode && (
          <div className="q-meta">
            {record?.status === 'mastered' && <span className="tag-chip is-mastered">已掌握</span>}
            {record?.status === 'review' && <span className="tag-chip is-doubt">待复习</span>}
            {record?.inMistakeBook && <span className="tag-chip is-mistake">错题本</span>}
            {onToggleReview && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={onToggleReview}
                title="标记/取消待复习（快捷键 R）"
              >
                {record?.status === 'review' ? '取消待复习' : '待复习'}
                {showCardBadges && <kbd className="kbd-badge">R</kbd>}
              </button>
            )}
            {onToggleMistake && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={onToggleMistake}
                title="加入/移出错题本（快捷键 M）"
              >
                <IconBookmark size={13} />
                {record?.inMistakeBook ? '移出错题' : '收错题'}
                {showCardBadges && <kbd className="kbd-badge">M</kbd>}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="q-stem">
        {question.stemParagraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        {question.codeBlock && <pre className="q-code"><code>{question.codeBlock}</code></pre>}
      </div>

      {/* ── Flashcard quick-recall mode ── */}
      {flashcardMode && !examMode ? (
        <div className="q-actions">
          <div className="q-actions-left">
            {!showAnswerBlock ? (
              <button type="button" className="btn-primary btn-sm" onClick={handleRevealOnly}>
                <IconEye size={14} /> 想好了，显示答案
                {showCardBadges && <kbd className="kbd-badge is-on-primary">Space</kbd>}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-success"
                  onClick={() => {
                    handleSelfJudge(true);
                    if (enableShortcuts) onNextQuestion?.();
                  }}
                >
                  <IconCheck size={14} /> 已掌握
                  {showCardBadges && <kbd className="kbd-badge">1</kbd>}
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => {
                    handleSelfJudge(false);
                    if (enableShortcuts) onNextQuestion?.();
                  }}
                >
                  <IconAlert size={14} /> 记错题
                  {showCardBadges && <kbd className="kbd-badge">2</kbd>}
                </button>
              </>
            )}
          </div>
          {showAnswerBlock && (
            <button type="button" className="btn-ghost btn-sm" onClick={handleRedo}>
              <IconRotate size={13} /> 重背
              {showCardBadges && <kbd className="kbd-badge">X</kbd>}
            </button>
          )}
        </div>
      ) : (
        <>
          {/* ── 1. Choice & Judge interactive options ── */}
          {isObjective && (
            <div className={`choice-list${question.rawType === '判断' ? ' is-judge' : ''}`}>
              {(question.rawType === '判断'
                ? [
                    { key: '对', text: '正确（对）', hint: '1 / T' },
                    { key: '错', text: '错误（错）', hint: '2 / F' },
                  ]
                : (question.choiceOptions ?? []).map((o, i) => ({ ...o, hint: `${o.key} / ${i + 1}` }))
              ).map((opt) => {
                const picked = selectedChoice === opt.key;
                const isAnswer = opt.key === question.correctChoiceKey;
                let cls = 'choice-option';
                if (showAnswerBlock) {
                  if (isAnswer) cls += ' is-right';
                  else if (picked && !isAnswer) cls += ' is-wrong';
                } else if (picked) {
                  cls += ' is-selected';
                }
                return (
                  <button
                    key={opt.key}
                    type="button"
                    className={cls}
                    disabled={examMode ? examSubmitted : false}
                    onClick={() => handleObjectivePick(opt.key)}
                  >
                    <span className="choice-key">{opt.key}</span>
                    <span style={{ flex: 1 }}>{opt.text}</span>
                    {showCardBadges && !showAnswerBlock && (
                      <kbd className="kbd-badge">{opt.hint}</kbd>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── 2. Blanks / Code Completion / Calculation ── */}
          {isBlankType && question.blanks && (
            <div className={`blanks-grid${isMultiColBlanks ? ' is-multi-col' : ''}`}>
              {question.blanks.map((blank, idx) => {
                const res = outcome?.blankResults?.[idx];
                const rowCls = showAnswerBlock && res
                  ? res.correct ? 'blank-row is-right' : 'blank-row is-wrong'
                  : 'blank-row';
                const isLast = idx === (question.blanks?.length ?? 1) - 1;
                return (
                  <div key={blank.index} className={rowCls}>
                    <div className="blank-row-top">
                      <span className="blank-label">{blank.label}</span>
                      <input
                        ref={(el) => { blankRefs.current[idx] = el; }}
                        type="text"
                        className="blank-input"
                        disabled={examMode && examSubmitted}
                        placeholder={
                          blank.options
                            ? isMultiColBlanks
                              ? isLast
                                ? '点选或输入，Enter 提交...'
                                : '点选或输入，Enter 下一空...'
                              : '点选候选或输入，Enter 跳下一空/提交...'
                            : isLast
                              ? '输入答案后按 Enter 提交判分...'
                              : '输入答案，按 Enter 跳下一空...'
                        }
                        value={blankInputs[idx] ?? ''}
                        onChange={(e) => handleBlankChange(idx, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !examMode && !showAnswerBlock) {
                            e.preventDefault();
                            if (!isLast && !e.metaKey && !e.ctrlKey) {
                              blankRefs.current[idx + 1]?.focus();
                            } else {
                              handleSubmitBlanks();
                            }
                          }
                        }}
                      />
                    </div>
                    {blank.options && blank.options.length > 0 && !(examMode && examSubmitted) && (
                      <div className="blank-quick-chips">
                        {blank.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`quick-chip${blankInputs[idx] === opt ? ' is-picked' : ''}`}
                            onClick={() => handleBlankChange(idx, opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                    {showAnswerBlock && res && !res.correct && (
                      <div style={{ fontSize: 12.5, color: 'var(--danger)' }}>
                        正确答案：<strong className="mono-num">{res.expected}</strong>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ── 3. Short Answer / Design ── */}
          {isOpenType && (
            <textarea
              ref={textareaRef}
              className="short-textarea"
              disabled={examMode && examSubmitted}
              placeholder={
                question.rawType === '设计'
                  ? '可默写 ADT 三段式要点（数据对象 D / 数据关系 R / 基本操作初始条件与操作结果 / class 成员与核心函数），按 ⌘/Ctrl + Enter 提交核对...'
                  : '先默写要点（或心想作答），按 ⌘/Ctrl + Enter 或点击下方按钮核对关键词并显示官方答案...'
              }
              value={shortInput}
              onChange={(e) => {
                setShortInput(e.target.value);
                if (examMode) onExamAnswerChange?.(e.target.value);
                else emitDraft({ shortInput: e.target.value });
              }}
            />
          )}

          {/* Action Row */}
          {!examMode && (
            <div className="q-actions">
              <div className="q-actions-left">
                {isBlankType && !showAnswerBlock && (
                  <button type="button" className="btn-primary btn-sm" /* ui-slop-allow */ onClick={handleSubmitBlanks}>
                    <IconCheckCircle size={14} /> 提交判分
                    {showCardBadges && <kbd className="kbd-badge is-on-primary">Enter</kbd>}
                  </button>
                )}
                {isOpenType && !showAnswerBlock && (
                  <button type="button" className="btn-primary btn-sm" /* ui-slop-allow */ onClick={handleCheckShort}>
                    <IconEye size={14} /> 核对关键词并显示答案
                    {showCardBadges && <kbd className="kbd-badge is-on-primary">⌘↵ / Space</kbd>}
                  </button>
                )}
                {isOpenType && showAnswerBlock && (
                  <>
                    <button
                      type="button"
                      className="btn-success"
                      onClick={() => {
                        handleSelfJudge(true);
                        if (enableShortcuts) onNextQuestion?.();
                      }}
                    >
                      <IconCheck size={14} /> 回答到位（已掌握）
                      {showCardBadges && <kbd className="kbd-badge">1</kbd>}
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => {
                        handleSelfJudge(false);
                        if (enableShortcuts) onNextQuestion?.();
                      }}
                    >
                      <IconAlert size={14} /> 有遗漏（记错题本）
                      {showCardBadges && <kbd className="kbd-badge">2</kbd>}
                    </button>
                  </>
                )}
                {!showAnswerBlock && !isOpenType && (
                  <button type="button" className="btn-ghost btn-sm" onClick={handleRevealOnly}>
                    直接看答案
                    {showCardBadges && <kbd className="kbd-badge">Space</kbd>}
                  </button>
                )}
                {showAnswerBlock && enableShortcuts && onNextQuestion && !isOpenType && (
                  <button type="button" className="btn-secondary btn-sm" onClick={onNextQuestion}>
                    下一题 {showCardBadges && <kbd className="kbd-badge">Enter / →</kbd>}
                  </button>
                )}
              </div>
              {showAnswerBlock && (
                <div className="q-actions-right">
                  <button type="button" className="btn-ghost btn-sm" onClick={handleRedo}>
                    <IconRotate size={13} /> 重做此题
                    {showCardBadges && <kbd className="kbd-badge">X</kbd>}
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ── Revealed Answer & Deep Explanation ── */}
      {showAnswerBlock && (
        <div className="answer-panel">
          {selfJudged && (
            <div className={`verdict-banner ${selfJudged === 'mastered' ? 'is-right' : 'is-wrong'}`}>
              <span>
                {selfJudged === 'mastered' ? '已自评为掌握，计入学习进度' : '已标记有遗漏，自动收录进错题本'}
              </span>
            </div>
          )}
          {outcome && !isOpenType && (
            <div className={`verdict-banner ${outcome.correct ? 'is-right' : 'is-wrong'}`}>
              <span>
                {outcome.correct
                  ? '回答正确！已计入掌握进度'
                  : outcome.blankResults
                    ? `答对 ${outcome.blankResults.filter((r) => r.correct).length}/${outcome.blankResults.length} 空，建议复盘错因`
                    : '回答有误，已自动加入错题本'}
              </span>
            </div>
          )}

          {isOpenType && outcome && question.rubricKeywords && question.rubricKeywords.length > 0 && (
            <div className="keyword-pills">
              <span style={{ color: 'var(--muted)' }}>
                得分点关键词自检（命中 {outcome.matchedKeywords?.length ?? 0}/{question.rubricKeywords.length}）：
              </span>
              {(outcome.matchedKeywords ?? []).map((kw) => (
                <span key={`hit-${kw}`} className="kw-pill is-hit">✓ {kw}</span>
              ))}
              {(outcome.missedKeywords ?? []).map((kw) => (
                <span key={`miss-${kw}`} className="kw-pill is-miss">· {kw}</span>
              ))}
            </div>
          )}

          <div className="answer-box">
            <strong>标准答案</strong>
            <span>{question.answerText}</span>
          </div>

          {question.tipText && (
            <div className="strict-callout">
              <strong>{question.tipKind || '解析'}</strong>
              <span style={{ whiteSpace: 'pre-wrap' }}>{question.tipText}</span>
            </div>
          )}

          {outcome && outcome.strictNotices.length > 0 && (
            <div className="strict-callout">
              <strong>机考判分提醒</strong>
              <span>{outcome.strictNotices.join('；')}</span>
            </div>
          )}

          {!outcome && question.strictExamNote && (
            <div className="strict-callout">
              <strong>机考口径提醒</strong>
              <span>{question.strictExamNote}</span>
            </div>
          )}

          {question.deepExplanation && (
            <div className="deep-drawer">
              <button
                type="button"
                className="deep-drawer-toggle"
                aria-expanded={deepOpen}
                onClick={() => setDeepOpen((v) => !v)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <IconSpark size={14} /> 专题深度详讲（零跳步推导）
                  {showCardBadges && <kbd className="kbd-badge">D</kbd>}
                </span>
                <IconChevronDown
                  size={15}
                  style={{ transform: deepOpen ? 'rotate(180deg)' : 'none', transition: 'transform 160ms ease' }}
                />
              </button>
              {deepOpen && (
                <div className="deep-drawer-body">
                  {question.deepExplanation}
                  {question.topics.includes('bbst') && (
                    <div style={{ marginTop: 10 }}>
                      <Link to="/guides?tab=bbst">→ 打开 AVL 交互旋转演示器</Link>
                    </div>
                  )}
                  {question.id === 133 && (
                    <div style={{ marginTop: 10 }}>
                      <Link to="/guides?tab=code">→ 查看 #133 全部 6 小题闭卷满分默写代码</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
