import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PET_LABELS } from '../../pets/sprites';
import type { ThemeMode } from '../../types/quiz';
import { getUnlockedPetBadges, PET_BADGE_META, resolveEffectivePetBadge } from '../../utils/petCompanion';
import { playSound } from '../../utils/sound';
import {
  applyTweaks, loadTweaks, TWEAKS_EVENT,
  type AccentId, type FontSizePref, type FontStylePref, type LineHeightPref, type PetKind, type TweaksState,
} from '../../utils/tweaks';
import { IconClose, IconDownload, IconLock, IconRotate, IconUpload } from '../common/Icons';
import { PetMiniIcon } from '../pets/PetMiniIcon';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  masteredCount: number;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => { ok: boolean; message: string };
  onResetProgress: () => void;
}

const THEME_CARDS: Array<{
  id: ThemeMode;
  name: string;
  desc: string;
  bg: string;
  card: string;
  ink: string;
  accent: string;
}> = [
  { id: 'light', name: '纸感经典', desc: '温润米白书页与轻微纸纹', bg: '#FAF9F5', card: '#F0EEE6', ink: '#2B2A27', accent: '#B54224' },
  { id: 'minimal', name: '极简风格', desc: '纯净白灰高对比，零噪点', bg: '#FFFFFF', card: '#F6F7F9', ink: '#121417', accent: '#1F2937' },
  { id: 'eyecare', name: '护眼风格', desc: '柔和豆沙绿，低蓝光耐看', bg: '#E7F0E4', card: '#DCE8D7', ink: '#223026', accent: '#2B6A4A' },
  { id: 'dark', name: '夜间深色', desc: '低眩光暖炭底，深夜刷题', bg: '#1F1E1B', card: '#2A2925', ink: '#ECEAE3', accent: '#E88B6C' },
];

const ACCENT_OPTIONS: Array<{ id: AccentId; label: string; className: string }> = [
  { id: 'vermilion', label: '朱红', className: 'is-vermilion' },
  { id: 'indigo', label: '靛青', className: 'is-indigo' },
  { id: 'pine', label: '松绿', className: 'is-pine' },
  { id: 'amber', label: '琥珀', className: 'is-amber' },
];

const FONT_SIZE_OPTIONS: Array<{ id: FontSizePref; label: string; px: string }> = [
  { id: 'sm', label: '紧凑', px: '14.5px' },
  { id: 'md', label: '标准', px: '16px' },
  { id: 'lg', label: '大号', px: '18px' },
  { id: 'xl', label: '特大', px: '20px' },
];

const LINE_HEIGHT_OPTIONS: Array<{ id: LineHeightPref; label: string }> = [
  { id: 'compact', label: '紧凑 1.6' },
  { id: 'normal', label: '标准 1.8' },
  { id: 'relaxed', label: '舒展 2.05' },
];

const FONT_STYLE_OPTIONS: Array<{ id: FontStylePref; label: string }> = [
  { id: 'editorial', label: '书卷衬线' },
  { id: 'sans', label: '清爽无衬线' },
];

const PET_OPTIONS: PetKind[] = ['off', 'crab', 'cat', 'dragon', 'whale'];

export function SettingsModal({
  open,
  onClose,
  theme,
  onSetTheme,
  masteredCount,
  onExportProgress,
  onImportProgress,
  onResetProgress,
}: SettingsModalProps) {
  const [tweaks, setTweaks] = useState(loadTweaks);
  const [importMsg, setImportMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const onTweaks = (event: Event) => setTweaks((event as CustomEvent<TweaksState>).detail);
    window.addEventListener(TWEAKS_EVENT, onTweaks);
    return () => window.removeEventListener(TWEAKS_EVENT, onTweaks);
  }, []);

  useEffect(() => {
    if (!open) return;
    setConfirmReset(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const unlockedBadges = getUnlockedPetBadges(masteredCount);
  const effectiveBadge = resolveEffectivePetBadge(tweaks.petBadge, unlockedBadges);
  const updateTweaks = (patch: Partial<TweaksState>) => applyTweaks({ ...tweaks, ...patch });

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="显示与学习偏好设置" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-modal-head">
          <div>
            <h3>显示与学习偏好设置</h3>
            <p className="settings-sub">所有选项即时生效并保存在本机浏览器中（含离线单文件版）</p>
          </div>
          <button type="button" className="tweaks-close-btn" onClick={onClose} aria-label="关闭设置窗口">
            <IconClose size={16} />
          </button>
        </div>

        <div className="settings-modal-body">
          <section className="settings-section">
            <div className="settings-section-title">视觉主题</div>
            <div className="theme-card-grid" role="group" aria-label="选择视觉主题">
              {THEME_CARDS.map((card) => {
                const active = theme === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`theme-preview-card${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => {
                      playSound('check');
                      onSetTheme(card.id);
                    }}
                  >
                    <span
                      className="theme-swatch-preview"
                      style={{ background: card.bg, borderColor: card.card }}
                      aria-hidden="true"
                    >
                      <span className="theme-swatch-bar" style={{ background: card.card }}>
                        <i style={{ background: card.accent }} />
                        <i style={{ background: card.ink, opacity: 0.4 }} />
                      </span>
                      <span className="theme-swatch-lines">
                        <b style={{ background: card.ink }} />
                        <s style={{ background: card.ink, opacity: 0.35 }} />
                      </span>
                    </span>
                    <span className="theme-card-name">{card.name}</span>
                    <span className="theme-card-desc">{card.desc}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="settings-section">
            <div className="settings-section-title">排版与阅读舒适度</div>
            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">正文字体大小</div>
                <div className="settings-row-hint">同步缩放题干、选项、答案与精讲文字</div>
              </div>
              <div className="tweaks-seg" role="group" aria-label="正文字体大小">
                {FONT_SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="tweaks-seg-btn"
                    aria-pressed={tweaks.fontSize === opt.id}
                    onClick={() => {
                      playSound('nav');
                      updateTweaks({ fontSize: opt.id });
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">行距松紧</div>
                <div className="settings-row-hint">长题干与多空大题推荐标准或舒展</div>
              </div>
              <div className="tweaks-seg" role="group" aria-label="行距松紧">
                {LINE_HEIGHT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="tweaks-seg-btn"
                    aria-pressed={tweaks.lineHeight === opt.id}
                    onClick={() => {
                      playSound('nav');
                      updateTweaks({ lineHeight: opt.id });
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">标题字体风格</div>
                <div className="settings-row-hint">书卷衬线更具笔记感，无衬线更极简</div>
              </div>
              <div className="tweaks-seg" role="group" aria-label="标题字体风格">
                {FONT_STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="tweaks-seg-btn"
                    aria-pressed={tweaks.fontStyle === opt.id}
                    onClick={() => {
                      playSound('nav');
                      updateTweaks({ fontStyle: opt.id });
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">主强调色</div>
                <div className="settings-row-hint">用于标签、进度条、高亮交互元素</div>
              </div>
              <div className="tweaks-swatches" role="group" aria-label="主强调色">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`tweaks-swatch ${opt.className}`}
                    title={opt.label}
                    aria-label={`主色：${opt.label}`}
                    aria-pressed={tweaks.accent === opt.id}
                    onClick={() => {
                      playSound('nav');
                      updateTweaks({ accent: opt.id });
                    }}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="settings-section">
            <div className="settings-section-title">动效、微音效与像素桌宠</div>
            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">Web Audio 微音效</div>
                <div className="settings-row-hint">答对递进音阶、连击提示与按键轻响</div>
              </div>
              <div className="tweaks-seg">
                <button
                  type="button"
                  className="tweaks-seg-btn"
                  aria-pressed={tweaks.sound === 'on'}
                  onClick={() => {
                    updateTweaks({ sound: 'on' });
                    playSound('enable', { force: true });
                  }}
                >
                  开启
                </button>
                <button
                  type="button"
                  className="tweaks-seg-btn"
                  aria-pressed={tweaks.sound === 'off'}
                  onClick={() => updateTweaks({ sound: 'off' })}
                >
                  静音
                </button>
              </div>
            </div>

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">过渡动效 & 开屏动画</div>
                <div className="settings-row-hint">减弱动效时自动跳过开屏，更省电流畅</div>
              </div>
              <div className="settings-inline-controls">
                <div className="tweaks-seg">
                  <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.motion === 'on'} onClick={() => updateTweaks({ motion: 'on' })}>动效开</button>
                  <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.motion === 'off'} onClick={() => updateTweaks({ motion: 'off' })}>减弱</button>
                </div>
                <div className="tweaks-seg">
                  <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.bootSplash === 'on'} onClick={() => updateTweaks({ bootSplash: 'on' })}>开屏开</button>
                  <button type="button" className="tweaks-seg-btn" aria-pressed={tweaks.bootSplash === 'off'} onClick={() => updateTweaks({ bootSplash: 'off' })}>跳过</button>
                </div>
              </div>
            </div>

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">像素桌宠</div>
                <div className="settings-row-hint">桌面端栖息卡片顶部，答对与连击实时互动</div>
              </div>
              <div className="tweaks-pets" role="group" aria-label="像素桌宠选择">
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

            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">桌宠成长徽章</div>
                <div className="settings-row-hint">当前已掌握 {masteredCount} 题（15 / 50 / 100 题解锁）</div>
              </div>
              <div className="tweaks-badges">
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
          </section>

          <section className="settings-section">
            <div className="settings-section-title">本地刷题进度备份</div>
            <div className="settings-control-row">
              <div>
                <div className="settings-row-label">导入 / 导出 / 清空进度</div>
                <div className="settings-row-hint">在线网页与离线单文件之间可通过 JSON 无损迁移进度</div>
              </div>
              <div className="settings-inline-controls">
                <button type="button" className="btn-secondary btn-sm" onClick={onExportProgress}>
                  <IconDownload size={13} /> 导出 JSON
                </button>
                <button type="button" className="btn-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
                  <IconUpload size={13} /> 导入恢复
                </button>
                {!confirmReset ? (
                  <button type="button" className="btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>
                    <IconRotate size={13} /> 重置进度
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-danger btn-sm"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      setImportMsg('已清空全部刷题进度');
                    }}
                  >
                    确认清空全部？
                  </button>
                )}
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
                    });
                    e.target.value = '';
                  }}
                />
              </div>
            </div>
            {importMsg && <div className="tweaks-feedback">{importMsg}</div>}
          </section>
        </div>
      </div>
    </div>
  );
}
