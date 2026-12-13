import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ALL_QUESTIONS, CHAPTER_LIST } from '../../data/questions';
import type { QuestionRecord } from '../../types/quiz';

interface ProgressChartsProps {
  records: Record<number, QuestionRecord>;
  masteredCount: number;
  mistakeCount: number;
}

/** Deterministic pseudo-random helper per Lieflat Charts spec (no Math.random). */
function rnd(i: number, k = 1): number {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function pol(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

const CHAPTER_SHORT: Record<string, string> = {
  '绪论': '绪论',
  '线性表': '线性表',
  '栈和队列': '栈队列',
  '串、数组与广义表': '串/数组',
  '树和二叉树': '二叉树',
  '查找': '查找',
  '排序': '排序',
  '跨章综合填空': '综合空',
  '设计题': '设计题',
};

export function ProgressCharts({ records, masteredCount, mistakeCount }: ProgressChartsProps) {
  const navigate = useNavigate();
  const total = ALL_QUESTIONS.length;
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
  const remaining = total - masteredCount;

  // F11 · Tick Gauge geometry (100 ticks across 210° arc, 1 tick = 1% mastery)
  const gaugeTicks = useMemo(() => {
    const cx = 200;
    const cy = 186;
    const r0 = 98;
    const a0 = -195;
    const sw = 210;
    return Array.from({ length: 100 }, (_, k) => {
      const a = a0 + (k / 100) * sw;
      const inked = k < pct;
      const len = inked ? 13 + rnd(k + 1, 3) * 5.5 : 5 + rnd(k + 1, 7) * 2.5;
      const [x1, y1] = pol(cx, cy, r0, a);
      const [x2, y2] = pol(cx, cy, r0 + len, a);
      return { k, x1, y1, x2, y2, inked };
    });
  }, [pct]);

  const tipBead = useMemo(() => {
    const a = -195 + (pct / 100) * 210;
    return pol(200, 186, pct > 0 ? 117 : 107, a);
  }, [pct]);

  // F5 · Tick Rows geometry (9 chapters, 1 tick = 1 real question)
  const chapterRows = useMemo(() => {
    return CHAPTER_LIST.map((ch, rowIdx) => {
      const qs = ALL_QUESTIONS.filter((q) => q.chapter === ch);
      const done = qs.filter((q) => records[q.id]?.status === 'mastered').length;
      const wrong = qs.filter((q) => records[q.id]?.inMistakeBook).length;
      return { ch, short: CHAPTER_SHORT[ch] ?? ch, rowIdx, qs, done, wrong };
    });
  }, [records]);

  const conclusionGauge =
    pct === 0
      ? '尚未开始首轮通关，133 题整装待发'
      : pct >= 90
        ? `已逼近满贯，仅剩 ${remaining} 题收口`
        : `总掌握率 ${pct}%，还差 ${remaining} 题完成全覆盖`;

  const heaviestChapter = chapterRows.reduce((best, cur) =>
    cur.qs.length - cur.done > best.qs.length - best.done ? cur : best,
  );

  return (
    <section className="lf-grid" aria-label="学习进度可视化看板">
      {/* Chart 1: F11 · Tick Gauge (Lupi Basics C7) */}
      <div className="lf-card">
        <h2 className="lf-title">{conclusionGauge}</h2>
        <div className="lf-sub">
          1 根刻度 = 1% 进度 · 实墨 = 已掌握（{masteredCount} 题） · 错题 {mistakeCount} 题
        </div>
        <svg viewBox="0 0 400 284" className="lf-svg" role="img" aria-label={`总掌握度 ${pct}%`}>
          {gaugeTicks.map((t) => (
            <line
              key={t.k}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.inked ? 'var(--accent)' : 'var(--line-strong)'}
              strokeWidth={t.inked ? 1.25 : 0.7}
              opacity={t.inked ? 0.92 : 0.65}
            />
          ))}
          {[25, 50, 75, 100].map((m) => {
            const a = -195 + (m / 100) * 210;
            const [dx, dy] = pol(200, 186, 90, a);
            const [tx, ty] = pol(200, 186, 77, a);
            return (
              <g key={m}>
                <circle cx={dx} cy={dy} r={1.2} fill="var(--muted)" />
                <text x={tx} y={ty + 3} fontSize="7.5" fontWeight="600" fill="var(--muted)" textAnchor="middle">
                  {m}
                </text>
              </g>
            );
          })}
          <circle cx={tipBead[0]} cy={tipBead[1]} r={2.8} fill="var(--accent)" />
          <text
            x="200"
            y="180"
            fontSize="36"
            fontWeight="800"
            fill="var(--ink)"
            textAnchor="middle"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {pct}%
          </text>
          <text
            x="200"
            y="202"
            fontSize="9"
            fontWeight="600"
            fill="var(--muted)"
            textAnchor="middle"
            letterSpacing="0.08em"
          >
            {remaining} 题待攻克 · 共 {total} 题
          </text>
          <text
            x="200"
            y="264"
            fontSize="7"
            fontWeight="600"
            fill="var(--muted)"
            textAnchor="middle"
            letterSpacing="0.12em"
          >
            ONE TICK = 1% MASTERY · ACCENT = COMPLETED
          </text>
        </svg>
        <div className="lf-src">F11 TICK GAUGE · LUPI BASICS · LOCAL PROGRESS STORE</div>
      </div>

      {/* Chart 2: F5 · Tick Rows (Lupi Basics C1) */}
      <div className="lf-card">
        <h2 className="lf-title">
          「{heaviestChapter.ch}」剩余 {heaviestChapter.qs.length - heaviestChapter.done} 题，是当前最大提分块
        </h2>
        <div className="lf-sub">
          1 根竖线 = 1 道真实题 · 深墨=已掌握 · 红=错题 · 浅线=未刷 · 点击行直达该章
        </div>
        <svg viewBox="0 0 420 284" className="lf-svg" role="img" aria-label="9 个章节逐题掌握度分布">
          {chapterRows.map((row) => {
            const y = 26 + row.rowIdx * 27;
            const x0 = 66;
            const px = 10.2;
            const maxTicks = 27;
            return (
              <g
                key={row.ch}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/practice?chapter=${encodeURIComponent(row.ch)}`)}
              >
                <text
                  x="58"
                  y={y + 4}
                  fontSize="8.5"
                  fontWeight="700"
                  fill="var(--muted)"
                  textAnchor="end"
                >
                  {row.short}
                </text>
                <line
                  x1={x0}
                  y1={y + 8}
                  x2={x0 + maxTicks * px}
                  y2={y + 8}
                  stroke="var(--line)"
                  strokeWidth={0.65}
                />
                {row.qs.map((q, k) => {
                  const rec = records[q.id];
                  const isMastered = rec?.status === 'mastered';
                  const isWrong = rec?.inMistakeBook;
                  const x = x0 + k * px + px / 2;
                  const h = (isMastered || isWrong ? 11 : 7.5) + rnd(k + 1, row.rowIdx + 2) * 4.2;
                  const stroke = isWrong
                    ? 'var(--danger)'
                    : isMastered
                      ? 'var(--accent)'
                      : 'var(--line-strong)';
                  return (
                    <g key={q.id}>
                      <line
                        x1={x}
                        y1={y + 8}
                        x2={x}
                        y2={y + 8 - h}
                        stroke={stroke}
                        strokeWidth={isMastered || isWrong ? 1.65 : 1.05}
                        opacity={isMastered || isWrong ? 0.94 : 0.72}
                      >
                        <title>#{q.id} ({q.rawType}) · {isWrong ? '错题本' : isMastered ? '已掌握' : '未掌握'}</title>
                      </line>
                      {k % 5 === 4 && (
                        <circle cx={x} cy={y + 11.5} r={0.85} fill="var(--muted)" opacity={0.55} />
                      )}
                    </g>
                  );
                })}
                <text
                  x={x0 + row.qs.length * px + 8}
                  y={y + 5}
                  fontSize="9"
                  fontWeight="800"
                  fill="var(--ink)"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {row.done}/{row.qs.length}
                </text>
              </g>
            );
          })}
          <text
            x="210"
            y="272"
            fontSize="7"
            fontWeight="600"
            fill="var(--muted)"
            textAnchor="middle"
            letterSpacing="0.12em"
          >
            ONE TICK = ONE QUESTION (133 TOTAL) · DOT MARKS EVERY FIFTH
          </text>
        </svg>
        <div className="lf-src">F5 TICK ROWS · LUPI BASICS · 9 CHAPTERS × 133 QUESTIONS</div>
      </div>
    </section>
  );
}
