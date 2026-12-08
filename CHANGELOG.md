# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Score a React or Next.js app out of 100 against 5 of the best open-source frontend apps (Formbricks, Twenty, Cal.com, OpenStatus, Excalidraw).
- 5 areas: type safety, testing, component size, lint discipline and tooling, with the top 5 fixes that add the most points.
- Score any GitHub repo: `npx frontend-scorecard owner/repo`, with automatic app detection in monorepos.
- Markdown report, 3-page PDF report (`--pdf`) and a 1200×630 image card (`--card`).
- Reports in 6 languages: English, Turkish, German, Spanish, Portuguese and French (`--lang`).
- Step-by-step progress in the terminal, and a question after the result to create a PDF or a card.
- `--json` output for scripts and CI.
- READMEs in 9 languages.
