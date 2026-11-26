export type DifficultyLevel = 'Базовый' | 'Средний' | 'Продвинутый';
export type ProblemDifficulty = 'Легкая' | 'Средняя' | 'Сложная';
export type ExplanationMode = 'simple' | 'complex' | 'compare';

export interface ComplexityRow {
  operation: string;
  average: string;
  worst: string;
  note: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type DSVisualizerKind =
  | 'array'
  | 'string'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'hash-table'
  | 'bst'
  | 'heap'
  | 'graph'
  | 'trie'
  | 'dsu'
  | 'segment-tree';

export interface DataStructureTopic {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  csharpType: string;
  level: DifficultyLevel;
  tags: string[];
  visualizer: DSVisualizerKind;
  simple: {
    analogyTitle: string;
    analogy: string;
    realLifeExamples: string[];
    whenToUse: string;
    keyTakeaway: string;
  };
  complex: {
    memoryModel: string;
    mechanics: string;
    csharpDetails: string;
    complexities: ComplexityRow[];
    codeExample: string;
    runnableSnippet?: string;
    pitfalls: string[];
  };
  quiz: QuizQuestion;
}

export interface PatternVisualStep {
  title: string;
  description: string;
  array?: (number | string)[];
  secondaryArray?: (number | string)[];
  pointers?: { index: number; label: string; color: string }[];
  window?: { start: number; end: number };
  highlights?: { index: number; color: string }[];
  stack?: string[];
  hashMap?: { key: string; value: string }[];
  extraNote?: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface AlgorithmProblem {
  id: string;
  patternId: string;
  title: string;
  difficulty: ProblemDifficulty;
  companies?: string[];
  statement: string;
  constraints: string[];
  examples: ProblemExample[];
  hints: string[];
  starterCode: string;
  solutionCode: string;
  solutionExplanation: {
    simple: string;
    complex: string;
    timeComplexity: string;
    spaceComplexity: string;
  };
  harnessBody: string;
}

export interface AlgorithmPattern {
  id: string;
  order: number;
  title: string;
  englishTitle: string;
  fromVideo: boolean;
  level: DifficultyLevel;
  relatedDS: string[];
  triggers: string[];
  simple: {
    analogyTitle: string;
    analogy: string;
    realLifeExamples: string[];
    keyTakeaway: string;
  };
  complex: {
    intuition: string;
    complexityGain: string;
    edgeCases: string[];
    csharpTemplate: string;
  };
  visualSteps: PatternVisualStep[];
  problems: AlgorithmProblem[];
}

export interface InterviewSignal {
  signal: string;
  patternId: string;
  patternName: string;
  why: string;
  exampleProblem: string;
}

export interface DotnetInfo {
  available: boolean;
  version: string | null;
  tfm: string;
}

export interface TestResultItem {
  name: string;
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  elapsedMs: number;
  stdout: string;
  error: string | null;
}

export interface CSharpRunResponse {
  ok: boolean;
  stage: 'environment' | 'compile' | 'runtime' | 'done' | 'internal';
  error: string | null;
  results: TestResultItem[];
  dotnetVersion?: string;
}

export interface CSharpSnippetResponse {
  ok: boolean;
  output: string;
  error: string | null;
}

declare global {
  interface Window {
    algoCraft?: {
      isDesktop: boolean;
      getDotnetInfo: () => Promise<DotnetInfo>;
      runCSharpTests: (payload: {
        userCode: string;
        harnessBody: string;
      }) => Promise<CSharpRunResponse>;
      runCSharpSnippet: (payload: { code: string }) => Promise<CSharpSnippetResponse>;
      openExternal: (url: string) => Promise<void>;
    };
  }
}

