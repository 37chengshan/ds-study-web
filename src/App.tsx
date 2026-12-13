import { useCallback, useEffect, useMemo, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BootSplash } from './components/layout/BootSplash';
import { SearchModal } from './components/layout/SearchModal';
import { SettingsModal } from './components/layout/SettingsModal';
import { TopNav } from './components/layout/TopNav';
import { TweaksPanel } from './components/layout/TweaksPanel';
import { PixelPetStage } from './components/pets/PixelPetStage';
import { ALL_QUESTIONS } from './data/questions';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { MistakeBookPage } from './pages/MistakeBookPage';
import { MockExamPage } from './pages/MockExamPage';
import { PracticePage } from './pages/PracticePage';
import { QuizHubPage } from './pages/QuizHubPage';
import { StudyStoreProvider, useStudyStore } from './store/StudyStoreContext';
import type { ActivePetKind } from './pets/sprites';
import { resolveOpeningPet, shouldShowBootSplash } from './utils/bootSplash';
import { loadTweaks } from './utils/tweaks';

function AppContent() {
  const location = useLocation();
  const {
    state,
    setTheme,
    resetAllProgress,
    exportProgressJson,
    importProgressJson,
  } = useStudyStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const initialTweaks = useMemo(() => loadTweaks(), []);
  const [showSplash, setShowSplash] = useState(
    () => initialTweaks.bootSplash !== 'off' && shouldShowBootSplash(),
  );
  const [petSuspended, setPetSuspended] = useState(showSplash);
  const openingPet: ActivePetKind = useMemo(() => resolveOpeningPet(initialTweaks.pet), [initialTweaks.pet]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const { masteredCount, mistakeCount } = useMemo(() => {
    let mastered = 0;
    let mistakes = 0;
    for (const q of ALL_QUESTIONS) {
      const rec = state.records[q.id];
      if (rec?.status === 'mastered') mastered++;
      if (rec?.inMistakeBook) mistakes++;
    }
    return { masteredCount: mastered, mistakeCount: mistakes };
  }, [state.records]);

  const handleSplashLanded = useCallback(() => {
    setPetSuspended(false);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    setPetSuspended(false);
  }, []);

  return (
    <div className="app-shell">
      <TopNav
        theme={state.theme}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        mistakeCount={mistakeCount}
        masteredCount={masteredCount}
        totalCount={ALL_QUESTIONS.length}
      />

      <main className="route-stage-viewport">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz" element={<QuizHubPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/mistakes" element={<MistakeBookPage />} />
          <Route path="/mock" element={<MockExamPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        数据结构两卷合并 · 133 题完整背题站与核心专题详讲 · 支持离线单文件与 GitHub Pages
      </footer>

      <PixelPetStage
        routeKey={location.pathname}
        suspended={petSuspended}
        masteredCount={masteredCount}
      />

      <TweaksPanel
        theme={state.theme}
        onSetTheme={setTheme}
        masteredCount={masteredCount}
        onOpenSettings={() => setSettingsOpen(true)}
        onExportProgress={exportProgressJson}
        onImportProgress={importProgressJson}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        questions={ALL_QUESTIONS}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={state.theme}
        onSetTheme={setTheme}
        masteredCount={masteredCount}
        onExportProgress={exportProgressJson}
        onImportProgress={importProgressJson}
        onResetProgress={resetAllProgress}
      />

      {showSplash && (
        <BootSplash
          openingPet={openingPet}
          onExiting={() => undefined}
          onLanded={handleSplashLanded}
          onComplete={handleSplashComplete}
        />
      )}
    </div>
  );
}

export function App() {
  return (
    <StudyStoreProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </StudyStoreProvider>
  );
}
export default App;
