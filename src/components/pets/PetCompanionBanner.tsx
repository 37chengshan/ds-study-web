import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  PET_CANVAS_HEIGHT, PET_CANVAS_WIDTH, PET_LABELS, readPetPalette, renderPetFrame,
  type ActivePetKind,
} from '../../pets/sprites';
import { emitPetReaction, getPetPatQuip, getUnlockedPetBadges, PET_BADGE_META } from '../../utils/petCompanion';
import { playSound } from '../../utils/sound';
import { applyTweaks, loadTweaks, TWEAKS_EVENT, type PetKind, type TweaksState } from '../../utils/tweaks';
import { KubaiIcon } from '../common/KubaiIcons';

interface PetCompanionBannerProps {
  masteredCount: number;
  streak: number;
}

const ACTIVE_PETS: ActivePetKind[] = ['crab', 'cat', 'dragon', 'whale'];

export function PetCompanionBanner({ masteredCount, streak }: PetCompanionBannerProps) {
  const [tweaks, setTweaks] = useState(loadTweaks);
  const [patCount, setPatCount] = useState(0);
  const [quip, setQuip] = useState('点我摸摸头，或把我从右下角拖到任意卡片上！');
  const [jumping, setJumping] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tickRef = useRef(0);

  const displayKind: ActivePetKind = tweaks.pet === 'off' ? 'crab' : tweaks.pet;
  const unlocked = getUnlockedPetBadges(masteredCount);

  useLayoutEffect(() => {
    const onTweaks = (e: Event) => setTweaks((e as CustomEvent<TweaksState>).detail);
    window.addEventListener(TWEAKS_EVENT, onTweaks);
    return () => window.removeEventListener(TWEAKS_EVENT, onTweaks);
  }, []);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const tick = tickRef.current;
      const palette = readPetPalette(canvas.ownerDocument, displayKind);
      renderPetFrame(ctx, displayKind, palette, {
        pose: jumping ? 'action' : 'idle',
        tick,
        dir: 1,
        blink: !jumping && tick % 18 === 0,
        breath: !jumping && tick % 6 >= 3,
        badge: tweaks.petBadge,
      });
    };
    draw();
    const timer = window.setInterval(() => {
      tickRef.current += 1;
      draw();
    }, 180);
    return () => window.clearInterval(timer);
  }, [displayKind, jumping, tweaks.petBadge]);

  const handlePat = () => {
    const nextPat = patCount + 1;
    setPatCount(nextPat);
    const msg = getPetPatQuip(displayKind, nextPat + 1);
    setQuip(msg);
    setJumping(true);
    playSound('check');
    if (tweaks.pet === 'off') {
      applyTweaks({ ...tweaks, pet: displayKind });
    }
    emitPetReaction({ mood: 'pet', text: msg });
    window.setTimeout(() => setJumping(false), 900);
  };

  const selectPet = (kind: PetKind) => {
    playSound('nav');
    applyTweaks({ ...tweaks, pet: kind });
    if (kind !== 'off') {
      setQuip(`${PET_LABELS[kind]}已就位！答对题目会为你庆祝～`);
    } else {
      setQuip('悬浮桌宠已隐藏，随时点击下方头像再次召唤。');
    }
  };

  return (
    <section className="pet-companion-card" aria-label="像素学习搭子互动区">
      <button
        type="button"
        className="pet-stage-preview-btn"
        onClick={handlePat}
        title="点击摸头互动"
        aria-label={`摸摸${PET_LABELS[displayKind]}`}
      >
        <canvas
          ref={canvasRef}
          width={PET_CANVAS_WIDTH}
          height={PET_CANVAS_HEIGHT}
          className="pet-preview-canvas"
        />
        <span className="pet-preview-hint mono-num">点击摸头</span>
      </button>

      <div className="pet-companion-info">
        <div className="pet-companion-top">
          <div className="pet-companion-title">
            <KubaiIcon name="sparkles" size={16} tone="accent" />
            <strong>像素学习搭子 · {PET_LABELS[displayKind]}</strong>
            {streak >= 2 && <span className="tag-chip is-mastered mono-num">连对 ×{streak}</span>}
          </div>
          <div className="pet-switch-pills" role="group" aria-label="切换像素小人">
            {ACTIVE_PETS.map((k) => (
              <button
                key={k}
                type="button"
                className={`filter-chip${tweaks.pet === k ? ' is-active' : ''}`}
                onClick={() => selectPet(k)}
              >
                {PET_LABELS[k]}
              </button>
            ))}
            <button
              type="button"
              className={`filter-chip${tweaks.pet === 'off' ? ' is-active' : ''}`}
              onClick={() => selectPet('off')}
            >
              隐藏浮宠
            </button>
          </div>
        </div>

        <div className="pet-quip-bubble">{quip}</div>

        <div className="pet-badge-track">
          <span className="mono-num" style={{ fontSize: 11.5, color: 'var(--muted)' }}>成长徽章：</span>
          {PET_BADGE_META.map((b) => {
            const ok = unlocked.has(b.id);
            return (
              <span
                key={b.id}
                className={`tag-chip mono-num${ok ? ' is-mastered' : ''}`}
                title={b.unlockHint}
              >
                {ok ? '✓ ' : '🔒 '}
                {b.shortLabel}（{b.threshold}题）
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
