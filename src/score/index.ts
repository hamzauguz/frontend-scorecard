import type { Grade } from "../i18n/types.js";
import type { DimensionId, DimensionScore, Fix, Hotspots, Metrics, ReferenceProfile, Scorecard } from "../types.js";

/**
 * All formulas here are documented in SCORING.md. Keep the two in sync.
 */

type Baseline = ReferenceProfile["baseline"];

export const DIMENSIONS: Record<DimensionId, { weight: number }> = {
  typeSafety: { weight: 0.25 },
  testing: { weight: 0.25 },
  componentSize: { weight: 0.2 },
  lintDiscipline: { weight: 0.15 },
  tooling: { weight: 0.15 },
};

/** Rates are never compared against a baseline below this, so a near-zero reference can't make tiny counts fatal. */
const RATE_FLOOR = 0.05;

const clamp = (n: number) => Math.max(0, Math.min(100, n));

/** Lower is better, log scale: 100 at or below the reference, 50 at 3.2×, 0 at 10× the reference. */
export function rateScore(value: number, reference: number): number {
  const ref = Math.max(reference, RATE_FLOOR);
  if (value <= ref) return 100;
  return clamp(100 * (1 - Math.log10(value / ref)));
}

/** Lower is better, linear: 100 at or below the reference, 0 at 3× the reference. */
export function sizeScore(value: number, reference: number): number {
  if (reference <= 0 || value <= reference) return 100;
  return clamp(100 * (1 - (value - reference) / (2 * reference)));
}

/** Higher is better, linear: 0 with no tests, 100 at or above the reference. */
export function ratioScore(value: number, reference: number): number {
  if (reference <= 0) return 100;
  return clamp((100 * value) / reference);
}

export interface SubScores {
  any: number;
  tsSuppress: number;
  strict: number;
  testing: number;
  largeShare: number;
  medianLines: number;
  eslintDisable: number;
  tooling: Record<"lint" | "format" | "gitHooks" | "ciTypecheck", number>;
}

export function subScores(m: Metrics, b: Baseline): SubScores {
  return {
    any: rateScore(m.anyPerKloc, b.anyPerKloc),
    tsSuppress: rateScore(m.tsSuppressPerKloc, b.tsSuppressPerKloc),
    strict: m.tooling.strictTs === false ? 0 : 100,
    testing: ratioScore(m.testRatio, b.testRatio),
    largeShare: sizeScore(m.largeComponentShare, b.largeComponentShare),
    medianLines: sizeScore(m.medianComponentLines, b.medianComponentLines),
    eslintDisable: rateScore(m.eslintDisablePerKloc, b.eslintDisablePerKloc),
    tooling: {
      lint: m.tooling.lint ? 100 : 0,
      format: m.tooling.format ? 100 : 0,
      gitHooks: m.tooling.gitHooks ? 100 : 0,
      ciTypecheck: m.tooling.ciTypecheck ? 100 : 0,
    },
  };
}

/** Weight of each sub-score inside its dimension. */
const SUB = {
  any: 0.6,
  tsSuppress: 0.25,
  strict: 0.15,
  largeShare: 0.6,
  medianLines: 0.4,
  toolingItem: 0.25,
} as const;

export function dimensionScores(m: Metrics, b: Baseline): Record<DimensionId, number> {
  const s = subScores(m, b);
  const t = s.tooling;
  return {
    typeSafety: SUB.any * s.any + SUB.tsSuppress * s.tsSuppress + SUB.strict * s.strict,
    testing: s.testing,
    componentSize: SUB.largeShare * s.largeShare + SUB.medianLines * s.medianLines,
    lintDiscipline: s.eslintDisable,
    tooling: SUB.toolingItem * (t.lint + t.format + t.gitHooks + t.ciTypecheck),
  };
}

export function overallScore(dims: Record<DimensionId, number>): number {
  return (Object.keys(DIMENSIONS) as DimensionId[]).reduce((sum, id) => sum + DIMENSIONS[id].weight * dims[id], 0);
}

export const GRADE_THRESHOLDS = [
  ["A", 85],
  ["B", 70],
  ["C", 55],
  ["D", 40],
] as const satisfies readonly (readonly [Grade, number])[];

export function grade(score: number): Grade {
  for (const [letter, min] of GRADE_THRESHOLDS) {
    if (score >= min) return letter;
  }
  return "F";
}

export function gradeMinimum(g: Grade): number {
  const entry = GRADE_THRESHOLDS.find(([letter]) => letter === g);
  return entry ? entry[1] : 0;
}


/** Each candidate's `impact` is the number of overall points the user gains by fully fixing it. */
/** Each candidate's `impact` is the number of overall points the user gains by fully fixing it. Wording lives in src/i18n. */
export function buildFixes(m: Metrics, h: Hotspots, b: Baseline): Fix[] {
  const s = subScores(m, b);
  const w = (id: DimensionId) => DIMENSIONS[id].weight;
  const t = s.tooling;
  const candidates: Fix[] = [
    { id: "strict", dimension: "typeSafety", files: [], impact: m.tooling.strictTs === false ? w("typeSafety") * SUB.strict * 100 : 0 },
    { id: "any", dimension: "typeSafety", files: h.any.slice(0, 3), impact: w("typeSafety") * SUB.any * (100 - s.any) },
    { id: "tsSuppress", dimension: "typeSafety", files: h.tsSuppress.slice(0, 3), impact: w("typeSafety") * SUB.tsSuppress * (100 - s.tsSuppress) },
    { id: "tests", dimension: "testing", files: [], impact: w("testing") * (100 - s.testing) },
    {
      id: "components",
      dimension: "componentSize",
      files: h.largeComponents.slice(0, 3),
      impact: w("componentSize") * (SUB.largeShare * (100 - s.largeShare) + SUB.medianLines * (100 - s.medianLines)),
    },
    { id: "eslintDisable", dimension: "lintDiscipline", files: h.eslintDisable.slice(0, 3), impact: w("lintDiscipline") * (100 - s.eslintDisable) },
    { id: "lint", dimension: "tooling", files: [], impact: w("tooling") * SUB.toolingItem * (100 - t.lint) },
    { id: "format", dimension: "tooling", files: [], impact: w("tooling") * SUB.toolingItem * (100 - t.format) },
    { id: "gitHooks", dimension: "tooling", files: [], impact: w("tooling") * SUB.toolingItem * (100 - t.gitHooks) },
    { id: "ciTypecheck", dimension: "tooling", files: [], impact: w("tooling") * SUB.toolingItem * (100 - t.ciTypecheck) },
  ];
  return candidates
    .map((f) => ({ ...f, impact: Math.round(f.impact * 10) / 10 }))
    .filter((f) => f.impact >= 1)
    .sort((a, b) => b.impact - a.impact);
}

export function scoreProject(metrics: Metrics, hotspots: Hotspots, profile: ReferenceProfile, maxFixes = 5): Scorecard {
  const b = profile.baseline;
  const mine = dimensionScores(metrics, b);
  const refs = profile.references.map((r) => dimensionScores(r.metrics, b));
  const refAvg = (id: DimensionId) => refs.reduce((s, r) => s + r[id], 0) / Math.max(refs.length, 1);

  const dimensions: DimensionScore[] = (Object.keys(DIMENSIONS) as DimensionId[]).map((id) => ({
    id,
    weight: DIMENSIONS[id].weight,
    score: Math.round(mine[id]),
    referenceScore: Math.round(refAvg(id)),
  }));

  const overall = Math.round(overallScore(mine));
  const referenceOverall = Math.round(refs.reduce((s, r) => s + overallScore(r), 0) / Math.max(refs.length, 1));

  return {
    overall,
    grade: grade(overall),
    referenceOverall,
    dimensions,
    fixes: buildFixes(metrics, hotspots, b).slice(0, maxFixes),
  };
}
