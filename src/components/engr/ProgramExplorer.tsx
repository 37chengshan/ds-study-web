import { useEffect, useMemo, useRef, useState } from 'react';
import type { EngrProgramEntry } from '../../types/engr';
import { playSound } from '../../utils/sound';
import { IconAlert, IconCheck, IconClose, IconSearch } from '../common/Icons';
import { KubaiIcon } from '../common/KubaiIcons';

export interface ProgramExplorerProps {
  programs: readonly EngrProgramEntry[];
}

type FilterKey = 'all' | 'cpp' | 'oop' | 'python' | 'data' | 'bug';

const FILTER_OPTIONS: ReadonlyArray<{ key: FilterKey; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'cpp', label: 'C++ 示例' },
  { key: 'oop', label: 'OOPDemo' },
  { key: 'python', label: 'Python' },
  { key: 'data', label: '数据 txt' },
  { key: 'bug', label: '含 Bug / 隐患' },
];

const GROUP_LABELS: Record<EngrProgramEntry['group'], string> = {
  cpp: 'C++ 示例',
  oop: 'OOPDemo',
  python: 'Python',
  data: '数据 txt',
};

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

export function ProgramExplorer({ programs }: ProgramExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    programs.length > 0 ? new Set([programs[0].id]) : new Set(),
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

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: programs.length,
      cpp: 0,
      oop: 0,
      python: 0,
      data: 0,
      bug: 0,
    };
    for (const prog of programs) {
      map[prog.group] += 1;
      if (prog.hasBug) map.bug += 1;
    }
    return map;
  }, [programs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((prog) => {
      if (activeFilter === 'bug') {
        if (!prog.hasBug) return false;
      } else if (activeFilter !== 'all' && prog.group !== activeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        prog.title.toLowerCase().includes(q) ||
        prog.path.toLowerCase().includes(q) ||
        prog.chapter.toLowerCase().includes(q) ||
        prog.focus.toLowerCase().includes(q) ||
        prog.snippet.toLowerCase().includes(q) ||
        prog.keyTakeaway.toLowerCase().includes(q) ||
        (prog.bugNote ? prog.bugNote.toLowerCase().includes(q) : false)
      );
    });
  }, [programs, activeFilter, query]);

  const allFilteredExpanded =
    filtered.length > 0 && filtered.every((prog) => expandedIds.has(prog.id));

  const toggleExpandAll = () => {
    playSound('nav');
    if (allFilteredExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(filtered.map((p) => p.id)));
    }
  };

  const handleToggleItem = (id: string, open: boolean) => {
    setExpandedIds((prev) => {
      if (prev.has(id) === open) return prev;
      const next = new Set(prev);
      if (open) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleCopySnippet = async (id: string, snippet: string) => {
    const ok = await copyText(snippet);
    if (ok) {
      playSound('check');
      setCopiedId(id);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const hasActiveCriteria = activeFilter !== 'all' || query.trim().length > 0;

  return (
    <section className="engr-prog-explorer" aria-label="课程源码与数据文件浏览器">
      <div className="engr-prog-toolbar">
        <div className="engr-chip-row" role="group" aria-label="源码分类筛选">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.key;
            const isBugFilter = opt.key === 'bug';
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={isActive}
                className={`engr-chip${isActive ? ' is-active' : ''}${isBugFilter ? ' is-bug' : ''}`}
                onClick={() => {
                  playSound('nav');
                  setActiveFilter(opt.key);
                }}
              >
                {isBugFilter && <IconAlert size={13} />}
                <span>{opt.label}</span>
                <span className="engr-chip-count tabular-num">{counts[opt.key]}</span>
              </button>
            );
          })}
        </div>

        <div className="engr-prog-search-row">
          <label className="engr-search-box" aria-label="搜索课程源码">
            <IconSearch size={15} className="engr-search-icon" />
            <input
              type="search"
              className="engr-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索文件名、章节、考查点或代码关键字…"
            />
            {query && (
              <button
                type="button"
                className="engr-search-clear"
                aria-label="清空搜索"
                onClick={() => setQuery('')}
              >
                <IconClose size={13} />
              </button>
            )}
          </label>

          {filtered.length > 0 && (
            <button
              type="button"
              className="btn-secondary btn-sm engr-toggle-all-btn"
              aria-expanded={allFilteredExpanded}
              onClick={toggleExpandAll}
            >
              {allFilteredExpanded ? '收起全部' : '展开全部'}
            </button>
          )}
        </div>
      </div>

      <div className="engr-prog-status">
        <span>
          显示 <strong className="mono-num">{filtered.length}</strong> /{' '}
          <span className="mono-num">{programs.length}</span> 个课程源码文件
        </span>
        {hasActiveCriteria && (
          <button
            type="button"
            className="engr-text-reset"
            onClick={() => {
              playSound('nav');
              setActiveFilter('all');
              setQuery('');
            }}
          >
            重置筛选
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="engr-card engr-empty">
          没有匹配当前筛选条件的课程源码，试试更换关键词或重置分类筛选。
        </div>
      ) : (
        <div className="engr-prog-list">
          {filtered.map((prog) => {
            const isOpen = expandedIds.has(prog.id);
            const isCopied = copiedId === prog.id;

            return (
              <details
                key={prog.id}
                className={`engr-prog-card${prog.hasBug ? ' has-bug' : ''}`}
                open={isOpen}
                onToggle={(e) => handleToggleItem(prog.id, e.currentTarget.open)}
              >
                <summary className="engr-prog-summary">
                  <div className="engr-prog-head-wrap">
                    <div className="engr-prog-meta-row">
                      <span className="engr-prog-path mono-num">{prog.path}</span>
                      <span className="engr-pill is-subtle">{prog.chapter}</span>
                      <span className="engr-pill is-group">{GROUP_LABELS[prog.group]}</span>
                      {prog.hasBug && (
                        <span className="engr-pill is-danger">
                          <IconAlert size={11} /> 含 Bug / 隐患
                        </span>
                      )}
                    </div>
                    <div className="engr-prog-title-row">
                      <span className="engr-prog-title">{prog.title}</span>
                      <span className="engr-prog-focus">考查点：{prog.focus}</span>
                    </div>
                  </div>
                </summary>

                <div className="engr-prog-body">
                  {prog.hasBug && prog.bugNote && (
                    <div className="engr-callout is-danger" role="note">
                      <div className="engr-callout-head">
                        <KubaiIcon name="circle-alert" size={15} tone="danger" />
                        <span>原程序缺陷 / 潜在隐患警示</span>
                      </div>
                      <p className="engr-callout-text">{prog.bugNote}</p>
                    </div>
                  )}

                  <div className="engr-snippet-card">
                    <div className="engr-pane-bar">
                      <span className="engr-pane-title">
                        <KubaiIcon name="file-code" size={14} tone="ink" />
                        <span className="mono-num">{prog.path}</span>
                      </span>
                      <button
                        type="button"
                        className="engr-copy-btn"
                        onClick={() => handleCopySnippet(prog.id, prog.snippet)}
                        aria-label={`复制 ${prog.path} 代码片段`}
                      >
                        {isCopied ? <IconCheck size={13} /> : null}
                        <span>{isCopied ? '已复制' : '一键复制'}</span>
                      </button>
                    </div>
                    <pre className="engr-code-pre">
                      <code>{prog.snippet}</code>
                    </pre>
                  </div>

                  <div className="engr-takeaway">
                    <KubaiIcon name="sparkles" size={15} tone="accent" />
                    <div>
                      <span className="engr-takeaway-label">核心提炼：</span>
                      <span>{prog.keyTakeaway}</span>
                    </div>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </section>
  );
}
