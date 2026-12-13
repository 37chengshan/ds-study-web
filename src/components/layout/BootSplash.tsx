import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { getTweaksLedgeCandidates, measureLedge, TWEAKS_TRIGGER, type ScannedLedge } from '../../pets/physics';
import {
  PET_CANVAS_FOOT, PET_CANVAS_HEIGHT, PET_CANVAS_WIDTH, readPetPalette, renderPetFrame,
  type ActivePetKind, type SpritePose,
} from '../../pets/sprites';
import {
  BOOT_CODE_LINES, BOOT_SPLASH_SLOTS,
  formatBootReadyStatus, getBootStepDelayMs, sampleBootGlide, stepBootScan,
  type BootGlideFrame, type BootGlideStart, type BootScan, type BootScanPhase,
} from '../../utils/bootSplash';
import { prefersReducedMotion, subscribeToMotionPreference } from '../../utils/motion';
import { playSound } from '../../utils/sound';

const READINESS_TIMEOUT_MS = 1600;
const TAKEOFF_MS = 120;
const CURTAIN_DELAY_MS = 90;
const GLIDE_MS = 780;
const TOTAL_EXIT_MS = TAKEOFF_MS + GLIDE_MS;
const RETURN_BADGE_MS = 750;
const SPRITE_TICK_MS = 145;
const PET_BODY_OFFSET_Y = PET_CANVAS_FOOT - 15 - PET_CANVAS_HEIGHT / 2;

const ACTIVE_LINE_IDX: Record<BootScanPhase, number> = {
  'intro-1': 0,
  'intro-2': 1,
  scanning: 2,
  docking: 3,
  returning: 4,
  exiting: 4,
};

interface BootSplashProps {
  openingPet: ActivePetKind;
  onExiting: () => void;
  onLanded: (pet: ActivePetKind) => void;
  onComplete: () => void;
}

interface DockTarget {
  x: number;
  y: number;
  element: Element;
  isTrigger: boolean;
}

function measureDock(candidates: ScannedLedge[], win: Window): DockTarget | null {
  for (const candidate of candidates) {
    const ledge = measureLedge(candidate, win, 0);
    if (ledge?.element) {
      return {
        element: ledge.element,
        isTrigger: ledge.id === TWEAKS_TRIGGER,
        x: Math.round((ledge.left + ledge.right) / 2),
        y: Math.round(ledge.top) - PET_CANVAS_FOOT + PET_CANVAS_HEIGHT / 2,
      };
    }
  }
  return null;
}

function drawSprite(
  canvas: HTMLCanvasElement,
  kind: ActivePetKind,
  palette: ReturnType<typeof readPetPalette>,
  state: SpritePose,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  renderPetFrame(ctx, kind, palette, state);
}

export function BootSplash({ openingPet, onExiting, onLanded, onComplete }: BootSplashProps) {
  const [scan, setScan] = useState<BootScan>({ phase: 'intro-1', currentIdx: 0, hops: 0 });
  const [settled, setSettled] = useState(false);
  const [curtainFading, setCurtainFading] = useState(false);
  const spriteTick = useRef(0);
  const paintSlots = useRef<(() => void) | null>(null);
  const [readiness, setReadiness] = useState({ fonts: false, page: true });
  const [timedOut, setTimedOut] = useState(false);
  const [landing, setLanding] = useState<DockTarget | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const canvases = useRef<Array<HTMLCanvasElement | null>>([]);
  const slotSpriteKeys = useRef<string[]>([]);
  const flyingPet = useRef<HTMLCanvasElement>(null);
  const trail = useRef<SVGPolylineElement>(null);
  const targetIdx = Math.max(0, BOOT_SPLASH_SLOTS.findIndex(({ kind }) => kind === openingPet));
  const exiting = scan.phase === 'exiting';

  useLayoutEffect(() => {
    const token = curtain.current?.querySelector('.boot-splash-token');
    if (token) window.getComputedStyle(token).opacity;
    const frame = window.requestAnimationFrame(() => setSettled(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (exiting) return;
    const timer = window.setInterval(() => {
      spriteTick.current++;
      paintSlots.current?.();
    }, SPRITE_TICK_MS);
    return () => window.clearInterval(timer);
  }, [exiting]);

  useLayoutEffect(() => {
    const locked = scan.phase === 'docking' || scan.phase === 'returning' || exiting;
    const paint = () => BOOT_SPLASH_SLOTS.forEach(({ kind }, index) => {
      const canvas = canvases.current[index];
      if (!canvas) return;
      const isPointed = scan.currentIdx === index;
      const isFarewell = exiting && index !== targetIdx;
      const pose: SpritePose['pose'] = isPointed && !isFarewell
        ? locked ? 'action' : scan.phase === 'scanning' ? 'walk' : 'idle'
        : 'idle';
      const tick = spriteTick.current;
      const frameTick = isFarewell ? 0 : tick + index;
      const blink = isFarewell || (pose === 'idle' && (tick + index * 5) % 16 === 0);
      const breath = !isFarewell && pose === 'idle' && (tick + index) % 6 >= 3;
      const key = `${kind}:${pose}:${frameTick}:${blink ? 1 : 0}:${breath ? 1 : 0}`;
      if (slotSpriteKeys.current[index] === key) return;
      slotSpriteKeys.current[index] = key;
      drawSprite(canvas, kind, readPetPalette(canvas.ownerDocument, kind), {
        pose, tick: frameTick, dir: 1, blink, breath, noShadow: true,
      });
    });
    paintSlots.current = paint;
    paint();
    return () => { paintSlots.current = null; };
  }, [scan.phase, scan.currentIdx, targetIdx, exiting]);

  useEffect(() => {
    const fonts = document.fonts;
    if (!fonts || fonts.status === 'loaded') {
      setReadiness({ fonts: true, page: true });
      return;
    }
    let alive = true;
    void fonts.ready.then(() => {
      if (alive) setReadiness({ fonts: true, page: true });
    });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const deadline = window.setTimeout(() => setTimedOut(true), READINESS_TIMEOUT_MS);
    const onMotionChange = () => {
      if (prefersReducedMotion()) onComplete();
    };
    const unsubscribe = subscribeToMotionPreference(onMotionChange);
    onMotionChange();
    return () => {
      window.clearTimeout(deadline);
      unsubscribe();
    };
  }, [onComplete]);

  useEffect(() => {
    if (scan.phase === 'scanning') {
      playSound('bootStep', { stepIndex: scan.currentIdx });
    }
  }, [scan.phase, scan.hops, scan.currentIdx]);

  useEffect(() => {
    if (scan.phase === 'exiting') return;
    const ready = (readiness.fonts && readiness.page) || timedOut;
    const delay = getBootStepDelayMs(scan, ready, targetIdx);
    const timer = window.setTimeout(() => {
      setScan((current) => stepBootScan(current, ready, targetIdx));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [scan, targetIdx, readiness, timedOut]);

  useLayoutEffect(() => {
    if (!exiting) return;
    const source = canvases.current[targetIdx];
    const start = source?.getBoundingClientRect();
    const dockCandidates = getTweaksLedgeCandidates(document);
    const end = measureDock(dockCandidates, window);
    const pet = flyingPet.current;
    const line = trail.current;

    if (!source || !start?.width || !end || !pet || !line) {
      setCurtainFading(true);
      onExiting();
      const timer = window.setTimeout(() => {
        onLanded(openingPet);
        onComplete();
      }, 420);
      return () => window.clearTimeout(timer);
    }

    const sx = start.left + start.width / 2;
    const sy = start.top + start.height / 2;
    const scale = start.width / PET_CANVAS_WIDTH;
    const palette = readPetPalette(pet.ownerDocument, openingPet);
    let lastFlightKey = '';
    const startedAt = window.performance.now();
    let frame = 0;
    let badgeTimer = 0;
    let flightTimeout = 0;
    let landed = false;
    let segFrom: BootGlideStart = { x: sx, y: sy, scale };
    let segTarget = end;
    let segStartMs = TAKEOFF_MS;
    let segDurationMs = GLIDE_MS;

    const beginCurtainFade = () => {
      setCurtainFading(true);
      onExiting();
    };
    const curtainTimer = window.setTimeout(beginCurtainFade, CURTAIN_DELAY_MS);

    const renderTakeoff = (elapsedMs: number) => {
      const p = Math.max(0, elapsedMs) / TAKEOFF_MS;
      const sxScale = p < 0.55 ? scale * (1 + 0.08 * Math.sin((p / 0.55) * (Math.PI / 2))) : scale * (1.08 - 0.13 * ((p - 0.55) / 0.45));
      const syScale = p < 0.55 ? scale * (1 - 0.08 * Math.sin((p / 0.55) * (Math.PI / 2))) : scale * (0.92 + 0.14 * ((p - 0.55) / 0.45));
      pet.style.transform = `translate3d(${sx - PET_CANVAS_WIDTH / 2}px, ${sy - PET_CANVAS_HEIGHT / 2}px, 0) scale(${sxScale}, ${syScale})`;
      if (lastFlightKey !== 'takeoff:action') {
        lastFlightKey = 'takeoff:action';
        drawSprite(pet, openingPet, palette, { pose: 'action', tick: 0, dir: 1, noShadow: true });
      }
      line.style.opacity = '0';
      line.setAttribute('points', '');
    };

    const renderGlide = ({ x, y, tilt, scaleX, scaleY, progress, direction, trail: points }: BootGlideFrame) => {
      pet.style.transform = `translate3d(${x - PET_CANVAS_WIDTH / 2}px, ${y - PET_CANVAS_HEIGHT / 2}px, 0) rotate(${tilt}deg) scale(${scaleX}, ${scaleY})`;
      const pose: SpritePose['pose'] = progress > 0.82 ? 'action' : 'walk';
      const tick = Math.floor(progress * 7);
      const spriteKey = `${pose}:${tick}:${direction}`;
      if (spriteKey !== lastFlightKey) {
        lastFlightKey = spriteKey;
        drawSprite(pet, openingPet, palette, { pose, tick, dir: direction, noShadow: true });
      }
      line.setAttribute('points', points.map((pt) => `${pt.x},${pt.y}`).join(' '));
      line.style.opacity = String(Math.min(0.75, Math.sin(Math.PI * progress) * 1.15) * (1 - progress * 0.65));
    };

    const finishFlight = (dock: DockTarget | null) => {
      if (landed) return;
      landed = true;
      window.clearTimeout(curtainTimer);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(flightTimeout);
      beginCurtainFade();
      playSound('bootReturn');
      if (!dock) {
        onLanded(openingPet);
        onComplete();
        return;
      }
      renderGlide(sampleBootGlide(segFrom, dock, 1, PET_BODY_OFFSET_Y));
      setLanding(dock);
      onLanded(openingPet);
      badgeTimer = window.setTimeout(onComplete, RETURN_BADGE_MS);
    };

    const fly = (now: number) => {
      if (landed) return;
      const liveDock = measureDock(dockCandidates, window);
      const elapsed = Math.max(0, now - startedAt);
      if (elapsed < TAKEOFF_MS) {
        if (liveDock) segTarget = liveDock;
        renderTakeoff(elapsed);
      } else {
        let fraction = (elapsed - segStartMs) / segDurationMs;
        if (liveDock && (Math.abs(liveDock.x - segTarget.x) > 0.5 || Math.abs(liveDock.y - segTarget.y) > 0.5)) {
          segFrom = sampleBootGlide(segFrom, segTarget, fraction, PET_BODY_OFFSET_Y);
          segTarget = liveDock;
          segStartMs = elapsed;
          segDurationMs = Math.max(220, TOTAL_EXIT_MS - elapsed);
          fraction = 0;
        } else if (fraction >= 1) {
          finishFlight(liveDock);
          return;
        }
        renderGlide(sampleBootGlide(segFrom, segTarget, fraction, PET_BODY_OFFSET_Y));
      }
      frame = window.requestAnimationFrame(fly);
    };

    renderTakeoff(0);
    source.style.visibility = 'hidden';
    pet.style.visibility = 'visible';
    frame = window.requestAnimationFrame(fly);
    flightTimeout = window.setTimeout(() => finishFlight(measureDock(dockCandidates, window)), TOTAL_EXIT_MS + 120);

    return () => {
      window.clearTimeout(curtainTimer);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(flightTimeout);
      window.clearTimeout(badgeTimer);
      source.style.removeProperty('visibility');
      pet.style.removeProperty('visibility');
    };
  }, [exiting, targetIdx, openingPet, onExiting, onLanded, onComplete]);

  useLayoutEffect(() => {
    if (!landing?.isTrigger) return;
    landing.element.classList.add('is-boot-landed');
    return () => landing.element.classList.remove('is-boot-landed');
  }, [landing]);

  const activeLineIdx = ACTIVE_LINE_IDX[scan.phase];
  const locked = scan.phase === 'docking' || scan.phase === 'returning' || exiting;
  const isReturning = scan.phase === 'returning' || exiting;
  const status = isReturning
    ? formatBootReadyStatus(openingPet)
    : (readiness.fonts || timedOut || locked)
      ? 'LOADING 133...'
      : 'INIT BANK...';
  const badgeX = landing ? Math.min(window.innerWidth - 48, Math.max(48, landing.x)) : 0;

  return (
    <div className="boot-splash-layer" aria-hidden="true">
      <div
        className={`boot-splash-curtain${curtainFading ? ' is-exiting' : ''}`}
        ref={curtain}
        onClick={() => {
          onExiting();
          onLanded(openingPet);
          onComplete();
        }}
        title="点击跳过开屏"
      >
        <div className="boot-splash-card" onClick={(e) => e.stopPropagation()}>
          <div className="boot-splash-header">
            <span className="boot-splash-title">
              <span className="boot-splash-dots" aria-hidden="true"><i /><i /><i /></span>
              <span>boot_ds.cpp<span className="boot-splash-title-detail"> · 数据结构 133 题背题站</span></span>
            </span>
            <span className="boot-splash-pointer">p = {BOOT_SPLASH_SLOTS[scan.currentIdx].addr}</span>
          </div>

          <div className={`boot-splash-code${settled ? ' is-settled' : ''}`}>
            <div
              className={`boot-splash-exec-bar${isReturning ? ' is-return' : ''}`}
              style={{ transform: `translateY(${activeLineIdx * 100}%)` }}
              aria-hidden="true"
            />
            {BOOT_CODE_LINES.map(({ number, tokens }, lineIdx) => {
              const isLineCurrent = lineIdx === activeLineIdx;
              const lineClass = lineIdx === 4 && isReturning
                ? ' is-return'
                : isLineCurrent
                  ? ' is-current'
                  : lineIdx < activeLineIdx
                    ? ' is-done'
                    : '';
              return (
                <div className={`boot-splash-line${lineClass}`} key={number}>
                  <span className="boot-splash-line-number">{number}</span>
                  <span className="boot-splash-code-row">
                    <code>
                      {tokens.map(([token, x, y, rotation, delay, isKeyword], index) => (
                        <Fragment key={`${number}-${index}`}>
                          {index > 0 ? ' ' : null}
                          <span
                            className={`boot-splash-token${isKeyword ? ' is-keyword' : ''}`}
                            style={{
                              '--sx': `${x}px`,
                              '--sy': `${y}px`,
                              '--sr': `${rotation}deg`,
                              '--sd': `${delay}ms`,
                            } as CSSProperties}
                          >
                            <span className="boot-splash-token-inner">{token}</span>
                          </span>
                        </Fragment>
                      ))}
                      {isLineCurrent && <span className="boot-splash-caret" aria-hidden="true" />}
                    </code>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="boot-splash-slots">
            {BOOT_SPLASH_SLOTS.map(({ kind, addr, label }, index) => {
              const isPointed = scan.currentIdx === index;
              const isFarewell = exiting && index !== targetIdx;
              const isScanned = locked || (scan.phase === 'scanning' && index <= scan.hops);
              const slotLabel = isPointed && locked ? '✓ 选中出队' : isScanned ? `✓ ${label}` : label;
              return (
                <div
                  className={`boot-splash-slot${isScanned ? ' is-scanned' : ''}${isPointed ? ' is-pointed' : ''}${isFarewell ? ' is-farewell' : ''}`}
                  key={kind}
                >
                  <span className="boot-splash-slot-pointer">*p</span>
                  <canvas
                    ref={(node) => { canvases.current[index] = node; }}
                    width={PET_CANVAS_WIDTH}
                    height={PET_CANVAS_HEIGHT}
                  />
                  <span className="boot-splash-slot-address">{addr}</span>
                  <span className="boot-splash-slot-label">{slotLabel}</span>
                </div>
              );
            })}
          </div>

          <div className="boot-splash-footer">
            <div className="boot-splash-checks">
              <span className="is-ready">✓ 133 题库</span>
              <span className="is-ready">✓ 专题精讲</span>
            </div>
            <button
              type="button"
              className="boot-splash-skip"
              onClick={() => {
                onExiting();
                onLanded(openingPet);
                onComplete();
              }}
            >
              {status} · 跳过
            </button>
          </div>
        </div>
      </div>
      {!landing && (
        <>
          <svg className="boot-splash-trail"><polyline ref={trail} /></svg>
          <canvas ref={flyingPet} className="boot-splash-flight" width={PET_CANVAS_WIDTH} height={PET_CANVAS_HEIGHT} />
        </>
      )}
      {landing && (
        <div className="boot-splash-return" style={{ transform: `translate(${badgeX}px, ${landing.y - 24}px)` }}>
          <code>return 0;</code>
        </div>
      )}
    </div>
  );
}
