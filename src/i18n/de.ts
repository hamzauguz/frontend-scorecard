import { type Messages, numbers } from "./types.js";

const { num, pct, int, millions } = numbers("de-DE");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "keine Testdateien";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "etwa 1 Testdatei pro Quelldatei" : `etwa 1 Testdatei auf ${every} Quelldateien`;
}

const yn = (b: boolean) => (b ? "ja" : "nein");

export const de: Messages = {
  locale: "de-DE",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Unbekannter Stack",
    router: { app: "App Router", pages: "Pages Router", both: "App + Pages Router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "Open-Source-CRM" },
    "formbricks/formbricks": { short: "Umfragen", long: "Plattform für Umfragen und Experience-Management" },
    "calcom/cal.com": { short: "Terminplanung", long: "Infrastruktur für Terminplanung" },
    "openstatusHQ/openstatus": { short: "Statusseiten", long: "Uptime-Monitoring und Statusseiten" },
    "excalidraw/excalidraw": { short: "Whiteboard", long: "Kollaboratives Whiteboard" },
  },

  dimension: {
    typeSafety: "Typsicherheit",
    testing: "Tests",
    componentSize: "Komponentengröße",
    lintDiscipline: "Lint-Disziplin",
    tooling: "Tooling",
  },

  explain: {
    typeSafety: "Wie gut TypeScript Fehler findet, bevor Nutzer sie sehen. Der Wert sinkt, wenn Typen mit `any` umgangen oder Fehler mit `@ts-ignore` versteckt werden.",
    testing: "Wie viel deines Codes durch automatische Tests abgesichert ist. Tests fangen auf, was bei Änderungen kaputtgeht.",
    componentSize: "Ob Komponenten klein genug sind, um sie zu lesen, zu prüfen und wiederzuverwenden. In sehr langen Komponenten verstecken sich Fehler.",
    lintDiscipline: "Wie oft Linter-Warnungen mit `eslint-disable` abgeschaltet statt behoben werden.",
    tooling: "Automatische Prüfungen, die die Qualität halten, ohne dass jemand daran denken muss: Linter, Formatter, Pre-Commit-Hooks und ein Typecheck in der CI.",
  },

  grade: { A: "Ausgezeichnet", B: "Gut", C: "Okay", D: "Ausbaufähig", F: "Schwach" },
  status: { great: "Sehr gut", good: "Gut", fair: "Okay", needsWork: "Ausbaufähig" },

  fix: {
    strict: () => ({
      title: "TypeScript-Strict-Mode einschalten",
      detail: 'Setze `"strict": true` in der tsconfig.json, damit TypeScript fehlende Null-Prüfungen und untypisierte Werte findet. Alle 5 Top-Apps nutzen ihn.',
    }),
    any: (m, b) => ({
      title: "`any` durch echte Typen ersetzen",
      detail: `\`any\` schaltet die Typprüfung für diesen Wert ab. Du hast ${num(m.anyPerKloc)} pro 1.000 Zeilen, die Top-Apps ${num(b.anyPerKloc)}. Nutze echte Typen oder \`unknown\` mit einer Prüfung.`,
    }),
    tsSuppress: (m, b) => ({
      title: "`@ts-ignore` / `@ts-expect-error` entfernen",
      detail: `Diese Kommentare verstecken Typfehler, statt sie zu beheben. Du hast ${num(m.tsSuppressPerKloc)} pro 1.000 Zeilen, die Top-Apps ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "Erste Tests schreiben" : "Mehr Tests schreiben",
      detail: `${m.testFiles === 0 ? `Du hast ${int(m.sourceFiles)} Quelldateien und noch keine Testdateien` : `Du hast ${int(m.testFiles)} Testdateien für ${int(m.sourceFiles)} Quelldateien`}; die Top-Apps haben ${testsPhrase(b.testRatio)}. Fang mit der Logik in Hooks und Utils an, dann mit den wichtigsten Abläufen (Registrierung, Checkout).`,
    }),
    components: (m, b) => ({
      title: "Große Komponenten aufteilen",
      detail: `${pct(m.largeComponentShare)} deiner Komponenten haben über 300 Zeilen (Top-Apps: ${pct(b.largeComponentShare)}), eine typische hat ${int(m.medianComponentLines)} Zeilen (Top-Apps: ${int(b.medianComponentLines)}). Lagere Teile in kleinere Komponenten und Logik in Hooks aus.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Lint-Regeln nicht mehr inline abschalten",
      detail: `\`eslint-disable\` schaltet eine Warnung ab, statt das Problem zu beheben. Du hast ${num(m.eslintDisablePerKloc)} pro 1.000 Zeilen, die Top-Apps ${num(b.eslintDisablePerKloc)}. Behebe den Code oder schalte die Regel in der Konfiguration ab, wenn das Team sie nicht will.`,
    }),
    lint: () => ({
      title: "Einen Linter einrichten",
      detail: "Ein Linter findet typische Fehler schon beim Schreiben. Richte ESLint, Biome oder Oxlint mit React-Regeln ein. Alle 5 Top-Apps haben einen.",
    }),
    format: () => ({
      title: "Einen Formatter einrichten",
      detail: "Ein Formatter hält den Codestil überall gleich, damit sich Reviews auf das Wesentliche konzentrieren. Richte Prettier oder Biome ein.",
    }),
    gitHooks: () => ({
      title: "Code vor jedem Commit prüfen",
      detail: "Lass Linter und Formatter vor jedem Commit automatisch laufen, mit husky + lint-staged oder lefthook.",
    }),
    ciTypecheck: () => ({
      title: "Typecheck in der CI",
      detail: "Führe `tsc --noEmit` in deiner CI aus (zum Beispiel GitHub Actions), damit keine Typfehler gemergt werden.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `${num(m.anyPerKloc)} \`any\` pro 1.000 Zeilen, Strict Mode ${m.tooling.strictTs === null ? "unbekannt" : m.tooling.strictTs ? "an" : "aus"}`,
      top: `${num(b.anyPerKloc)} \`any\` pro 1.000 Zeilen, Strict Mode an`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `noch keine Testdateien (${int(m.sourceFiles)} Quelldateien)` : `${int(m.testFiles)} Testdateien für ${int(m.sourceFiles)} Quelldateien (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `${pct(m.largeComponentShare)} der Komponenten über 300 Zeilen, typische Komponente ${int(m.medianComponentLines)} Zeilen`,
      top: `${pct(b.largeComponentShare)} über 300 Zeilen, typische Komponente ${int(b.medianComponentLines)} Zeilen`,
    }),
    lintDiscipline: (m, b) => ({
      you: `${num(m.eslintDisablePerKloc)} \`eslint-disable\` pro 1.000 Zeilen`,
      top: `${num(b.eslintDisablePerKloc)} pro 1.000 Zeilen`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `Linter ${yn(t.lint)}, Formatter ${yn(t.format)}, Pre-Commit-Hooks ${yn(t.gitHooks)}, Typecheck in der CI ${yn(t.ciTypecheck)}`,
        top: "die meisten haben alle 4",
      };
    },
  },

  verdict: {
    ahead: "Dein Code ist so gut wie die besten Open-Source-Frontend-Apps oder besser. Starke Arbeit.",
    close: "Dein Code ist nah an den besten Open-Source-Frontend-Apps.",
    behind: (gap, fixes, gain) =>
      `Dein Code liegt ${gap} Punkte hinter den besten Open-Source-Frontend-Apps. ${fixes === 1 ? "Der Fix" : `Die ${fixes} Fixes`} auf Seite 3 ${fixes === 1 ? "bringt" : "bringen"} etwa ${gain} Punkte.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} Dateien · ${kloc} Tsd. Zeilen`,
    grade: (g) => `Note ${g}`,
    topAverage: (n) => `Durchschnitt der 5 Top-Open-Source-Apps: ${n}`,
    ref: (n) => `Top ${n}`,
    topFixes: (n) => (n === 1 ? "Wichtigster Fix" : `Die ${n} wichtigsten Fixes`),
    points: (n) => `+${n} Pkt.`,
    nothingToFix: "Nichts Wichtiges zu beheben. Du bist auf dem Niveau der Top-Apps.",
    smallProject: (files) => `Nur ${files} Quelldateien: Bei sehr kleinen Projekten ist der Score weniger aussagekräftig.`,
    comparedWith: (names) => `Verglichen mit ${names}.`,
    local: "Alles lief auf deinem Rechner. Nichts wurde hochgeladen.",
    localRemote: "Der Code wurde heruntergeladen, auf deinem Rechner bewertet und danach gelöscht. Nichts wurde hochgeladen.",
  },

  steps: {
    detect: "Stack wird erkannt",
    read: "Quelldateien werden gelesen",
    readDone: (files, lines) => `${int(files)} Dateien gelesen (${lines} Zeilen)`,
    types: "Typsicherheit wird geprüft",
    typesDone: (any, suppress) => `Typsicherheit geprüft: ${any} \`any\` pro 1.000 Zeilen, ${int(suppress)} versteckte Typfehler`,
    tests: "Tests werden gesucht",
    testsDone: (tests) => (tests === 0 ? "Tests geprüft: keine Testdateien gefunden" : `Tests geprüft: ${int(tests)} Testdateien gefunden`),
    components: "Komponenten werden gemessen",
    componentsDone: (count, typical) => `${int(count)} Komponenten gemessen (typisch: ${int(typical)} Zeilen)`,
    tooling: "Linter, Formatter, Hooks und CI werden geprüft",
    toolingDone: (found) => `Tooling geprüft: ${found} von 4 vorhanden`,
    compare: "Vergleich mit 5 der besten Open-Source-Frontend-Apps",
    compareDone: (lines) => `Mit 5 Top-Apps verglichen (${millions(lines)} Mio. Zeilen, vorab gemessen)`,
    score: "Score wird berechnet",
    scoreDone: (score, grade) => `Score berechnet: ${score}/100, Note ${grade}`,
    download: (repo) => `${repo} wird von GitHub geladen`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `${repo} geladen` : `${repo} geladen (${ref})`),
    app: "App wird gesucht",
    appDone: (app) => (app ? `App gefunden: ${app}` : "App im Wurzelverzeichnis gefunden"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Score: ${score}/100 · Note ${grade}** (Durchschnitt der 5 Top-Open-Source-Apps: ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} Quelldateien · ${int(tests)} Testdateien · ${kloc} Tsd. Zeilen · ${date}`,
    scores: "Scores",
    columns: { area: "Bereich", weight: "Gewicht", you: "Du", topAvg: "Ø Top 5", metric: "Messwert", topMedian: "Top 5 (Median)" },
    topFixes: "Was du zuerst beheben solltest",
    points: (n) => `+${n} Pkt.`,
    nothingToFix: "Nichts Wichtiges zu beheben. Du bist auf dem Niveau der Top-Apps.",
    metrics: "Messwerte",
    metricRows: {
      any: "`any` pro 1.000 Zeilen",
      tsSuppress: "`@ts-ignore` / `@ts-expect-error` pro 1.000 Zeilen",
      eslintDisable: "`eslint-disable` pro 1.000 Zeilen",
      testRatio: "Testdateien / Quelldateien",
      largeComponents: "Komponenten über 300 Zeilen",
      medianComponent: "Typische Komponentenlänge (Zeilen)",
    },
    tooling: (i) => `Tooling: ${i.strict} TypeScript Strict · ${i.lint} Linter · ${i.format} Formatter · ${i.hooks} Pre-Commit-Hooks · ${i.ci} Typecheck in der CI`,
    comparedWith: "Verglichen mit",
    footer: (url) => `Erstellt mit [frontend-scorecard](${url}). Alle Formeln stehen in [SCORING.md](${url}/blob/main/SCORING.md).`,
  },

  pdf: {
    title: "Frontend-Zeugnis",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} Quelldateien  ·  ${kloc} Tsd. Zeilen Code  ·  ${date}`,
    outOf100: "von 100",
    gradeBadge: (g) => `Note ${g}`,
    topAverage: "Durchschnitt der 5 Top-Open-Source-Apps: ",
    smallProject: "Dieses Projekt ist sehr klein, der Score ist daher weniger aussagekräftig.",
    you: "du",
    glanceTitle: "Auf einen Blick",
    glanceText: "Jede Ecke steht für einen Bereich der Codequalität. Je weiter deine lila Fläche in eine Ecke reicht, desto besser. Die gestrichelte Linie ist der Durchschnitt der 5 Top-Apps.",
    radarValues: (you, top) => `Du ${you} · Top-Apps ${top}`,
    legendYou: "Dein Projekt",
    legendTop: "5 Top-Apps (Durchschnitt)",
    aboutTitle: "Was ist dieser Bericht?",
    about: (count, names) =>
      `Er vergleicht deinen Code in 5 Bereichen mit ${count} der besten Open-Source-Frontend-Apps (${names}). Dein Code wurde auf deinem eigenen Rechner gelesen, nichts wurde hochgeladen. Seite 2 erklärt jeden Score, Seite 3 zeigt, was du zuerst beheben solltest.`,
    explainedTitle: "Deine Scores erklärt",
    explainedText: "Jeder Bereich wird von 0 bis 100 bewertet. 100 heißt: so gut wie die Top-Apps oder besser. Die dunkle Markierung auf jedem Balken zeigt den Durchschnitt der Top-Apps.",
    ofTotal: (p) => `${p} % deines Gesamtscores`,
    youLabel: "Du:",
    topLabel: "Top-Apps:",
    fixTitle: "Was du zuerst beheben solltest",
    fixText: "Sortiert danach, wie viele Punkte jeder Fix bringt. Du musst nicht alles beheben: Fang oben an.",
    nothingToFix: "Nichts Wichtiges zu beheben. Du bist auf dem Niveau der Top-Apps.",
    points: (n) => `+${n} Punkte`,
    startWith: "Hier anfangen",
    howTitle: "So funktioniert der Score",
    how: (apps, repo) => [
      "Jeder Bereich bekommt 0 bis 100 Punkte im Vergleich mit den typischen Werten (Median) der 5 Top-Apps. Gleich gut wie sie heißt 100.",
      "Der Gesamtscore ist ein gewichteter Durchschnitt: Typsicherheit 25 %, Tests 25 %, Komponentengröße 20 %, Lint-Disziplin 15 %, Tooling 15 %.",
      "Der Score zählt nur, was ein Tool zuverlässig messen kann. Design, Produktqualität und Nutzererlebnis bewertet er nicht.",
      `Die 5 Top-Apps: ${apps}. Alle sind beliebt, werden aktiv entwickelt und sind gut getestet.`,
      `Alle Formeln sind öffentlich: ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `Erstellt mit frontend-scorecard · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "FRONTEND-ZEUGNIS",
    outOf: "von 100",
    grade: (g) => `Note ${g}`,
    topAverage: ["Durchschnitt der 5 Top-", "Open-Source-Apps:"],
    footer: (count) => `im Vergleich mit ${count} der besten Open-Source-Frontend-Apps`,
    summary: (files, kloc) => `${int(files)} Dateien · ${kloc} Tsd. Zeilen`,
  },

  challenge: {
    header: "FRONTEND SCORECARD",
    persona: {
      typeSafety: "Typsicherheits-Purist",
      testing: "Test-Champion",
      componentSize: "Komponenten-Minimalist",
      lintDiscipline: "Lint-Perfektionist",
      tooling: "Tooling-Profi",
    },
    personaRising: "Aufsteiger",
    rankLine: (top, count) => `TOP ${top}\u00a0% von ${count} bewerteten beliebten Open-Source-Frontend-Projekten`,
    potential: (score, fixes) => `Ziel: ${score} / 100 mit ${fixes} ${fixes === 1 ? "Fix" : "Fixes"}`,
    nothingLeft: "Nichts mehr zu tun",
    cta: "Was schaffst du?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} seit dem letzten Lauf (${from} → ${to})`,
    shareText: (p) =>
      [
        `Meine Frontend-Scorecard: ${p.score}/100${p.top !== null ? ` · TOP ${p.top}\u00a0% von ${p.count} bewerteten beliebten Open-Source-Frontend-Projekten` : " im Vergleich mit den 5 besten Open-Source-Frontend-Apps"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` Schnellster Gewinn: ${p.quickWin.title} (+${p.quickWin.gain}). Ziel: ${p.potential}/100.` : " Nichts mehr zu tun."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} was schafft ihr? 48 Stunden, um meinen Score zu schlagen.` : "Was schaffst du? 48 Stunden, um meinen Score zu schlagen.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Bereit zum Posten:",
    shareX: "Auf X posten:",
    shareLinkedIn: "Auf LinkedIn posten:",
    attach: (file) => `Bild selbst anhängen: ${file}`,
    linkTip: "Tipp: Links nicht in den Post (X und LinkedIn zeigen solche Posts weniger Leuten). Den GitHub-Link in eine Antwort setzen.",
  },

  ask: {
    question: "Einen Bericht zum Teilen?",
    pdf: "PDF-Bericht",
    card: "Bildkarte",
    both: "Beides",
    none: "Nein, danke",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  Wie schlägt sich dein Frontend gegen die besten Open-Source-Apps?

  Verwendung
    npx frontend-scorecard [projekt] [optionen]

    projekt            ein Ordner (Standard: aktueller Ordner)
                       oder ein GitHub-Repo: https://github.com/owner/repo, owner/repo

  Optionen
    --pdf              zusätzlich einen PDF-Bericht zum Teilen speichern
    --card             zusätzlich eine Bildkarte (PNG) für Social Media speichern
    --challenge [@a,@b,@c]
                       Wettbewerbskarte + fertiger Post-Text; bis zu 3 Personen nominieren
    --hide-name        Projektnamen auf der Challenge-Karte weglassen (für Arbeitsprojekte)
    -l, --lang <code>  Sprache des Berichts: ${langs} (Standard: en)
    -o, --out <ordner> wo die Berichte gespeichert werden
                       (Standard: <projekt>/docs/frontend-scorecard, bei GitHub ./scorecards/<repo>)
    --json             Ergebnis als JSON für Skripte ausgeben, nichts speichern
    --fail-under <n|A-F>   mit Exit-Code 1 beenden, wenn der Score unter n (oder der Note) liegt, für CI

  Weitere Optionen
    --app <ordner>     die App in einem Monorepo wählen, z. B. apps/web
    --no-animation     Ergebnis sofort zeigen (in der CI automatisch)
    --force            Ordner auch ohne erkannte React- oder Next.js-App bewerten
    -v, --version      Version anzeigen
    -h, --help         diese Hilfe anzeigen

  Beispiele
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang de
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Dein Code verlässt nie deinen Rechner. GitHub-Repos werden geladen, lokal bewertet und gelöscht.
`,
    notReact: (dir) => [
      `Kein React- oder Next.js-Projekt in ${dir} gefunden.`,
      "Starte es im Ordner deiner App (im Monorepo z. B. apps/web) oder bewerte ein GitHub-Repo: npx frontend-scorecard owner/repo",
      "v1 unterstützt React- und Next.js-Apps. Mit --force wird der Ordner trotzdem bewertet.",
    ],
    noSource: (dir) => `Keine Quelldateien in ${dir} gefunden.`,
    invalidTarget: (input) => [
      `"${input}" ist weder ein Ordner noch ein GitHub-Repo.`,
      "Gib einen Ordner (apps/web), einen GitHub-Link (https://github.com/owner/repo) oder owner/repo an.",
    ],
    badLang: (input, langs) => `Unbekannte Sprache "${input}". Verfügbar: ${langs}.`,
    badFailUnder: (input) => `Ungültiger Wert für --fail-under: "${input}". Verwende eine Zahl von 0 bis 100 oder eine Note A-F.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `Score ${Math.round(score)} liegt unter dem erforderlichen Wert ${num(required)} (Note ${gradeNow}, benötigt ${gradeNeeded}).`,
    saved: "Gespeichert:",
    tipExtras: "Tipp: Mit --pdf gibt es einen Bericht zum Teilen, mit --card eine Bildkarte.",
    otherApps: (apps) => `Weitere Apps in diesem Repo: ${apps}. Mit --app <ordner> bewertest du eine davon.`,
    github: {
      notFound: (repo) => [`${repo} wurde auf GitHub nicht gefunden.`, "Prüfe den Namen. Bei einem privaten Repo muss git Zugriff haben (git clone funktioniert)."],
      noApp: (repo) => [`Keine React- oder Next.js-App in ${repo} gefunden.`, "Liegt die App in einem Unterordner, gib ihn an: --app apps/web"],
      appNotFound: (app, repo) => `In ${repo} gibt es keinen Ordner "${app}".`,
      tooBig: (repo) => [`${repo} ist zu groß zum Herunterladen (über 100.000 Dateien oder 300 MB).`, "Klone es selbst und starte frontend-scorecard im App-Ordner."],
      failed: (repo, reason) => `Laden von ${repo} fehlgeschlagen: ${reason}`,
    },
  },
};
