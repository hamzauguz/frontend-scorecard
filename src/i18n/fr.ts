import { type Messages, numbers } from "./types.js";

const { num, pct, int, millions } = numbers("fr-FR");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "aucun fichier de test";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "environ 1 fichier de test par fichier source" : `environ 1 fichier de test pour ${every} fichiers source`;
}

const yn = (b: boolean) => (b ? "oui" : "non");

export const fr: Messages = {
  locale: "fr-FR",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Stack inconnue",
    router: { app: "app router", pages: "pages router", both: "app + pages router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "CRM open source" },
    "formbricks/formbricks": { short: "sondages", long: "Plateforme de sondages et de gestion de l'expérience" },
    "calcom/cal.com": { short: "prise de rendez-vous", long: "Infrastructure de prise de rendez-vous" },
    "openstatusHQ/openstatus": { short: "pages de statut", long: "Surveillance de disponibilité et pages de statut" },
    "excalidraw/excalidraw": { short: "tableau blanc", long: "Tableau blanc collaboratif" },
  },

  dimension: {
    typeSafety: "Sûreté des types",
    testing: "Tests",
    componentSize: "Taille des composants",
    lintDiscipline: "Discipline lint",
    tooling: "Outillage",
  },

  explain: {
    typeSafety: "À quel point TypeScript peut attraper les bugs avant les utilisateurs. Le score baisse quand les types sont contournés avec `any` ou les erreurs masquées avec `@ts-ignore`.",
    testing: "La part de ton code couverte par des tests automatisés, qui repèrent ce qui casse quand tu modifies quelque chose.",
    componentSize: "Si les composants sont assez petits pour être lus, relus et réutilisés. Les très longs composants cachent des bugs.",
    lintDiscipline: "La fréquence à laquelle les avertissements du linter sont coupés avec `eslint-disable` au lieu d'être corrigés.",
    tooling: "Des contrôles automatiques qui maintiennent la qualité sans que personne n'ait à y penser : linter, formateur, hooks avant commit et vérification des types en CI.",
  },

  grade: { A: "Excellent", B: "Bon", C: "Moyen", D: "À améliorer", F: "Faible" },
  status: { great: "Très bien", good: "Bien", fair: "Moyen", needsWork: "À améliorer" },

  fix: {
    strict: () => ({
      title: "Activer le mode strict de TypeScript",
      detail: 'Mets `"strict": true` dans tsconfig.json pour que TypeScript repère les vérifications de null manquantes et les valeurs non typées. Les 5 meilleures apps l\'utilisent.',
    }),
    any: (m, b) => ({
      title: "Remplacer `any` par de vrais types",
      detail: `\`any\` coupe la vérification des types pour cette valeur. Tu en as ${num(m.anyPerKloc)} pour 1 000 lignes ; les meilleures apps, ${num(b.anyPerKloc)}. Utilise de vrais types, ou \`unknown\` avec une vérification.`,
    }),
    tsSuppress: (m, b) => ({
      title: "Retirer les commentaires `@ts-ignore` / `@ts-expect-error`",
      detail: `Ces commentaires masquent les erreurs de types au lieu de les corriger. Tu en as ${num(m.tsSuppressPerKloc)} pour 1 000 lignes ; les meilleures apps, ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "Écrire tes premiers tests" : "Écrire plus de tests",
      detail: `${m.testFiles === 0 ? `Tu as ${int(m.sourceFiles)} fichiers source et encore aucun test` : `Tu as ${int(m.testFiles)} fichiers de test pour ${int(m.sourceFiles)} fichiers source`} ; les meilleures apps ont ${testsPhrase(b.testRatio)}. Commence par la logique dans les hooks et les utils, puis les parcours les plus importants (inscription, paiement).`,
    }),
    components: (m, b) => ({
      title: "Découper les gros composants",
      detail: `${pct(m.largeComponentShare)} de tes composants dépassent 300 lignes (meilleures apps : ${pct(b.largeComponentShare)}) et un composant typique fait ${int(m.medianComponentLines)} lignes (meilleures apps : ${int(b.medianComponentLines)}). Déplace des parties dans des composants plus petits et la logique dans des hooks.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Arrêter de désactiver les règles de lint en ligne",
      detail: `\`eslint-disable\` coupe un avertissement au lieu de corriger le problème. Tu en as ${num(m.eslintDisablePerKloc)} pour 1 000 lignes ; les meilleures apps, ${num(b.eslintDisablePerKloc)}. Corrige le code, ou désactive la règle dans la configuration si l'équipe n'est pas d'accord avec elle.`,
    }),
    lint: () => ({
      title: "Ajouter un linter",
      detail: "Un linter repère les erreurs courantes pendant que tu écris. Ajoute ESLint, Biome ou Oxlint avec les règles React. Les 5 meilleures apps en ont un.",
    }),
    format: () => ({
      title: "Ajouter un formateur",
      detail: "Un formateur garde le même style partout, pour que les revues se concentrent sur l'essentiel. Ajoute Prettier ou Biome.",
    }),
    gitHooks: () => ({
      title: "Vérifier le code avant chaque commit",
      detail: "Lance le linter et le formateur automatiquement avant chaque commit avec husky + lint-staged ou lefthook.",
    }),
    ciTypecheck: () => ({
      title: "Vérifier les types en CI",
      detail: "Lance `tsc --noEmit` dans ta CI (par exemple GitHub Actions) pour qu'aucune erreur de type ne soit fusionnée.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `${num(m.anyPerKloc)} \`any\` pour 1 000 lignes, mode strict ${m.tooling.strictTs === null ? "inconnu" : m.tooling.strictTs ? "activé" : "désactivé"}`,
      top: `${num(b.anyPerKloc)} \`any\` pour 1 000 lignes, mode strict activé`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `encore aucun test (${int(m.sourceFiles)} fichiers source)` : `${int(m.testFiles)} fichiers de test pour ${int(m.sourceFiles)} fichiers source (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `${pct(m.largeComponentShare)} des composants au-delà de 300 lignes, composant typique de ${int(m.medianComponentLines)} lignes`,
      top: `${pct(b.largeComponentShare)} au-delà de 300 lignes, composant typique de ${int(b.medianComponentLines)} lignes`,
    }),
    lintDiscipline: (m, b) => ({
      you: `${num(m.eslintDisablePerKloc)} \`eslint-disable\` pour 1 000 lignes`,
      top: `${num(b.eslintDisablePerKloc)} pour 1 000 lignes`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `linter : ${yn(t.lint)}, formateur : ${yn(t.format)}, hooks avant commit : ${yn(t.gitHooks)}, types en CI : ${yn(t.ciTypecheck)}`,
        top: "la plupart ont les 4",
      };
    },
  },

  verdict: {
    ahead: "Ton code est au niveau des meilleures apps frontend open source, voire au-dessus. Beau travail.",
    close: "Ton code est proche des meilleures apps frontend open source.",
    behind: (gap, fixes, gain) =>
      `Ton code a ${gap} points de retard sur les meilleures apps frontend open source. ${fixes === 1 ? "La correction" : `Les ${fixes} corrections`} de la page 3 ${fixes === 1 ? "ajouterait" : "ajouteraient"} environ ${gain} points.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} fichiers · ${kloc} k lignes`,
    grade: (g) => `Note ${g}`,
    topAverage: (n) => `moyenne des 5 meilleures apps open source : ${n}`,
    ref: (n) => `top ${n}`,
    topFixes: (n) => (n === 1 ? "Correction prioritaire" : `Les ${n} corrections prioritaires`),
    points: (n) => `+${n} pts`,
    nothingToFix: "Rien d'important à corriger. Tu es au niveau des meilleures apps.",
    smallProject: (files) => `Seulement ${files} fichiers source : sur un très petit projet, le score est moins fiable.`,
    comparedWith: (names) => `Comparé à ${names}.`,
    local: "Tout a tourné sur ta machine. Rien n'a été envoyé.",
    localRemote: "Le code a été téléchargé, évalué sur ta machine puis supprimé. Rien n'a été envoyé.",
  },

  steps: {
    detect: "Détection de ta stack",
    read: "Lecture des fichiers source",
    readDone: (files, lines) => `${int(files)} fichiers lus (${lines} lignes)`,
    types: "Vérification de la sûreté des types",
    typesDone: (any, suppress) => `Sûreté des types vérifiée : ${any} \`any\` pour 1 000 lignes, ${int(suppress)} erreurs de types masquées`,
    tests: "Recherche des tests",
    testsDone: (tests) => (tests === 0 ? "Tests vérifiés : aucun fichier de test trouvé" : `Tests vérifiés : ${int(tests)} fichiers de test trouvés`),
    components: "Mesure des composants",
    componentsDone: (count, typical) => `${int(count)} composants mesurés (typique : ${int(typical)} lignes)`,
    tooling: "Vérification du linter, du formateur, des hooks et de la CI",
    toolingDone: (found) => `Outillage vérifié : ${found} sur 4`,
    compare: "Comparaison avec 5 des meilleures apps frontend open source",
    compareDone: (lines) => `Comparé aux 5 meilleures apps (${millions(lines)} million de lignes mesurées à l'avance)`,
    score: "Calcul de ton score",
    scoreDone: (score, grade) => `Score calculé : ${score}/100, note ${grade}`,
    download: (repo) => `Téléchargement de ${repo} depuis GitHub`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `${repo} téléchargé` : `${repo} téléchargé (${ref})`),
    app: "Recherche de l'app",
    appDone: (app) => (app ? `App trouvée : ${app}` : "App trouvée à la racine du dépôt"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Score : ${score}/100 · Note ${grade}** (moyenne des 5 meilleures apps open source : ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} fichiers source · ${int(tests)} fichiers de test · ${kloc} k lignes · ${date}`,
    scores: "Scores",
    columns: { area: "Domaine", weight: "Poids", you: "Toi", topAvg: "Moyenne top 5", metric: "Mesure", topMedian: "Top 5 (médiane)" },
    topFixes: "Quoi corriger en premier",
    points: (n) => `+${n} pts`,
    nothingToFix: "Rien d'important à corriger. Tu es au niveau des meilleures apps.",
    metrics: "Mesures",
    metricRows: {
      any: "`any` pour 1 000 lignes",
      tsSuppress: "`@ts-ignore` / `@ts-expect-error` pour 1 000 lignes",
      eslintDisable: "`eslint-disable` pour 1 000 lignes",
      testRatio: "Fichiers de test / fichiers source",
      largeComponents: "Composants de plus de 300 lignes",
      medianComponent: "Longueur typique d'un composant (lignes)",
    },
    tooling: (i) => `Outillage : ${i.strict} TypeScript strict · ${i.lint} linter · ${i.format} formateur · ${i.hooks} hooks avant commit · ${i.ci} types en CI`,
    comparedWith: "Comparé à",
    footer: (url) => `Généré avec [frontend-scorecard](${url}). Toutes les formules sont expliquées dans [SCORING.md](${url}/blob/main/SCORING.md).`,
  },

  pdf: {
    title: "Bulletin Frontend",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} fichiers source  ·  ${kloc} k lignes  ·  ${date}`,
    outOf100: "sur 100",
    gradeBadge: (g) => `Note ${g}`,
    topAverage: "Moyenne des 5 meilleures apps open source : ",
    smallProject: "Ce projet est très petit, le score est donc moins fiable.",
    you: "toi",
    glanceTitle: "En un coup d'œil",
    glanceText: "Chaque pointe est un domaine de la qualité du code. Plus ta forme violette s'approche d'une pointe, mieux c'est. La ligne pointillée est la moyenne des 5 meilleures apps.",
    radarValues: (you, top) => `Toi ${you} · Meilleures ${top}`,
    legendYou: "Ton projet",
    legendTop: "5 meilleures apps (moyenne)",
    aboutTitle: "Qu'est-ce que ce rapport ?",
    about: (count, names) =>
      `Il compare ton code à ${count} des meilleures apps frontend open source (${names}) dans 5 domaines. Ton code a été lu sur ta propre machine et rien n'a été envoyé. La page 2 explique chaque score, la page 3 montre quoi corriger en premier.`,
    explainedTitle: "Tes scores, expliqués",
    explainedText: "Chaque domaine est noté de 0 à 100. 100 signifie que tu es au niveau des meilleures apps ou au-dessus. La marque sombre sur chaque barre est la moyenne des meilleures apps.",
    ofTotal: (p) => `${p} % de ton score total`,
    youLabel: "Toi :",
    topLabel: "Meilleures apps :",
    fixTitle: "Quoi corriger en premier",
    fixText: "Trié selon les points que chaque correction ajoute. Pas besoin de tout corriger : commence par le haut.",
    nothingToFix: "Rien d'important à corriger. Tu es au niveau des meilleures apps.",
    points: (n) => `+${n} points`,
    startWith: "Commence par",
    howTitle: "Comment le score fonctionne",
    how: (apps, repo) => [
      "Chaque domaine reçoit de 0 à 100 en comparant tes chiffres aux chiffres typiques (médiane) des 5 meilleures apps. Les égaler donne 100.",
      "Le total est une moyenne pondérée : sûreté des types 25 %, tests 25 %, taille des composants 20 %, discipline lint 15 %, outillage 15 %.",
      "Le score ne compte que ce qu'un outil peut mesurer de façon fiable. Il ne juge ni le design, ni la qualité du produit, ni l'expérience d'utilisation.",
      `Les 5 meilleures apps : ${apps}. Toutes sont populaires, actives et bien testées.`,
      `Toutes les formules sont publiques : ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `Fait avec frontend-scorecard · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "BULLETIN FRONTEND",
    outOf: "sur 100",
    grade: (g) => `Note ${g}`,
    topAverage: ["Moyenne des 5 meilleures", "apps open source :"],
    footer: (count) => `comparé à ${count} des meilleures apps frontend open source`,
    summary: (files, kloc) => `${int(files)} fichiers · ${kloc} k lignes`,
  },

  challenge: {
    header: "FRONTEND SCORECARD",
    persona: {
      typeSafety: "Puriste du typage",
      testing: "Champion des tests",
      componentSize: "Minimaliste des composants",
      lintDiscipline: "Perfectionniste du lint",
      tooling: "Pro de l’outillage",
    },
    personaRising: "Challenger en progression",
    rankLine: (top, count) => `TOP ${top}\u00a0% des ${count} projets frontend open source populaires évalués`,
    potential: (score, fixes) => `Objectif\u00a0: ${score} / 100 avec ${fixes} ${fixes === 1 ? "correctif" : "correctifs"}`,
    nothingLeft: "Rien à corriger",
    cta: "Et toi, combien ?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} depuis la dernière fois (${from} → ${to})`,
    shareText: (p) =>
      [
        `Mon frontend scorecard\u00a0: ${p.score}/100${p.top !== null ? ` · TOP ${p.top}\u00a0% des ${p.count} projets frontend open source populaires évalués` : " face aux 5 meilleures apps frontend open source"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` Gain le plus rapide\u00a0: ${p.quickWin.title} (+${p.quickWin.gain}). Objectif\u00a0: ${p.potential}/100.` : " Rien à corriger."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} et vous, combien ? 48 heures pour battre mon score.` : "Et toi, combien ? 48 heures pour battre mon score.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Prêt à publier :",
    shareX: "Publier sur X :",
    shareLinkedIn: "Publier sur LinkedIn :",
    attach: (file) => `Ajoute l’image toi-même : ${file}`,
    linkTip: "Astuce : pas de lien dans le post (X et LinkedIn le montrent à moins de monde). Mets le lien GitHub dans une réponse.",
  },

  ask: {
    question: "Un rapport à partager ?",
    pdf: "Rapport PDF",
    card: "Carte image",
    both: "Les deux",
    none: "Non merci",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  Compare ton frontend aux meilleures apps open source.

  Utilisation
    npx frontend-scorecard [projet] [options]

    projet             un dossier (par défaut : le dossier courant)
                       ou un dépôt GitHub : https://github.com/owner/repo, owner/repo

  Options
    --pdf              enregistrer aussi un rapport PDF à partager
    --card             enregistrer aussi une carte image (PNG) pour les réseaux sociaux
    --challenge [@a,@b,@c]
                       carte compétitive + texte prêt à publier\u00a0; nomme jusqu’à 3 personnes
    --hide-name        masquer le nom du projet sur la carte du défi (projets professionnels)
    -l, --lang <code>  langue du rapport : ${langs} (par défaut : en)
    -o, --out <dossier> où enregistrer les rapports
                       (par défaut : <projet>/docs/frontend-scorecard, ou ./scorecards/<repo> pour GitHub)
    --json             afficher le résultat en JSON pour les scripts, sans rien enregistrer
    --fail-under <n|A-F>   quitter avec le code 1 si le score est inférieur à n (ou à la note), pour la CI

  Autres options
    --app <dossier>    choisir l'app dans un monorepo, par ex. apps/web
    --no-animation     afficher le résultat tout de suite (automatique en CI)
    --force            évaluer le dossier même sans app React ou Next.js trouvée
    -v, --version      afficher la version
    -h, --help         afficher cette aide

  Exemples
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang fr
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Ton code ne quitte jamais ta machine. Les dépôts GitHub sont téléchargés, évalués en local puis supprimés.
`,
    notReact: (dir) => [
      `Aucun projet React ou Next.js trouvé dans ${dir}.`,
      "Lance-le dans le dossier de ton app (dans un monorepo, par ex. apps/web) ou évalue un dépôt GitHub : npx frontend-scorecard owner/repo",
      "La v1 prend en charge les apps React et Next.js. Utilise --force pour évaluer ce dossier quand même.",
    ],
    noSource: (dir) => `Aucun fichier source trouvé dans ${dir}.`,
    invalidTarget: (input) => [
      `« ${input} » n'est ni un dossier ni un dépôt GitHub.`,
      "Indique un dossier (apps/web), un lien GitHub (https://github.com/owner/repo) ou owner/repo.",
    ],
    badLang: (input, langs) => `Langue inconnue « ${input} ». Disponibles : ${langs}.`,
    badFailUnder: (input) => `Valeur invalide pour --fail-under « ${input} ». Utilise un nombre de 0 à 100 ou une note A-F.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `Le score ${Math.round(score)} est inférieur au seuil requis ${num(required)} (note ${gradeNow}, requis ${gradeNeeded}).`,
    saved: "Enregistré :",
    tipExtras: "Astuce : ajoute --pdf pour un rapport à partager, ou --card pour une carte image.",
    otherApps: (apps) => `Autres apps dans ce dépôt : ${apps}. Évalue-en une avec --app <dossier>.`,
    github: {
      notFound: (repo) => [`${repo} est introuvable sur GitHub.`, "Vérifie le nom. Pour un dépôt privé, assure-toi que git y a accès (git clone fonctionne)."],
      noApp: (repo) => [`Aucune app React ou Next.js trouvée dans ${repo}.`, "Si l'app est dans un sous-dossier, indique-le : --app apps/web"],
      appNotFound: (app, repo) => `Il n'y a pas de dossier « ${app} » dans ${repo}.`,
      tooBig: (repo) => [`${repo} est trop gros pour être téléchargé (plus de 100 000 fichiers ou 300 Mo).`, "Clone-le toi-même et lance frontend-scorecard dans le dossier de l'app."],
      failed: (repo, reason) => `Échec du téléchargement de ${repo} : ${reason}`,
    },
  },
};
