export type Language = 'en' | 'ar';
export type ThemeMode = 'light' | 'dark';
export type PageView =
  | 'home'
  | 'reference'
  | 'library'
  | 'case'
  | 'quiz'
  | 'visualizer'
  | 'calculator';

export type FluidCategory = 'crystalloids' | 'colloids' | 'blood' | 'maintenance';
export type ClinicalSetting = 'ER' | 'ICU';
export type CaseDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export interface MonitorVital {
  label: LocalizedText;
  value: string;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
}

export interface LabValue {
  name: LocalizedText;
  value: string;
  unit: string;
  reference: string;
  flag?: 'low' | 'high' | 'critical' | 'normal';
}

export interface McqOption {
  id: string;
  label: LocalizedText;
  feedback: LocalizedText;
}

export interface CaseQuestion {
  prompt: LocalizedText;
  options: McqOption[];
  correctOptionId: string;
}

export interface ClinicalCase {
  id: string;
  number: number;
  fluidCategory: FluidCategory;
  fluidTag: LocalizedText;
  setting: ClinicalSetting;
  settingLabel?: LocalizedText;
  difficulty: CaseDifficulty;
  title: LocalizedText;
  subtitle: LocalizedText;
  scene: {
    presentation: LocalizedText;
    vitals: MonitorVital[];
    labs: LabValue[];
    alertNote?: LocalizedText;
  };
  question1: CaseQuestion;
  question2: CaseQuestion;
  summary: {
    firstActions: LocalizedList;
    whyThisFluid: LocalizedList;
    whyNotOthers: LocalizedList;
    pitfalls: LocalizedList;
  };
  calculatorPreset?: {
    weightKg: number;
    tempC: number;
  };
}

export interface FluidDistributionItem {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  osmolarity: LocalizedText;
  icfMl: number;
  interstitialMl: number;
  intravascularMl: number;
  mechanism: LocalizedText;
  clinicalTakeaway: LocalizedText;
}

export interface CrystalloidRow {
  id: string;
  name: LocalizedText;
  tonicity: LocalizedText;
  glucoseG: string;
  kcal: string;
  na: string;
  cl: string;
  k: string;
  ca: string;
  lactate: string;
  osmolarity: string;
  distribution: LocalizedText;
  clinicalNotes: LocalizedText;
}

export interface ColloidRow {
  id: string;
  name: LocalizedText;
  oncoticProfile: LocalizedText;
  composition: LocalizedText;
  indications: LocalizedText;
  cautions: LocalizedText;
}

export interface BloodProductRow {
  id: string;
  name: LocalizedText;
  volumePerUnit: string;
  primaryContents: LocalizedText;
  indications: LocalizedText;
  keyPrecautions: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  number: number;
  prompt: LocalizedText;
  options: {
    id: string;
    label: LocalizedText;
  }[];
  correctOptionId: string;
  explanation: LocalizedText;
}

export interface BadgeDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  criterionType: 'category' | 'setting' | 'quiz' | 'all_cases';
  criterionValue: string;
}

export interface CaseProgress {
  completed: boolean;
  q1Correct: boolean;
  q2Correct: boolean;
  score: number; // 0, 1, or 2
  lastUpdated: string;
}

export interface UserProgress {
  cases: Record<string, CaseProgress>;
  quizBestScore: number | null;
  quizLastAnswers: Record<string, string>;
  quizCompletedAt: string | null;
}
