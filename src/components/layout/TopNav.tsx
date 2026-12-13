import { Link, useLocation } from 'react-router-dom';
import type { ThemeMode } from '../../types/quiz';
import { playSound } from '../../utils/sound';
import { KubaiIcon, type KubaiIconName } from '../common/KubaiIcons';

interface TopNavProps {
  theme: ThemeMode;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  mistakeCount: number;
  masteredCount: number;
  totalCount: number;
}

const NAV_ITEMS: ReadonlyArray<{ to: string; label: string; shortLabel: string; icon: KubaiIconName }> = [
  { to: '/', label: '总览', shortLabel: '总览', icon: 'home' },
  { to: '/quiz', label: '133 题背题', shortLabel: '背题', icon: 'layers' },
  { to: '/guides', label: '专题精讲', shortLabel: '精讲', icon: 'book-open' },
  { to: '/mistakes', label: '错题本', shortLabel: '错题', icon: 'bookmark' },
  { to: '/mock', label: '模拟考', shortLabel: '模拟', icon: 'alarm-clock' },
];

const THEME_LABELS: Record<ThemeMode, string> = {
  light: '纸感',
  minimal: '极简',
  eyecare: '护眼',
  dark: '深色',
};

export function TopNav({
  theme,
  onOpenSettings,
  onOpenSearch,
  mistakeCount,
  masteredCount,
  totalCount,
}: TopNavProps) {
  const { pathname } = useLocation();

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand-link" onClick={() => playSound('nav')}>
          <span className="brand-mark">
            <KubaiIcon name="git-branch" size={18} tone="accent" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">数据结构</span>
            <span className="brand-sub mono-num">DS · {totalCount}Q</span>
          </span>
        </Link>

        <nav className="topbar-nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active =
              item.to === '/'
                ? pathname === '/'
                : item.to === '/quiz'
                  ? pathname.startsWith('/quiz') || pathname.startsWith('/practice')
                  : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link${active ? ' is-active' : ''}`}
                onClick={() => playSound('nav')}
              >
                <KubaiIcon name={item.icon} size={15} tone={active ? 'accent' : 'ink'} />
                <span className="nav-label-full">{item.label}</span>
                <span className="nav-label-short">{item.shortLabel}</span>
                {item.to === '/mistakes' && mistakeCount > 0 && (
                  <span className="nav-badge mono-num">{mistakeCount}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <span className="topbar-progress mono-num" title="已掌握题目进度">
            {masteredCount}/{totalCount}
          </span>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => {
              playSound('nav');
              onOpenSearch();
            }}
            aria-label="全局检索题目（⌘K）"
            title="全局检索（⌘K / Ctrl+K）"
          >
            <KubaiIcon name="search" size={14} tone="ink" />
            <span className="kbd-hint mono-num">⌘K</span>
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => {
              playSound('nav');
              onOpenSettings();
            }}
            aria-label="打开主题与字体设置窗口"
            title="打开偏好设置窗口（主题 / 字体大小 / 桌宠 / 音效）"
          >
            <KubaiIcon name="sliders" size={14} tone="accent" />
            <span className="theme-pill-label">设置 · {THEME_LABELS[theme]}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
