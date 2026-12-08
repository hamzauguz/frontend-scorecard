import pc from "picocolors";
import { describeStack } from "../detect/index.js";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import type { Metrics, ReferenceProfile, Scorecard, StackInfo } from "../types.js";

const BAR_WIDTH = 20;
export const SMALL_PROJECT_FILES = 20;

function color(score: number): (s: string) => string {
  if (score >= 85) return pc.green;
  if (score >= 70) return pc.cyan;
  if (score >= 55) return pc.yellow;
  return pc.red;
}

function bar(score: number): string {
  const filled = Math.round((score / 100) * BAR_WIDTH);
  return color(score)("█".repeat(filled)) + pc.dim("░".repeat(BAR_WIDTH - filled));
}

export function renderTerminal(
  card: Scorecard,
  metrics: Metrics,
  stack: StackInfo,
  profile: ReferenceProfile,
  t: Messages,
  remote = false,
): string {
  const { num } = numbers(t.locale);
  const lines: string[] = [];
  const c = color(card.overall);

  lines.push("");
  lines.push(`  ${pc.bold("Frontend Scorecard")}  ${pc.dim(`${describeStack(stack, t)} · ${t.terminal.summary(metrics.sourceFiles, num(metrics.kloc, 1))}`)}`);
  lines.push("");
  lines.push(`  ${c(pc.bold(`${card.overall}`))}${pc.dim("/100")}  ${c(pc.bold(t.terminal.grade(card.grade)))}   ${pc.dim(t.terminal.topAverage(card.referenceOverall))}`);
  lines.push("");

  const labelWidth = Math.max(...card.dimensions.map((d) => t.dimension[d.id].length));
  for (const d of card.dimensions) {
    const diff = d.score - d.referenceScore;
    const delta = diff >= 0 ? pc.green(`+${diff}`) : pc.red(`${diff}`);
    lines.push(`  ${t.dimension[d.id].padEnd(labelWidth)}  ${bar(d.score)}  ${String(d.score).padStart(3)}  ${pc.dim(t.terminal.ref(d.referenceScore))} ${delta}`);
  }

  lines.push("");
  if (card.fixes.length) {
    lines.push(`  ${pc.bold(t.terminal.topFixes(card.fixes.length))}`);
    card.fixes.forEach((f, i) => {
      const { title } = t.fix[f.id](metrics, profile.baseline);
      lines.push(`  ${pc.dim(`${i + 1}.`)} ${title.replaceAll("`", "")} ${pc.green(t.terminal.points(num(f.impact, 1)))}`);
      for (const file of f.files) lines.push(`     ${pc.dim(`${file.file} (${file.count})`)}`);
    });
  } else {
    lines.push(`  ${pc.green(t.terminal.nothingToFix)}`);
  }

  if (metrics.sourceFiles < SMALL_PROJECT_FILES) {
    lines.push("");
    lines.push(pc.yellow(`  ${t.terminal.smallProject(metrics.sourceFiles)}`));
  }

  lines.push("");
  lines.push(pc.dim(`  ${t.terminal.comparedWith(profile.references.map((r) => r.name).join(", "))}`));
  lines.push(pc.dim(`  ${remote ? t.terminal.localRemote : t.terminal.local}`));
  return lines.join("\n");
}
