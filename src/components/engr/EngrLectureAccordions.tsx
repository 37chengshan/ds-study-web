import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { EngrComparisonTable, EngrLectureNote } from '../../types/engr';
import { playSound } from '../../utils/sound';
import { IconCheck } from '../common/Icons';
import { KubaiIcon } from '../common/KubaiIcons';

export interface EngrLectureAccordionsProps {
  notes: readonly EngrLectureNote[];
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function NoteComparisonTable({
  table,
  idPrefix,
}: {
  table: EngrComparisonTable;
  idPrefix: string;
}) {
  const captionId = `${idPrefix}-caption`;
  const labelStyle: CSSProperties = {};
  table.headers.forEach((header, idx) => {
    (labelStyle as Record<string, string>)[`--label-${idx + 1}`] = JSON.stringify(header);
  });

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className="engr-table-wrap is-compact"
    >
      <table className="engr-compare-table" style={labelStyle}>
        <caption id={captionId} className="engr-table-caption">
          {table.title}
        </caption>
        <thead>
          <tr>
            {table.headers.map((header, idx) => (
              <th key={`${header}-${idx}`} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIdx) => (
            <tr key={`${row[0] ?? 'row'}-${rowIdx}`}>
              {row.map((cell, colIdx) =>
                colIdx === 0 ? (
                  <th key={colIdx} scope="row" className="engr-row-head">
                    {cell}
                  </th>
                ) : (
                  <td key={colIdx}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EngrLectureAccordions({ notes }: EngrLectureAccordionsProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    notes.length > 0 ? new Set([notes[0].id]) : new Set(),
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const openCount = notes.reduce((acc, note) => (openIds.has(note.id) ? acc + 1 : acc), 0);
  const allOpen = notes.length > 0 && openCount === notes.length;

  const handleToggleAll = useCallback(() => {
    playSound('nav');
    if (allOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(notes.map((n) => n.id)));
    }
  }, [allOpen, notes]);

  const handleItemToggle = useCallback((id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }, []);

  const handleCopySnippet = async (noteId: string, code: string) => {
    const ok = await copyText(code);
    if (ok) {
      playSound('check');
      setCopiedId(noteId);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  if (notes.length === 0) {
    return (
      <section className="engr-card engr-empty" aria-label="课程讲义精讲手风琴">
        暂无课程讲义笔记。
      </section>
    );
  }

  return (
    <section className="engr-accordion-group" aria-label="ENGR3200 课程讲义精讲">
      <div className="engr-accordion-toolbar">
        <div className="engr-accordion-status">
          <KubaiIcon name="book-stack" size={16} tone="accent" />
          <span>
            共 <strong className="mono-num">{notes.length}</strong> 讲 · 已展开{' '}
            <strong className="mono-num">{openCount}</strong> 讲
          </span>
        </div>
        <button
          type="button"
          className="btn-secondary btn-sm engr-toggle-all-btn"
          aria-expanded={allOpen}
          onClick={handleToggleAll}
        >
          {allOpen ? '全部收起' : '全部展开'}
        </button>
      </div>

      <div className="engr-accordion-list">
        {notes.map((note) => {
          const isOpen = openIds.has(note.id);
          const isCopied = copiedId === note.id;

          return (
            <details
              key={note.id}
              className="engr-acc-item"
              open={isOpen}
              onToggle={(e) => handleItemToggle(note.id, e.currentTarget.open)}
            >
              <summary className="engr-acc-summary">
                <span className="engr-acc-code mono-num">{note.shortCode}</span>
                <span className="engr-acc-titles">
                  <span className="engr-acc-title-zh">{note.titleZh}</span>
                  <span className="engr-acc-title-en">{note.titleEn}</span>
                </span>
                <span className="engr-acc-badge mono-num">
                  {note.keyPoints.length} 要点
                  {note.pitfalls.length > 0 ? ` · ${note.pitfalls.length} 陷阱` : ''}
                </span>
              </summary>

              <div className="engr-acc-body">
                <div className="engr-acc-source">
                  <span className="engr-pill is-subtle">{note.chapter}</span>
                  <span className="engr-acc-source-text">{note.sourceInfo}</span>
                </div>

                {note.keyPoints.length > 0 && (
                  <div className="engr-acc-block">
                    <div className="engr-acc-sublabel">
                      <KubaiIcon name="list-checks" size={15} tone="accent" />
                      <span>核心知识点</span>
                    </div>
                    <ul className="engr-point-list">
                      {note.keyPoints.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.snippetCode && (
                  <div className="engr-acc-block">
                    <div className="engr-snippet-card">
                      <div className="engr-pane-bar">
                        <span className="engr-pane-title">
                          <KubaiIcon name="code" size={14} tone="ink" />
                          <span>{note.snippetLabel ?? '关键代码模板'}</span>
                        </span>
                        <button
                          type="button"
                          className="engr-copy-btn"
                          onClick={() => handleCopySnippet(note.id, note.snippetCode!)}
                          aria-label={`复制 ${note.shortCode} 代码模板`}
                        >
                          {isCopied ? <IconCheck size={13} /> : null}
                          <span>{isCopied ? '已复制' : '一键复制'}</span>
                        </button>
                      </div>
                      <pre className="engr-code-pre">
                        <code>{note.snippetCode}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {note.pitfalls.length > 0 && (
                  <div className="engr-callout is-warn" role="note">
                    <div className="engr-callout-head">
                      <KubaiIcon name="circle-alert" size={15} tone="warn" />
                      <span>考试陷阱与易错点</span>
                    </div>
                    <ul className="engr-callout-list">
                      {note.pitfalls.map((trap, idx) => (
                        <li key={idx}>{trap}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.comparisons && note.comparisons.length > 0 && (
                  <div className="engr-acc-block engr-acc-tables">
                    {note.comparisons.map((tbl, tblIdx) => (
                      <NoteComparisonTable
                        key={`${tbl.title}-${tblIdx}`}
                        table={tbl}
                        idPrefix={`${baseId}-${note.id}-tbl-${tblIdx}`}
                      />
                    ))}
                  </div>
                )}

                {note.missingNote && (
                  <div className="engr-callout is-info" role="note">
                    <div className="engr-callout-head">
                      <KubaiIcon name="book-open" size={15} tone="accent" />
                      <span>原文缺图 / 讲义笔误说明</span>
                    </div>
                    <p className="engr-callout-text">{note.missingNote}</p>
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
