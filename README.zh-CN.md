<p align="center">
  <img src=".github/assets/banner-zh-CN.svg" alt="frontend-scorecard：看看你的前端代码和最优秀的开源应用相比如何" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4F46E5" alt="许可证：MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-supported-4F46E5" alt="支持 React 和 Next.js">
  <img src="https://img.shields.io/badge/offline-your%20code%20stays%20local-16A34A" alt="离线运行：代码不离开你的电脑">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  把你的 React 或 Next.js 项目与 <b>5 个代码质量最好的开源前端应用</b>进行比较。<br>
  你会得到一个百分制分数，以及最能提升分数的 <b>5 项改进</b>。不是 50 条警告，只说最重要的。
</p>

<br>

> **关于语言：** 本 README 有中文版，但报告（终端输出、Markdown、PDF、图片卡片）目前支持英语、土耳其语、德语、西班牙语、葡萄牙语和法语。默认为英语。

## 快速开始

在项目文件夹中运行一条命令，无需安装：

```bash
npx frontend-scorecard
```

也可以给任意 GitHub 仓库打分：

```bash
npx frontend-scorecard calcom/cal.com
```

<p align="center">
  <img src=".github/assets/terminal-en.svg" alt="frontend-scorecard 终端输出：70/100，等级 B，各项分数和 3 项优先改进" width="760">
</p>

<sub>示例输出：基于一个开源 Next.js SaaS 模板搭建的演示应用。</sub>

## 为什么选择 frontend-scorecard？

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 与最好的应用比较</h3>
      不是抽象的规则：你的代码会与 Cal.com、Twenty、Excalidraw 等<b>真实且写得很好的应用</b>进行比较。“好”是什么样子，用数字告诉你。
    </td>
    <td width="50%" valign="top">
      <h3>🎯 只说重要的</h3>
      没有成百上千条警告，只给出<b>提分最多的 5 项改进</b>，并告诉你从哪里开始。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 代码不离开你的电脑</h3>
      完全离线运行。无需 AI、账号或 API 密钥，<b>不会上传任何内容</b>。同样的代码永远得到同样的分数。
    </td>
    <td width="50%" valign="top">
      <h3>📄 可以分享的成绩单</h3>
      <code>--pdf</code> 生成一份<b>通俗易懂的 3 页报告</b>；<code>--card</code> 生成一张适合社交媒体的<b>图片卡片</b>。
    </td>
  </tr>
</table>

## 工作原理

```mermaid
flowchart LR
    A["📁 你的代码"] --> B["🔍 测量<br/>any、测试、组件大小、<br/>lint、工具链"]
    B --> C["⚖️ 比较<br/>与 5 个优秀应用的<br/>典型数值对比"]
    C --> D["📊 分数<br/>0–100 和等级 (A–F)"]
    D --> E["✅ 5 项改进<br/>收益最大的排在前面"]
```

这 5 个优秀应用（共 126 万行代码）已经**用同一套代码**提前测量，结果随包一起发布。运行时只读取你的代码：分析不到一秒，每一步及其结果都会在终端中逐条显示。

## 测量内容

| 方面 | 权重 | 关注点 |
|---|:---:|---|
| 🛡️ **类型安全** | 25% | `any`、`@ts-ignore` 注释、TypeScript strict 模式 |
| 🧪 **测试** | 25% | 每个源文件对应的测试文件数 |
| 🧩 **组件大小** | 20% | 超过 300 行的组件、组件的典型长度 |
| 🧹 **Lint 规范** | 15% | 行内关闭的 lint 规则（`eslint-disable`） |
| 🔧 **工具链** | 15% | Linter、格式化工具、提交前钩子、CI 中的类型检查 |

每个方面都与 5 个优秀应用的典型值（中位数）比较：达到它们的水平就是 **100 分**。所有公式都公开在 [SCORING.md](SCORING.md) 中。

## 📄 PDF 报告和 🖼️ 图片卡片

分享结果有两种方式：加上对应选项，或者在结果出来后回答提示的问题。

### PDF 报告

一份 3 页的通俗报告，不写代码的人也能看懂：可以交给客户、上级或团队。

```bash
npx frontend-scorecard --pdf
```

<p align="center">
  <img src=".github/assets/report-preview-en.png" alt="3 页 PDF 报告预览（英文）" width="100%">
</p>

| 页 | 内容 |
|:---:|---|
| **1** | 分数、A–F 等级刻度，以及与优秀应用对比的雷达图 |
| **2** | 用通俗语言解释每个方面：你的数字与优秀应用的数字并排展示 |
| **3** | 先改什么、从哪里开始，以及分数是怎么算的 |

### 图片卡片

一张 1200×630 的 PNG，适合发到 LinkedIn、X 或 Slack，是社交平台预览效果最好的尺寸。

```bash
npx frontend-scorecard --card
```

<p align="center">
  <img src=".github/assets/card-en.png" alt="图片分数卡片：70/100，等级 B，以及 5 个方面的分数（英文）" width="640">
</p>

## 用法

```bash
npx frontend-scorecard [项目] [选项]
```

`项目` 可以是一个文件夹（默认：当前文件夹），也可以是 GitHub 仓库：`https://github.com/owner/repo` 或简写 `owner/repo`。无需安装：`npx` 会下载并运行工具。

运行后：

1. 每一步及其结果都会在终端中逐条显示。
2. 你会看到总分、各方面分数和优先改进项。
3. 自动保存一份 Markdown 报告。
4. 如果没有要求 PDF 或卡片，会问你一个问题：

```
  Want a report to share?  [1] PDF report  [2] Image card  [3] Both  [Enter] No thanks
```

在 CI 中、使用 `--json` 时或输出被重定向到文件时，不会提问。

### 示例

**给自己的项目打分**

```bash
cd my-app
npx frontend-scorecard
```
→ `docs/frontend-scorecard/scorecard.md`

**PDF 报告和图片卡片**

```bash
npx frontend-scorecard --pdf          # PDF 报告
npx frontend-scorecard --card         # 图片卡片
npx frontend-scorecard --pdf --card   # 两者都要
```
→ `scorecard.pdf` 和 `scorecard-card.png`，与 Markdown 报告放在一起

**其他文件夹，或 monorepo 中的某个应用**

```bash
npx frontend-scorecard ../other-project
npx frontend-scorecard apps/web
```

**GitHub 仓库**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # 完整链接
npx frontend-scorecard calcom/cal.com                                       # 简写
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # 指定文件夹
npx frontend-scorecard calcom/cal.com --app apps/web --pdf                  # 选择应用并生成 PDF
```
→ 当前文件夹下的 `scorecards/calcom-cal.com-apps-web/`

仓库会被下载到临时文件夹，在你的电脑上打分后删除。在 monorepo 中会自动选择最大的 React/Next.js 应用，并列出其他应用。如果装了 `git`，会使用你自己的 GitHub 登录，所以私有仓库也能用。

**把报告保存到其他位置**

```bash
npx frontend-scorecard -o reports/december --pdf
```

**CI 和脚本**

```bash
npx frontend-scorecard --json > score.json                 # 完整结果（JSON）
npx frontend-scorecard --json | jq '.scorecard.overall'    # 只取总分
npx frontend-scorecard --no-animation                      # 不显示逐步进度
npx frontend-scorecard --fail-under 70                     # 分数低于 70 时以退出码 1 退出
npx frontend-scorecard --fail-under B                      # 同上，使用等级（A-F，不区分大小写）
```

`--json` 不保存任何文件，也不会提问。在 CI 中，动画和提问会自动关闭。使用 `--fail-under` 时，报告仍会正常输出和保存；与 `--json` 联用时，stdout 的 JSON 输出保持不变，失败信息输出到 stderr。退出码：`0` = 通过，`1` = 分数低于要求，`2` = 参数无效或其他错误。

### 全部选项

| 选项 | 作用 |
|---|---|
| `--pdf` | 同时保存一份可分享的 PDF 报告 |
| `--card` | 同时保存一张用于社交媒体的图片卡片（PNG） |
| `-l, --lang <code>` | 报告语言：`en`、`tr`、`de`、`es`、`pt`、`fr`（默认：`en`） |
| `-o, --out <dir>` | 报告保存位置（默认：项目中的 `docs/frontend-scorecard/`，GitHub 仓库为 `scorecards/<repo>/`） |
| `--json` | 以 JSON 输出结果供脚本使用，不保存任何文件 |
| `--fail-under <n\|A-F>` | 用于 CI：当分数低于 `n`（或对应等级）时以退出码 1 退出 |
| `--app <folder>` | 选择 monorepo 中的应用，例如 `apps/web` |
| `--no-animation` | 跳过逐步进度，直接显示结果（CI 中自动生效） |
| `--force` | 即使没找到 React 或 Next.js 应用也给文件夹打分 |
| `-v, --version` | 显示版本 |
| `-h, --help` | 显示帮助 |

需要 Node.js 20 或更高版本。

## 🌍 语言

| 语言 | 代码 | 报告 | README |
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

“报告”包括终端输出、帮助、Markdown 报告、PDF 和图片卡片。中文报告需要额外的中文字体，计划在后续版本中加入。也欢迎你在 `src/i18n/` 中添加一个文件并提交 PR：TypeScript 会检查每段文字是否都已翻译。

## 用来比较的 5 个应用

| | 应用 | 简介 | ⭐ GitHub | 自身得分 |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | 问卷平台 | 1.3 万 | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | 开源 CRM | 6.2 万 | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | 日程预约 | 5 万 | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | 可用性监控和状态页 | 9 千 | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | 协作白板 | 13.5 万 | **72** |

没有一个拿到 100 分：每个都有薄弱之处。**你的目标是它们的水平，而不是完美。**

<details>
<summary><b>这 5 个应用是怎么选出来的？</b></summary>
<br>

标准：是一个**应用**（不是库或 SDK）、在 GitHub 上有数千颗星、最近 3 个月仍在活跃开发、开启了 TypeScript `strict` 模式，并且有真正的测试。共审查了 19 个候选，测量了其中 11 个。只测量前端文件夹。

审查过但未入选的：dub 和 Outline（strict 模式关闭）、tldraw（是 SDK 而不是应用）、Plane（测试很少）、Umami（`any` 比例最高）。想推荐一个应用？欢迎提 issue。

</details>

## 常见问题

<details>
<summary><b>我的代码会被发送到别处吗？</b></summary>
<br>
不会。工具完全在你的电脑上运行；代码、分数和项目名都不会发送到任何地方。只有在你要求给某个 GitHub 仓库打分时，它才会联网下载该仓库，下载的代码用完即删。
</details>

<details>
<summary><b>我的分数很低，是不是代码很差？</b></summary>
<br>
不一定。分数只看工具能够可靠测量的内容，不评价设计、产品质量或用户体验。分数低意味着“优秀应用做的一些事情你还没有做”。从列表中的第一项改进开始，通常是提分最快的方式。
</details>

<details>
<summary><b>我用的是 monorepo，怎么运行？</b></summary>
<br>
直接指定应用文件夹：<code>npx frontend-scorecard apps/web</code>。对于 GitHub 仓库使用 <code>--app apps/web</code>；不指定时会自动选择最大的应用。即使 linter、格式化工具和 CI 配置放在根目录，也能被找到。
</details>

<details>
<summary><b>支持 Vue、Svelte 或 Angular 吗？</b></summary>
<br>
暂不支持：第一个版本专注于 React 和 Next.js 应用，其他框架已在计划中。
</details>

<details>
<summary><b>用到 AI 了吗？</b></summary>
<br>
计算分数时没有：同样的代码永远得到同样的分数。计划提供可选的 <code>--ai</code>，借助你自己的 Claude Code 或 Codex CLI 增加一份定性评审。
</details>

## 参与贡献

frontend-scorecard 是开源项目，非常欢迎贡献。最需要帮助的方向：

| | 方向 | 示例 |
|:---:|---|---|
| 🧩 | **新框架** | Vue、Svelte、Angular、Solid：框架识别、测量规则和 5 个参考应用 |
| 📄 | **更好的 PDF 和图片卡片** | 排版、图表、可读性、新的报告章节 |
| 🌍 | **翻译** | 新的报告语言（包括中文），改进现有翻译 |
| 🎯 | **评分准确性** | 分数明显偏高或偏低的仓库 |
| 🏆 | **参考应用** | 更合适的比较对象 |

请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)（英文）：里面介绍了开发环境、项目结构以及分步指南，例如如何添加语言或框架。请保持友善，参见[行为准则](CODE_OF_CONDUCT.md)。

```bash
npm install && npm run build && npm test
```

## 许可证

[MIT](LICENSE)
