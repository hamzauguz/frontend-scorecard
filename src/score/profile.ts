import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ReferenceProfile } from "../types.js";

export async function loadProfile(id = "react-app"): Promise<ReferenceProfile> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    // Bundled: dist/cli.js → references/ is a sibling of dist/
    path.resolve(here, "..", "references", `${id}.json`),
    // From source: src/score/profile.ts → references/ is two levels up
    path.resolve(here, "..", "..", "references", `${id}.json`),
  ];
  for (const file of candidates) {
    try {
      return JSON.parse(await readFile(file, "utf8")) as ReferenceProfile;
    } catch {
      // try the next location
    }
  }
  throw new Error(`Reference profile "${id}" not found. Looked in:\n  ${candidates.join("\n  ")}`);
}

/** Scores of a sample of public React / Next.js repos (see scripts/build-pool.ts). Context only: never part of the score. */
export interface ScorePool {
  id: string;
  version: number;
  generatedAt: string;
  method: string;
  count: number;
  /** Overall scores, ascending. */
  scores: number[];
  repos: { repo: string; score: number; files: number }[];
}

/** Returns null when the pool is missing, so nothing that depends on it can break a run. */
export async function loadPool(id = "pool"): Promise<ScorePool | null> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  for (const file of [path.resolve(here, "..", "references", `${id}.json`), path.resolve(here, "..", "..", "references", `${id}.json`)]) {
    try {
      const pool = JSON.parse(await readFile(file, "utf8")) as ScorePool;
      if (Array.isArray(pool.scores) && pool.scores.length > 0) return pool;
    } catch {
      // try the next location
    }
  }
  return null;
}

/** Share of the pool that scores strictly lower, in whole percent (rounded down, so it never overstates). */
export function percentileOf(score: number, pool: ScorePool): number {
  const below = pool.scores.filter((s) => s < score).length;
  return Math.floor((below / pool.scores.length) * 100);
}
