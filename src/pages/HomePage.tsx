import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { KubaiIcon, type KubaiIconName } from '../components/common/KubaiIcons';
import { ProgressCharts } from '../components/home/ProgressCharts';
import { PetCompanionBanner } from '../components/pets/PetCompanionBanner';
import { ALL_QUESTIONS, CHAPTER_STATS, QUESTION_BY_ID } from '../data/questions';
import { useStudyStore } from '../store/StudyStoreContext';
import { IconArrowRight } from '../components/common/Icons';
import { EngrHomePage } from './EngrHomePage';

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const CHAPTER_ICONS: Record<string, KubaiIconName> = {
  '绪论': 'compass',
  '线性表': 'layout-list',
  '栈和队列': 'book-stack',
  '串、数组与广义表': 'blocks',
  '树和二叉树': 'git-branch',
  '查找': 'folder-search',
  '排序': 'chart-column-increasing',
  '跨章综合填空': 'list-checks',
  '设计题': 'file-code',
};

export function HomePage() {
  const { activeCourse } = useStudyStore();
  if (activeCourse === 'engr3200') {
    return <EngrHomePage />;
  }
  return <DsHomePage />;
}

function DsHomePage() {
  const { state, storageAvailable } = useStudyStore();

  const summary = useMemo(() => {
    let mastered = 0;
    let mistakes = 0;
    let review = 0;
    let attempted = 0;
    let doubtMastered = 0;
    let doubtTotal = 0;

    for (const q of ALL_QUESTIONS) {
      const rec = state.records[q.id];
      if (rec?.attempts) attempted++;
      if (rec?.status === 'mastered') mastered++;
      if (rec?.status === 'review') review++;
      if (rec?.inMistakeBook) mistakes++;
      if (q.isDoubt) {
        doubtTotal++;
        if (rec?.status === 'mastered') doubtMastered++;
      }
    }

    const chapterProgress = CHAPTER_STATS.map((ch) => {
      const qs = ALL_QUESTIONS.filter((q) => q.chapter === ch.name);
      const done = qs.filter((q) => state.records[q.id]?.status === 'mastered').length;
      const wrong = qs.filter((q) => state.records[q.id]?.inMistakeBook).length;
      return { ...ch, done, wrong, pct: ch.count > 0 ? Math.round((done / ch.count) * 100) : 0 };
    });

    const today = state.dailyStats[getTodayKey()] ?? { attempted: 0, correct: 0 };
    const studyDays = Object.keys(state.dailyStats).length;

    return { mastered, mistakes, review, attempted, doubtMastered, doubtTotal, chapterProgress, today, studyDays };
  }, [state.records, state.dailyStats]);

  const pctTotal = Math.round((summary.mastered / ALL_QUESTIONS.length) * 100);
  const lastQ = state.lastSession ? QUESTION_BY_ID.get(state.lastSession.questionId) : undefined;
  const resumeHref = state.lastSession ? '/practice?resume=1' : '/practice';

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">DATA STRUCTURES · TWO-EXAM MERGED BANK</div>
          <h1 className="page-title">
            数据结构 <em>133 题</em> 闭卷背题与专题精讲
          </h1>
          <p className="page-subtitle">
            完整收录 96 题超星官方卷 + 37 道补测新增题（含 11 道存疑口径标注与 31 道官方原话答案）。支持先答后判、断点续刷、每日打卡与专题零跳步图解。
          </p>
        </div>
        <div className="hero-actions">
          <Link to={resumeHref} className="btn-primary">
            <KubaiIcon name="layers" size={16} tone="accent" />
            <span>{lastQ ? `继续上次（#${lastQ.id}）` : '开始刷 133 题'}</span>
          </Link>
          <Link to="/guides" className="btn-secondary">
            <KubaiIcon name="book-open" size={16} tone="accent" />
            <span>看重点专题图解</span>
          </Link>
        </div>
      </section>

      {!storageAvailable && (
        <div className="strict-callout" style={{ marginBottom: 16 }}>
          <strong>浏览器存储受限提示</strong>
          <span>当前浏览器可能处于隐私模式或限制了 file:// 本地存储，建议在「设置」中随时点击「导出 JSON」备份进度。</span>
        </div>
      )}

      {lastQ && state.lastSession && (
        <Link to="/practice?resume=1" className="resume-banner">
          <div className="resume-banner-copy">
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="playing-cards" size={16} tone="accent" />
            </span>
            <span className="tag-chip is-official mono-num">上次断点续刷</span>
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

      <section className="stats-grid" aria-label="复习统计概览">
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">总体掌握进度</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="gauge" size={16} tone="accent" />
            </span>
          </div>
          <div className="stat-value is-accent">{pctTotal}%</div>
          <div className="stat-sub mono-num">已掌握 {summary.mastered} / {ALL_QUESTIONS.length} 题 · 待复习 {summary.review}</div>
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
            <span className="stat-label">错题本待攻克</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="circle-alert" size={16} tone="danger" />
            </span>
          </div>
          <div className="stat-value is-danger">{summary.mistakes}</div>
          <div className="stat-sub">做错自动收录，模拟考记录 {state.mockHistory.length} 次</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-head">
            <span className="stat-label">11 道存疑坑题</span>
            <span className="kubai-medallion is-sm">
              <KubaiIcon name="flag" size={16} tone="success" />
            </span>
          </div>
          <div className="stat-value is-success">{summary.doubtMastered}/{summary.doubtTotal}</div>
          <div className="stat-sub">含 #58/#81 省略 O() 机考陷阱</div>
        </div>
      </section>

      <PetCompanionBanner masteredCount={summary.mastered} streak={state.streak} />

      <ProgressCharts
        records={state.records}
        masteredCount={summary.mastered}
        mistakeCount={summary.mistakes}
      />

      <section className="quick-lanes" aria-label="高频冲刺通道">
        <Link to="/practice?scope=new" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="sparkles" size={18} tone="accent" />
            </span>
            <span className="tag-chip is-new mono-num">37 题</span>
          </div>
          <div className="lane-title">仅补测新增专项</div>
          <div className="lane-desc">集中拿下 96 题卷没有的简答、计算、多空与 #133 设计题</div>
        </Link>

        <Link to="/practice?scope=doubt" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="circle-alert" size={18} tone="warn" />
            </span>
            <span className="tag-chip is-doubt mono-num">11 题</span>
          </div>
          <div className="lane-title">存疑与超星坑题排雷</div>
          <div className="lane-desc">重点核对 #58/#81 不带 O()、#38 `++i, ++j;`、#52 双设计</div>
        </Link>

        <Link to="/guides?tab=bbst" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="git-branch" size={18} tone="success" />
            </span>
            <span className="tag-chip is-official mono-num">交互图解</span>
          </div>
          <div className="lane-title">复杂度 · BBST · #133 详讲</div>
          <div className="lane-desc">曲线图解 + AVL 旋转演示器 + #133 六小题闭卷满分默写</div>
        </Link>

        <Link to="/mock" className="lane-card">
          <div className="lane-head">
            <span className="kubai-medallion">
              <KubaiIcon name="alarm-clock-check" size={18} tone="accent" />
            </span>
            <span className="tag-chip mono-num">闭卷计时</span>
          </div>
          <div className="lane-title">全真闭卷模拟考</div>
          <div className="lane-desc">中途隐藏答案、交卷统一批改算分并留存历史成绩单</div>
        </Link>
      </section>

      <div className="section-heading">
        <h2>按章节推进复习（9 章共 133 题）</h2>
        <span>点击任意章节直接进入该章刷题</span>
      </div>

      <section className="chapter-grid">
        {summary.chapterProgress.map((ch) => (
          <Link
            key={ch.name}
            to={`/practice?chapter=${encodeURIComponent(ch.name)}`}
            className="chapter-card"
          >
            <div className="chapter-card-top">
              <span className="chapter-card-title-wrap">
                <span className="kubai-medallion is-sm">
                  <KubaiIcon name={CHAPTER_ICONS[ch.name] ?? 'book-open'} size={15} tone={ch.pct === 100 ? 'success' : 'accent'} />
                </span>
                <span className="chapter-card-name">{ch.name}</span>
              </span>
              <span className="chapter-card-count mono-num">{ch.done}/{ch.count} 题</span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill${ch.pct === 100 ? ' is-done' : ''}`}
                style={{ width: `${ch.pct}%` }}
              />
            </div>
            <div className="chapter-card-foot mono-num">
              <span>掌握率 {ch.pct}%</span>
              <span>{ch.wrong > 0 ? `错题 ${ch.wrong}` : '无待纠错题'}</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
