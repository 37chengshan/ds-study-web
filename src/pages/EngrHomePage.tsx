import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { IconArrowRight } from '../components/common/Icons';
import { KubaiIcon } from '../components/common/KubaiIcons';
import { PetCompanionBanner } from '../components/pets/PetCompanionBanner';
import { ENGR_LECTURE_META } from '../data/engrCatalog';
import { ENGR_PROGRAMS } from '../data/engrGuides';
import { ENGR_QUESTION_BY_ID, ENGR_QUESTIONS } from '../data/engrQuestions';
import { useStudyStore } from '../store/StudyStoreContext';

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function EngrHomePage() {
  const { state, storageAvailable, getLastSessionForCourse } = useStudyStore();

  const summary = useMemo(() => {
    let mastered = 0;
    let mistakes = 0;
    let review = 0;
    let pitfallMastered = 0;
    let pitfallTotal = 0;

    for (const q of ENGR_QUESTIONS) {
      const rec = state.records[q.id];
      if (rec?.status === 'mastered') mastered++;
      if (rec?.status === 'review') review++;
      if (rec?.inMistakeBook) mistakes++;
      if (q.isDoubt) {
        pitfallTotal++;
        if (rec?.status === 'mastered') pitfallMastered++;
      }
    }

    const chapterProgress = ENGR_LECTURE_META.map((meta) => {
      const qs = ENGR_QUESTIONS.filter((q) => q.chapter === meta.chapter);
      const done = qs.filter((q) => state.records[q.id]?.status === 'mastered').length;
      const wrong = qs.filter((q) => state.records[q.id]?.inMistakeBook).length;
      const count = qs.length;
      return {
        ...meta,
        count,
        done,
        wrong,
        pct: count > 0 ? Math.round((done / count) * 100) : 0,
      };
    });

    const today = state.dailyStats[getTodayKey()] ?? { attempted: 0, correct: 0 };
    const studyDays = Object.keys(state.dailyStats).length;
    const bugPrograms = ENGR_PROGRAMS.filter((p) => p.hasBug).length;
    const engrMockCount = state.mockHistory.filter((h) => h.course === 'engr3200').length;

    return {
      mastered,
      mistakes,
      review,
      pitfallMastered,
      pitfallTotal,
      chapterProgress,
      today,
      studyDays,
      bugPrograms,
      engrMockCount,
    };
  }, [state.records, state.dailyStats, state.mockHistory]);

  const pctTotal = ENGR_QUESTIONS.length > 0 ? Math.round((summary.mastered / ENGR_QUESTIONS.length) * 100) : 0;
  const lastSession = getLastSessionForCourse('engr3200');
  const lastQ = lastSession ? ENGR_QUESTION_BY_ID.get(lastSession.questionId) : undefined;
  const resumeHref = lastQ ? '/practice?course=engr3200&resume=1' : '/practice?course=engr3200';

  return (
    <div className="engr-home">
      <section className="page-hero">
        <div>
          <div className="page-kicker">ENGR3200 · ADVANCED ENGINEERING PROGRAMMING · FALL 2026</div>
          <h1 className="page-title">
            ENGR3200 <em>C++ &amp; Python</em> 期末冲刺站
          </h1>
          <p className="page-subtitle">
            基于全部 12 份课件（含 L1–L8、<code>Pointers.ppt</code>、Python 速成）与 41 个示例源码提炼：收录 {ENGR_QUESTIONS.length} 道可判分真题/排错题、11 讲手风琴精要、4 套交互代码步进追踪及 C++ / Python / MATLAB 对照表。
          </p>
        </div>
        <div className="hero-actions">
          <Link to={resumeHref} className="btn-primary">
            <KubaiIcon name="layers" size={16} tone="accent" />
            <span>{lastQ ? `继续上次（#${lastQ.id}）` : `开始刷 ${ENGR_QUESTIONS.length} 题`}</span>
          </Link>
          <Link to="/guides?course=engr3200&tab=tracer" className="btn-secondary">
            <KubaiIcon name="code" size={16} tone="accent" />
            <span>打开代码步进追踪</span>
          </Link>
        </div>
      </section>

      {!storageAvailable && (
        <div className="strict-callout" style={{ marginBottom: 16 }}>
          <strong>浏览器存储受限提示</strong>
          <span>当前浏览器限制了本地存储，建议在「设置」中随时点击「导出 JSON」备份进度。</span>
        </div>
      )}

      {lastQ && (
        <Link to="/practice?course=engr3200&resume=1" className="resume-banner">
          <div className="resume-banner-copy">
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="playing-cards" size={16} tone="accent" />
            </span>
            <span className="tag-chip is-official mono-num">ENGR 上次断点</span>
            <strong>
              #{lastQ.id} · {lastQ.chapter}（{lastQ.rawType}）
            </strong>
            <span className="resume-banner-stem">{lastQ.stemParagraphs[0]?.slice(0, 62)}</span>
          </div>
          <span className="resume-banner-go">
            继续作答 <IconArrowRight size={14} />
          </span>
        </Link>
      )}

      <section className="stats-grid" aria-label="ENGR3200 复习统计">
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">本课掌握进度</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="gauge" size={16} tone="accent" />
            </span>
          </div>
          <div className="stat-value is-accent">{pctTotal}%</div>
          <div className="stat-sub mono-num">
            已掌握 {summary.mastered} / {ENGR_QUESTIONS.length} 题 · 待复习 {summary.review}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">今日打卡 · 连对</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="flame" size={16} tone="warn" />
            </span>
          </div>
          <div className="stat-value">{summary.today.attempted}</div>
          <div className="stat-sub mono-num">
            今日答对 {summary.today.correct} · 累计 {summary.studyDays} 天 · 最高连对 {state.bestStreak}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">ENGR 错题待清</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="circle-alert" size={16} tone="danger" />
            </span>
          </div>
          <div className="stat-value is-danger">{summary.mistakes}</div>
          <div className="stat-sub">做错自动收录 · 模拟考 {summary.engrMockCount} 次</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">陷阱 / 源码 Bug 题</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="flag" size={16} tone="success" />
            </span>
          </div>
          <div className="stat-value is-success">
            {summary.pitfallMastered}/{summary.pitfallTotal}
          </div>
          <div className="stat-sub">含 {summary.bugPrograms} 个课程源码隐患标注</div>
        </div>
      </section>

      <PetCompanionBanner masteredCount={summary.mastered} streak={state.streak} />

      <section className="engr-weight-panel" aria-label="各章节题量与掌握度分布">
        <div className="engr-weight-head">
          <div>
            <h3>章节题量与掌握度一览</h3>
            <p className="engr-weight-sub">按讲义模块题量与掌握度分布 · 点击任意章节直接进入该章刷题</p>
          </div>
          <span className="tag-chip is-official mono-num">12 模块 · {ENGR_QUESTIONS.length} 题</span>
        </div>
        <div className="engr-weight-list">
          {summary.chapterProgress.map((ch) => (
            <Link
              key={ch.id}
              to={`/practice?course=engr3200&chapter=${encodeURIComponent(ch.chapter)}`}
              className="engr-weight-row"
            >
              <span className="engr-weight-code mono-num">{ch.shortCode}</span>
              <span className="engr-weight-name">{ch.titleZh}</span>
              <span className="engr-weight-track" aria-hidden="true">
                <span
                  className={`engr-weight-fill${ch.pct === 100 ? ' is-done' : ''}`}
                  style={{ width: `${ch.pct}%` }}
                />
              </span>
              <span className="engr-weight-stat mono-num">
                {ch.done}/{ch.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="quick-lanes" aria-label="考前冲刺通道">
        <Link to="/guides?course=engr3200&tab=tracer" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="code" size={18} tone="accent" />
            </span>
            <span className="tag-chip is-official mono-num">4 套剧本</span>
          </div>
          <div className="lane-title">交互代码步进追踪</div>
          <div className="lane-desc">栈指针/堆数组 <code>PointerDemo</code>、<code>formatCode</code>、值 vs 引用、<code>OOPDemo</code> 多态虚表</div>
        </Link>

        <Link to="/practice?course=engr3200&scope=pointer" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="binary" size={18} tone="warn" />
            </span>
            <span className="tag-chip is-doubt mono-num">压轴拉分</span>
          </div>
          <div className="lane-title">指针与动态内存专攻</div>
          <div className="lane-desc">突破 <code>*p1=*p2</code>、<code>new[]/delete[]</code>、二维堆数组与悬空指针 UAF 排查</div>
        </Link>

        <Link to="/guides?course=engr3200&tab=compare" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="sparkles" size={18} tone="success" />
            </span>
            <span className="tag-chip is-new mono-num">Outcome 1.3</span>
          </div>
          <div className="lane-title">C++ / Python / MATLAB</div>
          <div className="lane-desc">13 维度一表速查 <code>/</code> vs <code>//</code>、缩进与括号、0/1 起始索引及切片差异</div>
        </Link>

        <Link to="/mock?course=engr3200" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="alarm-clock-check" size={18} tone="accent" />
            </span>
            <span className="tag-chip mono-num">闭卷计时</span>
          </div>
          <div className="lane-title">ENGR3200 模拟考</div>
          <div className="lane-desc">期末综合卷 / 指针 OOP 攻坚卷 / Python &amp; FinalReview 冲刺卷</div>
        </Link>
      </section>

      <div className="section-heading">
        <h2>按讲义模块推进复习（12 模块共 {ENGR_QUESTIONS.length} 题）</h2>
        <span>涵盖 Lecture 1–8、Pointers、Python 速成与 FinalReview 源码</span>
      </div>

      <section className="chapter-grid">
        {summary.chapterProgress.map((ch) => (
          <Link
            key={ch.id}
            to={`/practice?course=engr3200&chapter=${encodeURIComponent(ch.chapter)}`}
            className="chapter-card"
          >
            <div className="chapter-card-top">
              <span className="chapter-card-title-wrap">
                <span className="kubai-medallion is-sm">
                  <KubaiIcon name={ch.icon} size={15} tone={ch.pct === 100 ? 'success' : 'accent'} />
                </span>
                <span className="chapter-card-name">
                  <span className="mono-num" style={{ color: 'var(--accent)', marginRight: 6, fontSize: 12 }}>
                    {ch.shortCode}
                  </span>
                  {ch.titleZh}
                </span>
              </span>
              <span className="chapter-card-count mono-num">
                {ch.done}/{ch.count} 题
              </span>
            </div>
            <div className="engr-chapter-sub">{ch.subtitle}</div>
            <div className="progress-track">
              <div
                className={`progress-fill${ch.pct === 100 ? ' is-done' : ''}`}
                style={{ width: `${ch.pct}%` }}
              />
            </div>
            <div className="chapter-card-foot mono-num">
              <span>{ch.textbookRef}</span>
              <span>{ch.wrong > 0 ? `错题 ${ch.wrong}` : `${ch.weightHint}`}</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
