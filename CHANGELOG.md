# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `--fail-under <score|A-F>`: exit with code 1 when the score is below the limit (CI gate); `--json` output is unchanged; invalid values exit with code 2.

## [0.1.0] - 2026-12-11

### Added

- `--challenge [@a,@b,@c]`: a 1080×1080 challenge card (the score in a ring, one line of context: "top X% of 100+ scored popular open-source frontend projects" from `references/pool.json` when in the top third, otherwise what the score is measured against; the target score after the suggested fixes; change since the last run), with up to 3 nominees in the post text, a ready-to-post text and links that open X or LinkedIn with it filled in. The score itself still comes only from the 5 reference apps.
- `--hide-name`: leaves the project name off the challenge card and shows its size instead, so work projects can be shared.
- `scripts/build-pool.ts` (maintainers): builds `references/pool.json` from a stratified sample of public React / Next.js repos, scored with the same CLI.

## [0.0.1] - 2026-12-09

### Added

- Score a React or Next.js app out of 100 against 5 of the best open-source frontend apps (Formbricks, Twenty, Cal.com, OpenStatus, Excalidraw).
- 5 areas: type safety, testing, component size, lint discipline and tooling, with the top 5 fixes that add the most points.
- Score any GitHub repo: `npx frontend-scorecard owner/repo`, with automatic app detection in monorepos.
- Markdown report, 3-page PDF report (`--pdf`) and a 1200×630 image card (`--card`).
- Reports in 6 languages: English, Turkish, German, Spanish, Portuguese and French (`--lang`).
- Step-by-step progress in the terminal, and a question after the result to create a PDF or a card.
- `--json` output for scripts and CI.
- READMEs in 9 languages.
