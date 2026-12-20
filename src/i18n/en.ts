import { type Messages, numbers } from "./types.js";

const { num, pct, int, millions } = numbers("en-US");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "no test files";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "about 1 test file per source file" : `about 1 test file for every ${every} source files`;
}

const yn = (b: boolean) => (b ? "yes" : "no");

export const en: Messages = {
  locale: "en-US",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Unknown stack",
    router: { app: "app router", pages: "pages router", both: "app + pages router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "Open-source CRM" },
    "formbricks/formbricks": { short: "surveys", long: "Survey and experience management platform" },
    "calcom/cal.com": { short: "scheduling", long: "Scheduling infrastructure" },
    "openstatusHQ/openstatus": { short: "status pages", long: "Uptime monitoring and status pages" },
    "excalidraw/excalidraw": { short: "whiteboard", long: "Collaborative whiteboard" },
  },

  dimension: {
    typeSafety: "Type safety",
    testing: "Testing",
    componentSize: "Component size",
    lintDiscipline: "Lint discipline",
    tooling: "Tooling",
  },

  explain: {
    typeSafety: "How well TypeScript can catch bugs before users see them. It drops when types are skipped with `any` or errors are hidden with `@ts-ignore`.",
    testing: "How much of your code is covered by automated tests, which catch things that break when you change code.",
    componentSize: "Whether components are small enough to read, review and reuse. Very long components are where bugs hide.",
    lintDiscipline: "How often linter warnings are switched off with `eslint-disable` instead of being fixed.",
    tooling: "Automatic checks that keep quality up without anyone remembering to: a linter, a formatter, pre-commit hooks and a type-check in CI.",
  },

  grade: { A: "Excellent", B: "Good", C: "Fair", D: "Needs work", F: "Poor" },
  status: { great: "Great", good: "Good", fair: "Fair", needsWork: "Needs work" },

  fix: {
    strict: () => ({
      title: "Turn on TypeScript strict mode",
      detail: 'Set `"strict": true` in tsconfig.json so TypeScript checks for missing null checks and untyped values. All 5 top apps use it.',
    }),
    any: (m, b) => ({
      title: "Replace `any` with real types",
      detail: `\`any\` turns off type checking for that value. You have ${num(m.anyPerKloc)} per 1,000 lines; top apps have ${num(b.anyPerKloc)}. Replace it with real types, or \`unknown\` plus a check.`,
    }),
    tsSuppress: (m, b) => ({
      title: "Remove `@ts-ignore` / `@ts-expect-error` comments",
      detail: `These comments hide type errors instead of fixing them. You have ${num(m.tsSuppressPerKloc)} per 1,000 lines; top apps have ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "Add your first tests" : "Write more tests",
      detail: `${m.testFiles === 0 ? `You have ${int(m.sourceFiles)} source files and no test files yet` : `You have ${int(m.testFiles)} test files for ${int(m.sourceFiles)} source files`}; top apps have ${testsPhrase(b.testRatio)}. Start with the logic in hooks and utils, then the most important user flows (sign-up, checkout).`,
    }),
    components: (m, b) => ({
      title: "Split large components",
      detail: `${pct(m.largeComponentShare)} of your components are over 300 lines (top apps: ${pct(b.largeComponentShare)}), and a typical one is ${int(m.medianComponentLines)} lines (top apps: ${int(b.medianComponentLines)}). Move parts into smaller components and logic into hooks.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Stop disabling lint rules inline",
      detail: `\`eslint-disable\` switches off a warning instead of fixing it. You have ${num(m.eslintDisablePerKloc)} per 1,000 lines; top apps have ${num(b.eslintDisablePerKloc)}. Fix the code, or turn the rule off in the config if the team disagrees with it.`,
    }),
    lint: () => ({
      title: "Add a linter",
      detail: "A linter catches common mistakes as you type. Add ESLint, Biome or Oxlint with React rules. All 5 top apps have one.",
    }),
    format: () => ({
      title: "Add a formatter",
      detail: "A formatter keeps code style the same everywhere, so reviews focus on what matters. Add Prettier or Biome.",
    }),
    gitHooks: () => ({
      title: "Check code before each commit",
      detail: "Run the linter and formatter automatically before every commit with husky + lint-staged or lefthook.",
    }),
    ciTypecheck: () => ({
      title: "Type-check in CI",
      detail: "Run `tsc --noEmit` in your CI (for example GitHub Actions) so type errors can't be merged.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `${num(m.anyPerKloc)} \`any\` per 1,000 lines, strict mode ${m.tooling.strictTs === null ? "unknown" : m.tooling.strictTs ? "on" : "off"}`,
      top: `${num(b.anyPerKloc)} \`any\` per 1,000 lines, strict mode on`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `no test files yet (${int(m.sourceFiles)} source files)` : `${int(m.testFiles)} test files for ${int(m.sourceFiles)} source files (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `${pct(m.largeComponentShare)} of components over 300 lines, typical component ${int(m.medianComponentLines)} lines`,
      top: `${pct(b.largeComponentShare)} over 300 lines, typical component ${int(b.medianComponentLines)} lines`,
    }),
    lintDiscipline: (m, b) => ({
      you: `${num(m.eslintDisablePerKloc)} \`eslint-disable\` per 1,000 lines`,
      top: `${num(b.eslintDisablePerKloc)} per 1,000 lines`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `linter ${yn(t.lint)}, formatter ${yn(t.format)}, pre-commit hooks ${yn(t.gitHooks)}, type-check in CI ${yn(t.ciTypecheck)}`,
        top: "most have all 4",
      };
    },
  },

  verdict: {
    ahead: "Your code is as good as the top open-source frontend apps, or better. Nice work.",
    close: "Your code is close to the top open-source frontend apps.",
    behind: (gap, fixes, gain) =>
      `Your code is ${gap} points behind the top open-source frontend apps. Doing ${fixes === 1 ? "the one fix" : `the ${fixes} fixes`} on page 3 would add about ${gain} points.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} files · ${kloc}k lines`,
    grade: (g) => `Grade ${g}`,
    topAverage: (n) => `top 5 open-source apps average ${n}`,
    ref: (n) => `top ${n}`,
    topFixes: (n) => (n === 1 ? "Top fix" : `Top ${n} fixes`),
    points: (n) => `+${n} pts`,
    nothingToFix: "Nothing important to fix. You're on par with the top apps.",
    smallProject: (files) => `Only ${files} source files: scores are less reliable for very small projects.`,
    comparedWith: (names) => `Compared with ${names}.`,
    local: "Everything ran on your machine. Nothing was uploaded.",
    localRemote: "The code was downloaded and scored on your machine, then deleted. Nothing was uploaded.",
  },

  steps: {
    detect: "Detecting your stack",
    read: "Reading source files",
    readDone: (files, lines) => `Read ${int(files)} files (${lines} lines)`,
    types: "Checking type safety",
    typesDone: (any, suppress) => `Type safety checked: ${any} \`any\` per 1,000 lines, ${int(suppress)} hidden type ${suppress === 1 ? "error" : "errors"}`,
    tests: "Looking for tests",
    testsDone: (tests) => (tests === 0 ? "Tests checked: no test files found" : `Tests checked: ${int(tests)} test files found`),
    components: "Measuring components",
    componentsDone: (count, typical) => `Measured ${int(count)} components (typical: ${int(typical)} lines)`,
    tooling: "Checking linter, formatter, hooks and CI",
    toolingDone: (found) => `Tooling checked: ${found} of 4 in place`,
    compare: "Comparing with 5 of the best open-source frontend apps",
    compareDone: (lines) => `Compared with 5 top apps (${millions(lines)} million lines measured ahead of time)`,
    score: "Calculating your score",
    scoreDone: (score, grade) => `Score calculated: ${score}/100, grade ${grade}`,
    download: (repo) => `Downloading ${repo} from GitHub`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `Downloaded ${repo}` : `Downloaded ${repo} (${ref})`),
    app: "Looking for the app",
    appDone: (app) => (app ? `App found: ${app}` : "App found at the repository root"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Score: ${score}/100 · Grade ${grade}** (top 5 open-source apps average ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} source files · ${int(tests)} test files · ${kloc}k lines · ${date}`,
    scores: "Scores",
    columns: { area: "Area", weight: "Weight", you: "You", topAvg: "Top 5 apps avg", metric: "Metric", topMedian: "Top 5 apps (median)" },
    topFixes: "What to fix first",
    points: (n) => `+${n} pts`,
    nothingToFix: "Nothing important to fix. You're on par with the top apps.",
    metrics: "Metrics",
    metricRows: {
      any: "`any` per 1,000 lines",
      tsSuppress: "`@ts-ignore` / `@ts-expect-error` per 1,000 lines",
      eslintDisable: "`eslint-disable` per 1,000 lines",
      testRatio: "Test files / source files",
      largeComponents: "Components over 300 lines",
      medianComponent: "Typical component length (lines)",
    },
    tooling: (i) => `Tooling: ${i.strict} TypeScript strict · ${i.lint} linter · ${i.format} formatter · ${i.hooks} pre-commit hooks · ${i.ci} type-check in CI`,
    comparedWith: "Compared with",
    footer: (url) => `Generated by [frontend-scorecard](${url}). Every formula is explained in [SCORING.md](${url}/blob/main/SCORING.md).`,
  },

  pdf: {
    title: "Frontend Scorecard",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} source files  ·  ${kloc}k lines of code  ·  ${date}`,
    outOf100: "out of 100",
    gradeBadge: (g) => `Grade ${g}`,
    topAverage: "Top 5 open-source apps average: ",
    smallProject: "This project is very small, so the score is less reliable.",
    you: "you",
    glanceTitle: "At a glance",
    glanceText: "Each corner is one area of code quality. The further your purple shape reaches toward a corner, the better. The dashed line is the average of the 5 top apps.",
    radarValues: (you, top) => `You ${you} · Top apps ${top}`,
    legendYou: "Your project",
    legendTop: "Top 5 apps (average)",
    aboutTitle: "What is this report?",
    about: (count, names) =>
      `It compares your code with ${count} of the best open-source frontend apps (${names}) in 5 areas. Your code was read on your own machine and nothing was uploaded. Page 2 explains each score, page 3 shows what to fix first.`,
    explainedTitle: "Your scores, explained",
    explainedText: "Each area is scored from 0 to 100. 100 means you are as good as the top apps or better. The dark mark on each bar shows the top apps' average.",
    ofTotal: (p) => `${p}% of your total score`,
    youLabel: "You:",
    topLabel: "Top apps:",
    fixTitle: "What to fix first",
    fixText: "Sorted by how many points each fix adds to your total score. You don't need to fix everything: start at the top.",
    nothingToFix: "Nothing important to fix. You're on par with the top apps.",
    points: (n) => `+${n} points`,
    startWith: "Start with",
    howTitle: "How the score works",
    how: (apps, repo) => [
      "Each area gets 0 to 100 by comparing your numbers with the typical (median) numbers of the 5 top apps. Matching them gives 100.",
      "Your total is a weighted average: type safety 25%, testing 25%, component size 20%, lint discipline 15%, tooling 15%.",
      "The score only counts things a tool can measure reliably. It doesn't judge design, product quality or how the app feels to use.",
      `The 5 top apps: ${apps}. All are popular, actively developed and well tested.`,
      `Every formula is public: ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `Made with frontend-scorecard · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "FRONTEND SCORECARD",
    outOf: "out of 100",
    grade: (g) => `Grade ${g}`,
    topAverage: ["Top 5 open-source", "apps average:"],
    footer: (count) => `vs. ${count} of the best open-source frontend apps`,
    summary: (files, kloc) => `${int(files)} files · ${kloc}k lines`,
  },

  challenge: {
    header: "FRONTEND SCORECARD",
    persona: {
      typeSafety: "Type Safety Purist",
      testing: "Test Champion",
      componentSize: "Component Minimalist",
      lintDiscipline: "Lint Perfectionist",
      tooling: "Tooling Pro",
    },
    personaRising: "Rising Challenger",
    rankLine: (top, count) => `TOP ${top}% of ${count} scored popular open-source frontend projects`,
    potential: (score, fixes) => `Target: ${score} / 100 with ${fixes} ${fixes === 1 ? "fix" : "fixes"}`,
    nothingLeft: "Nothing left to fix",
    cta: "What's your score?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} since last run (${from} → ${to})`,
    shareText: (p) =>
      [
        `My frontend scorecard: ${p.score}/100${p.top !== null ? ` · TOP ${p.top}% of ${p.count} scored popular open-source frontend projects` : " vs. the 5 best open-source frontend apps"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` Quickest win: ${p.quickWin.title} (+${p.quickWin.gain}). Target: ${p.potential}/100.` : " Nothing left to fix."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} what's your score? 48 hours to beat mine.` : "What's your score? 48 hours to beat mine.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Ready to post:",
    shareX: "Post on X:",
    shareLinkedIn: "Post on LinkedIn:",
    attach: (file) => `Attach the image yourself: ${file}`,
    linkTip: "Tip: keep links out of the post (X and LinkedIn show those posts to fewer people). Put the GitHub link in a reply.",
  },

  ask: {
    question: "Want a report to share?",
    pdf: "PDF report",
    card: "Image card",
    both: "Both",
    none: "No thanks",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  See how your frontend stacks up against the best open-source apps.

  Usage
    npx frontend-scorecard [project] [options]

    project            a folder (default: the current folder)
                       or a GitHub repo: https://github.com/owner/repo, owner/repo

  Options
    --pdf              also save a PDF report you can share
    --card             also save an image card (PNG) for social media
    --challenge [@a,@b,@c]
                       competitive card + ready-to-post text; nominate up to 3 people
    --hide-name        leave the project name off the challenge card (for work projects)
    -l, --lang <code>  report language: ${langs} (default: en)
    -o, --out <dir>    where to save reports
                       (default: <project>/docs/frontend-scorecard, or ./scorecards/<repo> for GitHub)
    --json             print the result as JSON for scripts and save nothing
    --fail-under <n|A-F>   exit with code 1 if the score is below n (or the grade), for CI

  More options
    --app <folder>     pick the app inside a monorepo, e.g. apps/web
    --no-animation     show the result at once (automatic in CI)
    --force            score the folder even if no React or Next.js app is found
    -v, --version      show the version
    -h, --help         show this help

  Examples
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang tr
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Your code never leaves your machine. GitHub repos are downloaded, scored locally and deleted.
`,
    notReact: (dir) => [
      `No React or Next.js project found in ${dir}.`,
      "Run it in your app's folder (in a monorepo, e.g. apps/web), or score a GitHub repo: npx frontend-scorecard owner/repo",
      "v1 supports React and Next.js apps. Use --force to score this folder anyway.",
    ],
    noSource: (dir) => `No source files found in ${dir}.`,
    invalidTarget: (input) => [
      `"${input}" is not a folder or a GitHub repository.`,
      "Use a folder (apps/web), a GitHub link (https://github.com/owner/repo) or owner/repo.",
    ],
    badLang: (input, langs) => `Unknown language "${input}". Available: ${langs}.`,
    badFailUnder: (input) => `Invalid --fail-under value "${input}". Use a number from 0 to 100 or a grade A-F.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `Score ${Math.round(score)} is below the required ${num(required)} (grade ${gradeNow}, need ${gradeNeeded}).`,
    saved: "Saved:",
    tipExtras: "Tip: add --pdf for a shareable report, or --card for an image card.",
    otherApps: (apps) => `Other apps in this repo: ${apps}. Score one with --app <folder>.`,
    github: {
      notFound: (repo) => [`Couldn't find ${repo} on GitHub.`, "Check the name. For a private repo, make sure git can access it (git clone works)."],
      noApp: (repo) => [`No React or Next.js app found in ${repo}.`, "If the app is in a subfolder, point to it: --app apps/web"],
      appNotFound: (app, repo) => `There is no folder "${app}" in ${repo}.`,
      tooBig: (repo) => [`${repo} is too large to download (over 100,000 files or 300 MB).`, "Clone it yourself and run frontend-scorecard in the app folder."],
      failed: (repo, reason) => `Downloading ${repo} failed: ${reason}`,
    },
  },
};
