import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { KubaiIcon, type KubaiIconName } from '../components/common/KubaiIcons';
import { CodeExecutionTracer } from '../components/engr/CodeExecutionTracer';
import { EngrLectureAccordions } from '../components/engr/EngrLectureAccordions';
import { LangComparisonTable } from '../components/engr/LangComparisonTable';
import { ProgramExplorer } from '../components/engr/ProgramExplorer';
import { ENGR_LANG_COMPARE_ROWS, ENGR_LECTURE_NOTES, ENGR_PROGRAMS } from '../data/engrGuides';
import { ENGR_TRACERS } from '../data/engrTracers';
import { playSound } from '../utils/sound';

type EngrGuideTab = 'tracer' | 'lectures' | 'compare' | 'programs';

const TABS: ReadonlyArray<{ id: EngrGuideTab; label: string; icon: KubaiIconName; scope: string }> = [
  { id: 'tracer', label: '代码步进追踪 (4)', icon: 'code', scope: 'finalreview' },
  { id: 'lectures', label: '讲义精要 (11)', icon: 'book-open', scope: 'all' },
  { id: 'compare', label: '三语言对照', icon: 'sparkles', scope: 'python' },
  { id: 'programs', label: '源码与 Bug 审计 (37)', icon: 'folder-search', scope: 'pitfall' },
];

export function EngrGuidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = (searchParams.get('tab') as EngrGuideTab) || 'tracer';
  const activeTab: EngrGuideTab = TABS.some((t) => t.id === rawTab) ? rawTab : 'tracer';
  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const activeIdx = TABS.findIndex((t) => t.id === activeTab);
    if (activeIdx >= 0) {
      tabRefs.current[activeIdx]?.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
    }
  }, [activeTab]);

  const selectTab = (tab: EngrGuideTab, idx?: number) => {
    playSound('nav');
    const next = new URLSearchParams(searchParams);
    next.set('course', 'engr3200');
    next.set('tab', tab);
    setSearchParams(next, { replace: true });
    if (typeof idx === 'number') {
      tabRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TABS.length - 1;
    if (nextIdx < 0) return;
    e.preventDefault();
    tabRefs.current[nextIdx]?.focus();
    selectTab(TABS[nextIdx].id, nextIdx);
  };

  return (
    <div className="engr-guides">
      <section className="page-hero">
        <div>
          <div className="page-kicker">ENGR3200 · LECTURES, LABS &amp; SOURCE AUDIT</div>
          <h1 className="page-title">
            讲义精要与 <em>交互代码追踪</em>
          </h1>
          <p className="page-subtitle">
            覆盖 <code>FinalReview.cpp</code> 逐行内存演示、11 讲原文要点与勘误、C++ / Python / MATLAB 对照表，以及全部 41 个课程文件的真实 Bug 排查。
          </p>
        </div>
        <div className="hero-actions">
          <Link
            to={
              currentTabMeta.scope === 'all'
                ? '/practice?course=engr3200'
                : `/practice?course=engr3200&scope=${currentTabMeta.scope}`
            }
            className="btn-secondary btn-sm"
          >
            刷本专题对应题库 →
          </Link>
        </div>
      </section>

      <div className="engr-page-tablist" role="tablist" aria-label="ENGR3200 精讲栏目">
        {TABS.map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`engr-guide-tab-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className="engr-page-tab"
              onClick={() => selectTab(tab.id, idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <KubaiIcon name={tab.icon} size={14} tone={selected ? 'accent' : 'ink'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`engr-guide-tab-${activeTab}`}
        tabIndex={0}
        className="engr-page-tabpanel"
      >
        {activeTab === 'tracer' && <CodeExecutionTracer scenarios={ENGR_TRACERS} />}
        {activeTab === 'lectures' && <EngrLectureAccordions notes={ENGR_LECTURE_NOTES} />}
        {activeTab === 'compare' && <LangComparisonTable rows={ENGR_LANG_COMPARE_ROWS} />}
        {activeTab === 'programs' && <ProgramExplorer programs={ENGR_PROGRAMS} />}
      </div>
    </div>
  );
}
