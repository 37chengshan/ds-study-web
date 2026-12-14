import { Link, useLocation } from 'react-router-dom';
import { getCourseMeta } from '../../data/courseBank';
import type { CourseId, ThemeMode } from '../../types/quiz';
import { playSound } from '../../utils/sound';
import { KubaiIcon, type KubaiIconName } from '../common/KubaiIcons';

interface TopNavProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  theme: ThemeMode;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  mistakeCount: number;
  masteredCount: number;
  totalCount: number;
}

const THEME_LABELS: Record<ThemeMode, string> = {
  light: '纸感',
  minimal: '极简',
  eyecare: '护眼',
  dark: '深色',
};

export function TopNav({
  course,
  onChangeCourse,
  theme,
  onOpenSettings,
  onOpenSearch,
  mistakeCount,
  masteredCount,
  totalCount,
}: TopNavProps) {
  const { pathname } = useLocation();
  const meta = getCourseMeta(course);

  const navItems: ReadonlyArray<{ to: string; label: string; shortLabel: string; icon: KubaiIconName }> = [
    { to: '/', label: '总览', shortLabel: '总览', icon: 'home' },
    { to: '/quiz', label: meta.quizNavLabel, shortLabel: meta.quizNavShort, icon: 'layers' },
    { to: '/guides', label: meta.guidesNavLabel, shortLabel: meta.guidesNavShort, icon: 'book-open' },
    { to: '/mistakes', label: '错题本', shortLabel: '错题', icon: 'bookmark' },
    { to: '/mock', label: '模拟考', shortLabel: '模拟', icon: 'alarm-clock' },
  ];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-cluster">
          <Link to="/" className="brand-link" onClick={() => playSound('nav')}>
            <span className="brand-mark">
              <KubaiIcon name={course === 'engr3200' ? 'code' : 'git-branch'} size={18} tone="accent" />
            </span>
            <span className="brand-copy">
              <span className="brand-name">{meta.shortName}</span>
              <span className="brand-sub mono-num">{meta.codeLabel}</span>
            </span>
          </Link>

          <div className="course-switcher" role="group" aria-label="切换课程">
            <button
              type="button"
              className={`course-switch-btn${course === 'ds' ? ' is-active' : ''}`}
              aria-pressed={course === 'ds'}
              onClick={() => {
                if (course !== 'ds') {
                  playSound('nav');
                  onChangeCourse('ds');
                }
              }}
            >
              DS
            </button>
            <button
              type="button"
              className={`course-switch-btn${course === 'engr3200' ? ' is-active' : ''}`}
              aria-pressed={course === 'engr3200'}
              onClick={() => {
                if (course !== 'engr3200') {
                  playSound('nav');
                  onChangeCourse('engr3200');
                }
              }}
            >
              ENGR
            </button>
          </div>
        </div>

        <nav className="topbar-nav" aria-label="主导航">
          {navItems.map((item) => {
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
          <span className="topbar-progress mono-num" title="当前课程已掌握题目进度">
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
            title="跨课程全局检索（⌘K / Ctrl+K）"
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
