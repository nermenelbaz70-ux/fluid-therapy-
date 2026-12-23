import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Layers,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { BADGES, HERO_IMAGE_PATH, UI_TEXT } from '../data/ivFluidsData';
import { Language, PageView, UserProgress } from '../types/clinical';
import { getProgressSummary, isBadgeEarned } from '../utils/storage';

interface HomePageProps {
  lang: Language;
  progress: UserProgress;
  onNavigate: (page: PageView) => void;
  onStartCases: () => void;
  onResetProgress: () => void;
}

export function HomePage({
  lang,
  progress,
  onNavigate,
  onStartCases,
  onResetProgress,
}: HomePageProps) {
  const [imgError, setImgError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const summary = getProgressSummary(progress);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const modules: {
    id: PageView;
    title: string;
    desc: string;
    icon: typeof Droplets;
    actionLabel: string;
  }[] = [
    {
      id: 'library',
      title: lang === 'ar' ? 'مكتبة الحالات السريرية (17 حالة)' : 'Clinical Cases Library (17 Cases)',
      desc:
        lang === 'ar'
          ? 'سيناريوهات طوارئ وعناية مركزة تفاعلية لكل نوع من السوائل ومشتقات الدم.'
          : 'Step-by-step ER and ICU scenarios covering every crystalloid, colloid, and blood product.',
      icon: Droplets,
      actionLabel: lang === 'ar' ? 'تصفح الحالات' : 'Browse Cases',
    },
    {
      id: 'reference',
      title: lang === 'ar' ? 'المرجع السريع وجداول المقارنة' : 'Quick Reference Tables',
      desc:
        lang === 'ar'
          ? 'مقارنة شاملة للبلورانيات والغروانيات ومشتقات الدم وتراكيبها لكل لتر.'
          : 'Compare osmolarity, electrolytes per liter, oncotic profile, and cautions at a glance.',
      icon: BookOpen,
      actionLabel: lang === 'ar' ? 'فتح المرجع' : 'Open Reference',
    },
    {
      id: 'visualizer',
      title: lang === 'ar' ? 'محاكي توزع السوائل (1 لتر)' : 'Distribution Visualizer (1 L)',
      desc:
        lang === 'ar'
          ? 'شاهد كيف يتوزع 1 لتر من كل سائل بين داخل الخلايا والخلال وداخل الأوعية.'
          : 'Animate how 1 L of D5W, NS, RL, Albumin 5%, HES, or pRBC distributes across ICF, ISF, and IVS.',
      icon: Layers,
      actionLabel: lang === 'ar' ? 'تشغيل المحاكي' : 'Launch Visualizer',
    },
    {
      id: 'calculator',
      title: lang === 'ar' ? 'حاسبة السوائل الصائنة والحمى' : 'Maintenance Fluid Calculator',
      desc:
        lang === 'ar'
          ? 'احسب الحاجة اليومية والضياع غير المحسوس وتعديل الحرارة فوق 37.2°م.'
          : 'Compute 30 mL/kg/day baseline, 8–12 mL/kg insensible loss, and +10%/°C fever adjustment.',
      icon: Calculator,
      actionLabel: lang === 'ar' ? 'حساب الجرعة' : 'Open Calculator',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 lg:p-10">
          <div className="space-y-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-teal-700 dark:text-teal-400">
              {UI_TEXT.hero.kicker[lang]}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-slate-900 dark:text-slate-50 max-w-2xl">
              {UI_TEXT.hero.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {UI_TEXT.hero.subtitle[lang]}
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartCases}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              <span>{UI_TEXT.hero.primaryCta[lang]}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('reference')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <span>{UI_TEXT.hero.secondaryCta[lang]}</span>
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[240px]">
          {!imgError ? (
            <img
              src={HERO_IMAGE_PATH}
              alt={UI_TEXT.hero.imageAlt[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full lg:h-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 p-8 text-center text-slate-200">
              <Droplets className="h-12 w-12 text-teal-400 mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold">{UI_TEXT.brandTitle[lang]}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
          />
          <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs text-slate-100/95">
            <span className="font-mono tabular-nums bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
              {lang === 'ar' ? '17 حالة طوارئ وعناية · 10 أسئلة تقييم' : '17 ER/ICU Cases · 10-Q Final Quiz'}
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column Progress KPI Strip */}
      <section aria-label={lang === 'ar' ? 'ملخص التقدم' : 'Progress Summary'}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {UI_TEXT.progress.casesCompleted[lang]}
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {summary.completedCount}{' '}
              <span className="text-base font-medium text-slate-400 dark:text-slate-500">
                / {summary.totalCases}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {UI_TEXT.progress.accuracyScore[lang]}
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
              {summary.accuracyPct !== null ? `${summary.accuracyPct}%` : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {UI_TEXT.progress.quizBest[lang]}
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-sky-700 dark:text-sky-400">
              {progress.quizBestScore !== null ? (
                <>
                  {progress.quizBestScore}
                  <span className="text-base font-medium text-slate-400 dark:text-slate-500">/10</span>
                </>
              ) : (
                <span className="text-base font-sans font-medium text-slate-400 dark:text-slate-500">
                  {UI_TEXT.progress.notAttempted[lang]}
                </span>
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {UI_TEXT.progress.badgesEarned[lang]}
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {summary.earnedBadges.length}{' '}
              <span className="text-base font-medium text-slate-400 dark:text-slate-500">
                / {summary.totalBadges}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Clinical Lab Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {lang === 'ar' ? 'أدوات المختبر السريري' : 'Clinical Training Modules'}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center gap-2 rounded-lg border border-teal-700/30 dark:border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 px-3.5 py-2 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-100/80 dark:hover:bg-teal-950/70 transition-colors"
          >
            <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'ابدأ الاختبار النهائي (10 أسئلة)' : 'Take 10-Question Final Quiz'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 transition-colors hover:border-teal-600/40 dark:hover:border-teal-500/40"
              >
                <div className="space-y-2.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-400 border border-teal-200/70 dark:border-teal-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-300 transition-colors"
                  >
                    <span>{mod.actionLabel}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Competency Badges & Progress Management */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <Award className="h-5 w-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'أوسمة الكفاءة السريرية' : 'Competency Badges'}</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {lang === 'ar'
                ? 'تُحفظ إنجازاتك تلقائياً في المتصفح دون الحاجة لتسجيل الدخول.'
                : 'Your completed cases, scores, and unlocked badges are saved automatically in localStorage.'}
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_TEXT.progress.resetProgress[lang]}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-600 hover:bg-red-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                {UI_TEXT.progress.resetConfirm[lang]}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {UI_TEXT.progress.cancel[lang]}
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BADGES.map((badge) => {
            const earned = isBadgeEarned(badge, progress);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 transition-colors ${
                  earned
                    ? 'border-teal-600/40 bg-teal-50/50 dark:border-teal-500/40 dark:bg-teal-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {earned ? (
                      <CheckCircle2 className="h-4 w-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-4 w-4 text-slate-400 dark:text-slate-500 shrink-0" aria-hidden="true" />
                    )}
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {badge.title[lang]}
                    </h3>
                  </div>
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      earned
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {earned ? (lang === 'ar' ? 'مكتسب' : 'Unlocked') : lang === 'ar' ? 'مقفل' : 'Locked'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {badge.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
