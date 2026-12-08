export type Framework = "next" | "react-vite" | "react" | "unknown";

export interface StackInfo {
  framework: Framework;
  frameworkVersion: string | null;
  reactVersion: string | null;
  typescript: boolean;
  router: "app" | "pages" | "both" | null;
  packageName: string | null;
}

export interface ToolingInfo {
  lint: boolean;
  format: boolean;
  gitHooks: boolean;
  ciTypecheck: boolean;
  /** null when the tsconfig `extends` chain could not be resolved (e.g. dependencies not installed). */
  strictTs: boolean | null;
  storybook: boolean;
}

/** Raw, deterministic measurements of one codebase. */
export interface Metrics {
  sourceFiles: number;
  testFiles: number;
  kloc: number;
  /** Exact non-blank source lines (not stored in reference profiles). */
  lines?: number;
  anyPerKloc: number;
  tsSuppressPerKloc: number;
  eslintDisablePerKloc: number;
  testRatio: number;
  componentFiles: number;
  largeComponentShare: number;
  medianComponentLines: number;
  tooling: ToolingInfo;
}

export interface FileHotspot {
  file: string;
  count: number;
}

/** Per-file details used to build concrete fix suggestions. Not stored in reference profiles. */
export interface Hotspots {
  any: FileHotspot[];
  tsSuppress: FileHotspot[];
  eslintDisable: FileHotspot[];
  largeComponents: FileHotspot[];
}

export interface AnalysisResult {
  metrics: Metrics;
  hotspots: Hotspots;
}

export type DimensionId = "typeSafety" | "testing" | "componentSize" | "lintDiscipline" | "tooling";

export interface DimensionScore {
  id: DimensionId;
  weight: number;
  score: number;
  referenceScore: number;
}

export type FixId = "strict" | "any" | "tsSuppress" | "tests" | "components" | "eslintDisable" | "lint" | "format" | "gitHooks" | "ciTypecheck";

export interface Fix {
  id: FixId;
  dimension: DimensionId;
  files: FileHotspot[];
  impact: number;
}

export interface Scorecard {
  overall: number;
  grade: string;
  referenceOverall: number;
  dimensions: DimensionScore[];
  fixes: Fix[];
}

export interface ReferenceEntry {
  name: string;
  repo: string;
  description: string;
  commit: string;
  paths: string[];
  stars: number;
  metrics: Metrics;
}

export interface ReferenceProfile {
  id: string;
  label: string;
  version: number;
  generatedAt: string;
  references: ReferenceEntry[];
  /** Median of each numeric metric across references; the baseline the user is compared to. */
  baseline: Omit<Metrics, "tooling" | "sourceFiles" | "testFiles" | "kloc" | "componentFiles">;
}
