import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { DifficultyBadge, SettingBadge } from '../components/ClinicalBadges';
import { CLINICAL_CASES, UI_TEXT } from '../data/ivFluidsData';
import {
  CaseDifficulty,
  ClinicalSetting,
  FluidCategory,
  Language,
  UserProgress,
} from '../types/clinical';

interface LibraryPageProps {
  lang: Language;
  progress: UserProgress;
  onSelectCase: (caseId: string) => void;
}

export function LibraryPage({ lang, progress, onSelectCase }: LibraryPageProps) {
  const [fluidFilter, setFluidFilter] = useState<'all' | FluidCategory>('all');
  const [settingFilter, setSettingFilter] = useState<'all' | ClinicalSetting>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | CaseDifficulty>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLINICAL_CASES.filter((c) => {
      if (fluidFilter !== 'all' && c.fluidCategory !== fluidFilter) return false;
      if (settingFilter !== 'all' && c.setting !== settingFilter) return false;
      if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
      if (q) {
        const hay = `${c.title[lang]} ${c.subtitle[lang]} ${c.fluidTag[lang]} ${c.scene.presentation[lang]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [fluidFilter, settingFilter, difficultyFilter, searchQuery, lang]);

  const fluidOptions: { id: 'all' | FluidCategory; label: string }[] = [
    { id: 'all', label: UI_TEXT.categories.all[lang] },
    { id: 'crystalloids', label: UI_TEXT.categories.crystalloids[lang] },
    { id: 'colloids', label: UI_TEXT.categories.colloids[lang] },
    { id: 'blood', label: UI_TEXT.categories.blood[lang] },
    { id: 'maintenance', label: UI_TEXT.categories.maintenance[lang] },
  ];

  const settingOptions: { id: 'all' | ClinicalSetting; label: string }[] = [
    { id: 'all', label: UI_TEXT.settings.all[lang] },
    { id: 'ER', label: UI_TEXT.settings.ER[lang] },
    { id: 'ICU', label: UI_TEXT.settings.ICU[lang] },
  ];

  const difficultyOptions: { id: 'all' | CaseDifficulty; label: string }[] = [
    { id: 'all', label: UI_TEXT.difficulties.all[lang] },
    { id: 'Easy', label: UI_TEXT.difficulties.Easy[lang] },
    { id: 'Medium', label: UI_TEXT.difficulties.Medium[lang] },
    { id: 'Hard', label: UI_TEXT.difficulties.Hard[lang] },
  ];

  const resetFilters = () => {
    setFluidFilter('all');
    setSettingFilter('all');
    setDifficultyFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {lang === 'ar' ? 'مكتبة الحالات السريرية' : 'ER & ICU Cases Library'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {lang === 'ar'
              ? 'اختر حالة لتطبيق اختيار السائل الوريدي، الجرعات، والمراقبة السريرية.'
              : 'Filter by fluid class, clinical setting, or difficulty to practice bedside fluid decisions.'}
          </p>
        </div>

        <div className="font-mono text-xs sm:text-sm tabular-nums text-slate-500 dark:text-slate-400">
          {filteredCases.length} / {CLINICAL_CASES.length}{' '}
          {lang === 'ar' ? 'حالة' : 'cases'}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Fluid Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={lang === 'ar' ? 'تصفية حسب السائل' : 'Filter by fluid type'}>
            {fluidOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFluidFilter(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  fluidFilter === opt.id
                    ? 'bg-teal-700 text-white dark:bg-teal-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'بحث في الحالات...' : 'Search cases or fluids...'}
              aria-label={lang === 'ar' ? 'بحث في الحالات' : 'Search cases'}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 ps-9 pe-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Setting & Difficulty Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5" role="group" aria-label={lang === 'ar' ? 'القسم' : 'Setting filter'}>
              {settingOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSettingFilter(opt.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    settingFilter === opt.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" aria-hidden="true" />

            <div className="flex items-center gap-1.5" role="group" aria-label={lang === 'ar' ? 'الصعوبة' : 'Difficulty filter'}>
              {difficultyOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDifficultyFilter(opt.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    difficultyFilter === opt.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {(fluidFilter !== 'all' || settingFilter !== 'all' || difficultyFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
            >
              {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
            </button>
          )}
        </div>
      </div>

      {/* Cases Grid */}
      {filteredCases.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
            {lang === 'ar' ? 'لا توجد حالات مطابقة لخيارات التصفية.' : 'No clinical cases match your current filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg bg-teal-700 hover:bg-teal-800 px-4 py-2 text-xs font-semibold text-white"
          >
            {lang === 'ar' ? 'عرض جميع الحالات' : 'Show all 17 cases'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCases.map((c) => {
            const caseProg = progress.cases[c.id];
            const isCompleted = Boolean(caseProg?.completed);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCase(c.id)}
                className="group text-start flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-teal-600/60 dark:hover:border-teal-500/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <div className="space-y-3 w-full">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'ar' ? `حالة ${c.number}` : `Case ${String(c.number).padStart(2, '0')}`}
                      <span className="mx-1.5 text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-teal-700 dark:text-teal-400">{c.fluidTag[lang]}</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      <SettingBadge
                        setting={c.setting}
                        customLabel={c.settingLabel?.[lang]}
                        lang={lang}
                      />
                      <DifficultyBadge difficulty={c.difficulty} lang={lang} />
                    </div>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors leading-snug">
                    {c.title[lang]}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {c.subtitle[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 w-full flex items-center justify-between gap-2">
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {UI_TEXT.statusLabels.completed[lang]} ·{' '}
                        <span className="font-mono tabular-nums">{caseProg.score}/2</span>
                      </span>
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {UI_TEXT.statusLabels.pending[lang]}
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
                    <span>{lang === 'ar' ? 'ابدأ' : 'Open'}</span>
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
