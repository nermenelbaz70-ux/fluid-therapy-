import { useEffect, useState } from 'react';
import { Calculator, CheckCircle2, Thermometer, Weight } from 'lucide-react';
import { Language } from '../types/clinical';

interface CalculatorPageProps {
  lang: Language;
  initialWeightKg?: number;
  initialTempC?: number;
}

export function CalculatorPage({
  lang,
  initialWeightKg = 70,
  initialTempC = 39.2,
}: CalculatorPageProps) {
  const [weightKg, setWeightKg] = useState<number>(initialWeightKg);
  const [tempC, setTempC] = useState<number>(initialTempC);

  useEffect(() => {
    setWeightKg(initialWeightKg);
    setTempC(initialTempC);
  }, [initialWeightKg, initialTempC]);

  const safeWeight = Number.isFinite(weightKg) ? Math.min(200, Math.max(20, weightKg)) : 70;
  const safeTemp = Number.isFinite(tempC) ? Math.min(42, Math.max(34, tempC)) : 37.0;

  // Calculations per clinical prompt formulas:
  // Daily requirement = 30 mL/kg/day
  // Insensible loss = 8-12 mL/kg/day
  // Fever adjustment = +10% per 1°C above 37.2°C
  const baselineDailyMl = Math.round(safeWeight * 30);
  const insensibleMinMl = Math.round(safeWeight * 8);
  const insensibleMaxMl = Math.round(safeWeight * 12);
  const tempDelta = Math.max(0, safeTemp - 37.2);
  const feverAdjustmentPct = Math.round(tempDelta * 10 * 10) / 10; // 10% per 1°C
  const feverExtraMl = Math.round(baselineDailyMl * (tempDelta * 0.1));
  const totalDailyMl = baselineDailyMl + feverExtraMl;
  const hourlyRateMl = Math.round((totalDailyMl / 24) * 10) / 10;

  const baselineSharePct = totalDailyMl > 0 ? (baselineDailyMl / totalDailyMl) * 100 : 100;
  const feverSharePct = 100 - baselineSharePct;

  const presets = [
    {
      label: lang === 'ar' ? 'الحالة 16 (70 كغ · 39.2°م)' : 'Case 16 (70 kg · 39.2°C)',
      w: 70,
      t: 39.2,
    },
    {
      label: lang === 'ar' ? 'بالغ سوي الحرارة (70 كغ · 37.0°م)' : 'Normothermic (70 kg · 37.0°C)',
      w: 70,
      t: 37.0,
    },
    {
      label: lang === 'ar' ? 'مريض إنتان (85 كغ · 38.7°م)' : 'Febrile Sepsis (85 kg · 38.7°C)',
      w: 85,
      t: 38.7,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {lang === 'ar' ? 'حاسبة السوائل الصائنة وتعديل الحمى' : 'Maintenance Fluid Calculator'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          {lang === 'ar'
            ? 'احسب الحاجة اليومية القاعدية (30 مل/كغ/يوم)، الضياع غير المحسوس (8–12 مل/كغ/يوم)، والزيادة الناتجة عن الحمى (+10% لكل 1°م فوق 37.2°م).'
            : 'Calculate daily adult maintenance (30 mL/kg/day), insensible losses (8–12 mL/kg/day), and fever adjustment (+10% per 1°C above 37.2°C).'}
        </p>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 me-1">
          {lang === 'ar' ? 'أمثلة سريعة:' : 'Clinical Presets:'}
        </span>
        {presets.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setWeightKg(p.w);
              setTempC(p.t);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              Math.abs(safeWeight - p.w) < 0.1 && Math.abs(safeTemp - p.t) < 0.05
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-teal-600/50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Controls (5/12) */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-7">
          {/* Weight Input */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="weight-input"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"
              >
                <Weight className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{lang === 'ar' ? 'وزن المريض (كغ)' : 'Patient Weight (kg)'}</span>
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="weight-input"
                  type="number"
                  min={20}
                  max={200}
                  step={1}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-20 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-end font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
                <span className="font-mono text-xs text-slate-500">kg</span>
              </div>
            </div>

            <input
              type="range"
              min={30}
              max={150}
              step={1}
              value={safeWeight}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              aria-label={lang === 'ar' ? 'منزلق الوزن بالكيلوغرام' : 'Weight slider in kg'}
              className="clinical-slider w-full bg-slate-200 dark:bg-slate-800"
            />
            <div className="flex justify-between font-mono text-[11px] text-slate-400">
              <span>30 kg</span>
              <span>70 kg</span>
              <span>110 kg</span>
              <span>150 kg</span>
            </div>
          </div>

          {/* Temperature Input */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="temp-input"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"
              >
                <Thermometer className="h-4 w-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                <span>{lang === 'ar' ? 'درجة الحرارة (°م)' : 'Body Temperature (°C)'}</span>
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="temp-input"
                  type="number"
                  min={34}
                  max={42}
                  step={0.1}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="w-20 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-end font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
                <span className="font-mono text-xs text-slate-500">°C</span>
              </div>
            </div>

            <input
              type="range"
              min={35.0}
              max={41.5}
              step={0.1}
              value={safeTemp}
              onChange={(e) => setTempC(Number(e.target.value))}
              aria-label={lang === 'ar' ? 'منزلق درجة الحرارة المئوية' : 'Temperature slider in Celsius'}
              className="clinical-slider w-full bg-slate-200 dark:bg-slate-800"
            />
            <div className="flex justify-between font-mono text-[11px] text-slate-400">
              <span>35.0°C</span>
              <span>37.2°C (threshold)</span>
              <span>39.2°C</span>
              <span>41.5°C</span>
            </div>
          </div>

          {/* Formula Reference */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{lang === 'ar' ? 'المعادلات السريرية المعتمدة' : 'Clinical Equations'}</span>
            </div>
            <div className="font-mono space-y-1 text-[11px] sm:text-xs">
              <div>• Baseline = 30 mL × Weight (kg) / day</div>
              <div>• Insensible = 8–12 mL × Weight (kg) / day</div>
              <div>• Fever = +10% × (Temp − 37.2°C) if Temp &gt; 37.2°C</div>
            </div>
          </div>
        </section>

        {/* Live Outputs (7/12) */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          {/* Primary Total Card */}
          <div className="rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/30 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                {lang === 'ar'
                  ? 'إجمالي السوائل الصائنة اليومية المعدّلة'
                  : 'Total Adjusted Daily Maintenance'}
              </p>
              <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {totalDailyMl.toLocaleString()}{' '}
                <span className="text-base font-medium text-slate-500 dark:text-slate-400">
                  mL/day
                </span>
              </div>
            </div>

            <div className="text-start sm:text-end space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'معدل التسريب الساعي المستمر' : 'Continuous Infusion Rate'}
              </p>
              <div className="font-mono text-2xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
                {hourlyRateMl} <span className="text-sm font-medium">mL/hr</span>
              </div>
            </div>
          </div>

          {/* Breakdown Visual Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>
                {lang === 'ar' ? 'القاعدي + إضافة الحمى' : 'Baseline vs. Fever Addition'}
              </span>
              <span className="font-mono tabular-nums">
                {baselineDailyMl} mL + {feverExtraMl} mL
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
              <div
                style={{ width: `${baselineSharePct}%` }}
                className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-200"
              />
              {feverExtraMl > 0 && (
                <div
                  style={{ width: `${feverSharePct}%` }}
                  className="h-full bg-red-500 dark:bg-red-500 transition-all duration-200"
                />
              )}
            </div>
          </div>

          {/* 3 Detailed Output Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'الحاجة القاعدية (30 مل/كغ)' : 'Baseline (30 mL/kg/day)'}
              </div>
              <div className="font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {baselineDailyMl} <span className="text-xs font-normal text-slate-500">mL/day</span>
              </div>
              <div className="font-mono text-xs text-slate-500 tabular-nums">
                {(baselineDailyMl / 24).toFixed(1)} mL/hr
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'الضياع غير المحسوس (8–12)' : 'Insensible Loss (8–12 mL/kg)'}
              </div>
              <div className="font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {insensibleMinMl}–{insensibleMaxMl}{' '}
                <span className="text-xs font-normal text-slate-500">mL/day</span>
              </div>
              <div className="text-[11px] text-slate-500">
                {lang === 'ar' ? 'عبر الجلد والتنفس' : 'Skin & respiratory loss'}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'تعديل الحرارة (+10%/°م)' : 'Fever Adjustment (+10%/°C)'}
              </div>
              <div
                className={`font-mono text-xl font-bold tabular-nums ${
                  feverExtraMl > 0
                    ? 'text-red-700 dark:text-red-400'
                    : 'text-slate-900 dark:text-slate-50'
                }`}
              >
                +{feverAdjustmentPct}%{' '}
                <span className="text-xs font-normal text-slate-500">(+{feverExtraMl} mL)</span>
              </div>
              <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                {tempDelta > 0
                  ? `+${tempDelta.toFixed(1)}°C > 37.2°C`
                  : lang === 'ar'
                  ? '≤ 37.2°م (دون زيادة)'
                  : '≤ 37.2°C (no adjustment)'}
              </div>
            </div>
          </div>

          {/* Clinical Monitoring Checklist */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {lang === 'ar' ? 'تذكير المراقبة السريرية في العناية' : 'ICU Bedside Reminder'}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'أضف تعويضاً منفصلاً لأي خسائر إضافية (أنبوب أنفي معدي، إسهال، مفجرات جراحية).'
                    : 'Replace ongoing abnormal losses (NG suction, drains, diarrhea) separately in addition to maintenance.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'احسب السوائل الخفية من المضادات الحيوية والمسكنات ومحاليل الشطف الوريدية، وخفّض المعدل في قصور القلب أو الكلية.'
                    : 'Account for "hidden fluids" from IV medications/flushes, and restrict volume in heart failure, cirrhosis, or oliguric AKI.'}
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
