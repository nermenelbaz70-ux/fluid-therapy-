import { AlertTriangle, CheckCircle2, ShieldAlert, Stethoscope, Activity } from 'lucide-react';
import { CaseDifficulty, ClinicalSetting, Language } from '../types/clinical';

interface SettingBadgeProps {
  setting: ClinicalSetting;
  customLabel?: string;
  lang: Language;
}

export function SettingBadge({ setting, customLabel, lang }: SettingBadgeProps) {
  const isER = setting === 'ER';
  const label = customLabel ?? (isER ? (lang === 'ar' ? 'الطوارئ' : 'ER') : lang === 'ar' ? 'العناية المركزة' : 'ICU');

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap shrink-0 border ${
        isER
          ? 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-900/70'
          : 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-900/70'
      }`}
    >
      {isER ? <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" /> : <Activity className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

interface DifficultyBadgeProps {
  difficulty: CaseDifficulty;
  lang: Language;
}

export function DifficultyBadge({ difficulty, lang }: DifficultyBadgeProps) {
  const labels: Record<CaseDifficulty, { en: string; ar: string }> = {
    Easy: { en: 'Easy', ar: 'سهل' },
    Medium: { en: 'Medium', ar: 'متوسط' },
    Hard: { en: 'Hard', ar: 'صعب' },
  };

  const styleMap: Record<CaseDifficulty, string> = {
    Easy: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900/70',
    Medium: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900/70',
    Hard: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900/70',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold whitespace-nowrap shrink-0 border ${styleMap[difficulty]}`}
    >
      <Stethoscope className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{labels[difficulty][lang]}</span>
    </span>
  );
}

interface StatusMarkerProps {
  status: 'normal' | 'warning' | 'critical';
  label: string;
}

export function StatusMarker({ status, label }: StatusMarkerProps) {
  if (status === 'critical') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 dark:text-red-400 whitespace-nowrap">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (status === 'warning') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
