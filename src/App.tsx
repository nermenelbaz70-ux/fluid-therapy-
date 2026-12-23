/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { WorkspaceBar } from './components/WorkspaceBar';
import { CLINICAL_CASES, UI_TEXT } from './data/ivFluidsData';
import { CalculatorPage } from './pages/CalculatorPage';
import { CasePage } from './pages/CasePage';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { QuizPage } from './pages/QuizPage';
import { ReferencePage } from './pages/ReferencePage';
import { VisualizerPage } from './pages/VisualizerPage';
import { Language, PageView, ThemeMode, UserProgress } from './types/clinical';
import {
  DEFAULT_PROGRESS,
  getProgressSummary,
  loadLanguage,
  loadProgress,
  loadTheme,
  saveLanguage,
  saveProgress,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CLINICAL_CASES[0].id);
  const [calcPreset, setCalcPreset] = useState<{ weightKg: number; tempC: number }>({
    weightKg: 70,
    tempC: 39.2,
  });

  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  // Sync HTML dir/lang for RTL Arabic support
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    saveLanguage(lang);
  }, [lang]);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleNavigate = useCallback((page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartCases = useCallback(() => {
    // Resume first incomplete case or open library/case 1
    const firstIncomplete = CLINICAL_CASES.find((c) => !progress.cases[c.id]?.completed);
    setSelectedCaseId(firstIncomplete ? firstIncomplete.id : CLINICAL_CASES[0].id);
    setCurrentPage('case');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.cases]);

  const handleSelectCase = useCallback((caseId: string) => {
    setSelectedCaseId(caseId);
    setCurrentPage('case');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteCase = useCallback(
    (caseId: string, q1Correct: boolean, q2Correct: boolean) => {
      const score = (q1Correct ? 1 : 0) + (q2Correct ? 1 : 0);
      setProgress((prev) => {
        const next: UserProgress = {
          ...prev,
          cases: {
            ...prev.cases,
            [caseId]: {
              completed: true,
              q1Correct,
              q2Correct,
              score,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const handleNextCase = useCallback(() => {
    const idx = CLINICAL_CASES.findIndex((c) => c.id === selectedCaseId);
    if (idx >= 0 && idx < CLINICAL_CASES.length - 1) {
      setSelectedCaseId(CLINICAL_CASES[idx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('library');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedCaseId]);

  const handleFinishQuiz = useCallback((score: number, answers: Record<string, string>) => {
    setProgress((prev) => {
      const best = prev.quizBestScore !== null ? Math.max(prev.quizBestScore, score) : score;
      const next: UserProgress = {
        ...prev,
        quizBestScore: best,
        quizLastAnswers: answers,
        quizCompletedAt: new Date().toISOString(),
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    saveProgress(DEFAULT_PROGRESS);
  }, []);

  const handleOpenCalculatorPreset = useCallback((weightKg: number, tempC: number) => {
    setCalcPreset({ weightKg, tempC });
    setCurrentPage('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeCase =
    CLINICAL_CASES.find((c) => c.id === selectedCaseId) ?? CLINICAL_CASES[0];

  const summary = getProgressSummary(progress);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onStartCases={handleStartCases}
        lang={lang}
      />

      <WorkspaceBar
        completedCount={summary.completedCount}
        totalCases={summary.totalCases}
        completionPct={summary.completionPct}
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {currentPage === 'home' && (
          <HomePage
            lang={lang}
            progress={progress}
            onNavigate={handleNavigate}
            onStartCases={handleStartCases}
            onResetProgress={handleResetProgress}
          />
        )}

        {currentPage === 'reference' && <ReferencePage lang={lang} />}

        {currentPage === 'library' && (
          <LibraryPage
            lang={lang}
            progress={progress}
            onSelectCase={handleSelectCase}
          />
        )}

        {currentPage === 'case' && (
          <CasePage
            caseData={activeCase}
            lang={lang}
            savedProgress={progress.cases[activeCase.id]}
            onCompleteCase={handleCompleteCase}
            onNextCase={handleNextCase}
            onBackToLibrary={() => handleNavigate('library')}
            onOpenCalculatorPreset={handleOpenCalculatorPreset}
          />
        )}

        {currentPage === 'visualizer' && <VisualizerPage lang={lang} />}

        {currentPage === 'calculator' && (
          <CalculatorPage
            lang={lang}
            initialWeightKg={calcPreset.weightKg}
            initialTempC={calcPreset.tempC}
          />
        )}

        {currentPage === 'quiz' && (
          <QuizPage
            lang={lang}
            bestScore={progress.quizBestScore}
            onFinishQuiz={handleFinishQuiz}
            onBackToCases={() => handleNavigate('library')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p className="text-center sm:text-start font-medium">
            {UI_TEXT.footer.disclaimer[lang]}
          </p>
          <p className="whitespace-nowrap">
            {UI_TEXT.brandTitle[lang]}
          </p>
        </div>
      </footer>
    </div>
  );
}
