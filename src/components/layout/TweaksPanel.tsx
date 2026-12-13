import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PET_LABELS } from '../../pets/sprites';
import type { ThemeMode } from '../../types/quiz';
import { getUnlockedPetBadges, PET_BADGE_META, resolveEffectivePetBadge } from '../../utils/petCompanion';
import { playSound } from '../../utils/sound';
import {
  applyTweaks, loadTweaks, TWEAKS_EVENT, TWEAKS_OPEN_EVENT,
  type AccentId, type PetKind, type TweaksState,
} from '../../utils/tweaks';
import { IconClose, IconDownload, IconLock, IconSliders, IconUpload } from '../common/Icons';
import { PetMiniIcon } from '../pets/PetMiniIcon';

interface TweaksPanelProps {
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  masteredCount: number;
  onOpenSettings: () => void;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => { ok: boolean; message: string };
}

const ACCENT_OPTIONS: Array<{ id: AccentId; label: string; className: string }> = [
  { id: 'vermilion', label: '朱红', className: 'is-vermilion' },
  { id: 'indigo', label: '靛青', className: 'is-indigo' },
  { id: 'pine', label: '松绿', className: 'is-pine' },
  { id: 'amber', label: '琥珀', className: 'is-amber' },
];
const PET_OPTIONS: PetKind[] = ['off', 'crab', 'cat', 'dragon', 'whale'];

export function TweaksPanel({
  theme,
  onSetTheme,
  masteredCount,
  onOpenSettings,
  onExportProgress,
  onImportProgress,
}: TweaksPanelProps) {
  const [open, setOpen] = useState(false);
  const [tweaks, setTweaks] = useState(loadTweaks);
  const [importMsg, setImportMsg] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const unlockedBadges = getUnlockedPetBadges(masteredCount);
  const effectiveBadge = resolveEffectivePetBadge(tweaks.petBadge, unlockedBadges);

  useLayoutEffect(() => {
    const onTweaks = (event: Event) => setTweaks((event as CustomEvent<TweaksState>).detail);
    window.addEventListener(TWEAKS_EVENT, onTweaks);
    return () => window.removeEventListener(TWEAKS_EVENT, onTweaks);
  }, []);

  useLayoutEffect(() => {
    window.dispatchEvent(new CustomEvent(TWEAKS_OPEN_EVENT, { detail: { open } }));
  }, [open]);

  const closePanel = useCallback((restoreFocus: boolean) => {
    if (restoreFocus) triggerRef.current?.focus();
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePanel(true);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (target instanceof Element && target.closest('[data-pixel-pet-entity="true"]')) return;
      if (target instanceof Node && containerRef.current && !containerRef.current.contains(target)) {
        closePanel(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, closePanel]);

  const updateTweaks = (patch: Partial<TweaksState>) => {
    applyTweaks({ ...tweaks, ...patch });
  };

  return (
    <div className="tweaks-dock" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`tweaks-trigger ${open ? 'is-active' : ''}`}
        aria-expanded={open}
        aria-controls="tweaks-drawer"
        aria-label="外观、桌宠与进度设置"
        title="外观、桌宠与进度设置"
        onClick={() => (open ? closePanel(true) : setOpen(true))}
      >
        <IconSliders size={14} />
        <span className="mono-num">Tweaks</span>
      </button>

      <div
        id="tweaks-drawer"
        className={`tweaks-drawer ${open ? 'is-open' : ''}`}
        role="region"
        aria-label="外观与进度设置"
        aria-hidden={!open}
        hidden={!open}
      >
        <div className="tweaks-head">
          <span className="mono-num">TWEAKS · 实时</span>
          <button
            type="button"
            className="tweaks-close-btn"
            aria-label="关闭面板"
            onClick={() => closePanel(true)}
          >
            <IconClose size={14} />
          </button>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">主色</span>
          <div className="tweaks-swatches" role="group" aria-label="主色调切换">
            {ACCENT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`tweaks-swatch ${opt.className}`}
                title={opt.label}
                aria-label={`主色：${opt.label}`}
                aria-pressed={tweaks.accent === opt.id}
                onClick={() => updateTweaks({ accent: opt.id })}
              />
            ))}
          </div>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">主题</span>
          <div className="tweaks-seg tweaks-seg-4" role="group" aria-label="视觉风格与护眼主题切换">
            <button type="button" className="tweaks-seg-btn" aria-pressed={theme === 'light'} onClick={() => onSetTheme('light')}>纸感</button>
            <button type="button" className="tweaks-seg-btn" aria-pressed={theme === 'minimal'} onClick={() => onSetTheme('minimal')}>极简</button>
            <button type="button" className="tweaks-seg-btn" aria-pressed={theme === 'eyecare'} onClick={() => onSetTheme('eyecare')}>护眼</button>
            <button type="button" className="tweaks-seg-btn" aria-pressed={theme === 'dark'} onClick={() => onSetTheme('dark')}>深色</button>
          </div>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">动效</span>
          <div className="tweaks-seg" role="group" aria-label="全局动效开关">
            <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.motion === 'on'} onClick={() => updateTweaks({ motion: 'on' })}>开</button>
            <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.motion === 'off'} onClick={() => updateTweaks({ motion: 'off' })}>关</button>
          </div>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">声音</span>
          <div className="tweaks-seg" role="group" aria-label="微音效开关">
            <button
              type="button"
              className="tweaks-seg-btn"
              aria-pressed={tweaks.sound === 'on'}
              onClick={() => {
                updateTweaks({ sound: 'on' });
                playSound('enable');
              }}
            >
              开
            </button>
            <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.sound === 'off'} onClick={() => updateTweaks({ sound: 'off' })}>关</button>
          </div>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">桌宠</span>
          <div className="tweaks-pets" role="group" aria-label="桌宠切换">
            {PET_OPTIONS.map((kind) => (
              <button
                key={kind}
                type="button"
                className={`tweaks-pet-btn ${kind === 'off' ? 'is-off' : 'is-sprite'}`}
                title={PET_LABELS[kind]}
                aria-label={PET_LABELS[kind]}
                aria-pressed={tweaks.pet === kind}
                onClick={() => updateTweaks({ pet: kind })}
              >
                {kind === 'off' ? <IconClose size={12} /> : <PetMiniIcon kind={kind} />}
              </button>
            ))}
          </div>
        </div>

        <div className="tweaks-row">
          <span className="tweaks-label">徽章</span>
          <div className="tweaks-badges" role="group" aria-label="桌宠成长徽章">
            <button
              type="button"
              className="tweaks-badge-btn"
              aria-pressed={effectiveBadge === 'none'}
              onClick={() => updateTweaks({ petBadge: 'none' })}
            >
              无
            </button>
            {PET_BADGE_META.map((b) => {
              const unlocked = unlockedBadges.has(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  className="tweaks-badge-btn"
                  disabled={!unlocked}
                  title={unlocked ? b.label : b.unlockHint}
                  aria-pressed={effectiveBadge === b.id}
                  onClick={() => updateTweaks({ petBadge: b.id })}
                >
                  {!unlocked && <IconLock size={10} />}
                  <span>{b.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="tweaks-divider" />

        <div className="tweaks-row">
          <span className="tweaks-label">进度</span>
          <div className="tweaks-io">
            <button type="button" className="tweaks-io-btn" onClick={onExportProgress} title="导出 JSON 备份">
              <IconDownload size={12} /> 导出
            </button>
            <button
              type="button"
              className="tweaks-io-btn"
              onClick={() => fileInputRef.current?.click()}
              title="从 JSON 恢复进度"
            >
              <IconUpload size={12} /> 导入
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                void file.text().then((txt) => {
                  const res = onImportProgress(txt);
                  setImportMsg(res.message);
                  window.setTimeout(() => setImportMsg(''), 3000);
                });
                e.target.value = '';
              }}
            />
          </div>
        </div>
        {importMsg && <div className="tweaks-feedback">{importMsg}</div>}

        <button
          type="button"
          className="btn-secondary btn-sm"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => {
            closePanel(false);
            onOpenSettings();
          }}
        >
          打开完整设置窗口（字号 / 行距）
        </button>
      </div>
    </div>
  );
}
