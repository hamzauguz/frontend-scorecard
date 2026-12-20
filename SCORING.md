# How the score works

frontend-scorecard is deterministic: the same code always gets the same score. No LLM is involved in the score, and every number can be reproduced with `grep` and `wc`.

## 1. What is measured

The tool reads every `.ts .tsx .mts .cts .js .jsx .mjs .cjs` file under the folder you run it in.

**Skipped:** `node_modules`, `dist`, `build`, `out`, `.next`, `_next`, `.output`, `.vercel`, `.expo`, `.turbo`, `coverage`, `public`, `vendor`, `storybook-static`, `*.d.ts`, `*.min.js`, Storybook stories, `*.config.*` files, generated code (folders named `generated`, `__generated__`, `generated-*`, `*-generated`, and files whose first lines say `@generated`, `auto-generated` or `do not edit`), bundler or minifier output (any line longer than 1,000 characters), and test helpers (`testing/`, `mocks/`, `fixtures/`, `*.mock.*`).

**Test files:** `*.test.*`, `*.spec.*`, and anything under `__tests__/`, `__mocks__/`, `test/`, `tests/`, `e2e/`, `cypress/`, `playwright/`.

**Source files:** everything else. Lines are non-blank lines of source files. Test files are not counted in KLOC, so tests can use `any` freely.

**Components:** source files ending in `.tsx` or `.jsx`.

| Metric | Definition |
|---|---|
| `any` per KLOC | Matches of `: any`, `as any`, `<any>`, `any[]` and `any` as a generic argument (`Record<string, any>`), per 1,000 source lines |
| TS suppressions per KLOC | `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck` per 1,000 source lines |
| `eslint-disable` per KLOC | `eslint-disable`, `eslint-disable-line`, `eslint-disable-next-line` per 1,000 source lines |
| Test ratio | test files ÷ source files |
| Large component share | components over 300 lines ÷ all components |
| Median component length | median line count of components |
| Strict mode | `compilerOptions.strict` in `tsconfig.json`, following `extends` |
| Linter | ESLint, Biome or Oxlint config or dependency |
| Formatter | Prettier, Biome or dprint config or dependency |
| Pre-commit hooks | husky, lint-staged, lefthook or simple-git-hooks |
| Type-check in CI | a `.github/workflows/*.yml` file runs `tsc`, `tsgo`, `typecheck`, or a package script that does |

Tooling is looked up in the folder you analyse and in each parent folder up to the git root, so monorepo setups with root-level config count.

## 2. The baseline

The same analyzer measures the frontend folders of 5 reference repos (see the README for why each was picked). For each metric, the **median** of the 5 is the baseline. The median keeps one unusual repo from moving the bar.

| Metric | Baseline (median) |
|---|---:|
| `any` per KLOC | 0.21 |
| TS suppressions per KLOC | 0.048 |
| `eslint-disable` per KLOC | 0.279 |
| Test ratio | 0.187 |
| Large component share | 7.2% |
| Median component length | 64 lines |

Source of truth: [`references/react-app.json`](references/react-app.json), regenerated with `npm run build:references`.

## 3. From metric to score (0–100)

Three curves, chosen to fit how each metric behaves:

**Rates (`any`, TS suppressions, `eslint-disable`): log scale, lower is better.**
`score = 100 × (1 − log10(value ÷ baseline))`, clamped to 0–100.
100 at or below the baseline, 50 at about 3.2× the baseline, 0 at 10× the baseline.
Rates span orders of magnitude, so a log scale is fairer than a linear one. Baselines below 0.05 per KLOC are raised to 0.05, so a near-zero reference can't make a handful of comments fatal.

**Sizes (large component share, median component length): linear, lower is better.**
`score = 100 × (1 − (value − baseline) ÷ (2 × baseline))`, clamped.
100 at or below the baseline, 50 at 2×, 0 at 3×.

**Test ratio: linear, higher is better.**
`score = 100 × value ÷ baseline`, capped at 100. No tests scores 0.

## 4. Dimensions and weights

| Dimension | Weight | Made of |
|---|---:|---|
| Type safety | 25% | 60% `any` + 25% TS suppressions + 15% strict mode (on = 100, off = 0) |
| Testing | 25% | test ratio |
| Component size | 20% | 60% large component share + 40% median component length |
| Lint discipline | 15% | `eslint-disable` rate |
| Tooling | 15% | linter, formatter, pre-commit hooks, type-check in CI (25% each) |

**Overall** = weighted sum of the five dimensions.

**Grades:** A ≥ 85 · B ≥ 70 · C ≥ 55 · D ≥ 40 · F < 40. The `--fail-under` CLI option accepts these grades and maps each to its minimum score.

If the `extends` chain of your tsconfig can't be resolved (for example, dependencies are not installed), strict mode is reported as unknown and is not penalised.

The "reference avg" shown next to each of your scores is the average score of the 5 reference repos on the same scale. Reference repos don't score 100: each one is weaker somewhere.

## 5. Top fixes

Every possible fix gets an **impact**: the number of overall points you would gain by bringing that metric to the baseline. Fixes worth less than 1 point are dropped, and only the top 5 are shown, so the report stays short. Where it helps, the 3 files with the most hits are listed.

## 6. Known limits

- Counting is text-based, not AST-based. `any` in a comment or string is counted; this is rare in practice and affects the references the same way.
- The test ratio counts files, not coverage. A repo with many tiny test files scores well.
- Files are not weighted by importance: a 2,000-line legacy file and a fresh one count the same.

Found a case where the score is clearly wrong? Please open an issue with the repo. Score credibility matters more than anything else in this project.
