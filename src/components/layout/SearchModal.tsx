import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CourseId, StudyQuestion } from '../../types/quiz';
import { IconClose, IconSearch } from '../common/Icons';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  questions: readonly StudyQuestion[];
  onSelectCourse?: (course: CourseId) => void;
}

export function SearchModal({ open, onClose, questions, onSelectCourse }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const scoped = courseFilter === 'all'
      ? questions
      : questions.filter((q) => (q.course ?? 'ds') === courseFilter);
    const kw = query.trim().toLowerCase();
    if (!kw) return scoped.slice(0, 14);
    return scoped
      .filter((q) => {
        const hay = [
          `#${q.id}`,
          String(q.id),
          q.course === 'engr3200' ? 'engr3200 cpp python' : 'ds 数据结构',
          q.chapter,
          q.rawType,
          q.stemParagraphs.join(' '),
          q.codeBlock ?? '',
          q.answerText,
          q.tipText ?? '',
          q.deepExplanation ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(kw);
      })
      .slice(0, 28);
  }, [query, courseFilter, questions]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="跨课程全局检索题目" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <IconSearch size={16} />
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="搜题号（如 47 / 1005）、关键词（BBST / 赫夫曼 / delete[] / formatCode / f-string）..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="tweaks-close-btn" onClick={onClose} aria-label="关闭搜索">
            <IconClose size={15} />
          </button>
        </div>

        <div className="search-course-filter">
          {([['all', '全部课程 (203)'], ['ds', '数据结构 (133)'], ['engr3200', 'ENGR3200 (70)']] as const).map(
            ([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter-chip${courseFilter === id ? ' is-active' : ''}`}
                onClick={() => setCourseFilter(id)}
              >
                {label}
              </button>
            ),
          )}
        </div>

        <div className="search-modal-list">
          {results.length === 0 ? (
            <div className="search-empty">没有匹配到相关题目，换个关键词试试。</div>
          ) : (
            results.map((q) => {
              const targetCourse: CourseId = q.course ?? 'ds';
              return (
                <button
                  key={q.id}
                  type="button"
                  className="search-hit-item"
                  onClick={() => {
                    onSelectCourse?.(targetCourse);
                    onClose();
                    navigate(`/practice?course=${targetCourse}&q=${q.id}`);
                  }}
                >
                  <div className="search-hit-meta">
                    <span className="mono-num search-hit-id">#{q.id}</span>
                    <span className={`tag-chip ${targetCourse === 'engr3200' ? 'is-new' : 'is-official'}`}>
                      {targetCourse === 'engr3200' ? 'ENGR' : 'DS'}
                    </span>
                    <span className="tag-chip">{q.chapter}</span>
                    <span className="tag-chip">{q.rawType}</span>
                    {q.isDoubt && <span className="tag-chip is-doubt">陷阱/存疑</span>}
                  </div>
                  <div className="search-hit-stem">
                    {q.stemParagraphs[0]?.slice(0, 96) || `题目 #${q.id}`}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="search-modal-foot mono-num">
          <span>显示 {results.length} 条结果 · 跨课程总题库 {questions.length} 题</span>
          <span>ESC 关闭</span>
        </div>
      </div>
    </div>
  );
}
