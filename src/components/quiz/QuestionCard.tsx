import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { evaluateShortKeywords, gradeBlanks, gradeObjectiveChoice } from '../../engine/grader';
import type { GradeOutcome, QuestionRecord, StudyQuestion } from '../../types/quiz';
import {
  IconAlert, IconBookmark, IconCheck, IconCheckCircle, IconChevronDown, IconEye, IconRotate, IconSpark,
} from '../common/Icons';

interface QuestionCardProps {
  question: StudyQuestion;
  record?: QuestionRecord;
  flashcardMode?: boolean;
  examMode?: boolean;
  examSubmitted?: boolean;
  examAnswer?: string | string[];
  onExamAnswerChange?: (answer: string | string[]) => void;
  onAttempt?: (correct: boolean, answer?: string | string[]) => void;
  onToggleMistake?: () => void;
  onToggleReview?: () => void;
  onReset?: () => void;
}

export function QuestionCard({
  question,
  record,
  flashcardMode = false,
  examMode = false,
  examSubmitted = false,
  examAnswer,
  onExamAnswerChange,
  onAttempt,
  onToggleMistake,
  onToggleReview,
  onReset,
}: QuestionCardProps) {
  const blankCount = question.blanks?.length ?? 1;
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [blankInputs, setBlankInputs] = useState<string[]>(() => Array(blankCount).fill(''));
  const [shortInput, setShortInput] = useState<string>('');
  const [revealed, setRevealed] = useState<boolean>(false);
  const [outcome, setOutcome] = useState<GradeOutcome | null>(null);
  const [deepOpen, setDeepOpen] = useState<boolean>(false);

  // Sync reset when switching focus question
  useEffect(() => {
    const count = question.blanks?.length ?? 1;
    if (examMode && examAnswer !== undefined) {
      if (Array.isArray(examAnswer)) {
        setBlankInputs(examAnswer.length === count ? examAnswer : Array(count).fill(''));
      } else {
        setSelectedChoice(examAnswer);
        setShortInput(examAnswer);
      }
    } else {
      setSelectedChoice('');
      setBlankInputs(Array(count).fill(''));
      setShortInput('');
    }
    setRevealed(false);
    setOutcome(null);
    setDeepOpen(false);
  }, [question.id, examMode]);

  // Compute outcome when Mock Exam is submitted
  useEffect(() => {
    if (!examMode || !examSubmitted) return;
    setRevealed(true);
    if (question.rawType === '选择' || question.rawType === '判断') {
      const val = typeof examAnswer === 'string' ? examAnswer : selectedChoice;
      setOutcome(gradeObjectiveChoice(question, val));
    } else if (question.rawType === '填空' || question.rawType === '代码补全' || question.rawType === '计算') {
      const vals = Array.isArray(examAnswer) ? examAnswer : blankInputs;
      setOutcome(gradeBlanks(question, vals));
    } else {
      const txt = typeof examAnswer === 'string' ? examAnswer : shortInput;
      setOutcome(evaluateShortKeywords(question, txt));
    }
  }, [examMode, examSubmitted]);

  const isObjective = question.rawType === '选择' || question.rawType === '判断';
  const isBlankType = question.rawType === '填空' || question.rawType === '代码补全' || question.rawType === '计算';
  const isOpenType = question.rawType === '简答' || question.rawType === '设计';

  const handleObjectivePick = (key: string) => {
    if (examMode && examSubmitted) return;
    setSelectedChoice(key);
    if (examMode) {
      onExamAnswerChange?.(key);
      return;
    }
    const res = gradeObjectiveChoice(question, key);
    setOutcome(res);
    setRevealed(true);
    onAttempt?.(res.correct, key);
  };

  const handleBlankChange = (idx: number, val: string) => {
    const next = [...blankInputs];
    next[idx] = val;
    setBlankInputs(next);
    if (examMode) onExamAnswerChange?.(next);
  };

  const handleSubmitBlanks = () => {
    const res = gradeBlanks(question, blankInputs);
    setOutcome(res);
    setRevealed(true);
    onAttempt?.(res.correct, blankInputs);
  };

  const handleCheckShort = () => {
    const res = evaluateShortKeywords(question, shortInput);
    setOutcome(res);
    setRevealed(true);
  };

  const handleSelfJudge = (correct: boolean) => {
    onAttempt?.(correct, isOpenType ? shortInput : blankInputs);
  };

  const handleRedo = () => {
    setSelectedChoice('');
    setBlankInputs(Array(blankCount).fill(''));
    setShortInput('');
    setRevealed(false);
    setOutcome(null);
    onReset?.();
  };

  const cardStateClass =
    revealed && outcome && !isOpenType
      ? outcome.correct
        ? ' is-correct'
        : ' is-wrong'
      : '';

  const showAnswerBlock = revealed || (examMode && examSubmitted);

  return (
    <article className={`question-card${cardStateClass}`} data-question-id={question.id}>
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
                title={record?.status === 'review' ? '取消待复习标记' : '标记为待复习（回头再看）'}
              >
                {record?.status === 'review' ? '取消待复习' : '待复习'}
              </button>
            )}
            {onToggleMistake && (
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={onToggleMistake}
                title={record?.inMistakeBook ? '移出错题本' : '加入错题本'}
              >
                <IconBookmark size={13} />
                {record?.inMistakeBook ? '移出错题' : '收错题'}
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
              <button type="button" className="btn-secondary btn-sm" onClick={() => setRevealed(true)}>
                <IconEye size={14} /> 想好了，显示答案与解析
              </button>
            ) : (
              <>
                <button type="button" className="btn-success" onClick={() => handleSelfJudge(true)}>
                  <IconCheck size={14} /> 我答对了（标记已掌握）
                </button>
                <button type="button" className="btn-danger" onClick={() => handleSelfJudge(false)}>
                  <IconAlert size={14} /> 没答全（记入错题本）
                </button>
              </>
            )}
          </div>
          {showAnswerBlock && (
            <button type="button" className="btn-ghost btn-sm" onClick={handleRedo}>
              <IconRotate size={13} /> 隐藏重背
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
                    { key: '对', text: '正确（对）' },
                    { key: '错', text: '错误（错）' },
                  ]
                : (question.choiceOptions ?? [])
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
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* ── 2. Blanks / Code Completion / Calculation ── */}
          {isBlankType && question.blanks && (
            <div className="blanks-grid">
              {question.blanks.map((blank, idx) => {
                const res = outcome?.blankResults?.[idx];
                const rowCls = showAnswerBlock && res
                  ? res.correct ? 'blank-row is-right' : 'blank-row is-wrong'
                  : 'blank-row';
                return (
                  <div key={blank.index} className={rowCls}>
                    <div className="blank-row-top">
                      <span className="blank-label">{blank.label}</span>
                      <input
                        type="text"
                        className="blank-input"
                        disabled={examMode && examSubmitted}
                        placeholder={blank.options ? '点击下方候选或直接输入...' : '输入你的答案...'}
                        value={blankInputs[idx] ?? ''}
                        onChange={(e) => handleBlankChange(idx, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !examMode && !showAnswerBlock) {
                            e.preventDefault();
                            handleSubmitBlanks();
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
              className="short-textarea"
              disabled={examMode && examSubmitted}
              placeholder={
                question.rawType === '设计'
                  ? '可默写 ADT 三段式要点（数据对象 D / 数据关系 R / 基本操作初始条件与操作结果 / class 成员与核心函数）后核对...'
                  : '先默写要点（或直接在脑中作答），点击下方按钮检测关键词命中率并查看官方答案...'
              }
              value={shortInput}
              onChange={(e) => {
                setShortInput(e.target.value);
                if (examMode) onExamAnswerChange?.(e.target.value);
              }}
            />
          )}

          {/* Action Row */}
          {!examMode && (
            <div className="q-actions">
              <div className="q-actions-left">
                {isBlankType && !showAnswerBlock && (
                  <button type="button" className="btn-secondary btn-sm" onClick={handleSubmitBlanks}>
                    <IconCheckCircle size={14} /> 提交判分并查看答案
                  </button>
                )}
                {isOpenType && !showAnswerBlock && (
                  <button type="button" className="btn-secondary btn-sm" onClick={handleCheckShort}>
                    <IconEye size={14} /> 核对关键词并显示答案
                  </button>
                )}
                {isOpenType && showAnswerBlock && (
                  <>
                    <button type="button" className="btn-success" onClick={() => handleSelfJudge(true)}>
                      <IconCheck size={14} /> 回答到位（已掌握）
                    </button>
                    <button type="button" className="btn-danger" onClick={() => handleSelfJudge(false)}>
                      <IconAlert size={14} /> 有遗漏（记错题本）
                    </button>
                  </>
                )}
                {!showAnswerBlock && !isOpenType && (
                  <button type="button" className="btn-ghost btn-sm" onClick={() => setRevealed(true)}>
                    直接看答案
                  </button>
                )}
              </div>
              {showAnswerBlock && (
                <div className="q-actions-right">
                  <button type="button" className="btn-ghost btn-sm" onClick={handleRedo}>
                    <IconRotate size={13} /> 重做此题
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
          {outcome && !isOpenType && (
            <div className={`verdict-banner ${outcome.correct ? 'is-right' : 'is-wrong'}`}>
              <span>
                {outcome.correct
                  ? '回答正确！已计入掌握进度'
                  : outcome.blankResults
                    ? `答对 ${outcome.blankResults.filter((r) => r.correct).length}/${outcome.blankResults.length} 空，建议收入错题本复盘`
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
