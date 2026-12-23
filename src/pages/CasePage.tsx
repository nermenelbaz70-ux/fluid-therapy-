import { useEffect, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DifficultyBadge, SettingBadge, StatusMarker } from '../components/ClinicalBadges';
import { CLINICAL_CASES, UI_TEXT } from '../data/ivFluidsData';
import { CaseProgress, CaseQuestion, ClinicalCase, Language } from '../types/clinical';

interface CasePageProps {
  caseData: ClinicalCase;
  lang: Language;
  savedProgress?: CaseProgress;
  onCompleteCase: (caseId: string, q1Correct: boolean, q2Correct: boolean) => void;
  onNextCase: () => void;
  onBackToLibrary: () => void;
  onOpenCalculatorPreset?: (weightKg: number, tempC: number) => void;
}

export function CasePage({
  caseData,
  lang,
  onCompleteCase,
  onNextCase,
  onBackToLibrary,
  onOpenCalculatorPreset,
}: CasePageProps) {
  const [q1Choice, setQ1Choice] = useState<string | null>(null);
  const [showQ2, setShowQ2] = useState(false);
  const [q2Choice, setQ2Choice] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const isRtl = lang === 'ar';
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  // Reset local step state whenever case changes
  useEffect(() => {
    setQ1Choice(null);
    setShowQ2(false);
    setQ2Choice(null);
    setShowSummary(false);
  }, [caseData.id]);

  // Keyboard shortcuts 1-4 for active unanswered question
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx === -1) return;

      if (!q1Choice && caseData.question1.options[idx]) {
        setQ1Choice(caseData.question1.options[idx].id);
      } else if (showQ2 && !q2Choice && caseData.question2.options[idx]) {
        const chosenId = caseData.question2.options[idx].id;
        setQ2Choice(chosenId);
        onCompleteCase(
          caseData.id,
          q1Choice === caseData.question1.correctOptionId,
          chosenId === caseData.question2.correctOptionId
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseData, q1Choice, showQ2, q2Choice, onCompleteCase]);

  const handleSelectQ1 = (optionId: string) => {
    if (q1Choice) return;
    setQ1Choice(optionId);
  };

  const handleSelectQ2 = (optionId: string) => {
    if (q2Choice) return;
    setQ2Choice(optionId);
    const q1Correct = q1Choice === caseData.question1.correctOptionId;
    const q2Correct = optionId === caseData.question2.correctOptionId;
    onCompleteCase(caseData.id, q1Correct, q2Correct);
  };

  const handleRetry = () => {
    setQ1Choice(null);
    setShowQ2(false);
    setQ2Choice(null);
    setShowSummary(false);
  };

  const hasNextCase = CLINICAL_CASES.findIndex((c) => c.id === caseData.id) < CLINICAL_CASES.length - 1;

  const renderQuestionBlock = (
    question: CaseQuestion,
    badgeLabel: string,
    selectedId: string | null,
    onSelect: (id: string) => void
  ) => {
    const isAnswered = selectedId !== null;
    const isCorrect = selectedId === question.correctOptionId;

    return (
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            {badgeLabel}
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
            {question.prompt[lang]}
          </h2>
          {!isAnswered && (
            <p className="text-xs text-slate-400 dark:text-slate-500">
              {lang === 'ar' ? 'اختر إجابة أو اضغط 1–4 على لوحة المفاتيح' : 'Select an option or press keys 1–4'}
            </p>
          )}
        </div>

        <div className="space-y-3" role="radiogroup" aria-label={question.prompt[lang]}>
          {question.options.map((opt, idx) => {
            const isSelected = selectedId === opt.id;
            const isOptionCorrect = opt.id === question.correctOptionId;

            let cardStyle =
              'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 hover:border-teal-600/60 dark:hover:border-teal-500/60 hover:bg-teal-50/30 dark:hover:bg-teal-950/20';

            if (isAnswered) {
              if (isOptionCorrect) {
                cardStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:border-emerald-500/70 dark:bg-emerald-950/30';
              } else if (isSelected && !isOptionCorrect) {
                cardStyle =
                  'border-red-500 bg-red-50/80 dark:border-red-500/70 dark:bg-red-950/30';
              } else {
                cardStyle =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 opacity-90';
              }
            }

            return (
              <div
                key={opt.id}
                className={`rounded-xl border transition-colors ${cardStyle}`}
              >
                <button
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onSelect(opt.id)}
                  className="w-full text-start p-4 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl disabled:cursor-default"
                >
                  <span className="font-mono text-xs font-bold h-6 w-6 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 mt-0.5 text-slate-700 dark:text-slate-200">
                    {idx + 1}
                  </span>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {opt.label[lang]}
                      </span>
                      {isAnswered && isOptionCorrect && (
                        <CheckCircle2
                          className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                          aria-label="Correct"
                        />
                      )}
                      {isAnswered && isSelected && !isOptionCorrect && (
                        <XCircle
                          className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0"
                          aria-label="Incorrect"
                        />
                      )}
                    </div>

                    {isAnswered && (
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-800/70">
                        {opt.feedback[lang]}
                      </p>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-xl border p-4 flex items-center justify-between flex-wrap gap-3 ${
              isCorrect
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                : 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertOctagon className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isCorrect ? UI_TEXT.caseView.correctLabel[lang] : UI_TEXT.caseView.incorrectLabel[lang]}
              </span>
            </div>
          </div>
        )}
      </motion.section>
    );
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Breadcrumb + Case Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLibrary}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
        >
          <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{UI_TEXT.caseView.backToLibrary[lang]}</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? `حالة ${caseData.number}/17` : `Case ${caseData.number} of 17`}
          </span>
          <SettingBadge
            setting={caseData.setting}
            customLabel={caseData.settingLabel?.[lang]}
            lang={lang}
          />
          <DifficultyBadge difficulty={caseData.difficulty} lang={lang} />
        </div>
      </div>

      {/* Case Title */}
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
          {caseData.fluidTag[lang]}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {caseData.title[lang]}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {caseData.subtitle[lang]}
        </p>
      </div>

      {/* Step 1: Scene + Monitor Snapshot + Labs */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {UI_TEXT.caseView.sceneHeader[lang]}
          </h2>
          <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
            {caseData.scene.presentation[lang]}
          </p>
        </div>

        {caseData.scene.alertNote && (
          <div className="rounded-xl border border-red-300 dark:border-red-900/80 bg-red-50 dark:bg-red-950/40 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-red-800 dark:text-red-300">
            <AlertOctagon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{caseData.scene.alertNote[lang]}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bedside Monitor Snapshot */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-100 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                <Activity className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.caseView.monitorTitle[lang]}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {caseData.settingLabel?.[lang] ?? caseData.setting}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {caseData.scene.vitals.map((vital, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-slate-900/90 border border-slate-800 p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs text-slate-400">{vital.label[lang]}</span>
                    <StatusMarker
                      status={vital.status}
                      label={UI_TEXT.statusLabels[vital.status][lang]}
                    />
                  </div>
                  <div className="font-mono text-xl font-bold tabular-nums text-white">
                    {vital.value}{' '}
                    <span className="text-xs font-normal text-slate-400">{vital.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Laboratory Panel */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <FlaskConical className="h-4 w-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.caseView.labsTitle[lang]}</span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {caseData.scene.labs.map((lab, idx) => {
                const isFlagged = lab.flag && lab.flag !== 'normal';
                return (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div>
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {lab.name[lang]}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        {lang === 'ar' ? 'المرجع:' : 'Ref:'} {lab.reference}
                      </div>
                    </div>

                    <div className="text-end">
                      <div
                        className={`font-mono font-bold tabular-nums ${
                          lab.flag === 'critical'
                            ? 'text-red-700 dark:text-red-400'
                            : isFlagged
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {lab.value}{' '}
                        <span className="text-xs font-normal text-slate-500">{lab.unit}</span>
                      </div>
                      {lab.flag && lab.flag !== 'normal' && (
                        <span
                          className={`text-[10px] font-bold tracking-wide ${
                            lab.flag === 'critical'
                              ? 'text-red-700 dark:text-red-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {UI_TEXT.statusLabels[lab.flag][lang]}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Direct Calculator link for Case 16 */}
        {caseData.calculatorPreset && onOpenCalculatorPreset && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                onOpenCalculatorPreset(
                  caseData.calculatorPreset!.weightKg,
                  caseData.calculatorPreset!.tempC
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-teal-700/30 dark:border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 px-4 py-2 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-950/70 transition-colors"
            >
              <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.caseView.openCalculatorPreset[lang]}</span>
            </button>
          </div>
        )}
      </section>

      {/* Step 2: Question 1 */}
      {renderQuestionBlock(
        caseData.question1,
        UI_TEXT.caseView.q1Badge[lang],
        q1Choice,
        handleSelectQ1
      )}

      {/* Continue to Q2 button */}
      {q1Choice && !showQ2 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowQ2(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <span>{UI_TEXT.caseView.continueToQ2[lang]}</span>
            <NextArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Step 3: Question 2 */}
      {showQ2 &&
        renderQuestionBlock(
          caseData.question2,
          UI_TEXT.caseView.q2Badge[lang],
          q2Choice,
          handleSelectQ2
        )}

      {/* View Summary button */}
      {q2Choice && !showSummary && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowSummary(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <span>{UI_TEXT.caseView.viewSummary[lang]}</span>
            <NextArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Step 4: Clinical Summary Card */}
      {showSummary && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              {UI_TEXT.caseView.summaryTitle[lang]}
            </h2>
            <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-teal-700 dark:text-teal-400">
              {lang === 'ar' ? 'النتيجة:' : 'Score:'}{' '}
              {(q1Choice === caseData.question1.correctOptionId ? 1 : 0) +
                (q2Choice === caseData.question2.correctOptionId ? 1 : 0)}
              /2
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-teal-800 dark:text-teal-300">
                {UI_TEXT.caseView.firstActions[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
                {caseData.summary.firstActions[lang].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-sky-800 dark:text-sky-300">
                {UI_TEXT.caseView.whyThisFluid[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
                {caseData.summary.whyThisFluid[lang].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {UI_TEXT.caseView.whyNotOthers[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
                {caseData.summary.whyNotOthers[lang].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-red-700 dark:text-red-400">
                {UI_TEXT.caseView.pitfalls[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
                {caseData.summary.pitfalls[lang].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Footer Buttons */}
          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToLibrary}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.caseView.backToLibrary[lang]}</span>
              </button>

              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.caseView.retryCase[lang]}</span>
              </button>
            </div>

            {hasNextCase && (
              <button
                type="button"
                onClick={onNextCase}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <span>{UI_TEXT.caseView.nextCase[lang]}</span>
                <NextArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.section>
      )}
    </div>
  );
}
