<p align="center">
  <img src=".github/assets/banner-ko.svg" alt="frontend-scorecard: 내 프론트엔드가 최고의 오픈소스 앱들과 비교해 어느 수준인지 확인하세요" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4F46E5" alt="라이선스: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20 이상">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-supported-4F46E5" alt="React와 Next.js 지원">
  <img src="https://img.shields.io/badge/offline-your%20code%20stays%20local-16A34A" alt="오프라인: 코드는 내 컴퓨터를 떠나지 않습니다">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <b>한국어</b>
</p>

<p align="center">
  React 또는 Next.js 프로젝트를 <b>가장 잘 작성된 오픈소스 프론트엔드 앱 5개</b>와 비교합니다.<br>
  100점 만점의 점수와 점수를 가장 많이 올려 줄 <b>개선 사항 5개</b>를 알려 줍니다. 경고 50개가 아니라 중요한 것만.
</p>

<br>

> **언어 안내:** 이 README는 한국어로 제공되지만, 리포트(터미널 출력, Markdown, PDF, 이미지 카드)는 현재 영어·터키어·독일어·스페인어·포르투갈어·프랑스어를 지원합니다. 기본값은 영어입니다.

## 빠른 시작

프로젝트 폴더에서 명령어 하나면 됩니다. 설치는 필요 없습니다.

```bash
npx frontend-scorecard
```

GitHub 저장소도 바로 채점할 수 있습니다.

```bash
npx frontend-scorecard calcom/cal.com
```

<p align="center">
  <img src=".github/assets/terminal-en.svg" alt="frontend-scorecard 터미널 출력: 70/100, 등급 B, 영역별 점수와 우선 개선 사항 3개" width="760">
</p>

<sub>예시 출력: 오픈소스 Next.js SaaS 스타터를 바탕으로 만든 데모 앱.</sub>

## 왜 frontend-scorecard인가요?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 최고의 앱과 비교합니다</h3>
      추상적인 규칙이 아니라 Cal.com, Twenty, Excalidraw 같은 <b>실제로 잘 작성된 앱</b>과 비교합니다. "좋은 코드"가 어떤 수준인지 숫자로 볼 수 있습니다.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 중요한 것만 알려 줍니다</h3>
      수백 개의 경고 대신 <b>점수를 가장 많이 올려 줄 개선 사항 5개</b>를 어디서부터 시작할지와 함께 보여 줍니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 코드는 내 컴퓨터에 남습니다</h3>
      완전히 오프라인으로 동작합니다. AI, 계정, API 키가 필요 없고 <b>아무것도 업로드하지 않습니다</b>. 같은 코드는 항상 같은 점수를 받습니다.
    </td>
    <td width="50%" valign="top">
      <h3>📄 공유할 수 있는 리포트</h3>
      <code>--pdf</code>로 <b>이해하기 쉬운 3페이지 리포트</b>를, <code>--card</code>로 SNS에 바로 올릴 수 있는 <b>이미지 카드</b>를 만듭니다.
    </td>
  </tr>
</table>

## 동작 방식

```mermaid
flowchart LR
    A["📁 내 코드"] --> B["🔍 측정<br/>any, 테스트, 컴포넌트 크기,<br/>lint, 도구"]
    B --> C["⚖️ 비교<br/>상위 5개 앱의<br/>일반적인 값과 비교"]
    C --> D["📊 점수<br/>0–100과 등급 (A–F)"]
    D --> E["✅ 개선 사항 5개<br/>효과가 큰 순서대로"]
```

상위 5개 앱(총 126만 줄)은 **같은 코드로** 미리 측정해 패키지에 포함했습니다. 실행할 때는 내 코드만 읽습니다. 분석은 1초도 걸리지 않으며, 각 단계와 그 결과가 터미널에 하나씩 표시됩니다.

## 측정 항목

| 영역 | 가중치 | 살펴보는 것 |
|---|:---:|---|
| 🛡️ **타입 안전성** | 25% | `any`, `@ts-ignore` 주석, TypeScript strict 모드 |
| 🧪 **테스트** | 25% | 소스 파일당 테스트 파일 수 |
| 🧩 **컴포넌트 크기** | 20% | 300줄이 넘는 컴포넌트, 일반적인 컴포넌트 길이 |
| 🧹 **Lint 규율** | 15% | 인라인으로 끈 lint 규칙(`eslint-disable`) |
| 🔧 **도구** | 15% | 린터, 포매터, 커밋 전 훅, CI 타입 체크 |

각 영역은 상위 5개 앱의 일반적인 값(중앙값)과 비교하며, 같은 수준이면 **100점**입니다. 모든 공식은 [SCORING.md](SCORING.md)에 공개되어 있습니다.

## 📄 PDF 리포트와 🖼️ 이미지 카드

결과를 공유하는 방법은 두 가지입니다. 옵션을 붙이거나, 결과가 나온 뒤 표시되는 질문에 답하면 됩니다.

### PDF 리포트

코드를 작성하지 않는 사람도 읽을 수 있는 3페이지짜리 리포트입니다. 고객, 상사, 팀에 전달할 수 있습니다.

```bash
npx frontend-scorecard --pdf
```

<p align="center">
  <img src=".github/assets/report-preview-en.png" alt="3페이지 PDF 리포트 미리보기(영어)" width="100%">
</p>

| 페이지 | 내용 |
|:---:|---|
| **1** | 점수, A–F 등급 척도, 상위 앱과 비교한 레이더 차트 |
| **2** | 각 영역을 쉬운 말로 설명: 내 수치와 상위 앱의 수치를 나란히 |
| **3** | 무엇부터 고칠지, 어디서 시작할지, 점수가 어떻게 계산되는지 |

### 이미지 카드

LinkedIn, X, Slack에 올릴 수 있는 1200×630 PNG입니다. SNS 미리보기에서 가장 잘 보이는 크기입니다.

```bash
npx frontend-scorecard --card
```

<p align="center">
  <img src=".github/assets/card-en.png" alt="이미지 점수 카드: 70/100, 등급 B와 5개 영역의 점수(영어)" width="640">
</p>

## 사용법

```bash
npx frontend-scorecard [프로젝트] [옵션]
```

`프로젝트`는 폴더(기본값: 현재 폴더) 또는 GitHub 저장소입니다: `https://github.com/owner/repo` 또는 간단히 `owner/repo`. 설치할 필요 없이 `npx`가 도구를 내려받아 실행합니다.

실행하면:

1. 각 단계가 결과와 함께 터미널에 표시됩니다.
2. 총점, 영역별 점수, 우선 개선 사항이 나옵니다.
3. Markdown 리포트가 저장됩니다.
4. PDF나 카드를 요청하지 않았다면 질문이 하나 나옵니다:

```
  Want a report to share?  [1] PDF report  [2] Image card  [3] Both  [Enter] No thanks
```

CI 환경, `--json` 사용 시, 출력을 파일로 리디렉션할 때는 아무것도 묻지 않습니다.

### 예시

**내 프로젝트 채점하기**

```bash
cd my-app
npx frontend-scorecard
```
→ `docs/frontend-scorecard/scorecard.md`

**PDF 리포트와 이미지 카드**

```bash
npx frontend-scorecard --pdf          # PDF 리포트
npx frontend-scorecard --card         # 이미지 카드
npx frontend-scorecard --pdf --card   # 둘 다
```
→ Markdown 리포트 옆에 `scorecard.pdf`와 `scorecard-card.png`

**다른 폴더, 또는 monorepo 안의 앱**

```bash
npx frontend-scorecard ../other-project
npx frontend-scorecard apps/web
```

**GitHub 저장소**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # 전체 링크
npx frontend-scorecard calcom/cal.com                                       # 짧은 형식
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # 특정 폴더
npx frontend-scorecard calcom/cal.com --app apps/web --pdf                  # 앱을 골라 PDF까지
```
→ 현재 폴더의 `scorecards/calcom-cal.com-apps-web/`

저장소는 임시 폴더로 내려받아 내 컴퓨터에서 채점한 뒤 삭제합니다. monorepo에서는 가장 큰 React/Next.js 앱을 자동으로 고르고 나머지 앱은 목록으로 보여 줍니다. `git`이 설치되어 있으면 내 GitHub 로그인을 사용하므로 비공개 저장소도 채점할 수 있습니다.

**리포트를 다른 곳에 저장하기**

```bash
npx frontend-scorecard -o reports/december --pdf
```

**CI와 스크립트**

```bash
npx frontend-scorecard --json > score.json                 # 전체 결과를 JSON으로
npx frontend-scorecard --json | jq '.scorecard.overall'    # 총점만
npx frontend-scorecard --no-animation                      # 단계별 진행 표시 없이
npx frontend-scorecard --fail-under 70                     # 점수가 70 미만이면 종료 코드 1
npx frontend-scorecard --fail-under B                      # 등급으로 지정 (A-F, 대소문자 무관)
```

`--json`은 파일을 저장하지 않고 아무것도 묻지 않습니다. CI에서는 애니메이션과 질문이 자동으로 꺼집니다. `--fail-under`를 사용해도 리포트 출력과 저장은 그대로 유지되며, `--json`과 함께 쓸 때 stdout의 JSON은 변하지 않고 실패 메시지는 stderr로 출력됩니다. 종료 코드: `0` = 통과, `1` = 기준 미달, `2` = 잘못된 옵션 또는 오류.

### 전체 옵션

| 옵션 | 하는 일 |
|---|---|
| `--pdf` | 공유용 PDF 리포트도 저장 |
| `--card` | SNS용 이미지 카드(PNG)도 저장 |
| `-l, --lang <code>` | 리포트 언어: `en`, `tr`, `de`, `es`, `pt`, `fr` (기본값: `en`) |
| `-o, --out <dir>` | 리포트 저장 위치 (기본값: 프로젝트의 `docs/frontend-scorecard/`, GitHub는 `scorecards/<repo>/`) |
| `--json` | 스크립트용 JSON으로 결과를 출력하고 아무것도 저장하지 않음 |
| `--fail-under <n\|A-F>` | CI용: 점수가 `n`(또는 등급) 미만이면 종료 코드 1로 종료 |
| `--app <folder>` | monorepo 안의 앱 선택, 예: `apps/web` |
| `--no-animation` | 단계별 진행을 건너뛰고 바로 결과 표시 (CI에서는 자동) |
| `--force` | React나 Next.js 앱을 찾지 못해도 폴더를 채점 |
| `-v, --version` | 버전 표시 |
| `-h, --help` | 도움말 표시 |

Node.js 20 이상이 필요합니다.

## 🌍 언어

| 언어 | 코드 | 리포트 | README |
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

"리포트"는 터미널 출력, 도움말, Markdown 리포트, PDF, 이미지 카드를 모두 뜻합니다. 한국어 리포트는 한글 글꼴이 필요해 이후 버전에서 지원할 예정입니다. `src/i18n/`에 파일 하나를 추가해 PR을 보내 주셔도 됩니다(TypeScript가 모든 문구가 번역되었는지 확인합니다).

## 비교 대상 앱 5개

| | 앱 | 소개 | ⭐ GitHub | 자체 점수 |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | 설문 플랫폼 | 1.3만 | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | 오픈소스 CRM | 6.2만 | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | 일정 예약 | 5만 | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | 가동 모니터링과 상태 페이지 | 9천 | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | 협업 화이트보드 | 13.5만 | **72** |

어느 앱도 100점은 아닙니다. 모두 약한 부분이 있습니다. **목표는 완벽함이 아니라 이 앱들의 수준입니다.**

<details>
<summary><b>이 5개 앱은 어떻게 골랐나요?</b></summary>
<br>

기준: **애플리케이션**일 것(라이브러리나 SDK가 아님), GitHub 스타 수천 개 이상, 최근 3개월 동안 활발히 개발, TypeScript `strict` 모드 사용, 실제 테스트 스위트 보유. 후보 19개를 검토하고 11개를 측정했습니다. 프론트엔드 폴더만 측정합니다.

검토했지만 제외한 앱: dub와 Outline(strict 모드 꺼짐), tldraw(앱이 아니라 SDK), Plane(테스트가 매우 적음), Umami(`any` 비율이 가장 높음). 추천하고 싶은 앱이 있다면 issue를 열어 주세요.

</details>

## 자주 묻는 질문

<details>
<summary><b>내 코드가 어딘가로 전송되나요?</b></summary>
<br>
아니요. 도구는 전부 내 컴퓨터에서 실행되며 코드, 점수, 프로젝트 이름은 어디에도 전송되지 않습니다. 채점을 요청한 GitHub 저장소를 내려받을 때만 인터넷에 연결하고, 내려받은 코드는 채점 후 삭제합니다.
</details>

<details>
<summary><b>점수가 낮게 나왔어요. 코드가 나쁜 건가요?</b></summary>
<br>
꼭 그렇지는 않습니다. 점수는 도구가 신뢰성 있게 측정할 수 있는 것만 보며, 디자인이나 제품 품질, 사용자 경험은 평가하지 않습니다. 낮은 점수는 "상위 앱들이 하는 몇 가지를 아직 하지 않고 있다"는 뜻입니다. 목록의 첫 번째 개선 사항부터 시작하는 것이 보통 가장 빠른 길입니다.
</details>

<details>
<summary><b>monorepo를 쓰는데 어떻게 실행하나요?</b></summary>
<br>
앱 폴더를 지정하세요: <code>npx frontend-scorecard apps/web</code>. GitHub 저장소라면 <code>--app apps/web</code>을 쓰고, 지정하지 않으면 가장 큰 앱을 자동으로 고릅니다. 린터, 포매터, CI 설정이 루트 폴더에 있어도 찾아냅니다.
</details>

<details>
<summary><b>Vue, Svelte, Angular도 지원하나요?</b></summary>
<br>
아직은 아닙니다. 첫 버전은 React와 Next.js 앱에 집중합니다. 다른 프레임워크도 계획되어 있습니다.
</details>

<details>
<summary><b>AI를 사용하나요?</b></summary>
<br>
점수 계산에는 사용하지 않습니다. 같은 코드는 항상 같은 점수를 받습니다. 앞으로 선택 옵션인 <code>--ai</code>로, 내 Claude Code나 Codex CLI를 이용한 정성적 리뷰를 추가할 예정입니다.
</details>

## 기여하기

frontend-scorecard는 오픈소스이며 기여를 언제나 환영합니다. 특히 도움이 필요한 분야:

| | 분야 | 예시 |
|:---:|---|---|
| 🧩 | **새 프레임워크** | Vue, Svelte, Angular, Solid: 감지, 측정 규칙, 참조 앱 5개 |
| 📄 | **더 나은 PDF와 이미지 카드** | 레이아웃, 차트, 가독성, 새 리포트 섹션 |
| 🌍 | **번역** | 새 리포트 언어(한국어 포함), 기존 번역 개선 |
| 🎯 | **점수 정확도** | 점수가 눈에 띄게 높거나 낮게 나오는 저장소 |
| 🏆 | **참조 앱** | 비교 대상으로 더 좋은 후보 |

먼저 [CONTRIBUTING.md](CONTRIBUTING.md)(영어)를 읽어 주세요. 개발 환경, 프로젝트 구조, 그리고 언어나 프레임워크를 추가하는 방법 같은 단계별 가이드가 있습니다. 서로 친절하게: [행동 강령](CODE_OF_CONDUCT.md)을 참고해 주세요.

```bash
npm install && npm run build && npm test
```

## 라이선스

[MIT](LICENSE)
