<p align="center">
  <img src="https://raw.githubusercontent.com/hamzauguz/frontend-scorecard/main/.github/assets/banner-en.svg" alt="frontend-scorecard: see how your frontend stacks up against the best open-source apps" width="100%">
</p>

<p align="center">
  <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-4F46E5" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-supported-4F46E5" alt="React and Next.js supported">
  <img src="https://img.shields.io/badge/offline-your%20code%20stays%20local-16A34A" alt="Offline: your code stays local">
</p>

<p align="center">
  <b>English</b> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.tr.md">Türkçe</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.de.md">Deutsch</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.es.md">Español</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.pt-BR.md">Português</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.fr.md">Français</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.zh-CN.md">简体中文</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.ja.md">日本語</a> · <a href="https://github.com/hamzauguz/frontend-scorecard/blob/main/README.ko.md">한국어</a>
</p>

<p align="center">
  Compares your React or Next.js project with <b>5 of the best-written open-source frontend apps</b>.<br>
  You get a score out of 100 and the <b>5 fixes</b> that would raise it most. Not 50 warnings: just what matters.
</p>

<br>

## Quick start

One command in your project folder, nothing to install:

```bash
npx frontend-scorecard
```

Or score any GitHub repo:

```bash
npx frontend-scorecard calcom/cal.com
```

<p align="center">
  <img src="https://raw.githubusercontent.com/hamzauguz/frontend-scorecard/main/.github/assets/terminal-en.svg" alt="frontend-scorecard terminal output: 70/100, grade B, scores per area and the top 3 fixes" width="760">
</p>

<sub>Example output for a demo app built on an open-source Next.js SaaS starter.</sub>

## Why frontend-scorecard?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 Compares you with the best</h3>
      Not abstract rules: your code is compared with <b>real, well-written apps</b> like Cal.com, Twenty and Excalidraw. You see what "good" means in numbers.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Tells you only what matters</h3>
      Instead of hundreds of warnings, you get the <b>5 fixes that add the most points</b>, with where to start.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Your code stays on your machine</h3>
      Fully offline. No AI, no account, no API key, and <b>nothing is uploaded</b>. The same code always gets the same score.
    </td>
    <td width="50%" valign="top">
      <h3>📄 A report card you can share</h3>
      <code>--pdf</code> gives a <b>3-page plain-language report</b> anyone can read; <code>--card</code> gives an <b>image card</b> ready for social media. In 6 languages.
    </td>
  </tr>
</table>

## How it works

```mermaid
flowchart LR
    A["📁 Your code"] --> B["🔍 Measure<br/>any, tests, component size,<br/>lint, tooling"]
    B --> C["⚖️ Compare<br/>with the typical values<br/>of the 5 top apps"]
    C --> D["📊 Score<br/>0–100 and a grade (A–F)"]
    D --> E["✅ 5 fixes<br/>biggest gain first"]
```

The 5 top apps (1.26 million lines in total) were measured ahead of time **with the same code** and ship with the package. When you run it, only your code is read: the analysis takes under a second, and each step is shown in the terminal with what it found.

## What is measured

| Area | Weight | What it looks at |
|---|:---:|---|
| 🛡️ **Type safety** | 25% | `any`, `@ts-ignore` comments, TypeScript strict mode |
| 🧪 **Testing** | 25% | Test files per source file |
| 🧩 **Component size** | 20% | Components over 300 lines, typical component length |
| 🧹 **Lint discipline** | 15% | Lint rules switched off inline (`eslint-disable`) |
| 🔧 **Tooling** | 15% | Linter, formatter, pre-commit hooks, type-check in CI |

Each area is compared with the typical (median) value of the 5 top apps: matching them is **100 points**. Every formula is public in [SCORING.md](https://github.com/hamzauguz/frontend-scorecard/blob/main/SCORING.md).

## 📄 PDF report and 🖼️ image card

Two ways to share the result. Add the option, or answer the question you get after the result.

### PDF report

A 3-page plain-language report that people who don't write code can read: hand it to a client, a manager or your team.

```bash
npx frontend-scorecard --pdf
```

<p align="center">
  <img src="https://raw.githubusercontent.com/hamzauguz/frontend-scorecard/main/.github/assets/report-preview-en.png" alt="Preview of the 3-page PDF report" width="100%">
</p>

| Page | What's on it |
|:---:|---|
| **1** | Score, A–F grade scale and a radar chart against the top apps |
| **2** | Each area explained in plain words: your numbers next to the top apps' numbers |
| **3** | What to fix first, where to start, and how the score works |

### Image card

A 1200×630 PNG for LinkedIn, X or Slack: the size social networks preview best.

```bash
npx frontend-scorecard --card
```

<p align="center">
  <img src="https://raw.githubusercontent.com/hamzauguz/frontend-scorecard/main/.github/assets/card-en.png" alt="Image score card: 70/100, grade B and the scores of the 5 areas" width="640">
</p>

## Usage

```bash
npx frontend-scorecard [project] [options]
```

`project` is a folder (default: the current folder) or a GitHub repo: `https://github.com/owner/repo` or just `owner/repo`. Nothing to install: `npx` downloads and runs the tool.

When you run it:

1. Each step is shown in the terminal with what it found.
2. You get the score, the scores per area and the top fixes.
3. A Markdown report is saved.
4. If you didn't ask for a PDF or a card, you get one question:

```
  Want a report to share?  [1] PDF report  [2] Image card  [3] Both  [Enter] No thanks
```

Nothing is asked in CI, with `--json`, or when the output is piped to a file.

### Examples

**Score your own project**

```bash
cd my-app
npx frontend-scorecard
```
→ `docs/frontend-scorecard/scorecard.md`

**A report in another language**

```bash
npx frontend-scorecard --lang de     # en, tr, de, es, pt, fr
```

**PDF report and image card**

```bash
npx frontend-scorecard --pdf          # PDF report
npx frontend-scorecard --card         # image card
npx frontend-scorecard --pdf --card   # both
```
→ `scorecard.pdf` and `scorecard-card.png`, next to the Markdown report

**Another folder, or one app in a monorepo**

```bash
npx frontend-scorecard ../other-project
npx frontend-scorecard apps/web
```

**A GitHub repo**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # full link
npx frontend-scorecard calcom/cal.com                                       # short form
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # a specific folder
npx frontend-scorecard calcom/cal.com --app apps/web --pdf                  # pick the app, add a PDF
```
→ `scorecards/calcom-cal.com-apps-web/` in the current folder

The repo is downloaded to a temp folder, scored on your machine and deleted. In a monorepo the biggest React/Next.js app is picked automatically and the others are listed. With `git` installed, your own GitHub login is used, so your private repos work too.

**Save reports somewhere else**

```bash
npx frontend-scorecard -o reports/december --pdf
```

**CI and scripts**

```bash
npx frontend-scorecard --json > score.json                 # the full result as JSON
npx frontend-scorecard --json | jq '.scorecard.overall'    # just the total score
npx frontend-scorecard --no-animation                      # without the step-by-step progress
npx frontend-scorecard --fail-under 70                     # exit code 1 if the score is below 70
npx frontend-scorecard --fail-under B                      # same, using a grade (A-F, any case)
```

`--json` saves no files and asks nothing. In CI, the animation and the question are turned off automatically. With `--fail-under`, the report is still printed and saved as usual; when combined with `--json`, the JSON output on stdout stays unchanged and the failure line is written to stderr so `jq` keeps working. Exit codes: `0` = passed, `1` = score below the limit, `2` = invalid option or other error.

```yaml
name: Frontend Scorecard
on: [pull_request]
jobs:
  scorecard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npx frontend-scorecard --fail-under B
      - if: always()
        uses: actions/upload-artifact@v4
        with:
          name: frontend-scorecard
          path: docs/frontend-scorecard/scorecard.md
```

**Make a language permanent**

```bash
export FRONTEND_SCORECARD_LANG=de   # add it to your .zshrc or .bashrc
npx frontend-scorecard              # always in German from now on
```

### All options

| Option | What it does |
|---|---|
| `--pdf` | Also save a PDF report you can share |
| `--card` | Also save an image card (PNG) for social media |
| `-l, --lang <code>` | Report language: `en`, `tr`, `de`, `es`, `pt`, `fr` (default: `en`) |
| `-o, --out <dir>` | Where to save reports (default: `docs/frontend-scorecard/` in your project, `scorecards/<repo>/` for GitHub) |
| `--json` | Print the result as JSON for scripts and save nothing |
| `--fail-under <n\|A-F>` | Exit with code 1 if the score is below `n` (or the grade), for CI |
| `--app <folder>` | Pick the app inside a monorepo, e.g. `apps/web` |
| `--no-animation` | Skip the step-by-step progress and show the result at once (automatic in CI) |
| `--force` | Score the folder even if no React or Next.js app is found |
| `-v, --version` | Show the version |
| `-h, --help` | Show the help (in your language with `--lang`) |

Requires Node.js 20 or later.

## 🌍 Languages

| Language | Code | Report | README |
|---|:---:|:---:|:---:|
| 🇬🇧 English | `en` | ✅ | ✅ |
| 🇹🇷 Türkçe | `tr` | ✅ | ✅ |
| 🇩🇪 Deutsch | `de` | ✅ | ✅ |
| 🇪🇸 Español | `es` | ✅ | ✅ |
| 🇧🇷 Português | `pt` | ✅ | ✅ |
| 🇫🇷 Français | `fr` | ✅ | ✅ |
| 🇨🇳 简体中文 | | | ✅ |
| 🇯🇵 日本語 | | | ✅ |
| 🇰🇷 한국어 | | | ✅ |

"Report" means the terminal output, the help, the Markdown report, the PDF and the image card. Want your language? Add one file in `src/i18n/` and open a PR: TypeScript checks that every string is translated.

## The 5 apps you're compared with

| | App | What it is | ⭐ GitHub | Its own score |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Survey platform | 13k | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | Open-source CRM | 62k | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Scheduling | 50k | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Uptime monitoring and status pages | 9k | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Collaborative whiteboard | 135k | **72** |

None of them scores 100: each one is weaker somewhere. **Your target is their level, not perfection.**

<details>
<summary><b>How were these 5 apps picked?</b></summary>
<br>

Criteria: an **application** (not a library or SDK), thousands of GitHub stars, active in the last 3 months, TypeScript `strict` mode on, and a real test suite. 19 candidates were reviewed and 11 measured. Only the frontend folders are measured.

Considered but not picked: dub and Outline (strict mode off), tldraw (an SDK, not an app), Plane (very few tests), Umami (the highest `any` rate). Want to suggest an app? Open an issue.

</details>

## FAQ

<details>
<summary><b>Is my code sent anywhere?</b></summary>
<br>
No. The tool runs entirely on your machine; your code, the score and the project name are never sent anywhere. It only goes online to download a GitHub repo you asked it to score, and the downloaded code is deleted afterwards.
</details>

<details>
<summary><b>My score is low. Is my code bad?</b></summary>
<br>
Not necessarily. The score only looks at what a tool can measure reliably; it doesn't judge design, product quality or user experience. A low score means "you don't yet do some things the top apps do". Starting with the first fix on the list is usually the fastest way up.
</details>

<details>
<summary><b>I use a monorepo. How do I run it?</b></summary>
<br>
Point it at the app: <code>npx frontend-scorecard apps/web</code>. For a GitHub repo use <code>--app apps/web</code>; without it, the biggest app is picked automatically. Linter, formatter and CI settings are found even when they live in the root folder.
</details>

<details>
<summary><b>Are Vue, Svelte or Angular supported?</b></summary>
<br>
Not yet: the first version focuses on React and Next.js apps. The others are planned.
</details>

<details>
<summary><b>Does it use AI?</b></summary>
<br>
Not for the score: the same code always gets the same score. An optional <code>--ai</code> is planned, which will add a qualitative review using your own Claude Code or Codex CLI.
</details>

## Contributing

frontend-scorecard is open source and contributions are very welcome. Help is most wanted here:

| | Area | Examples |
|:---:|---|---|
| 🧩 | **New frameworks** | Vue, Svelte, Angular, Solid: detection, metrics and 5 reference apps |
| 📄 | **Better PDF and image card** | Layout, charts, readability, new report sections |
| 🌍 | **Translations** | New report languages, better wording in existing ones |
| 🎯 | **Score accuracy** | Repos that score clearly too high or too low |
| 🏆 | **Reference apps** | Better candidates to compare against |

Start with [CONTRIBUTING.md](https://github.com/hamzauguz/frontend-scorecard/blob/main/CONTRIBUTING.md): it explains the setup, the project structure and step-by-step guides (for example how to add a language or a framework). Please be kind: see the [code of conduct](https://github.com/hamzauguz/frontend-scorecard/blob/main/CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## License

[MIT](https://github.com/hamzauguz/frontend-scorecard/blob/main/LICENSE)
