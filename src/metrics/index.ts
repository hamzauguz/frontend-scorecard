import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { AnalysisResult, FileHotspot, Metrics } from "../types.js";
import { collectFiles, isComponentFile, isGeneratedContent } from "./files.js";
import { ANY_PATTERN, ESLINT_DISABLE_PATTERN, TS_SUPPRESS_PATTERN, count, countLines } from "./patterns.js";
import { detectTooling } from "./tooling.js";

export const LARGE_COMPONENT_LINES = 300;

export interface AnalyzeOptions {
  /** Folders whose code is measured. */
  roots: string[];
  /** Folder that reported file paths are relative to. Defaults to the first root. */
  base?: string;
  /** Folders checked for lint/format/hooks/CI config. Defaults to each root and its parents up to the git root. */
  toolingDirs?: string[];
}

/** Returns `dir` and its parents, stopping at the folder that contains `.git` (inclusive). */
export function dirsUpToRepoRoot(dir: string): string[] {
  const dirs: string[] = [];
  let current = path.resolve(dir);
  for (let i = 0; i < 8; i++) {
    dirs.push(current);
    if (existsSync(path.join(current, ".git"))) return dirs;
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  // No git root found: only trust the analysed folder itself.
  return [path.resolve(dir)];
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

const round = (n: number, digits = 3) => Math.round(n * 10 ** digits) / 10 ** digits;

const top = (list: FileHotspot[], n = 10) => list.filter((h) => h.count > 0).sort((a, b) => b.count - a.count).slice(0, n);

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let index = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const i = index++;
      results[i] = await fn(items[i]!);
    }
  });
  await Promise.all(workers);
  return results;
}

export async function analyze(options: AnalyzeOptions): Promise<AnalysisResult> {
  const roots = options.roots.map((r) => path.resolve(r));
  const base = path.resolve(options.base ?? roots[0]!);
  const toolingDirs = options.toolingDirs ?? [...new Set(roots.flatMap(dirsUpToRepoRoot))];

  const files = await collectFiles(roots, base);

  let totalLines = 0;
  const anyHits: FileHotspot[] = [];
  const suppressHits: FileHotspot[] = [];
  const eslintHits: FileHotspot[] = [];
  const componentSizes: FileHotspot[] = [];

  const contents = await mapLimit(files.source, 64, async (rel) => ({
    rel,
    text: await readFile(path.join(base, rel), "utf8").catch(() => ""),
  }));

  let sourceFiles = 0;
  for (const { rel, text } of contents) {
    if (isGeneratedContent(text)) continue;
    sourceFiles++;
    const lines = countLines(text);
    totalLines += lines;
    anyHits.push({ file: rel, count: count(ANY_PATTERN, text) });
    suppressHits.push({ file: rel, count: count(TS_SUPPRESS_PATTERN, text) });
    eslintHits.push({ file: rel, count: count(ESLINT_DISABLE_PATTERN, text) });
    if (isComponentFile(rel)) componentSizes.push({ file: rel, count: lines });
  }

  const kloc = totalLines / 1000;
  const perKloc = (hits: FileHotspot[]) => (kloc > 0 ? hits.reduce((s, h) => s + h.count, 0) / kloc : 0);
  const large = componentSizes.filter((c) => c.count > LARGE_COMPONENT_LINES);

  const metrics: Metrics = {
    sourceFiles,
    testFiles: files.tests.length,
    kloc: round(kloc, 1),
    lines: totalLines,
    anyPerKloc: round(perKloc(anyHits)),
    tsSuppressPerKloc: round(perKloc(suppressHits)),
    eslintDisablePerKloc: round(perKloc(eslintHits)),
    testRatio: round(sourceFiles ? files.tests.length / sourceFiles : 0),
    componentFiles: componentSizes.length,
    largeComponentShare: round(componentSizes.length ? large.length / componentSizes.length : 0),
    medianComponentLines: median(componentSizes.map((c) => c.count)),
    tooling: detectTooling(toolingDirs, [...roots, ...toolingDirs]),
  };

  return {
    metrics,
    hotspots: {
      any: top(anyHits),
      tsSuppress: top(suppressHits),
      eslintDisable: top(eslintHits),
      largeComponents: top(large),
    },
  };
}
