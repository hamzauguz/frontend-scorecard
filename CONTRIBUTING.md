# Contributing to frontend-scorecard

Thanks for wanting to help! frontend-scorecard is a small project with a clear goal: **an honest, transparent score that compares a frontend codebase with the best open-source apps**. Every contribution that makes the score more trustworthy, the reports clearer, or the tool useful to more people is welcome.

You don't need to be an expert. Fixing a typo in a translation is as welcome as adding a new framework.

## Where help is most wanted

| Area | What it means | Good first step |
|---|---|---|
| 🧩 **New frameworks** | Vue, Svelte, Angular, Solid… today only React and Next.js apps are scored | Open a [framework support issue](../../issues/new?template=framework_support.yml) and propose 5 reference apps |
| 📄 **Better PDF and image card** | Layout, charts, readability, accessibility, new report sections | Generate a report, find what's unclear, open an issue with a screenshot |
| 🌍 **Translations** | New report languages, fixing wording in existing ones, READMEs | Read the report in your language and fix what sounds unnatural |
| 🎯 **Score accuracy** | Repos that score clearly too high or too low, false positives in the metrics | Open a ["the score looks wrong" issue](../../issues/new?template=wrong_score.yml) |
| 🏆 **Reference apps** | Better candidates for the 5 apps we compare against | Open a [reference app suggestion](../../issues/new?template=reference_app.yml) |
| 📚 **Docs** | README, SCORING.md, examples | Any PR |

For anything bigger than a small fix, **please open an issue first** so we can agree on the approach before you spend time on it.

## Getting started

Requirements: Node.js 20 or later, and `git`.

```bash
git clone https://github.com/<your-username>/frontend-scorecard.git
cd frontend-scorecard
npm install
npm run build        # bundles src/ into dist/cli.js
npm test             # vitest
npm run typecheck    # tsc --noEmit
```

Try your changes on a real project:

```bash
node dist/cli.js ../some-react-app
node dist/cli.js calcom/cal.com --pdf --card --lang de
```

`npm link` makes the `frontend-scorecard` command use your local build everywhere.

## Project structure

```
src/
  cli.ts            command-line options, output files, help, the PDF/card question
  target.ts         is the argument a folder or a GitHub repo?
  github.ts         downloads a repo, finds the app inside a monorepo
  detect/           detects the framework, router and TypeScript
  metrics/          the measurements (files, patterns, tooling)
  score/            turns measurements into 0–100 scores and the list of fixes
  report/           terminal, Markdown, PDF, image card, step-by-step progress
  i18n/             every user-facing string, one file per language
references/         measurements of the 5 reference apps (generated)
scripts/            maintainer scripts: rebuild references, README images
assets/fonts/       fonts embedded in the PDF and the card
SCORING.md          every formula, in plain words
```

The core rule: **the same code measures the reference apps and the user's project.** If you change a metric, the reference profile must be rebuilt with `npm run build:references`, so the comparison stays fair.

## How to…

### Add a report language

1. Copy `src/i18n/en.ts` to `src/i18n/<code>.ts` and translate every string. Keep code terms (`any`, `eslint-disable`, `tsc`) in English.
2. Register it in `src/i18n/index.ts`.
3. Run `npm run typecheck`: TypeScript fails if any string is missing.
4. Check that the PDF still fits on 3 pages and the card has no overlapping text:
   ```bash
   node dist/cli.js ../some-app --lang <code> --pdf --card
   ```
5. Optional but appreciated: add `README.<code>.md` and a banner in `scripts/banners.py`.

Scripts that need fonts not included in `assets/fonts/` (Chinese, Japanese, Korean, Arabic…) need a plan for fonts first: please open an issue.

### Add support for a framework

This is the most wanted contribution, and the biggest. Please open an issue first. The rough plan:

1. **Pick 5 reference apps** with the same criteria as for React: real applications (not libraries), thousands of stars, active in the last 3 months, strict TypeScript, real tests. Explain your picks in the issue.
2. **Detection:** teach `src/detect/` to recognise the framework.
3. **Metrics:** teach `src/metrics/` which files are components (for example `.vue`, `.svelte`) and check that the patterns still make sense for that framework.
4. **Reference profile:** extend `scripts/build-references.ts` to build `references/<framework>-app.json`, and choose the profile from the detected stack.
5. **Tests and docs:** add tests, update `SCORING.md` and the READMEs.

It's fine to split this into several PRs.

### Improve the PDF or the image card

- The PDF lives in `src/report/pdf.ts`, the card in `src/report/card.ts`. All text comes from `src/i18n/`.
- The PDF must stay **readable for people who don't write code**: plain words, each number next to what "good" looks like.
- Check every language: German and Portuguese have the longest words. The PDF should fit on 3 pages.
- Include before/after screenshots in your PR.
- To refresh the README images: `FORCE_COLOR=1 npx tsx scripts/readme-assets.ts <demo-app>` and `python3 scripts/pdf-preview.py`.

### Change the scoring

Scoring changes affect everyone's score, so they need evidence:

- Explain the problem with real repos ("these 3 well-known repos score too low because…").
- Show the scores of the 5 reference apps and a few other repos **before and after** (`node dist/cli.js owner/repo --json`).
- Update `SCORING.md` in the same PR.

## Pull requests

- Keep PRs focused: one change per PR is easier to review.
- Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages: `feat: add Vue detection`, `fix(pdf): long labels overlap`, `docs: clarify monorepos`.
- Make sure `npm run typecheck`, `npm test` and `npm run build` pass. CI runs them on every PR.
- Add or update tests when you change behaviour.
- Never send user code anywhere. The tool works offline, and that promise is part of the product.

## Reporting bugs and ideas

Use the [issue templates](../../issues/new/choose). For security problems, see [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Code of conduct

Be kind and assume good intent. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
