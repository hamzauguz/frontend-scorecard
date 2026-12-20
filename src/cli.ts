import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { Command, Option } from "commander";
import pc from "picocolors";
import { detectStack } from "./detect/index.js";
import { type FetchedRepo, GitHubError, fetchGitHub, toolingDirs } from "./github.js";
import { type Lang, type Messages, SUPPORTED_LANGS, messages, parseLang } from "./i18n/index.js";
import type { Grade } from "./i18n/types.js";
import { VERSION } from "./meta.js";
import { analyze } from "./metrics/index.js";
import { renderMarkdown } from "./report/markdown.js";
import { buildSteps, playSteps, renderStepsStatic, revealLines, shouldAnimate, task } from "./report/progress.js";
import { renderTerminal } from "./report/terminal.js";
import { scoreProject } from "./score/index.js";
import { loadProfile } from "./score/profile.js";
import { repoLabel, resolveTarget } from "./target.js";
import { neededGrade, parseThreshold } from "./threshold.js";
import type { Metrics, ReferenceProfile, Scorecard, StackInfo } from "./types.js";

/**
 * Command design (kept deliberately small):
 *   frontend-scorecard [project]    project = folder | GitHub URL | owner/repo
 *   --pdf, --card, -l/--lang, -o/--out <dir>, --json    everyday options
 *   --fail-under <score|grade>                          CI gate (exit 1 if below)
 *   --challenge [@a,@b,@c]                              competitive square card + ready-to-post text
 *   --hide-name                                         keep the project name off the challenge card
 *   --app, --no-animation, --force                       occasional options
 * Markdown is always saved (except with --json); --pdf / --card add a PDF / PNG next to it.
 * In an interactive terminal the user is asked once whether they want the PDF or the card too.
 */

interface Options {
  pdf: boolean;
  card: boolean;
  /** true, or the nominees ("@ali,@ayse"). */
  challenge?: boolean | string;
  /** --hide-name: keep the project name off the challenge card (work projects). */
  hideName: boolean;
  lang?: string;
  out?: string;
  json: boolean;
  failUnder?: string;
  app?: string;
  animation: boolean;
  force: boolean;
}

const LOCAL_OUT_DIR = path.join("docs", "frontend-scorecard");

function fail(lines: string[]): number {
  const [first, ...rest] = lines;
  console.error(`\n  ${pc.red(first ?? "")}${rest.map((l) => `\n  ${pc.dim(l)}`).join("")}\n`);
  return 2;
}

/** --lang wins over FRONTEND_SCORECARD_LANG; English otherwise (never guessed from the OS). */
function pickLang(value: string | undefined): Lang | null {
  const requested = value ?? process.env["FRONTEND_SCORECARD_LANG"];
  return requested ? parseLang(requested) : "en";
}

type Report = { card: Scorecard; metrics: Metrics; stack: StackInfo; profile: ReferenceProfile; projectName: string };

/** Saves the requested files and prints where they went. */
async function save(t: Messages, outDir: string, report: Report, kinds: { md?: boolean; pdf?: boolean; card?: boolean }): Promise<void> {
  const { card, metrics, stack, profile, projectName } = report;
  await mkdir(outDir, { recursive: true });
  const saved: string[] = [];
  if (kinds.md) {
    const file = path.join(outDir, "scorecard.md");
    await writeFile(file, renderMarkdown(card, metrics, stack, profile, projectName, t));
    saved.push(file);
  }
  if (kinds.pdf) {
    const file = path.join(outDir, "scorecard.pdf");
    const { renderPdf } = await import("./report/pdf.js");
    await renderPdf(card, metrics, stack, profile, projectName, file, t);
    saved.push(file);
  }
  if (kinds.card) {
    const file = path.join(outDir, "scorecard-card.png");
    const { renderCard } = await import("./report/card.js");
    await renderCard(card, metrics, profile, projectName, file, t);
    saved.push(file);
  }
  for (const file of saved) console.log(`  ${pc.green("→")} ${t.cli.saved} ${pc.bold(path.relative(process.cwd(), file) || file)}`);
}

/** --challenge: the portrait card, the ready-to-post text and links that open X / LinkedIn with it filled in. */
async function challenge(t: Messages, outDir: string, report: Report, nomineesArg: string | undefined, hideName: boolean): Promise<void> {
  const { buildChallenge, parseNominees, readPrevious, renderChallenge, shareLinks } = await import("./report/challenge.js");
  await mkdir(outDir, { recursive: true });
  const { loadPool } = await import("./score/profile.js");
  const ch = buildChallenge(report.card, report.profile, report.projectName, parseNominees(nomineesArg), await readPrevious(outDir), await loadPool());
  const { png, txt, text } = await renderChallenge(report.card, report.metrics, ch, hideName ? null : report.projectName, outDir, t, report.profile);
  const rel = (f: string) => path.relative(process.cwd(), f) || f;
  for (const file of [png, txt]) console.log(`  ${pc.green("→")} ${t.cli.saved} ${pc.bold(rel(file))}`);
  const links = shareLinks(text);
  console.log(`\n  ${pc.bold(t.challenge.shareTitle)}\n`);
  console.log(text.split("\n").map((l) => `    ${l}`).join("\n"));
  console.log(`\n  ${t.challenge.shareX}\n    ${pc.cyan(links.x)}`);
  console.log(`  ${t.challenge.shareLinkedIn}\n    ${pc.cyan(links.linkedin)}`);
  console.log(`\n  ${pc.dim(t.challenge.attach(rel(png)))}`);
  console.log(`  ${pc.dim(t.challenge.linkTip)}`);
}

const interactive = () => Boolean(process.stdin.isTTY && process.stdout.isTTY) && !process.env["CI"];

async function run(projectArg: string | undefined, opts: Options): Promise<number> {
  const lang = pickLang(opts.lang);
  if (!lang) return fail([messages("en").cli.badLang(opts.lang ?? process.env["FRONTEND_SCORECARD_LANG"] ?? "", SUPPORTED_LANGS.join(", "))]);
  const t = messages(lang);
  const animate = !opts.json && shouldAnimate(opts.animation);

  let threshold: { score: number; grade?: Grade } | null = null;
  if (opts.failUnder !== undefined) {
    const parsed = parseThreshold(opts.failUnder);
    if (!parsed.ok) return fail([t.cli.badFailUnder(opts.failUnder)]);
    threshold = parsed;
  }

  const target = resolveTarget(projectArg);
  if (target.kind === "invalid") return fail(t.cli.invalidTarget(target.input));

  let repo: FetchedRepo | null = null;
  try {
    let dir: string;
    let projectName = "";
    let outDir: string;
    let tooling: string[] | undefined;

    if (target.kind === "github") {
      const label = repoLabel(target);
      if (!opts.json) console.log("");
      try {
        repo = await task(t.steps.download(label), () => fetchGitHub(target, opts.app ?? null), (r) => t.steps.downloadDone(label, r.ref), animate, opts.json);
      } catch (err) {
        if (!(err instanceof GitHubError)) throw err;
        if (err.code === "not-found") return fail(t.cli.github.notFound(label));
        if (err.code === "no-app") return fail(t.cli.github.noApp(label));
        if (err.code === "app-not-found") return fail([t.cli.github.appNotFound(opts.app ?? target.path ?? "", label)]);
        if (err.code === "too-big") return fail(t.cli.github.tooBig(label));
        return fail([t.cli.github.failed(label, err.message)]);
      }
      if (!opts.json) console.log(`  ${pc.green("✓")} ${t.steps.appDone(repo.appPath)}`);
      dir = repo.appDir;
      tooling = toolingDirs(repo);
      projectName = repo.appPath ? `${label} · ${repo.appPath}` : label;
      const slug = [target.owner, target.repo, ...(repo.appPath ? repo.appPath.split("/") : [])].join("-");
      outDir = opts.out ? path.resolve(opts.out) : path.resolve("scorecards", slug);
    } else {
      dir = opts.app ? path.resolve(target.dir, opts.app) : target.dir;
      outDir = opts.out ? path.resolve(opts.out) : path.join(dir, LOCAL_OUT_DIR);
    }

    const stack = await detectStack(dir);
    if (stack.framework === "unknown" && !opts.force) return fail(t.cli.notReact(dir));
    if (!projectName) projectName = stack.packageName ?? path.basename(dir);

    const [profile, { metrics, hotspots }] = await Promise.all([
      loadProfile("react-app"),
      analyze({ roots: [dir], ...(tooling ? { toolingDirs: tooling } : {}) }),
    ]);
    if (metrics.sourceFiles === 0) return fail([t.cli.noSource(dir)]);
    const card = scoreProject(metrics, hotspots, profile);
    const failed = threshold !== null && card.overall < threshold.score;
    const failureLine = failed && threshold !== null
      ? t.cli.belowThreshold(card.overall, threshold.score, card.grade, threshold.grade ?? neededGrade(threshold.score))
      : null;

    if (opts.json) {
      console.log(JSON.stringify({ version: VERSION, project: projectName, stack, metrics, hotspots, scorecard: card }, null, 2));
      if (failureLine) console.error(failureLine);
      return failed ? 1 : 0;
    }

    const steps = buildSteps(card, metrics, stack, profile, t);
    const scorecard = renderTerminal(card, metrics, stack, profile, t, repo !== null);
    if (animate) {
      await playSteps(steps, 300, repo === null);
      await revealLines(scorecard);
    } else {
      console.log(`${repo === null ? "\n" : ""}${renderStepsStatic(steps)}`);
      console.log(scorecard);
    }

    const report: Report = { card, metrics, stack, profile, projectName };
    console.log("");
    await save(t, outDir, report, { md: true, pdf: opts.pdf, card: opts.card });
    if (repo && repo.otherApps.length) console.log(pc.dim(`\n  ${t.cli.otherApps(repo.otherApps.slice(0, 4).join(", "))}`));

    if (opts.challenge) await challenge(t, outDir, report, typeof opts.challenge === "string" ? opts.challenge : undefined, opts.hideName);

    // With --challenge the user already picked what to share: no extra question, no tip.
    if (opts.challenge) {
      // nothing to ask
    } else if (interactive() && !(opts.pdf && opts.card)) {
      console.log("");
      const { askExtras } = await import("./report/ask.js");
      const wanted = await askExtras(t, { pdf: opts.pdf, card: opts.card });
      await save(t, outDir, report, { pdf: wanted.pdf && !opts.pdf, card: wanted.card && !opts.card });
    } else if (!opts.pdf && !opts.card) {
      console.log(pc.dim(`\n  ${t.cli.tipExtras}`));
    }
    console.log("");
    if (failureLine) console.error(`  ${pc.red(failureLine)}`);
    return failed ? 1 : 0;
  } finally {
    await repo?.cleanup();
  }
}

// Help is shown in the chosen language, so read --lang before commander parses anything.
const argv = process.argv.slice(2);
const langIndex = argv.findIndex((a) => a === "--lang" || a === "-l");
const helpLang = pickLang(langIndex >= 0 ? argv[langIndex + 1] : argv.find((a) => a.startsWith("--lang="))?.slice(7)) ?? "en";

const program = new Command()
  .name("frontend-scorecard")
  .version(VERSION, "-v, --version")
  .argument("[project]")
  .option("--pdf", "", false)
  .option("--card", "", false)
  .option("--challenge [nominees]")
  .option("--hide-name", "", false)
  .option("-l, --lang <code>")
  .option("-o, --out <dir>")
  .option("--json", "", false)
  .option("--fail-under <score>")
  .option("--app <folder>")
  .option("--no-animation")
  .option("--force", "", false)
  // Not ready yet: accepted but hidden, so nobody finds a flag that does nothing.
  .addOption(new Option("--ai").hideHelp())
  .showSuggestionAfterError(true)
  .action(async (project: string | undefined, opts: Options) => {
    // "--challenge apps/web": the value is the project, not nominees (nominees start with @).
    if (typeof opts.challenge === "string" && !opts.challenge.trim().startsWith("@")) {
      if (project === undefined) project = opts.challenge;
      opts.challenge = true;
    }
    process.exitCode = await run(project, opts);
  });

program.helpInformation = () => messages(helpLang).cli.help(SUPPORTED_LANGS.join(", "));

program.parseAsync().catch((err: unknown) => {
  console.error(pc.red(err instanceof Error ? err.message : String(err)));
  if (process.env["DEBUG"] && err instanceof Error) console.error(err.stack);
  process.exitCode = 1;
});
