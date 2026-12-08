/**
 * Text patterns counted per file. They are deliberately simple and documented in SCORING.md,
 * so that anyone can reproduce a score with grep. The same code measures the reference repos.
 */

/** `: any`, `as any`, `<any>`, `any[]`, and `any` inside generic arguments such as `Record<string, any>`. */
export const ANY_PATTERN = /:\s*any\b|\bas\s+any\b|[<,]\s*any\s*(?=[>,\]])|\bany\[\]/g;

export const TS_SUPPRESS_PATTERN = /@ts-(?:ignore|expect-error|nocheck)\b/g;

export const ESLINT_DISABLE_PATTERN = /eslint-disable(?:-next-line|-line)?\b/g;

export function count(pattern: RegExp, text: string): number {
  pattern.lastIndex = 0;
  let n = 0;
  while (pattern.exec(text) !== null) n++;
  return n;
}

/** Non-blank line count. */
export function countLines(text: string): number {
  let n = 0;
  for (const line of text.split("\n")) if (line.trim() !== "") n++;
  return n;
}
