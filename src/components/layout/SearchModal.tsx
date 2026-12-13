import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { StudyQuestion } from '../../types/quiz';
import { IconClose, IconSearch } from '../common/Icons';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  questions: readonly StudyQuestion[];
}

export function SearchModal({ open, onClose, questions }: SearchModalProps) {
  const [query, setQuery] = useState('');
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
    const kw = query.trim().toLowerCase();
    if (!kw) return questions.slice(0, 12);
    return questions
      .filter((q) => {
        const hay = [
          `#${q.id}`,
          String(q.id),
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
      .slice(0, 24);
  }, [query, questions]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="全局检索 133 题" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <IconSearch size={16} />
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="搜题号（如 47 / 133）、题干关键词、算法名（如 赫夫曼 / BBST / 堆排序）..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="tweaks-close-btn" onClick={onClose} aria-label="关闭搜索">
            <IconClose size={15} />
          </button>
        </div>

        <div className="search-modal-list">
          {results.length === 0 ? (
            <div className="search-empty">没有匹配到相关题目，换个关键词试试。</div>
          ) : (
            results.map((q) => (
              <button
                key={q.id}
                type="button"
                className="search-hit-item"
                onClick={() => {
                  onClose();
                  navigate(`/practice?q=${q.id}`);
                }}
              >
                <div className="search-hit-meta">
                  <span className="mono-num search-hit-id">#{q.id}</span>
                  <span className="tag-chip">{q.chapter}</span>
                  <span className="tag-chip">{q.rawType}</span>
                  {q.isDoubt && <span className="tag-chip is-doubt">存疑</span>}
                </div>
                <div className="search-hit-stem">
                  {q.stemParagraphs[0]?.slice(0, 96) || `题目 #${q.id}`}
                </div>
              </button>
            ))
          )}
        </div>

        <div className="search-modal-foot mono-num">
          <span>显示 {results.length} 条结果 · 题库共 {questions.length} 题</span>
          <span>ESC 关闭</span>
        </div>
      </div>
    </div>
  );
}
