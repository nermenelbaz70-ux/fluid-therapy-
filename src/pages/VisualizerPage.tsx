import { useState } from 'react';
import { Layers, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { DISTRIBUTION_FLUIDS } from '../data/ivFluidsData';
import { Language } from '../types/clinical';

interface VisualizerPageProps {
  lang: Language;
}

export function VisualizerPage({ lang }: VisualizerPageProps) {
  const [selectedId, setSelectedId] = useState<string>(DISTRIBUTION_FLUIDS[0].id);
  const [compareId, setCompareId] = useState<string>('ns');
  const [volumeLiters, setVolumeLiters] = useState<number>(1);

  const fluid = DISTRIBUTION_FLUIDS.find((f) => f.id === selectedId) ?? DISTRIBUTION_FLUIDS[0];
  const compareFluid = DISTRIBUTION_FLUIDS.find((f) => f.id === compareId) ?? DISTRIBUTION_FLUIDS[1];

  const totalMl = Math.round(volumeLiters * 1000);
  const icfMl = Math.round(fluid.icfMl * volumeLiters);
  const isfMl = Math.round(fluid.interstitialMl * volumeLiters);
  const ivsMl = Math.round(fluid.intravascularMl * volumeLiters);

  const icfPct = Math.round((fluid.icfMl / 1000) * 1000) / 10;
  const isfPct = Math.round((fluid.interstitialMl / 1000) * 1000) / 10;
  const ivsPct = Math.round((fluid.intravascularMl / 1000) * 1000) / 10;

  const volumePresets = [
    { val: 0.5, label: '500 mL' },
    { val: 1, label: '1000 mL (1 L)' },
    { val: 2, label: '2000 mL (2 L)' },
  ];

  const renderStackedBar = (
    icf: number,
    isf: number,
    ivs: number,
    heightClass = 'h-14'
  ) => {
    const icfP = (icf / 1000) * 100;
    const isfP = (isf / 1000) * 100;
    const ivsP = (ivs / 1000) * 100;

    return (
      <div
        className={`w-full ${heightClass} rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 overflow-hidden flex`}
        role="img"
        aria-label={`ICF ${icfP}%, Interstitial ${isfP}%, Intravascular ${ivsP}%`}
      >
        {icfP > 0 && (
          <motion.div
            layout
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: `${icfP}%` }}
            className="h-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white text-xs font-mono font-semibold tabular-nums overflow-hidden px-1"
            title={`ICF: ${icfP}%`}
          >
            {icfP >= 12 && `${icfP}%`}
          </motion.div>
        )}
        {isfP > 0 && (
          <motion.div
            layout
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: `${isfP}%` }}
            className="h-full bg-sky-600 dark:bg-sky-500 flex items-center justify-center text-white text-xs font-mono font-semibold tabular-nums overflow-hidden px-1"
            title={`Interstitial: ${isfP}%`}
          >
            {isfP >= 12 && `${isfP}%`}
          </motion.div>
        )}
        {ivsP > 0 && (
          <motion.div
            layout
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: `${ivsP}%` }}
            className="h-full bg-teal-600 dark:bg-teal-500 flex items-center justify-center text-white text-xs font-mono font-semibold tabular-nums overflow-hidden px-1"
            title={`Intravascular: ${ivsP}%`}
          >
            {ivsP >= 8 && `${ivsP}%`}
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {lang === 'ar' ? 'محاكي توزع السوائل في أحياز الجسم' : 'Fluid Distribution Visualizer'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          {lang === 'ar'
            ? 'اختر محلولاً وريدياً لمشاهدة كيفية توزع 1 لتر (1000 مل) بين السائل داخل الخلايا، الحيز الخلالي، والحيز الوعائي.'
            : 'Select any IV fluid to visualize how 1 L (1000 mL) partitions across Intracellular (ICF), Interstitial (ISF), and Intravascular (IVS) compartments.'}
        </p>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top Zone (Interactive Stage - 7/12) */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          {/* Fluid Selector Buttons */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
              {lang === 'ar' ? '1. اختر السائل الوريدي' : '1. Choose IV Fluid'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DISTRIBUTION_FLUIDS.map((item) => {
                const active = item.id === fluid.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 hover:border-teal-600/50'
                    }`}
                  >
                    {item.name[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Volume Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'حجم التسريب المحاكى:' : 'Infused Volume:'}
            </span>
            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-1">
              {volumePresets.map((v) => (
                <button
                  key={v.val}
                  type="button"
                  onClick={() => setVolumeLiters(v.val)}
                  className={`rounded-md px-3 py-1 text-xs font-mono font-semibold tabular-nums whitespace-nowrap transition-colors ${
                    volumeLiters === v.val
                      ? 'bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Stacked Bar */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {fluid.name[lang]}
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? `الإجمالي: ${totalMl} مل` : `Total: ${totalMl} mL`}
              </span>
            </div>

            {renderStackedBar(fluid.icfMl, fluid.interstitialMl, fluid.intravascularMl, 'h-16')}

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-indigo-600 dark:bg-indigo-500 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'داخل الخلايا (ICF)' : 'Intracellular (ICF)'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-sky-600 dark:bg-sky-500 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'خلالي (Interstitial)' : 'Interstitial (ISF)'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-teal-600 dark:bg-teal-500 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'داخل الأوعية (Intravascular)' : 'Intravascular (IVS)'}</span>
              </div>
            </div>
          </div>

          {/* 3 Compartment Exact Numerical Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/30 p-4 space-y-1">
              <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                {lang === 'ar' ? 'داخل الخلايا (ICF)' : 'Intracellular (ICF)'}
              </div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {icfMl} <span className="text-xs font-normal text-slate-500">mL</span>
              </div>
              <div className="font-mono text-xs tabular-nums text-indigo-700 dark:text-indigo-400">
                {icfPct}%
              </div>
            </div>

            <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/30 p-4 space-y-1">
              <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                {lang === 'ar' ? 'الحيز الخلالي (ISF)' : 'Interstitial (ISF)'}
              </div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {isfMl} <span className="text-xs font-normal text-slate-500">mL</span>
              </div>
              <div className="font-mono text-xs tabular-nums text-sky-700 dark:text-sky-400">
                {isfPct}%
              </div>
            </div>

            <div className="rounded-xl border border-teal-200 dark:border-teal-900/60 bg-teal-50/50 dark:bg-teal-950/30 p-4 space-y-1">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                {lang === 'ar' ? 'داخل الأوعية (IVS)' : 'Intravascular (IVS)'}
              </div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {ivsMl} <span className="text-xs font-normal text-slate-500">mL</span>
              </div>
              <div className="font-mono text-xs tabular-nums text-teal-700 dark:text-teal-400">
                {ivsPct}%
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Bar */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="compare-select"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {lang === 'ar' ? 'مقارنة سريعة (لكل 1 لتر) مع:' : 'Compare (per 1 L) against:'}
              </label>
              <select
                id="compare-select"
                value={compareId}
                onChange={(e) => setCompareId(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                {DISTRIBUTION_FLUIDS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            {renderStackedBar(
              compareFluid.icfMl,
              compareFluid.interstitialMl,
              compareFluid.intravascularMl,
              'h-9'
            )}
            <div className="flex flex-wrap items-center justify-between text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              <span>{compareFluid.name[lang]}</span>
              <span>
                ICF {compareFluid.icfMl} mL · ISF {compareFluid.interstitialMl} mL · IVS{' '}
                {compareFluid.intravascularMl} mL
              </span>
            </div>
          </div>
        </section>

        {/* Right/Bottom Zone (Concept Deck - 5/12) */}
        <aside className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                {fluid.name[lang]}
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {fluid.category[lang]}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'الأسمولية والخصائص' : 'Osmolarity & Tonicity Profile'}
            </div>
            <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {fluid.osmolarity[lang]}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {lang === 'ar' ? 'الآلية الفيزيولوجية للتوزع' : 'Physiological Mechanism'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {fluid.mechanism[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/30 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800 dark:text-teal-300">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'الخلاصة السريرية' : 'Bedside Clinical Takeaway'}</span>
            </div>
            <p className="text-sm text-teal-950 dark:text-teal-100 leading-relaxed">
              {fluid.clinicalTakeaway[lang]}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
