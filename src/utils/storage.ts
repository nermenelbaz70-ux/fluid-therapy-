import { BADGES, CLINICAL_CASES } from '../data/ivFluidsData';
import { BadgeDefinition, Language, ThemeMode, UserProgress } from '../types/clinical';

const PROGRESS_KEY = 'iv_fluid_lab_progress_v1';
const LANG_KEY = 'iv_fluid_lab_lang_v1';
const THEME_KEY = 'iv_fluid_lab_theme_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  cases: {},
  quizBestScore: null,
  quizLastAnswers: {},
  quizCompletedAt: null,
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      cases: parsed.cases ?? {},
      quizBestScore: typeof parsed.quizBestScore === 'number' ? parsed.quizBestScore : null,
      quizLastAnswers: parsed.quizLastAnswers ?? {},
      quizCompletedAt: parsed.quizCompletedAt ?? null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_KEY);
    return raw === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore
  }
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function isBadgeEarned(badge: BadgeDefinition, progress: UserProgress): boolean {
  if (badge.criterionType === 'category') {
    const matching = CLINICAL_CASES.filter((c) => c.fluidCategory === badge.criterionValue);
    return matching.length > 0 && matching.every((c) => progress.cases[c.id]?.completed);
  }
  if (badge.criterionType === 'setting') {
    const matching = CLINICAL_CASES.filter((c) => c.setting === badge.criterionValue);
    return matching.length > 0 && matching.every((c) => progress.cases[c.id]?.completed);
  }
  if (badge.criterionType === 'quiz') {
    const threshold = Number(badge.criterionValue);
    return (progress.quizBestScore ?? 0) >= threshold;
  }
  if (badge.criterionType === 'all_cases') {
    return CLINICAL_CASES.every((c) => progress.cases[c.id]?.completed);
  }
  return false;
}

export function getProgressSummary(progress: UserProgress) {
  const totalCases = CLINICAL_CASES.length;
  const completedEntries = CLINICAL_CASES.map((c) => progress.cases[c.id]).filter(
    (entry) => entry?.completed
  );
  const completedCount = completedEntries.length;
  const totalCorrectDecisions = completedEntries.reduce((acc, item) => acc + (item?.score ?? 0), 0);
  const maxDecisions = completedCount * 2;
  const accuracyPct = maxDecisions > 0 ? Math.round((totalCorrectDecisions / maxDecisions) * 100) : null;
  const earnedBadges = BADGES.filter((b) => isBadgeEarned(b, progress));
  return {
    totalCases,
    completedCount,
    completionPct: Math.round((completedCount / totalCases) * 100),
    accuracyPct,
    earnedBadges,
    totalBadges: BADGES.length,
  };
}
