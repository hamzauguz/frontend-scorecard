import type { Grade } from "./i18n/types.js";
import { GRADE_THRESHOLDS, grade, gradeMinimum } from "./score/index.js";

function isGrade(value: string): value is Grade {
  return value === "F" || GRADE_THRESHOLDS.some(([g]) => g === value);
}

/** Parses a `--fail-under` threshold: a grade letter (A-F) or a number in 0-100. */
export function parseThreshold(input: string): { ok: true; score: number; grade?: Grade } | { ok: false } {
  const trimmed = input.trim();
  const upper = trimmed.toUpperCase();
  if (isGrade(upper)) {
    return { ok: true, score: gradeMinimum(upper), grade: upper };
  }
  if (!/^\d+(?:\.\d+)?$/.test(trimmed)) return { ok: false };
  const score = Number(trimmed);
  if (!Number.isFinite(score) || score < 0 || score > 100) return { ok: false };
  return { ok: true, score };
}

/** Returns the grade that a threshold score corresponds to. */
export function neededGrade(score: number): Grade {
  return grade(score);
}
