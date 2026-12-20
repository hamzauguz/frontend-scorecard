<p align="center">
  <img src=".github/assets/banner-de.svg" alt="frontend-scorecard: Wie schlägt sich dein Frontend gegen die besten Open-Source-Apps?" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/Lizenz-MIT-4F46E5" alt="Lizenz: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-unterst%C3%BCtzt-4F46E5" alt="React und Next.js werden unterstützt">
  <img src="https://img.shields.io/badge/offline-dein%20Code%20bleibt%20lokal-16A34A" alt="Offline: dein Code bleibt lokal">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <b>Deutsch</b> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Vergleicht dein React- oder Next.js-Projekt mit <b>5 der am besten geschriebenen Open-Source-Frontend-Apps</b>.<br>
  Du bekommst einen Score von 0 bis 100 und die <b>5 Fixes</b>, die ihn am stärksten heben. Keine 50 Warnungen, nur das Wichtige.
</p>

<br>

## Schnellstart

Ein Befehl im Projektordner, keine Installation:

```bash
npx frontend-scorecard --lang de
```

Oder ein beliebiges GitHub-Repo bewerten:

```bash
npx frontend-scorecard calcom/cal.com --lang de
```

<p align="center">
  <img src=".github/assets/terminal-de.svg" alt="Terminal-Ausgabe von frontend-scorecard: 70/100, Note B, Scores pro Bereich und die 3 wichtigsten Fixes" width="760">
</p>

<sub>Beispielausgabe für eine Demo-App auf Basis eines Open-Source-Next.js-SaaS-Starters.</sub>

## Warum frontend-scorecard?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 Vergleich mit den Besten</h3>
      Keine abstrakten Regeln: Dein Code wird mit <b>echten, gut geschriebenen Apps</b> wie Cal.com, Twenty und Excalidraw verglichen. Du siehst in Zahlen, was „gut“ bedeutet.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Nur das, was zählt</h3>
      Statt Hunderter Warnungen bekommst du die <b>5 Fixes, die die meisten Punkte bringen</b>, samt Startpunkt.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Dein Code bleibt auf deinem Rechner</h3>
      Komplett offline. Keine KI, kein Konto, kein API-Key, und <b>nichts wird hochgeladen</b>. Gleicher Code, gleicher Score.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Ein Zeugnis zum Teilen</h3>
      <code>--pdf</code> liefert einen <b>3-seitigen, leicht verständlichen Bericht</b>, <code>--card</code> eine <b>Bildkarte</b> für Social Media. In 6 Sprachen.
    </td>
  </tr>
</table>

## So funktioniert es

```mermaid
flowchart LR
    A["📁 Dein Code"] --> B["🔍 Messen<br/>any, Tests, Komponentengröße,<br/>Lint, Tooling"]
    B --> C["⚖️ Vergleichen<br/>mit den typischen Werten<br/>der 5 Top-Apps"]
    C --> D["📊 Score<br/>0–100 und Note (A–F)"]
    D --> E["✅ 5 Fixes<br/>größter Gewinn zuerst"]
```

Die 5 Top-Apps (zusammen 1,26 Mio. Zeilen) wurden vorab **mit demselben Code** gemessen und sind im Paket enthalten. Beim Ausführen wird nur dein Code gelesen: Die Analyse dauert unter einer Sekunde, und jeder Schritt erscheint im Terminal mit seinem Ergebnis.

## Was gemessen wird

| Bereich | Gewicht | Worauf geachtet wird |
|---|:---:|---|
| 🛡️ **Typsicherheit** | 25 % | `any`, `@ts-ignore`-Kommentare, TypeScript-Strict-Mode |
| 🧪 **Tests** | 25 % | Testdateien pro Quelldatei |
| 🧩 **Komponentengröße** | 20 % | Komponenten über 300 Zeilen, typische Komponentenlänge |
| 🧹 **Lint-Disziplin** | 15 % | Inline abgeschaltete Lint-Regeln (`eslint-disable`) |
| 🔧 **Tooling** | 15 % | Linter, Formatter, Pre-Commit-Hooks, Typecheck in der CI |

Jeder Bereich wird mit dem typischen Wert (Median) der 5 Top-Apps verglichen: gleich gut wie sie heißt **100 Punkte**. Alle Formeln stehen offen in [SCORING.md](SCORING.md).

## 📄 PDF-Bericht und 🖼️ Bildkarte

Zwei Wege, das Ergebnis zu teilen: Option angeben oder die Frage nach dem Ergebnis beantworten.

### PDF-Bericht

Ein 3-seitiger Bericht in einfacher Sprache, den auch Nicht-Entwickler verstehen: für Kunden, Vorgesetzte oder dein Team.

```bash
npx frontend-scorecard --pdf --lang de
```

<p align="center">
  <img src=".github/assets/report-preview-de.png" alt="Vorschau des 3-seitigen PDF-Berichts" width="100%">
</p>

| Seite | Inhalt |
|:---:|---|
| **1** | Score, Notenskala A–F und Radar-Vergleich mit den Top-Apps |
| **2** | Jeder Bereich in einfachen Worten: deine Werte neben denen der Top-Apps |
| **3** | Was du zuerst beheben solltest, wo du anfängst und wie der Score funktioniert |

### Bildkarte

Ein PNG mit 1200×630 Pixeln für LinkedIn, X oder Slack: die Größe, die soziale Netzwerke am besten anzeigen.

```bash
npx frontend-scorecard --card --lang de
```

<p align="center">
  <img src=".github/assets/card-de.png" alt="Bildkarte: 70/100, Note B und die Scores der 5 Bereiche" width="640">
</p>

## Verwendung

```bash
npx frontend-scorecard [projekt] [optionen]
```

`projekt` ist ein Ordner (Standard: der aktuelle Ordner) oder ein GitHub-Repo: `https://github.com/owner/repo` oder kurz `owner/repo`. Keine Installation nötig: `npx` lädt das Tool und führt es aus.

Beim Ausführen:

1. Jeder Schritt erscheint im Terminal mit seinem Ergebnis.
2. Du bekommst den Score, die Scores pro Bereich und die wichtigsten Fixes.
3. Ein Markdown-Bericht wird gespeichert.
4. Wenn du weder PDF noch Karte angefordert hast, kommt eine Frage:

```
  Einen Bericht zum Teilen?  [1] PDF-Bericht  [2] Bildkarte  [3] Beides  [Enter] Nein, danke
```

In der CI, mit `--json` oder wenn die Ausgabe in eine Datei umgeleitet wird, wird nichts gefragt.

### Beispiele

**Das eigene Projekt bewerten**

```bash
cd meine-app
npx frontend-scorecard --lang de
```
→ `docs/frontend-scorecard/scorecard.md`

**Ein Bericht in einer anderen Sprache**

```bash
npx frontend-scorecard --lang de     # en, tr, de, es, pt, fr
```

**PDF-Bericht und Bildkarte**

```bash
npx frontend-scorecard --pdf --lang de          # PDF-Bericht
npx frontend-scorecard --card --lang de         # Bildkarte
npx frontend-scorecard --pdf --card --lang de   # beides
```
→ `scorecard.pdf` und `scorecard-card.png`, neben dem Markdown-Bericht

**Ein anderer Ordner oder eine App im Monorepo**

```bash
npx frontend-scorecard ../anderes-projekt
npx frontend-scorecard apps/web
```

**Ein GitHub-Repo**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # voller Link
npx frontend-scorecard calcom/cal.com                                       # Kurzform
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # ein bestimmter Ordner
npx frontend-scorecard calcom/cal.com --app apps/web --pdf --lang de        # App wählen, mit PDF
```
→ `scorecards/calcom-cal.com-apps-web/` im aktuellen Ordner

Das Repo wird in einen temporären Ordner geladen, auf deinem Rechner bewertet und gelöscht. Im Monorepo wird automatisch die größte React-/Next.js-App gewählt, die anderen werden aufgelistet. Ist `git` installiert, wird dein eigener GitHub-Login genutzt, also funktionieren auch deine privaten Repos.

**Berichte woanders speichern**

```bash
npx frontend-scorecard -o berichte/dezember --pdf
```

**CI und Skripte**

```bash
npx frontend-scorecard --json > score.json                 # das ganze Ergebnis als JSON
npx frontend-scorecard --json | jq '.scorecard.overall'    # nur der Gesamtscore
npx frontend-scorecard --no-animation                      # ohne Schritt-für-Schritt-Anzeige
npx frontend-scorecard --fail-under 70                     # Exit-Code 1, wenn der Score unter 70 liegt
npx frontend-scorecard --fail-under B                      # genauso, mit einer Note (A-F, Groß-/Kleinschreibung egal)
```

`--json` speichert keine Dateien und fragt nichts. In der CI sind Animation und Frage automatisch aus. Mit `--fail-under` wird der Bericht weiterhin wie gewohnt ausgegeben und gespeichert; mit `--json` bleibt die JSON-Ausgabe auf stdout unverändert und die Fehlermeldung geht nach stderr. Exit-Codes: `0` = bestanden, `1` = Score unter dem Limit, `2` = ungültige Option oder anderer Fehler.

**Sprache dauerhaft festlegen**

```bash
export FRONTEND_SCORECARD_LANG=de   # in deine .zshrc oder .bashrc
npx frontend-scorecard              # ab jetzt immer auf Deutsch
```

### Alle Optionen

| Option | Was sie macht |
|---|---|
| `--pdf` | Zusätzlich einen PDF-Bericht zum Teilen speichern |
| `--card` | Zusätzlich eine Bildkarte (PNG) für Social Media speichern |
| `-l, --lang <code>` | Sprache des Berichts: `en`, `tr`, `de`, `es`, `pt`, `fr` (Standard: `en`) |
| `-o, --out <ordner>` | Wo die Berichte gespeichert werden (Standard: `docs/frontend-scorecard/` im Projekt, `scorecards/<repo>/` bei GitHub) |
| `--json` | Ergebnis als JSON für Skripte ausgeben, nichts speichern |
| `--fail-under <n\|A-F>` | Mit Exit-Code 1 beenden, wenn der Score unter `n` (oder der Note) liegt, für CI |
| `--app <ordner>` | Die App in einem Monorepo wählen, z. B. `apps/web` |
| `--no-animation` | Schritt-für-Schritt-Anzeige überspringen, Ergebnis sofort zeigen (in der CI automatisch) |
| `--force` | Ordner auch ohne erkannte React- oder Next.js-App bewerten |
| `-v, --version` | Version anzeigen |
| `-h, --help` | Hilfe anzeigen (mit `--lang de` auf Deutsch) |

Benötigt Node.js 20 oder neuer.

## 🌍 Sprachen

| Sprache | Code | Bericht | README |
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

„Bericht“ umfasst Terminal-Ausgabe, Hilfe, Markdown-Bericht, PDF und Bildkarte. Deine Sprache fehlt? Füge eine Datei in `src/i18n/` hinzu und öffne einen PR: TypeScript prüft, dass jeder Text übersetzt ist.

## Die 5 Apps, mit denen du verglichen wirst

| | App | Was sie ist | ⭐ GitHub | Eigener Score |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Umfrageplattform | 13 Tsd. | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | Open-Source-CRM | 62 Tsd. | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Terminplanung | 50 Tsd. | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Uptime-Monitoring und Statusseiten | 9 Tsd. | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Kollaboratives Whiteboard | 135 Tsd. | **72** |

Keine erreicht 100, jede hat eine Schwachstelle. **Dein Ziel ist ihr Niveau, nicht Perfektion.**

<details>
<summary><b>Wie wurden diese 5 Apps ausgewählt?</b></summary>
<br>

Kriterien: eine **Anwendung** (keine Bibliothek, kein SDK), Tausende GitHub-Sterne, aktiv in den letzten 3 Monaten, TypeScript-Strict-Mode an und eine echte Testsuite. 19 Kandidaten wurden geprüft, 11 gemessen. Gemessen werden nur die Frontend-Ordner.

Geprüft, aber nicht gewählt: dub und Outline (Strict Mode aus), tldraw (ein SDK, keine App), Plane (sehr wenige Tests), Umami (höchste `any`-Rate). Eine App vorschlagen? Eröffne ein Issue.

</details>

## FAQ

<details>
<summary><b>Wird mein Code irgendwohin gesendet?</b></summary>
<br>
Nein. Das Tool läuft vollständig auf deinem Rechner; Code, Score und Projektname werden nirgendwohin gesendet. Online geht es nur, um ein GitHub-Repo zu laden, das du bewerten willst, und der geladene Code wird danach gelöscht.
</details>

<details>
<summary><b>Mein Score ist niedrig. Ist mein Code schlecht?</b></summary>
<br>
Nicht unbedingt. Der Score betrachtet nur, was ein Tool zuverlässig messen kann; Design, Produktqualität und Nutzererlebnis bewertet er nicht. Ein niedriger Score heißt: „Einiges, was die Top-Apps tun, machst du noch nicht.“ Mit dem ersten Fix der Liste anzufangen ist meist der schnellste Weg nach oben.
</details>

<details>
<summary><b>Ich nutze ein Monorepo. Wie starte ich es?</b></summary>
<br>
Gib den App-Ordner an: <code>npx frontend-scorecard apps/web</code>. Bei einem GitHub-Repo nutze <code>--app apps/web</code>; ohne Angabe wird die größte App automatisch gewählt. Linter-, Formatter- und CI-Einstellungen werden auch im Wurzelordner gefunden.
</details>

<details>
<summary><b>Werden Vue, Svelte oder Angular unterstützt?</b></summary>
<br>
Noch nicht: Die erste Version konzentriert sich auf React- und Next.js-Apps. Die anderen sind geplant.
</details>

<details>
<summary><b>Nutzt es KI?</b></summary>
<br>
Nicht für den Score: Gleicher Code bekommt immer den gleichen Score. Geplant ist ein optionales <code>--ai</code>, das mit deinem eigenen Claude Code oder Codex CLI ein qualitatives Review ergänzt.
</details>

## Mitmachen

frontend-scorecard ist Open Source, Beiträge sind sehr willkommen. Am meisten Hilfe brauchen wir hier:

| | Bereich | Beispiele |
|:---:|---|---|
| 🧩 | **Neue Frameworks** | Vue, Svelte, Angular, Solid: Erkennung, Messwerte und 5 Referenz-Apps |
| 📄 | **Besseres PDF und bessere Bildkarte** | Layout, Diagramme, Lesbarkeit, neue Berichtsabschnitte |
| 🌍 | **Übersetzungen** | Neue Berichtssprachen, bessere Formulierungen in bestehenden |
| 🎯 | **Genauigkeit des Scores** | Repos, die deutlich zu hoch oder zu niedrig bewertet werden |
| 🏆 | **Referenz-Apps** | Bessere Kandidaten für den Vergleich |

Starte mit [CONTRIBUTING.md](CONTRIBUTING.md) (Englisch): Setup, Projektstruktur und Schritt-für-Schritt-Anleitungen, etwa wie man eine Sprache oder ein Framework hinzufügt. Bitte bleib freundlich: siehe [Verhaltenskodex](CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## Lizenz

[MIT](LICENSE)
