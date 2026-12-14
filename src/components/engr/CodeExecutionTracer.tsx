import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { CodeTracerScenario, TracerMemoryCell, TracerStep } from '../../types/engr';
import { playSound } from '../../utils/sound';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconPause,
  IconPlay,
  IconRotate,
} from '../common/Icons';
import { KubaiIcon } from '../common/KubaiIcons';

export interface CodeExecutionTracerProps {
  scenarios: readonly CodeTracerScenario[];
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

function getToneLabel(tone: TracerMemoryCell['tone']): string | null {
  switch (tone) {
    case 'freed':
      return '已释放 · 悬空风险';
    case 'danger':
      return '异常 / 越界';
    case 'accent':
      return '当前焦点';
    case 'success':
      return '有效绑定';
    default:
      return null;
  }
}

function MemoryCellCard({ cell }: { cell: TracerMemoryCell }) {
  const tone = cell.tone ?? 'normal';
  const toneLabel = getToneLabel(tone);

  return (
    <div className={`engr-mem-cell is-${tone}`}>
      <div className="engr-mem-cell-top">
        <span className="engr-mem-label">{cell.label}</span>
        {cell.address && <span className="engr-mem-addr mono-num">{cell.address}</span>}
      </div>
      <div className="engr-mem-val mono-num">{cell.value}</div>
      {(cell.pointsTo || toneLabel) && (
        <div className="engr-mem-meta">
          {cell.pointsTo && (
            <span className="engr-mem-ptr mono-num" title={`指向 ${cell.pointsTo}`}>
              → {cell.pointsTo}
            </span>
          )}
          {toneLabel && (
            <span className={`engr-mem-tone-tag is-${tone}`}>{toneLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

export function CodeExecutionTracer({ scenarios }: CodeExecutionTracerProps) {
  const baseId = useId();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copyTimerRef = useRef<number | null>(null);

  const safeScenarioIdx = scenarios.length > 0 ? Math.min(scenarioIdx, scenarios.length - 1) : 0;
  const scenario: CodeTracerScenario | undefined = scenarios[safeScenarioIdx];
  const steps: readonly TracerStep[] = scenario?.steps ?? [];
  const safeStepIdx = steps.length > 0 ? Math.min(stepIdx, steps.length - 1) : 0;
  const currentStep: TracerStep | undefined = steps[safeStepIdx];

  const activeLineSet = useMemo(
    () => new Set<number>(currentStep?.activeLines ?? []),
    [currentStep],
  );

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    if (safeStepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [playing, safeStepIdx, steps.length]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectScenario = useCallback(
    (nextIdx: number, focusTab = false) => {
      if (nextIdx < 0 || nextIdx >= scenarios.length) return;
      playSound('nav');
      setPlaying(false);
      setScenarioIdx(nextIdx);
      setStepIdx(0);
      setCopied(false);
      const tabEl = tabRefs.current[nextIdx];
      if (tabEl) {
        if (focusTab) tabEl.focus();
        tabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    },
    [scenarios.length],
  );

  const stepPrev = useCallback(() => {
    setPlaying(false);
    setStepIdx((prev) => {
      const next = Math.max(0, prev - 1);
      if (next !== prev) playSound('nav');
      return next;
    });
  }, []);

  const stepNext = useCallback(() => {
    setPlaying(false);
    setStepIdx((prev) => {
      const next = Math.min(steps.length - 1, prev + 1);
      if (next !== prev) playSound('nav');
      return next;
    });
  }, [steps.length]);

  const resetSteps = useCallback(() => {
    playSound('nav');
    setPlaying(false);
    setStepIdx(0);
  }, []);

  const togglePlay = useCallback(() => {
    if (steps.length <= 1) return;
    playSound('check');
    if (safeStepIdx >= steps.length - 1) {
      setStepIdx(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  }, [safeStepIdx, steps.length]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (scenarios.length <= 1) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (safeScenarioIdx + 1) % scenarios.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (safeScenarioIdx - 1 + scenarios.length) % scenarios.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = scenarios.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      e.stopPropagation();
      selectScenario(nextIdx, true);
    }
  };

  const handleContainerKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('[role="tablist"]')) return;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    }
  };

  const handleCopyCode = async () => {
    if (!scenario) return;
    const ok = await copyText(scenario.codeLines.join('\n'));
    if (ok) {
      playSound('check');
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  if (!scenario || !currentStep) {
    return (
      <section className="engr-card engr-empty" aria-label="代码执行与内存追踪器">
        暂无可用的代码执行追踪场景。
      </section>
    );
  }

  const activeTabId = `${baseId}-tab-${scenario.id}`;
  const hasHeap = Boolean(currentStep.heap && currentStep.heap.length > 0);
  const hasWatch = Boolean(currentStep.watch && currentStep.watch.length > 0);
  const badgeTone = currentStep.badgeTone ?? 'normal';

  return (
    <section
      className="engr-card engr-tracer"
      aria-label="C++ 代码执行与内存追踪器"
      tabIndex={0}
      onKeyDown={handleContainerKeyDown}
    >
      <div className="engr-tracer-head">
        <div className="engr-tracer-head-main">
          <div className="engr-tracer-kicker">
            <KubaiIcon name="cpu" size={16} tone="accent" />
            <span>单步执行与栈 / 堆内存实验室</span>
          </div>
          <h3 className="engr-tracer-title">{scenario.title}</h3>
          <p className="engr-tracer-summary">{scenario.summary}</p>
        </div>
        <div className="engr-tracer-head-meta">
          <span className="engr-pill is-mono mono-num">
            步骤 {safeStepIdx + 1} / {steps.length}
          </span>
          {currentStep.badge && (
            <span className={`engr-pill is-${badgeTone}`}>{currentStep.badge}</span>
          )}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="代码追踪场景切换"
        className="engr-tablist"
        onKeyDown={handleTabKeyDown}
      >
        {scenarios.map((item, idx) => {
          const isSelected = idx === safeScenarioIdx;
          const tabId = `${baseId}-tab-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className="engr-tab"
              onClick={() => selectScenario(idx)}
            >
              <span className="engr-tab-label">{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-labelledby={activeTabId} className="engr-tracer-panel">
        <div className="engr-tracer-grid">
          {/* Left column: C++ Source Code */}
          <div className="engr-code-panel">
            <div className="engr-pane-bar">
              <span className="engr-pane-title">
                <KubaiIcon name="file-code" size={15} tone="ink" />
                <span className="mono-num">{scenario.sourceFile}</span>
              </span>
              <div className="engr-pane-actions">
                {scenario.presetInput && (
                  <span className="engr-input-pill mono-num" title="预设输入">
                    stdin: {scenario.presetInput}
                  </span>
                )}
                <button
                  type="button"
                  className="engr-copy-btn"
                  onClick={handleCopyCode}
                  aria-label="复制当前示例源码"
                >
                  {copied ? <IconCheck size={13} /> : null}
                  <span>{copied ? '已复制' : '复制代码'}</span>
                </button>
              </div>
            </div>

            <div className="engr-code-scroll">
              <ol className="engr-code-lines" aria-label="源码逐行列表">
                {scenario.codeLines.map((line, idx) => {
                  const lineNo = idx + 1;
                  const isActive = activeLineSet.has(lineNo);
                  return (
                    <li
                      key={lineNo}
                      className={`engr-code-line${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'step' : undefined}
                    >
                      <span className="engr-line-no mono-num" aria-hidden="true">
                        {lineNo}
                      </span>
                      <span className="engr-line-marker" aria-hidden="true">
                        {isActive ? '▸' : ''}
                      </span>
                      <code className="engr-line-text">{line || ' '}</code>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right column: Stack / Heap / Watch / Console */}
          <div className="engr-state-panel">
            <div className="engr-mem-section">
              <div className="engr-mem-heading">
                <KubaiIcon name="layers" size={15} tone="accent" />
                <span>栈内存 Stack</span>
                <span className="engr-mem-count mono-num">{currentStep.stack.length} 项</span>
              </div>
              {currentStep.stack.length > 0 ? (
                <div className="engr-mem-grid">
                  {currentStep.stack.map((cell, i) => (
                    <MemoryCellCard key={`${cell.label}-${cell.address ?? i}`} cell={cell} />
                  ))}
                </div>
              ) : (
                <div className="engr-mem-empty">当前步骤栈帧为空</div>
              )}
            </div>

            {hasHeap && (
              <div className="engr-mem-section">
                <div className="engr-mem-heading">
                  <KubaiIcon name="blocks" size={15} tone="warn" />
                  <span>堆内存 Heap</span>
                  <span className="engr-mem-count mono-num">
                    {currentStep.heap?.length ?? 0} 块
                  </span>
                </div>
                <div className="engr-mem-grid">
                  {currentStep.heap?.map((cell, i) => (
                    <MemoryCellCard key={`${cell.label}-${cell.address ?? i}`} cell={cell} />
                  ))}
                </div>
              </div>
            )}

            {hasWatch && (
              <div className="engr-mem-section">
                <div className="engr-mem-heading">
                  <KubaiIcon name="eye" size={15} tone="success" />
                  <span>变量监视 Watch</span>
                </div>
                <div className="engr-watch-list">
                  {currentStep.watch?.map((item) => (
                    <div
                      key={item.name}
                      className={`engr-watch-item${item.changed ? ' is-changed' : ''}`}
                    >
                      <span className="engr-watch-name mono-num">{item.name}</span>
                      <span className="engr-watch-eq" aria-hidden="true">
                        =
                      </span>
                      <span className="engr-watch-val mono-num">{item.value}</span>
                      {item.changed && <span className="engr-watch-dot">已变更</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="engr-console-section">
              <div className="engr-mem-heading">
                <KubaiIcon name="code" size={15} tone="ink" />
                <span>控制台输出 Output</span>
              </div>
              <pre
                className={`engr-console-box${currentStep.output ? '' : ' is-empty'}`}
                aria-live="polite"
              >
                {currentStep.output ? currentStep.output : '（当前步骤暂无控制台输出）'}
              </pre>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="engr-tracer-controls">
          <div className="engr-controls-left">
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={safeStepIdx <= 0}
              onClick={stepPrev}
            >
              <IconArrowLeft size={14} /> 上一步
            </button>
            <button
              type="button"
              className="btn-primary btn-sm"
              disabled={steps.length <= 1}
              onClick={togglePlay}
            >
              {playing ? <IconPause size={14} /> : <IconPlay size={14} />}
              {playing ? '暂停' : '自动播放'}
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={safeStepIdx >= steps.length - 1}
              onClick={stepNext}
            >
              下一步 <IconArrowRight size={14} />
            </button>
            <button
              type="button"
              className="btn-ghost btn-sm"
              disabled={safeStepIdx === 0 && !playing}
              onClick={resetSteps}
            >
              <IconRotate size={13} /> 复位
            </button>
          </div>

          <div className="engr-controls-right">
            <div className="engr-step-dots" role="group" aria-label="跳转到指定步骤">
              {steps.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  className={`engr-step-dot${idx === safeStepIdx ? ' is-current' : idx < safeStepIdx ? ' is-passed' : ''}`}
                  aria-label={`第 ${idx + 1} 步：${s.title}`}
                  aria-current={idx === safeStepIdx ? 'step' : undefined}
                  onClick={() => {
                    playSound('nav');
                    setPlaying(false);
                    setStepIdx(idx);
                  }}
                />
              ))}
            </div>
            <span className="engr-kbd-hint">聚焦后支持 ← / → 切步</span>
          </div>
        </div>

        <div className="engr-step-caption" aria-live="polite">
          <div className="engr-step-caption-head">
            <span className="engr-step-num mono-num">Step {currentStep.step}</span>
            <strong className="engr-step-title">{currentStep.title}</strong>
          </div>
          <p className="engr-step-desc">{currentStep.explanation}</p>
        </div>
      </div>
    </section>
  );
}
