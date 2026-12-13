import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { IconArrowRight, IconShuffle } from '../components/common/Icons';
import { KubaiIcon } from '../components/common/KubaiIcons';
import { ALL_QUESTIONS, CHAPTER_LIST, QUESTION_TYPE_LIST } from '../data/questions';
import { useStudyStore } from '../store/StudyStoreContext';
import type { ChapterName, QuestionType, TopicTag } from '../types/quiz';
import { playSound } from '../utils/sound';

type ScopeFilter = 'all' | 'new' | 'doubt' | 'review' | 'mistakes' | 'complexity' | 'bbst' | 'code' | 'unseen';

export function QuizHubPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { state } = useStudyStore();

  const chapterParam = (searchParams.get('chapter') ?? 'all') as ChapterName | 'all';
  const typeParam = (searchParams.get('type') ?? 'all') as QuestionType | 'all';
  const scopeParam = (searchParams.get('scope') ?? 'all') as ScopeFilter;

  const [keyword, setKeyword] = useState('');
  const [shuffleOn, setShuffleOn] = useState(false);

  const setFilterParam = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return ALL_QUESTIONS.filter((q) => {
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
      if (kw) {
        const hay = `${q.id} ${q.chapter} ${q.stemParagraphs.join(' ')} ${q.codeBlock ?? ''} ${q.answerText}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [chapterParam, typeParam, scopeParam, keyword, state.records]);

  const buildPracticeUrl = (flash = false) => {
    const p = new URLSearchParams();
    if (chapterParam !== 'all') p.set('chapter', chapterParam);
    if (typeParam !== 'all') p.set('type', typeParam);
    if (scopeParam !== 'all') p.set('scope', scopeParam);
    if (flash) p.set('flash', '1');
    if (shuffleOn) p.set('shuffle', String(Date.now() % 100000));
    const qs = p.toString();
    return qs ? `/practice?${qs}` : '/practice';
  };

  const startPractice = (flash = false) => {
    if (filtered.length === 0) return;
    playSound('enable');
    navigate(buildPracticeUrl(flash));
  };

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">QUESTION BANK · SELECT &amp; LAUNCH</div>
          <h1 className="page-title">
            133 题库 <em>选题大厅</em>
          </h1>
          <p className="page-subtitle">
            在这里按章节、题型或专题圈定范围；点击「进入沉浸答题」或下方任意题目，即切入<strong>无筛选干扰的独立答题页</strong>（全程支持键盘快捷键）。
          </p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={filtered.length === 0}
            onClick={() => startPractice(false)}
          >
            <KubaiIcon name="play" size={15} tone="accent" />
            <span>进入沉浸答题（{filtered.length} 题）</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={filtered.length === 0}
            onClick={() => startPractice(true)}
          >
            <KubaiIcon name="playing-cards" size={15} tone="accent" />
            <span>速背闪卡模式</span>
          </button>
        </div>
      </section>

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
                ['mistakes', '仅错题本'],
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

      <div className="quiz-toolbar">
        <div className="quiz-toolbar-group">
          <button
            type="button"
            className={`icon-pill-btn${shuffleOn ? ' is-picked-pill' : ''}`}
            onClick={() => {
              playSound('nav');
              setShuffleOn((v) => !v);
            }}
          >
            <IconShuffle size={14} />
            <span>{shuffleOn ? '进答题页后随机乱序' : '按原卷顺序答题'}</span>
          </button>
          <span className="mono-num" style={{ fontSize: 12.5, color: 'var(--muted)' }}>
            已筛出 {filtered.length} 题 · 点击任意一行直达纯净答题页
          </span>
        </div>

        <div className="quiz-toolbar-group">
          <input
            type="search"
            className="inline-search"
            placeholder="快速定位题号 / 题干关键词..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="question-card" style={{ textAlign: 'center', color: 'var(--muted)', padding: '36px 20px' }}>
          当前筛选条件下没有题目，试试切回「全部」或清空关键词。
        </div>
      ) : (
        <div className="catalog-list">
          {filtered.map((q) => {
            const rec = state.records[q.id];
            return (
              <Link
                key={q.id}
                to={`/practice?q=${q.id}`}
                className="catalog-row"
                onClick={() => playSound('nav')}
              >
                <div className="catalog-row-main">
                  <div className="catalog-row-meta">
                    <span className="q-number">#{q.id}</span>
                    <span className="tag-chip">{q.chapter}</span>
                    <span className="tag-chip">{q.rawType}</span>
                    {q.isNew && <span className="tag-chip is-new">新增</span>}
                    {q.isDoubt && <span className="tag-chip is-doubt">存疑</span>}
                    {rec?.status === 'mastered' && <span className="tag-chip is-mastered">已掌握</span>}
                    {rec?.status === 'review' && <span className="tag-chip is-doubt">待复习</span>}
                    {rec?.inMistakeBook && <span className="tag-chip is-mistake">错题本</span>}
                  </div>
                  <div className="catalog-row-stem">
                    {q.stemParagraphs[0]?.slice(0, 108) || `题目 #${q.id}`}
                  </div>
                </div>
                <span className="catalog-row-go">
                  答题 <IconArrowRight size={13} />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
