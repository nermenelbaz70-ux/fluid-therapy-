import { useState } from 'react';
import {
  BLOOD_PRODUCT_TABLE,
  COLLOID_TABLE,
  CRYSTALLOID_TABLE,
  CRYSTALLOID_VS_COLLOID,
} from '../data/ivFluidsData';
import { Language } from '../types/clinical';

interface ReferencePageProps {
  lang: Language;
}

type ReferenceTab = 'crystalloids' | 'colloids' | 'blood';

export function ReferencePage({ lang }: ReferencePageProps) {
  const [activeTab, setActiveTab] = useState<ReferenceTab>('crystalloids');

  const tabs: { id: ReferenceTab; label: string }[] = [
    { id: 'crystalloids', label: lang === 'ar' ? 'البلورانيات (Crystalloids)' : 'Crystalloids' },
    { id: 'colloids', label: lang === 'ar' ? 'الغروانيات (Colloids)' : 'Colloids' },
    { id: 'blood', label: lang === 'ar' ? 'مشتقات الدم (Blood Products)' : 'Blood Products' },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {lang === 'ar' ? 'المرجع السريري السريع للسوائل الوريدية' : 'IV Fluids Quick Reference'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          {lang === 'ar'
            ? 'مقارنة التراكيب لكل لتر، التوزع في الأحياز، الضغط الغرواني، وأهم الاحتياطات في الطوارئ والعناية المركزة.'
            : 'Per-liter electrolyte composition, compartment distribution, oncotic mechanics, and bedside ER/ICU cautions.'}
        </p>
      </div>

      {/* Crystalloids vs Colloids Core Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-teal-800 dark:text-teal-300">
            {CRYSTALLOID_VS_COLLOID.crystalloids.title[lang]}
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
            {CRYSTALLOID_VS_COLLOID.crystalloids.points[lang].map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-sky-800 dark:text-sky-300">
            {CRYSTALLOID_VS_COLLOID.colloids.title[lang]}
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
            {CRYSTALLOID_VS_COLLOID.colloids.points[lang].map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Segmented Tab Switcher */}
      <div className="space-y-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1"
          role="tablist"
          aria-label={lang === 'ar' ? 'فئات السوائل' : 'Fluid categories'}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Crystalloids Table */}
        {activeTab === 'crystalloids' && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{lang === 'ar' ? 'المحلول (لكل 1 لتر)' : 'Fluid (per 1 L)'}</th>
                    <th className="py-3.5 px-3 text-start whitespace-nowrap">{lang === 'ar' ? 'الغلوكوز / الطاقة' : 'Glucose / kcal'}</th>
                    <th className="py-3.5 px-3 text-end whitespace-nowrap">Na⁺</th>
                    <th className="py-3.5 px-3 text-end whitespace-nowrap">Cl⁻</th>
                    <th className="py-3.5 px-3 text-end whitespace-nowrap">K⁺</th>
                    <th className="py-3.5 px-3 text-end whitespace-nowrap">Ca²⁺</th>
                    <th className="py-3.5 px-3 text-end whitespace-nowrap">{lang === 'ar' ? 'لاكتات' : 'Lactate'}</th>
                    <th className="py-3.5 px-3 text-start whitespace-nowrap">{lang === 'ar' ? 'الأسمولية' : 'Osmolarity'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'التوزع والملاحظات السريرية' : 'Distribution & Clinical Notes'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CRYSTALLOID_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 align-top">
                      <td className="py-4 px-4 min-w-[190px]">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {row.name[lang]}
                        </div>
                        <div className="mt-1 text-xs text-teal-700 dark:text-teal-400">
                          {row.tonicity[lang]}
                        </div>
                      </td>
                      <td className="py-4 px-3 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        <div>{row.glucoseG}</div>
                        <div className="text-slate-500 dark:text-slate-400">{row.kcal}</div>
                      </td>
                      <td className="py-4 px-3 text-end font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.na}
                      </td>
                      <td className="py-4 px-3 text-end font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.cl}
                      </td>
                      <td className="py-4 px-3 text-end font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.k}
                      </td>
                      <td className="py-4 px-3 text-end font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.ca}
                      </td>
                      <td className="py-4 px-3 text-end font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {row.lactate}
                      </td>
                      <td className="py-4 px-3 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {row.osmolarity}
                      </td>
                      <td className="py-4 px-4 min-w-[260px] space-y-1">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {row.distribution[lang]}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {row.clinicalNotes[lang]}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'ar'
                ? 'جميع تراكيز الشوارد بوحدة mEq/L لكل 1 لتر من المحلول.'
                : 'Electrolyte concentrations are shown in mEq/L per 1 L bag.'}
            </div>
          </div>
        )}

        {/* Tab 2: Colloids Table */}
        {activeTab === 'colloids' && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{lang === 'ar' ? 'الغرواني' : 'Colloid'}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{lang === 'ar' ? 'الخاصية الأونكوتية' : 'Oncotic Profile'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'التركيب' : 'Composition'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'الاستطبابات' : 'Indications'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'الاحتياطات والمخاطر' : 'Cautions & Adverse Effects'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {COLLOID_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 align-top">
                      <td className="py-4 px-4 font-semibold text-slate-900 dark:text-slate-100 min-w-[170px]">
                        {row.name[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs font-medium text-sky-700 dark:text-sky-400 min-w-[180px]">
                        {row.oncoticProfile[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-700 dark:text-slate-300 min-w-[180px]">
                        {row.composition[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-w-[210px]">
                        {row.indications[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs text-rose-700 dark:text-rose-400 leading-relaxed min-w-[230px]">
                        {row.cautions[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Blood Products Table */}
        {activeTab === 'blood' && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{lang === 'ar' ? 'المشتق الدموي' : 'Blood Product'}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{lang === 'ar' ? 'حجم الوحدة' : 'Unit Volume'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'المحتوى الأساسي' : 'Primary Contents'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'الاستطبابات الرئيسية' : 'Key Indications'}</th>
                    <th className="py-3.5 px-4 text-start">{lang === 'ar' ? 'الاحتياطات الحرجة' : 'Critical Precautions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {BLOOD_PRODUCT_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 align-top">
                      <td className="py-4 px-4 font-semibold text-slate-900 dark:text-slate-100 min-w-[170px]">
                        {row.name[lang]}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {row.volumePerUnit}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-w-[200px]">
                        {row.primaryContents[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-w-[210px]">
                        {row.indications[lang]}
                      </td>
                      <td className="py-4 px-4 text-xs text-rose-700 dark:text-rose-400 leading-relaxed min-w-[230px]">
                        {row.keyPrecautions[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
