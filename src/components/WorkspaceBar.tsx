import { Globe, Moon, Sun } from 'lucide-react';
import { Language, ThemeMode } from '../types/clinical';

interface WorkspaceBarProps {
  completedCount: number;
  totalCases: number;
  completionPct: number;
  lang: Language;
  theme: ThemeMode;
  onToggleLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function WorkspaceBar({
  completedCount,
  totalCases,
  completionPct,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: WorkspaceBarProps) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-2.5">
        {/* Progress bar */}
        <div className="flex items-center gap-3 min-w-[200px] flex-1 max-w-md">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
            {lang === 'ar' ? 'التقدم السريري' : 'Lab Progress'}
          </span>
          <div
            className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
            role="progressbar"
            aria-valuenow={completionPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={lang === 'ar' ? 'نسبة إتمام الحالات' : 'Case completion progress'}
          >
            <div
              className="h-full bg-teal-700 dark:bg-teal-500 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
            {completedCount}/{totalCases} ({completionPct}%)
          </span>
        </div>

        {/* Utility controls: Language EN/AR + Light/Dark */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
            role="group"
            aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Language selection'}
          >
            <Globe className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400 mx-1.5 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                lang === 'en'
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                lang === 'ar'
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              العربية
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'نهاري' : 'Light'}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-700 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'ليلي' : 'Dark'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
