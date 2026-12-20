<p align="center">
  <img src=".github/assets/banner-ja.svg" alt="frontend-scorecard：あなたのフロントエンドを最高のオープンソースアプリと比較" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4F46E5" alt="ライセンス：MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20 以上">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-supported-4F46E5" alt="React と Next.js に対応">
  <img src="https://img.shields.io/badge/offline-your%20code%20stays%20local-16A34A" alt="オフライン：コードは手元から出ません">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  React / Next.js プロジェクトを、<b>特によく書かれたオープンソースのフロントエンドアプリ 5 つ</b>と比較します。<br>
  100 点満点のスコアと、スコアを最も上げる <b>5 つの改善点</b>がわかります。50 件の警告ではなく、大事なことだけ。
</p>

<br>

> **言語について：** この README は日本語ですが、レポート（ターミナル出力、Markdown、PDF、画像カード）は現在、英語・トルコ語・ドイツ語・スペイン語・ポルトガル語・フランス語に対応しています。デフォルトは英語です。

## クイックスタート

プロジェクトのフォルダでコマンドを 1 つ。インストールは不要です。

```bash
npx frontend-scorecard
```

任意の GitHub リポジトリも採点できます。

```bash
npx frontend-scorecard calcom/cal.com
```

<p align="center">
  <img src=".github/assets/terminal-en.svg" alt="frontend-scorecard のターミナル出力：70/100、評価 B、領域ごとのスコアと優先度の高い 3 つの改善点" width="760">
</p>

<sub>出力例：オープンソースの Next.js SaaS スターターをもとにしたデモアプリ。</sub>

## frontend-scorecard を使う理由

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 一流のアプリと比べる</h3>
      抽象的なルールではなく、Cal.com、Twenty、Excalidraw のような<b>実在するよく書かれたアプリ</b>と比べます。「良い」とは何かを数字で確認できます。
    </td>
    <td width="50%" valign="top">
      <h3>🎯 大事なことだけ伝える</h3>
      何百もの警告の代わりに、<b>最も点数が上がる 5 つの改善点</b>を、どこから手をつけるかと一緒に示します。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 コードは手元から出ない</h3>
      完全にオフラインで動きます。AI もアカウントも API キーも不要で、<b>何もアップロードされません</b>。同じコードなら常に同じスコアです。
    </td>
    <td width="50%" valign="top">
      <h3>📄 共有できるレポート</h3>
      <code>--pdf</code> で<b>わかりやすい 3 ページのレポート</b>、<code>--card</code> で SNS 向けの<b>画像カード</b>を作れます。
    </td>
  </tr>
</table>

## 仕組み

```mermaid
flowchart LR
    A["📁 あなたのコード"] --> B["🔍 計測<br/>any、テスト、コンポーネントの大きさ、<br/>lint、ツール"]
    B --> C["⚖️ 比較<br/>上位 5 アプリの<br/>典型的な値と比べる"]
    C --> D["📊 スコア<br/>0〜100 と評価 (A〜F)"]
    D --> E["✅ 5 つの改善点<br/>効果の大きい順"]
```

上位 5 アプリ（合計 126 万行）は、**同じコードで**事前に計測され、パッケージに含まれています。実行時に読むのはあなたのコードだけです。解析は 1 秒もかからず、各ステップの結果がターミナルに順に表示されます。

## 計測する内容

| 領域 | 重み | 見ているもの |
|---|:---:|---|
| 🛡️ **型安全性** | 25% | `any`、`@ts-ignore` コメント、TypeScript の strict モード |
| 🧪 **テスト** | 25% | ソースファイルあたりのテストファイル数 |
| 🧩 **コンポーネントの大きさ** | 20% | 300 行を超えるコンポーネント、典型的な長さ |
| 🧹 **Lint の規律** | 15% | 行内で無効化された lint ルール（`eslint-disable`） |
| 🔧 **ツール** | 15% | Linter、フォーマッター、コミット前フック、CI での型チェック |

各領域は上位 5 アプリの典型値（中央値）と比べられ、同じ水準なら **100 点**です。すべての計算式は [SCORING.md](SCORING.md) で公開しています。

## 📄 PDF レポートと 🖼️ 画像カード

結果を共有する方法は 2 つ。オプションを付けるか、結果のあとに表示される質問に答えます。

### PDF レポート

コードを書かない人でも読める、わかりやすい 3 ページのレポートです。クライアント、上司、チームに渡せます。

```bash
npx frontend-scorecard --pdf
```

<p align="center">
  <img src=".github/assets/report-preview-en.png" alt="3 ページの PDF レポートのプレビュー（英語）" width="100%">
</p>

| ページ | 内容 |
|:---:|---|
| **1** | スコア、A〜F の評価スケール、上位アプリとのレーダーチャート |
| **2** | 各領域をわかりやすく解説：あなたの数値と上位アプリの数値を並べて表示 |
| **3** | まず何を直すか、どこから始めるか、スコアの仕組み |

### 画像カード

LinkedIn、X、Slack 向けの 1200×630 の PNG。SNS のプレビューで最もきれいに表示されるサイズです。

```bash
npx frontend-scorecard --card
```

<p align="center">
  <img src=".github/assets/card-en.png" alt="画像スコアカード：70/100、評価 B と 5 領域のスコア（英語）" width="640">
</p>

## 使い方

```bash
npx frontend-scorecard [プロジェクト] [オプション]
```

`プロジェクト` はフォルダ（デフォルトは現在のフォルダ）か GitHub リポジトリです：`https://github.com/owner/repo` または `owner/repo`。インストールは不要で、`npx` がツールをダウンロードして実行します。

実行すると：

1. 各ステップがその結果とともにターミナルに表示されます。
2. 総合スコア、領域ごとのスコア、優先度の高い改善点が出ます。
3. Markdown レポートが保存されます。
4. PDF やカードを指定していなければ、1 つだけ質問されます：

```
  Want a report to share?  [1] PDF report  [2] Image card  [3] Both  [Enter] No thanks
```

CI、`--json` 使用時、出力をファイルにリダイレクトしたときは何も質問されません。

### 例

**自分のプロジェクトを採点する**

```bash
cd my-app
npx frontend-scorecard
```
→ `docs/frontend-scorecard/scorecard.md`

**PDF レポートと画像カード**

```bash
npx frontend-scorecard --pdf          # PDF レポート
npx frontend-scorecard --card         # 画像カード
npx frontend-scorecard --pdf --card   # 両方
```
→ Markdown レポートと同じ場所に `scorecard.pdf` と `scorecard-card.png`

**別のフォルダ、または monorepo 内のアプリ**

```bash
npx frontend-scorecard ../other-project
npx frontend-scorecard apps/web
```

**GitHub リポジトリ**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # フル URL
npx frontend-scorecard calcom/cal.com                                       # 短縮形
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # 特定のフォルダ
npx frontend-scorecard calcom/cal.com --app apps/web --pdf                  # アプリを選んで PDF も
```
→ 現在のフォルダの `scorecards/calcom-cal.com-apps-web/`

リポジトリは一時フォルダにダウンロードされ、あなたのマシンで採点されたあと削除されます。monorepo では最も大きい React/Next.js アプリが自動で選ばれ、ほかのアプリは一覧表示されます。`git` がインストールされていれば自分の GitHub ログインが使われるので、プライベートリポジトリも採点できます。

**レポートを別の場所に保存する**

```bash
npx frontend-scorecard -o reports/december --pdf
```

**CI とスクリプト**

```bash
npx frontend-scorecard --json > score.json                 # 結果全体を JSON で
npx frontend-scorecard --json | jq '.scorecard.overall'    # 総合スコアだけ
npx frontend-scorecard --no-animation                      # ステップごとの表示なし
npx frontend-scorecard --fail-under 70                     # スコアが 70 未満なら終了コード 1
npx frontend-scorecard --fail-under B                      # グレード指定（A-F、大小文字不問）
```

`--json` はファイルを保存せず、質問もしません。CI ではアニメーションと質問が自動でオフになります。`--fail-under` を使ってもレポートの出力と保存は通常通り行われ、`--json` 併用時も stdout の JSON は変わらず失敗メッセージは stderr に出力されます。終了コード：`0` = 合格、`1` = 基準未満、`2` = 不正なオプションまたはエラー。

### すべてのオプション

| オプション | 内容 |
|---|---|
| `--pdf` | 共有用の PDF レポートも保存する |
| `--card` | SNS 用の画像カード（PNG）も保存する |
| `-l, --lang <code>` | レポートの言語：`en`、`tr`、`de`、`es`、`pt`、`fr`（デフォルト：`en`） |
| `-o, --out <dir>` | レポートの保存先（デフォルト：プロジェクト内の `docs/frontend-scorecard/`、GitHub の場合は `scorecards/<repo>/`） |
| `--json` | スクリプト用に結果を JSON で出力し、何も保存しない |
| `--fail-under <n\|A-F>` | CI 用：スコアが `n`（またはグレード）未満のとき終了コード 1 で終了 |
| `--app <folder>` | monorepo 内のアプリを選ぶ（例：`apps/web`） |
| `--no-animation` | ステップごとの表示を省いてすぐ結果を出す（CI では自動） |
| `--force` | React / Next.js アプリが見つからなくてもフォルダを採点する |
| `-v, --version` | バージョンを表示 |
| `-h, --help` | ヘルプを表示 |

Node.js 20 以上が必要です。

## 🌍 言語

| 言語 | コード | レポート | README |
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

「レポート」はターミナル出力、ヘルプ、Markdown レポート、PDF、画像カードを含みます。日本語のレポートには日本語フォントが必要なため、今後のバージョンで対応予定です。`src/i18n/` にファイルを 1 つ追加して PR を送ることもできます（TypeScript がすべての文言の翻訳漏れをチェックします）。

## 比較対象の 5 アプリ

| | アプリ | 概要 | ⭐ GitHub | 自身のスコア |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | アンケートプラットフォーム | 1.3 万 | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | オープンソース CRM | 6.2 万 | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | 日程調整 | 5 万 | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | 稼働監視とステータスページ | 9 千 | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | 共同編集ホワイトボード | 13.5 万 | **72** |

どれも 100 点ではなく、それぞれ弱いところがあります。**目標は完璧ではなく、彼らの水準です。**

<details>
<summary><b>この 5 アプリはどう選ばれた？</b></summary>
<br>

基準：**アプリケーション**であること（ライブラリや SDK ではない）、GitHub スターが数千以上、直近 3 か月に活発な開発、TypeScript の `strict` モードが有効、本物のテストスイートがあること。19 の候補を調べ、11 を計測しました。計測するのはフロントエンドのフォルダだけです。

検討したが選ばなかったもの：dub と Outline（strict モードが無効）、tldraw（アプリではなく SDK）、Plane（テストがごく少ない）、Umami（`any` の割合が最も高い）。推薦したいアプリがあれば issue をどうぞ。

</details>

## よくある質問

<details>
<summary><b>コードはどこかに送信されますか？</b></summary>
<br>
いいえ。ツールは完全にあなたのマシン上で動き、コード・スコア・プロジェクト名はどこにも送信されません。インターネットに接続するのは、採点を指示した GitHub リポジトリをダウンロードするときだけで、ダウンロードしたコードはその後削除されます。
</details>

<details>
<summary><b>スコアが低かった。コードが悪いということ？</b></summary>
<br>
必ずしもそうではありません。スコアはツールが確実に計測できることだけを見ていて、デザイン、プロダクトの質、ユーザー体験は評価しません。低いスコアは「上位アプリがやっていることを、まだいくつかやっていない」という意味です。リストの最初の改善点から始めるのが、たいてい一番の近道です。
</details>

<details>
<summary><b>monorepo ではどう実行する？</b></summary>
<br>
アプリのフォルダを指定します：<code>npx frontend-scorecard apps/web</code>。GitHub リポジトリでは <code>--app apps/web</code> を使い、指定しなければ最も大きいアプリが自動で選ばれます。Linter、フォーマッター、CI の設定がルートにあっても見つけられます。
</details>

<details>
<summary><b>Vue、Svelte、Angular には対応している？</b></summary>
<br>
まだです。最初のバージョンは React と Next.js のアプリに絞っています。ほかのフレームワークは対応予定です。
</details>

<details>
<summary><b>AI を使っている？</b></summary>
<br>
スコアの計算には使っていません。同じコードなら常に同じスコアです。今後、オプションの <code>--ai</code> で、あなた自身の Claude Code や Codex CLI を使った定性的なレビューを追加する予定です。
</details>

## コントリビュート

frontend-scorecard はオープンソースで、コントリビュートを歓迎しています。特に助けが必要な分野：

| | 分野 | 例 |
|:---:|---|---|
| 🧩 | **新しいフレームワーク** | Vue、Svelte、Angular、Solid：検出、計測ルール、5 つの参照アプリ |
| 📄 | **PDF と画像カードの改善** | レイアウト、グラフ、読みやすさ、新しいレポートセクション |
| 🌍 | **翻訳** | 新しいレポート言語（日本語を含む）、既存の翻訳の改善 |
| 🎯 | **スコアの正確さ** | 明らかに高すぎる・低すぎるスコアになるリポジトリ |
| 🏆 | **参照アプリ** | 比較対象としてより良い候補 |

まず [CONTRIBUTING.md](CONTRIBUTING.md)（英語）を読んでください。開発環境、プロジェクト構成、言語やフレームワークの追加方法などの手順を説明しています。お互いに親切に：[行動規範](CODE_OF_CONDUCT.md)をご覧ください。

```bash
npm install && npm run build && npm test
```

## ライセンス

[MIT](LICENSE)
