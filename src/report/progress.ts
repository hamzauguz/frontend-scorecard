import pc from "picocolors";
import { describeStack } from "../detect/index.js";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import type { Metrics, ReferenceProfile, Scorecard, StackInfo } from "../types.js";

/**
 * The step-by-step run shown before the scorecard.
 *
 * Honesty rule: every step is work the tool really did, and every "done" line shows that step's real result.
 * The analysis itself finishes in well under a second; the animation only paces how the results are revealed
 * so people can follow what was checked. It never runs outside an interactive terminal (CI, pipes, --json,
 * --no-animation), so automation is never slowed down.
 */

export interface Step {
  label: string;
  done: string;
}

export function buildSteps(card: Scorecard, metrics: Metrics, stack: StackInfo, profile: ReferenceProfile, t: Messages): Step[] {
  const { num } = numbers(t.locale);
  const lines = Math.round(metrics.lines ?? metrics.kloc * 1000).toLocaleString(t.locale);
  const refLines = profile.references.reduce((sum, r) => sum + r.metrics.kloc, 0) * 1000;
  const tl = metrics.tooling;
  const toolingFound = [tl.lint, tl.format, tl.gitHooks, tl.ciTypecheck].filter(Boolean).length;
  const suppressCount = Math.round(metrics.tsSuppressPerKloc * metrics.kloc);
  const S = t.steps;

  return [
    { label: S.detect, done: describeStack(stack, t) },
    { label: S.read, done: S.readDone(metrics.sourceFiles, lines) },
    { label: S.types, done: S.typesDone(num(metrics.anyPerKloc), suppressCount) },
    { label: S.tests, done: S.testsDone(metrics.testFiles) },
    { label: S.components, done: S.componentsDone(metrics.componentFiles, metrics.medianComponentLines) },
    { label: S.tooling, done: S.toolingDone(toolingFound) },
    { label: S.compare, done: S.compareDone(refLines) },
    { label: S.score, done: S.scoreDone(card.overall, card.grade) },
  ];
}

/** Final, non-animated form: a checklist of what was done. Used in CI logs and for README images. */
export function renderStepsStatic(steps: Step[]): string {
  return steps.map((s) => `  ${pc.green("✓")} ${s.done.replaceAll("`", "")}`).join("\n");
}

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function shouldAnimate(enabled: boolean): boolean {
  return enabled && Boolean(process.stdout.isTTY) && !process.env["CI"] && process.env["TERM"] !== "dumb";
}

/** Plays the steps with a spinner, about 2.5 seconds in total. */
export async function playSteps(steps: Step[], stepMs = 300, leadingNewline = true): Promise<void> {
  const out = process.stdout;
  out.write("\x1b[?25l"); // hide cursor
  const restore = () => out.write("\x1b[?25h");
  process.once("exit", restore);
  try {
    if (leadingNewline) out.write("\n");
    for (const step of steps) {
      const frames = Math.max(3, Math.round((stepMs + Math.random() * 120) / 80));
      for (let i = 0; i < frames; i++) {
        out.write(`\r\x1b[2K  ${pc.cyan(FRAMES[i % FRAMES.length]!)} ${pc.dim(step.label.replaceAll("`", ""))}`);
        await sleep(80);
      }
      out.write(`\r\x1b[2K  ${pc.green("✓")} ${step.done.replaceAll("`", "")}\n`);
    }
  } finally {
    restore();
    process.removeListener("exit", restore);
  }
}

/** Prints the scorecard line by line, so it "lands" instead of appearing all at once. */
export async function revealLines(text: string, lineMs = 28): Promise<void> {
  for (const line of text.split("\n")) {
    process.stdout.write(`${line}\n`);
    await sleep(lineMs);
  }
}

/**
 * Runs real async work (like a download) with a live spinner, then prints its result.
 * Unlike playSteps, the spinner lasts exactly as long as the work.
 */
export async function task<T>(label: string, work: () => Promise<T>, done: (result: T) => string, animate: boolean, quiet = false): Promise<T> {
  if (quiet) return work();
  if (!animate) {
    const result = await work();
    console.log(`  ${pc.green("✓")} ${done(result)}`);
    return result;
  }
  const out = process.stdout;
  let i = 0;
  out.write("\x1b[?25l");
  const timer = setInterval(() => out.write(`\r\x1b[2K  ${pc.cyan(FRAMES[i++ % FRAMES.length]!)} ${pc.dim(label)}`), 80);
  try {
    const result = await work();
    clearInterval(timer);
    out.write(`\r\x1b[2K  ${pc.green("✓")} ${done(result)}\n`);
    return result;
  } catch (err) {
    clearInterval(timer);
    out.write(`\r\x1b[2K  ${pc.red("✗")} ${label}\n`);
    throw err;
  } finally {
    out.write("\x1b[?25h");
  }
}
