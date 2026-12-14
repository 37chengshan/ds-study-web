import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { getChaptersForCourse, getQuestionsForCourse } from '../data/courseBank';
import { useStudyStore } from '../store/StudyStoreContext';
import type { ChapterName } from '../types/quiz';

export function MistakeBookPage() {
  const { state, activeCourse, recordAttempt, toggleMistakeBook, resetQuestion } = useStudyStore();
  const questions = useMemo(() => getQuestionsForCourse(activeCourse), [activeCourse]);
  const chapters = useMemo(() => getChaptersForCourse(activeCourse), [activeCourse]);
  const [chapter, setChapter] = useState<ChapterName | 'all'>('all');
  const [flashcardMode, setFlashcardMode] = useState(false);

  const validChapter = chapter === 'all' || chapters.includes(chapter) ? chapter : 'all';

  const mistakes = useMemo(() => {
    return questions.filter((q) => {
      if (!state.records[q.id]?.inMistakeBook) return false;
      if (validChapter !== 'all' && q.chapter !== validChapter) return false;
      return true;
    }).sort((a, b) => (state.records[b.id]?.wrongCount ?? 0) - (state.records[a.id]?.wrongCount ?? 0));
  }, [questions, state.records, validChapter]);

  const totalMistakes = useMemo(
    () => questions.filter((q) => state.records[q.id]?.inMistakeBook).length,
    [questions, state.records],
  );

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">MISTAKE BOOK · TARGETED REVIEW</div>
          <h1 className="page-title">
            错题本 <em>({totalMistakes})</em>
          </h1>
          <p className="page-subtitle">
            做错的客观题、未全对的填空/代码题以及自评有遗漏的简答题会自动收录于此，按出错频次降序排列。
          </p>
        </div>
        <div className="hero-actions">
          {totalMistakes > 0 && (
            <Link to={`/practice?course=${activeCourse}&scope=mistakes`} className="btn-primary btn-sm">
              沉浸重刷全部错题 ({totalMistakes})
            </Link>
          )}
          <div className="mode-switch">
            <button
              type="button"
              className={`mode-switch-btn${!flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(false)}
            >
              重新作答
            </button>
            <button
              type="button"
              className={`mode-switch-btn${flashcardMode ? ' is-active' : ''}`}
              onClick={() => setFlashcardMode(true)}
            >
              速背闪卡
            </button>
          </div>
        </div>
      </section>

      {totalMistakes > 0 && (
        <div className="filter-panel">
          <div className="filter-row">
            <span className="filter-label">按章</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`filter-chip${validChapter === 'all' ? ' is-active' : ''}`}
                onClick={() => setChapter('all')}
              >
                全部错题 ({totalMistakes})
              </button>
              {chapters.map((ch) => {
                const cnt = questions.filter((q) => q.chapter === ch && state.records[q.id]?.inMistakeBook).length;
                if (cnt === 0) return null;
                return (
                  <button
                    key={ch}
                    type="button"
                    className={`filter-chip${validChapter === ch ? ' is-active' : ''}`}
                    onClick={() => setChapter(ch)}
                  >
                    {ch} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mistakes.length === 0 ? (
        <div className="question-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
          <h3 style={{ marginBottom: 8 }}>当前错题本为空</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
            {totalMistakes === 0
              ? `还没有错题记录，去 ${questions.length} 题库刷一轮，做错或点「收错题」的题目会自动出现在这里。`
              : '该章节下的错题已全部清零！'}
          </p>
          <Link to={`/quiz?course=${activeCourse}`} className="btn-primary btn-sm">
            去 {questions.length} 题库刷题
          </Link>
        </div>
      ) : (
        mistakes.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            record={state.records[q.id]}
            flashcardMode={flashcardMode}
            onAttempt={(ok, ans) => recordAttempt(q.id, ok, ans)}
            onToggleMistake={() => toggleMistakeBook(q.id, false)}
            onReset={() => resetQuestion(q.id)}
          />
        ))
      )}
    </div>
  );
}
