export type ProblemKey =
  | 'leap'
  | 'minmax3'
  | 'range200'
  | 'factorial'
  | 'sum1toN'
  | 'oddSqSeries';

export type MinMaxMode = 'max' | 'min';

export type ThemeMode = 'light' | 'dark';

export type InputFieldId = 'year' | 'a' | 'b' | 'c' | 'limit' | 'n' | 'sumN' | 'oddN';

export type LabInputs = Record<InputFieldId, number>;

export interface InputFieldConfig {
  id: InputFieldId;
  label: string;
  min?: number;
  max?: number;
  placeholder?: string;
}

export interface AlgorithmStep {
  id: string;
  text: string;
}

export interface ExplanationItem {
  step: string;
  body: string;
}

export interface AnalogyItem {
  title: string;
  text: string;
}

export interface QuizItem {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface ProblemConfig {
  key: ProblemKey;
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  formula: string;
  inputs: InputFieldConfig[];
  steps?: AlgorithmStep[];
  traceColumns: string[];
  explanations?: ExplanationItem[];
  analogy: AnalogyItem;
  edgeCases: string[];
  quiz: QuizItem;
}

export interface TraceRow {
  stepId: string;
  edge: string | null;
  branch?: 'yes' | 'no';
  cells: string[];
  note: string;
}
