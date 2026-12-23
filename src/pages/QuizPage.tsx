import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { FINAL_QUIZ_QUESTIONS } from '../data/ivFluidsData';
import { Language } from '../types/clinical';

interface QuizPageProps {
  lang: Language;
  bestScore: number | null;
  onFinishQuiz: (score: number, answers: Record<string, string>) => void;
  onBackToCases: () => void;
}

export function QuizPage({ lang, bestScore, onFinishQuiz, onBackToCases }: QuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const isRtl = lang === 'ar';
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;

  const currentQuestion = FINAL_QUIZ_QUESTIONS[currentIndex];
  const selectedOptionId = answers[currentQuestion.id] ?? null;
  const isAnswered = selectedOptionId !== null;
  const isCurrentCorrect = selectedOptionId === currentQuestion.correctOptionId;

  const runningScore = FINAL_QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctOptionId ? 1 : 0);
  }, 0);

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentIndex < FINAL_QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      onFinishQuiz(runningScore, answers);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setAnswers({});
    setIsCompleted(false);
  };

  if (isCompleted) {
    const pct = Math.round((runningScore / FINAL_QUIZ_QUESTIONS.length) * 100);
    const passed = runningScore >= 8;

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Final Score Header */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                {lang === 'ar' ? 'نتيجة الاختبار النهائي' : 'Final Assessment Result'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                {lang === 'ar' ? 'الدرجة النهائية ومفتاح الإجابات' : 'Score & Complete Answer Key'}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/70 dark:bg-teal-950/40 px-5 py-3 text-center">
                <div className="font-mono text-3xl font-bold tabular-nums text-teal-800 dark:text-teal-300">
                  {runningScore}/10
                </div>
                <div className="font-mono text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                  {pct}%
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 flex items-center gap-3 text-sm font-medium ${
              passed
                ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                : 'border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
            }`}
          >
            <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              {passed
                ? lang === 'ar'
                  ? 'ممتاز! حققت 80% فأعلى وحصلت على وسام امتياز العناية الحرجة.'
                  : 'Strong clinical mastery! You scored ≥80% and unlocked the Critical Care Honors badge.'
                : lang === 'ar'
                ? 'أحسنت المحاولة. راجع مفتاح الإجابات أدناه ثم أعد الاختبار لتحقيق 8/10 فأعلى.'
                : 'Review the answer key below and retry to achieve ≥8/10 for the Critical Care Honors badge.'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'إعادة الاختبار' : 'Retry Quiz'}</span>
            </button>
            <button
              type="button"
              onClick={onBackToCases}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>{lang === 'ar' ? 'مراجعة الحالات السريرية' : 'Back to Cases Library'}</span>
            </button>
          </div>
        </section>

        {/* Full 10-Question Answer Key */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {lang === 'ar' ? 'مفتاح الإجابات الكامل (10 أسئلة)' : 'Full 10-Question Answer Key'}
          </h2>
          <div className="space-y-3">
            {FINAL_QUIZ_QUESTIONS.map((q) => {
              const userChoiceId = answers[q.id];
              const isRight = userChoiceId === q.correctOptionId;
              const userOption = q.options.find((o) => o.id === userChoiceId);
              const correctOption = q.options.find((o) => o.id === q.correctOptionId);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                      <span className="font-mono text-teal-700 dark:text-teal-400 me-2">
                        Q{q.number}.
                      </span>
                      {q.prompt[lang]}
                    </h3>
                    {isRight ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'صحيح' : 'Correct'}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 whitespace-nowrap shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'خطأ' : 'Incorrect'}</span>
                      </span>
                    )}
                  </div>

                  <div className="text-xs sm:text-sm space-y-1">
                    {!isRight && userOption && (
                      <p className="text-red-700 dark:text-red-400">
                        {lang === 'ar' ? 'إجابتك: ' : 'Your answer: '}
                        <span className="font-semibold">{userOption.label[lang]}</span>
                      </p>
                    )}
                    <p className="text-emerald-800 dark:text-emerald-300">
                      {lang === 'ar' ? 'الإجابة الصحيحة: ' : 'Correct answer: '}
                      <span className="font-semibold">{correctOption?.label[lang]}</span>
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                    {q.explanation[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {lang === 'ar' ? 'الاختبار النهائي للسوائل الوريدية' : 'IV Fluids Final Quiz'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {lang === 'ar'
              ? '10 أسئلة متعددة الخيارات مع تغذية راجعة فورية ومفتاح إجابات كامل.'
              : '10 high-yield clinical MCQs with instant feedback and complete answer key.'}
          </p>
        </div>

        {bestScore !== null && (
          <div className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? `أفضل نتيجة سابقة: ${bestScore}/10` : `Previous best: ${bestScore}/10`}
          </div>
        )}
      </div>

      {/* Question Progress Strip */}
      <div className="flex items-center justify-between gap-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
        <span>
          {lang === 'ar'
            ? `السؤال ${currentIndex + 1} من ${FINAL_QUIZ_QUESTIONS.length}`
            : `Question ${currentIndex + 1} of ${FINAL_QUIZ_QUESTIONS.length}`}
        </span>
        <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-teal-700 dark:bg-teal-500 transition-all duration-200"
            style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / FINAL_QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span>
          {lang === 'ar' ? `النقاط: ${runningScore}` : `Score: ${runningScore}`}
        </span>
      </div>

      {/* Question Card */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
          <span className="font-mono text-teal-700 dark:text-teal-400 me-2">
            {currentQuestion.number}.
          </span>
          {currentQuestion.prompt[lang]}
        </h2>

        <div className="space-y-2.5" role="radiogroup" aria-label={currentQuestion.prompt[lang]}>
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            const isOptCorrect = opt.id === currentQuestion.correctOptionId;

            let optionStyle =
              'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 hover:border-teal-600/60';
            if (isAnswered) {
              if (isOptCorrect) {
                optionStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:border-emerald-500/70 dark:bg-emerald-950/30';
              } else if (isSelected && !isOptCorrect) {
                optionStyle =
                  'border-red-500 bg-red-50/80 dark:border-red-500/70 dark:bg-red-950/30';
              } else {
                optionStyle =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 opacity-75';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full text-start rounded-xl border p-4 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 disabled:cursor-default ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold h-6 w-6 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-200">
                    {idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                    {opt.label[lang]}
                  </span>
                </div>

                {isAnswered && isOptCorrect && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {isAnswered && isSelected && !isOptCorrect && (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {isAnswered && (
          <div
            className={`rounded-xl border p-4 space-y-1.5 ${
              isCurrentCorrect
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40'
            }`}
          >
            <div
              className={`text-sm font-bold flex items-center gap-1.5 ${
                isCurrentCorrect
                  ? 'text-emerald-900 dark:text-emerald-200'
                  : 'text-red-900 dark:text-red-200'
              }`}
            >
              {isCurrentCorrect ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isCurrentCorrect
                  ? lang === 'ar'
                    ? 'إجابة صحيحة'
                    : 'Correct'
                  : lang === 'ar'
                  ? 'إجابة غير صحيحة'
                  : 'Incorrect'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {currentQuestion.explanation[lang]}
            </p>
          </div>
        )}

        {isAnswered && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>
                {currentIndex < FINAL_QUIZ_QUESTIONS.length - 1
                  ? lang === 'ar'
                    ? 'السؤال التالي'
                    : 'Next Question'
                  : lang === 'ar'
                  ? 'إنهاء وعرض مفتاح الإجابات'
                  : 'Finish & View Answer Key'}
              </span>
              <NextArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
