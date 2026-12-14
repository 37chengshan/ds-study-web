import { useEffect, useMemo, useState } from 'react';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { evaluateShortKeywords, gradeBlanks, gradeObjectiveChoice } from '../engine/grader';
import { ENGR_MOCK_PRESETS, ENGR_QUESTIONS } from '../data/courseBank';
import { ALL_QUESTIONS } from '../data/questions';
import { useStudyStore } from '../store/StudyStoreContext';
import type { CourseId, StudyQuestion } from '../types/quiz';
import { playSound } from '../utils/sound';
import { IconRotate, IconTimer } from '../components/common/Icons';

type DsMockPresetId = 'standard' | 'new37' | 'core';
type EngrMockPresetId = 'engr-final' | 'engr-ptr-oop' | 'engr-py-review';
type MockPresetId = DsMockPresetId | EngrMockPresetId;

const DS_MOCK_PRESETS: Array<{
  id: DsMockPresetId;
  title: string;
  meta: string;
  desc: string;
  minutes: number;
}> = [
  {
    id: 'standard',
    title: '全真闭卷抽测卷',
    meta: '30 题 · 40 分钟',
    desc: '按期末结构均衡抽取单选(8)+判断(6)+填空(8)+代码补全(3)+计算(3)+简答(2)，自动避开 #78/#79 重复副本。',
    minutes: 40,
  },
  {
    id: 'new37',
    title: '补测新增 37 题通关卷',
    meta: '37 题 · 45 分钟',
    desc: '专门检验 96 题卷以外的新增简答、11 道计算题、5 道超级多空填空与 #133 设计题。',
    minutes: 45,
  },
  {
    id: 'core',
    title: '复杂度 + BBST + 代码冲刺卷',
    meta: '25 题 · 35 分钟',
    desc: '精准聚焦高分压轴考点：时间/空间复杂度、平衡二叉排序树旋转与全部代码补全题。',
    minutes: 35,
  },
];

function pickRandom<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

function buildExamPaper(course: CourseId, preset: MockPresetId): StudyQuestion[] {
  if (course === 'engr3200') {
    if (preset === 'engr-ptr-oop') {
      const pool = ENGR_QUESTIONS.filter(
        (q) =>
          q.topics.includes('pointer') ||
          q.topics.includes('oop') ||
          q.chapter === 'L8 结构体与类 OOP' ||
          q.chapter === 'Pointers 指针与动态内存',
      );
      return pickRandom(pool, Math.min(20, pool.length));
    }
    if (preset === 'engr-py-review') {
      const pool = ENGR_QUESTIONS.filter(
        (q) =>
          q.topics.includes('python') ||
          q.topics.includes('finalreview') ||
          q.chapter === 'Python 速成与对比' ||
          q.chapter === '课程源码精读',
      );
      return pickRandom(pool, Math.min(20, pool.length));
    }
    return [
      ...pickRandom(ENGR_QUESTIONS.filter((q) => q.rawType === '选择'), 10),
      ...pickRandom(ENGR_QUESTIONS.filter((q) => q.rawType === '判断'), 6),
      ...pickRandom(ENGR_QUESTIONS.filter((q) => q.rawType === '填空'), 8),
      ...pickRandom(ENGR_QUESTIONS.filter((q) => q.rawType === '代码补全'), 4),
      ...pickRandom(ENGR_QUESTIONS.filter((q) => q.rawType === '简答'), 2),
    ];
  }
  const deduped = ALL_QUESTIONS.filter((q) => q.duplicateOf === undefined);
  if (preset === 'new37') {
    return deduped.filter((q) => q.isNew);
  }
  if (preset === 'core') {
    const pool = deduped.filter(
      (q) => q.topics.includes('complexity') || q.topics.includes('bbst') || q.topics.includes('code'),
    );
    return pickRandom(pool, Math.min(25, pool.length));
  }
  return [
    ...pickRandom(deduped.filter((q) => q.rawType === '选择'), 8),
    ...pickRandom(deduped.filter((q) => q.rawType === '判断'), 6),
    ...pickRandom(deduped.filter((q) => q.rawType === '填空'), 8),
    ...pickRandom(deduped.filter((q) => q.rawType === '代码补全'), 3),
    ...pickRandom(deduped.filter((q) => q.rawType === '计算'), 3),
    ...pickRandom(deduped.filter((q) => q.rawType === '简答'), 2),
  ];
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamPage() {
  const { state, activeCourse, recordAttempt, recordMockHistory } = useStudyStore();
  const presets = activeCourse === 'engr3200' ? ENGR_MOCK_PRESETS : DS_MOCK_PRESETS;
  const [preset, setPreset] = useState<MockPresetId>(
    activeCourse === 'engr3200' ? 'engr-final' : 'standard',
  );
  const [paper, setPaper] = useState<StudyQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(40 * 60);
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);

  useEffect(() => {
    setPaper(null);
    setSubmitted(false);
    setAnswers({});
    setPreset(activeCourse === 'engr3200' ? 'engr-final' : 'standard');
  }, [activeCourse]);

  useEffect(() => {
    if (!paper || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paper, submitted]);

  const startExam = () => {
    const info = presets.find((p) => p.id === preset) ?? presets[0];
    playSound('enable');
    setPaper(buildExamPaper(activeCourse, info.id));
    setAnswers({});
    setSubmitted(false);
    setTotalSeconds(info.minutes * 60);
    setSecondsLeft(info.minutes * 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const evaluatePaper = (qs: StudyQuestion[], ansMap: Record<number, string | string[]>) => {
    let correctCount = 0;
    const wrongIds: number[] = [];
    const perQuestionOk = new Map<number, boolean>();
    for (const q of qs) {
      const ans = ansMap[q.id];
      let ok = false;
      if (q.rawType === '选择' || q.rawType === '判断') {
        ok = gradeObjectiveChoice(q, typeof ans === 'string' ? ans : '').correct;
      } else if (q.rawType === '填空' || q.rawType === '代码补全' || q.rawType === '计算') {
        ok = gradeBlanks(q, Array.isArray(ans) ? ans : []).correct;
      } else {
        ok = evaluateShortKeywords(q, typeof ans === 'string' ? ans : '').partialRatio >= 0.6;
      }
      perQuestionOk.set(q.id, ok);
      if (ok) correctCount++;
      else wrongIds.push(q.id);
    }
    return {
      correctCount,
      total: qs.length,
      pct: qs.length > 0 ? Math.round((correctCount / qs.length) * 100) : 0,
      wrongIds,
      perQuestionOk,
    };
  };

  const report = useMemo(() => {
    if (!paper || !submitted) return null;
    return evaluatePaper(paper, answers);
  }, [paper, submitted, answers]);

  const handleSubmitPaper = () => {
    if (!paper) return;
    const res = evaluatePaper(paper, answers);
    setSubmitted(true);
    playSound('bootReturn');

    for (const q of paper) {
      recordAttempt(q.id, res.perQuestionOk.get(q.id) ?? false, answers[q.id], true);
    }
    const info = presets.find((p) => p.id === preset) ?? presets[0];
    recordMockHistory({
      course: activeCourse,
      presetId: info.id,
      presetTitle: info.title,
      correctCount: res.correctCount,
      total: res.total,
      pct: res.pct,
      durationSec: Math.max(1, totalSeconds - secondsLeft),
      wrongIds: res.wrongIds,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = paper
    ? paper.filter((q) => {
        const a = answers[q.id];
        if (Array.isArray(a)) return a.some((x) => x.trim().length > 0);
        return typeof a === 'string' && a.trim().length > 0;
      }).length
    : 0;

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">TIMED CLOSED-BOOK MOCK EXAM</div>
          <h1 className="page-title">
            闭卷 <em>模拟考</em> 实战
          </h1>
          <p className="page-subtitle">
            作答期间隐藏所有答案与解析；交卷后统一自动判分、留存历史成绩单，并将错题自动收入错题本。
          </p>
        </div>
      </section>

      {!paper ? (
        <>
          <div className="mock-setup-grid">
            {presets.map((item) => (
              <div
                key={item.id}
                className={`mock-preset-card${preset === item.id ? ' is-selected' : ''}`}
                onClick={() => setPreset(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setPreset(item.id);
                }}
              >
                <span className="tag-chip is-official mono-num" style={{ alignSelf: 'flex-start' }}>
                  {item.meta}
                </span>
                <h3 style={{ fontSize: 18 }}>{item.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <button type="button" className="btn-primary" onClick={startExam}>
            <IconTimer size={15} /> 开始闭卷计时考试
          </button>

          {state.mockHistory.length > 0 && (
            <section className="guide-section-card" style={{ marginTop: 26 }}>
              <h3>历史模拟考成绩单（最近 {state.mockHistory.length} 次）</h3>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th>交卷时间</th>
                      <th>试卷类型</th>
                      <th>正确率</th>
                      <th>用时</th>
                      <th>错题号</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.mockHistory.map((h) => (
                      <tr key={h.id}>
                        <td className="mono-num">{new Date(h.finishedAt).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
                        <td><strong>{h.presetTitle}</strong></td>
                        <td className="mono-num" style={{ color: h.pct >= 80 ? 'var(--success)' : 'var(--danger)', fontWeight: 700 }}>
                          {h.pct}%（{h.correctCount}/{h.total}）
                        </td>
                        <td className="mono-num">{formatClock(h.durationSec)}</td>
                        <td className="mono-num" style={{ fontSize: 12 }}>
                          {h.wrongIds.length === 0 ? '全对！' : h.wrongIds.slice(0, 10).map((id) => `#${id}`).join(' ')}
                          {h.wrongIds.length > 10 ? ` …(+${h.wrongIds.length - 10})` : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      ) : (
        <>
          <div className="mock-sticky-bar">
            <div className="q-meta">
              <span className="mono-num" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                <IconTimer size={14} style={{ verticalAlign: -2, marginRight: 5 }} />
                {formatClock(secondsLeft)}
              </span>
              <span className="tag-chip mono-num">已作答 {answeredCount} / {paper.length}</span>
              {report && (
                <span className={`tag-chip ${report.pct >= 80 ? 'is-mastered' : 'is-mistake'} mono-num`}>
                  正确率 {report.pct}%（{report.correctCount}/{report.total}）
                </span>
              )}
            </div>
            <div className="q-actions-right">
              {!submitted ? (
                <button type="button" className="btn-primary btn-sm" /* ui-slop-allow */ onClick={handleSubmitPaper}>
                  交卷并统一判分
                </button>
              ) : (
                <button type="button" className="btn-secondary btn-sm" onClick={startExam}>
                  <IconRotate size={13} /> 再抽一套新卷
                </button>
              )}
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => {
                  setPaper(null);
                  setSubmitted(false);
                }}
              >
                返回选卷
              </button>
            </div>
          </div>

          {report && (
            <div className="strict-callout" style={{ marginBottom: 16 }}>
              <strong>交卷成绩单（已存入本地历史）</strong>
              <span>
                本次共答对 {report.correctCount} / {report.total} 题（正确率 {report.pct}%）。
                {report.wrongIds.length > 0
                  ? ` ${report.wrongIds.length} 道错题（#${report.wrongIds.join(', #')}）已自动收入错题本，向下滚动可逐题复盘。`
                  : ' 全部答对，状态拉满！'}
              </span>
            </div>
          )}

          {paper.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              examMode
              examSubmitted={submitted}
              examAnswer={answers[q.id]}
              onExamAnswerChange={(ans) => setAnswers((prev) => ({ ...prev, [q.id]: ans }))}
            />
          ))}
        </>
      )}
    </div>
  );
}
