import type { DimensionId, FixId, Metrics, ReferenceProfile, StackInfo } from "../types.js";

export type Baseline = ReferenceProfile["baseline"];
export type Grade = "A" | "B" | "C" | "D" | "F";

/**
 * Every user-facing string. Adding a language means adding one file that satisfies this type,
 * so a missing translation is a compile error, not a blank in someone's report.
 * Code terms (`any`, `eslint-disable`, `tsc`) stay in English in every language.
 */
export interface Messages {
  /** BCP 47 locale used for numbers and dates. */
  locale: string;

  stack: {
    next: string;
    reactVite: string;
    react: string;
    unknown: string;
    router: Record<NonNullable<StackInfo["router"]>, string>;
    typescript: string;
    javascript: string;
  };

  /** Descriptions of the reference apps, keyed by GitHub repo. Falls back to the profile's English description. */
  apps: Record<string, { short: string; long: string }>;

  dimension: Record<DimensionId, string>;
  /** One plain sentence per area. Backticks mark code. */
  explain: Record<DimensionId, string>;
  grade: Record<Grade, string>;
  status: { great: string; good: string; fair: string; needsWork: string };

  /** Fix title and detail. Backticks mark code. */
  fix: Record<FixId, (m: Metrics, b: Baseline) => { title: string; detail: string }>;
  /** "You: … / Top apps: …" for each area. */
  compare: Record<DimensionId, (m: Metrics, b: Baseline) => { you: string; top: string }>;

  verdict: { ahead: string; close: string; behind: (gap: number, fixes: number, gain: number) => string };

  terminal: {
    summary: (files: number, kloc: string) => string;
    grade: (g: string) => string;
    topAverage: (n: number) => string;
    ref: (n: number) => string;
    topFixes: (n: number) => string;
    points: (n: string) => string;
    nothingToFix: string;
    smallProject: (files: number) => string;
    comparedWith: (names: string) => string;
    local: string;
    localRemote: string;
  };

  /** The step-by-step progress shown before the scorecard. Each step reports a real result. */
  steps: {
    detect: string;
    read: string;
    readDone: (files: number, lines: string) => string;
    types: string;
    typesDone: (anyPerKloc: string, suppress: number) => string;
    tests: string;
    testsDone: (tests: number) => string;
    components: string;
    componentsDone: (count: number, typical: number) => string;
    tooling: string;
    toolingDone: (found: number) => string;
    compare: string;
    /** `lines` is the total number of lines in the 5 reference apps. */
    compareDone: (lines: number) => string;
    score: string;
    scoreDone: (score: number, grade: string) => string;
    download: (repo: string) => string;
    downloadDone: (repo: string, ref: string) => string;
    app: string;
    appDone: (app: string) => string;
  };

  markdown: {
    score: (score: number, grade: string, topAvg: number) => string;
    summary: (source: number, tests: number, kloc: string, date: string) => string;
    scores: string;
    columns: { area: string; weight: string; you: string; topAvg: string; metric: string; topMedian: string };
    topFixes: string;
    points: (n: string) => string;
    nothingToFix: string;
    metrics: string;
    metricRows: { any: string; tsSuppress: string; eslintDisable: string; testRatio: string; largeComponents: string; medianComponent: string };
    tooling: (items: { strict: string; lint: string; format: string; hooks: string; ci: string }) => string;
    comparedWith: string;
    footer: (repoUrl: string) => string;
  };

  pdf: {
    title: string;
    meta: (stack: string, files: number, kloc: string, date: string) => string;
    outOf100: string;
    gradeBadge: (g: string) => string;
    topAverage: string;
    smallProject: string;
    you: string;
    glanceTitle: string;
    glanceText: string;
    radarValues: (you: number, top: number) => string;
    legendYou: string;
    legendTop: string;
    aboutTitle: string;
    about: (count: number, names: string) => string;
    explainedTitle: string;
    explainedText: string;
    ofTotal: (pct: number) => string;
    youLabel: string;
    topLabel: string;
    fixTitle: string;
    fixText: string;
    nothingToFix: string;
    points: (n: string) => string;
    startWith: string;
    howTitle: string;
    how: (apps: string, repoUrl: string) => string[];
    footer: (repo: string) => string;
  };

  /** The 1200×630 image card. */
  card: {
    title: string;
    outOf: string;
    grade: (g: string) => string;
    topAverage: [string, string];
    footer: (count: number) => string;
    summary: (files: number, kloc: string) => string;
  };

  /** The --challenge card (1080×1080) and the ready-to-post text. */
  challenge: {
    header: string;
    /** Label from the project's strongest area (share text only). */
    persona: Record<DimensionId, string>;
    /** Used when even the strongest area scores below 60. */
    personaRising: string;
    /** Under the score: "TOP 43% of 100+ scored open-source frontend projects". `count` is already rounded, e.g. "100+". */
    rankLine: (top: number, count: string) => string;
    /** "Target: 89 / 100 with 3 fixes": the score the suggested fixes lead to. */
    potential: (score: number, fixes: number) => string;
    /** Shown instead when nothing is left to fix. */
    nothingLeft: string;
    /** The question that ends the card. */
    cta: string;
    delta: (diff: number, from: number, to: number) => string;
    shareText: (p: {
      score: number;
      grade: string;
      persona: string;
      /** "Top n%" among `count` projects, or null when not in the top half or without a pool. */
      top: number | null;
      /** Rounded pool size, e.g. "100+". */
      count: string;
      quickWin: { title: string; gain: number } | null;
      potential: number;
      fixes: number;
      nominees: string[];
    }) => string;
    shareTitle: string;
    shareX: string;
    shareLinkedIn: string;
    attach: (file: string) => string;
    linkTip: string;
  };

  /** The question asked after the result in an interactive terminal. */
  ask: {
    question: string;
    pdf: string;
    card: string;
    both: string;
    none: string;
  };

  cli: {
    help: (langs: string) => string;
    notReact: (dir: string) => string[];
    noSource: (dir: string) => string;
    invalidTarget: (input: string) => string[];
    badLang: (input: string, langs: string) => string;
    badFailUnder: (input: string) => string;
    belowThreshold: (score: number, required: number, gradeNow: string, gradeNeeded: string) => string;
    saved: string;
    tipExtras: string;
    otherApps: (apps: string) => string;
    github: {
      notFound: (repo: string) => string[];
      noApp: (repo: string) => string[];
      appNotFound: (app: string, repo: string) => string;
      tooBig: (repo: string) => string[];
      failed: (repo: string, reason: string) => string;
    };
  };
}

/** Shared number helpers bound to a locale. */
export function numbers(locale: string) {
  const num = (n: number, maxDigits = 2) =>
    n.toLocaleString(locale, { maximumFractionDigits: n !== 0 && Math.abs(n) < 0.1 ? 3 : maxDigits });
  const pct = (n: number) => n.toLocaleString(locale, { style: "percent", maximumFractionDigits: 0 });
  const int = (n: number) => Math.round(n).toLocaleString(locale);
  /** 1_264_000 → "1.26" (in the locale's format), for "x million lines". */
  const millions = (n: number) => (n / 1_000_000).toLocaleString(locale, { maximumFractionDigits: 2 });
  return { num, pct, int, millions };
}
