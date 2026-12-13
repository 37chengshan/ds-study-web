import { useEffect, useMemo, useState } from 'react';
import { AVL_PRESETS, simulateAvlSequence } from '../../engine/avl';
import { playSound } from '../../utils/sound';
import { IconArrowLeft, IconArrowRight, IconPause, IconPlay, IconRotate } from '../common/Icons';

export function AvlVisualizer() {
  const [sequence, setSequence] = useState<number[]>([30, 20, 10]);
  const [customText, setCustomText] = useState('30, 20, 10');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sim = useMemo(() => simulateAvlSequence(sequence), [sequence]);
  const safeIdx = Math.min(stepIdx, sim.steps.length - 1);
  const current = sim.steps[safeIdx] ?? sim.steps[0];

  useEffect(() => {
    if (!playing) return;
    if (safeIdx >= sim.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, sim.steps.length - 1));
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [playing, safeIdx, sim.steps.length]);

  const applyPreset = (vals: readonly number[]) => {
    playSound('nav');
    setPlaying(false);
    setSequence([...vals]);
    setCustomText(vals.join(', '));
    setStepIdx(0);
  };

  const applyCustom = () => {
    const parsed = customText
      .split(/[\s,，、;；]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n))
      .slice(0, 12);
    if (parsed.length === 0) return;
    playSound('check');
    setPlaying(false);
    setSequence(parsed);
    setStepIdx(0);
  };

  return (
    <section className="avl-card" aria-label="平衡二叉排序树 AVL 旋转交互演示器">
      <div className="q-header" style={{ marginBottom: 6 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 19 }}>AVL / BBST 平衡旋转交互演示器</h3>
          <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
            点击考题原序列或输入任意数字，逐步观察 BF 失衡检测与 LL / RR / LR / RL 旋转（本序列总旋转 {sim.totalRotations} 次）
          </div>
        </div>
        <span className="tag-chip is-official mono-num">
          步骤 {safeIdx + 1} / {sim.steps.length}
        </span>
      </div>

      <div className="avl-presets">
        {AVL_PRESETS.map((preset) => {
          const active = preset.values.join(',') === sequence.join(',');
          return (
            <button
              key={preset.id}
              type="button"
              className={`filter-chip${active ? ' is-active' : ''}`}
              onClick={() => applyPreset(preset.values)}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="avl-stage">
        <svg viewBox="0 0 640 270" className="avl-svg" role="img" aria-label={current.title}>
          {current.nodes.map((node) =>
            node.parentX !== undefined && node.parentY !== undefined ? (
              <line
                key={`edge-${node.val}`}
                x1={node.parentX}
                y1={node.parentY}
                x2={node.x}
                y2={node.y}
                stroke="var(--line-strong)"
                strokeWidth={2}
              />
            ) : null,
          )}
          {current.nodes.map((node) => {
            const fill = node.isUnbalanced
              ? 'var(--danger)'
              : node.isFocus
                ? 'var(--accent)'
                : 'var(--bg-elevated)';
            const stroke = node.isUnbalanced
              ? 'var(--danger)'
              : node.isFocus
                ? 'var(--accent)'
                : 'var(--ink)';
            const textFill = node.isUnbalanced || node.isFocus ? 'var(--semantic-ink)' : 'var(--ink)';
            return (
              <g
                key={`node-${node.val}`}
                className="avl-node-group"
                style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
              >
                <circle cx={0} cy={0} r={21} fill={fill} stroke={stroke} strokeWidth={2} />
                <text
                  x={0}
                  y={5}
                  textAnchor="middle"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="var(--mono)"
                  fill={textFill}
                >
                  {node.val}
                </text>
                <text
                  x={25}
                  y={-7}
                  fontSize="10.5"
                  fontFamily="var(--mono)"
                  fill={Math.abs(node.bf) > 1 ? 'var(--danger)' : 'var(--muted)'}
                >
                  BF={node.bf > 0 ? `+${node.bf}` : node.bf}
                </text>
                <text
                  x={25}
                  y={7}
                  fontSize="10"
                  fontFamily="var(--mono)"
                  fill="var(--muted)"
                >
                  h={node.height}
                </text>
              </g>
            );
          })}
          {current.nodes.length === 0 && (
            <text x="320" y="138" textAnchor="middle" fill="var(--muted)" fontSize="14">
              空树 — 点击「下一步」或「自动播放」开始插入演示
            </text>
          )}
        </svg>
      </div>

      <div className="avl-controls">
        <div className="q-actions-left">
          <button
            type="button"
            className="btn-secondary btn-sm"
            disabled={safeIdx <= 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
          >
            <IconArrowLeft size={14} /> 上一步
          </button>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => {
              if (safeIdx >= sim.steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <IconPause size={14} /> : <IconPlay size={14} />}
            {playing ? '暂停' : '自动播放'}
          </button>
          <button
            type="button"
            className="btn-secondary btn-sm"
            disabled={safeIdx >= sim.steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(sim.steps.length - 1, i + 1));
            }}
          >
            下一步 <IconArrowRight size={14} />
          </button>
          <button
            type="button"
            className="btn-ghost btn-sm"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <IconRotate size={13} /> 复位
          </button>
        </div>

        <div className="mono-num" style={{ fontSize: 12.5, color: 'var(--muted)' }}>
          中序遍历：{current.inorder.length > 0 ? current.inorder.join(' < ') : '空'}
        </div>
      </div>

      <div className="avl-step-caption">
        <strong style={{ color: 'var(--accent)', marginRight: 8 }}>{current.title}</strong>
        <span>{current.description}</span>
      </div>

      <div className="avl-custom-row">
        <span className="filter-label">自定义</span>
        <input
          type="text"
          className="blank-input"
          style={{ maxWidth: 260 }}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="例如：10, 30, 20, 40"
          onKeyDown={(e) => {
            if (e.key === 'Enter') applyCustom();
          }}
        />
        <button type="button" className="btn-secondary btn-sm" onClick={applyCustom}>
          生成旋转步骤
        </button>
      </div>
    </section>
  );
}
