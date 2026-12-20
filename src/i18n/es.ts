import { type Messages, numbers } from "./types.js";

const { num, pct, int, millions } = numbers("es-ES");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "ningún archivo de test";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "alrededor de 1 archivo de test por archivo de código" : `alrededor de 1 archivo de test por cada ${every} archivos de código`;
}

const yn = (b: boolean) => (b ? "sí" : "no");

export const es: Messages = {
  locale: "es-ES",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Stack desconocido",
    router: { app: "app router", pages: "pages router", both: "app + pages router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "CRM de código abierto" },
    "formbricks/formbricks": { short: "encuestas", long: "Plataforma de encuestas y gestión de experiencia" },
    "calcom/cal.com": { short: "agendas", long: "Infraestructura para agendar citas" },
    "openstatusHQ/openstatus": { short: "páginas de estado", long: "Monitorización de uptime y páginas de estado" },
    "excalidraw/excalidraw": { short: "pizarra", long: "Pizarra colaborativa" },
  },

  dimension: {
    typeSafety: "Seguridad de tipos",
    testing: "Tests",
    componentSize: "Tamaño de componentes",
    lintDiscipline: "Disciplina de lint",
    tooling: "Herramientas",
  },

  explain: {
    typeSafety: "Qué tan bien puede TypeScript atrapar errores antes de que los vean los usuarios. Baja cuando se saltan tipos con `any` o se ocultan errores con `@ts-ignore`.",
    testing: "Cuánto de tu código cubren los tests automáticos, que detectan lo que se rompe cuando cambias algo.",
    componentSize: "Si los componentes son lo bastante pequeños para leerlos, revisarlos y reutilizarlos. Los componentes muy largos esconden errores.",
    lintDiscipline: "Con qué frecuencia se apagan avisos del linter con `eslint-disable` en lugar de corregirlos.",
    tooling: "Controles automáticos que mantienen la calidad sin que nadie tenga que acordarse: linter, formateador, hooks antes del commit y comprobación de tipos en CI.",
  },

  grade: { A: "Excelente", B: "Bueno", C: "Aceptable", D: "Mejorable", F: "Débil" },
  status: { great: "Excelente", good: "Bien", fair: "Aceptable", needsWork: "Mejorable" },

  fix: {
    strict: () => ({
      title: "Activa el modo strict de TypeScript",
      detail: 'Pon `"strict": true` en tsconfig.json para que TypeScript detecte comprobaciones de null que faltan y valores sin tipo. Las 5 mejores apps lo usan.',
    }),
    any: (m, b) => ({
      title: "Reemplaza `any` por tipos reales",
      detail: `\`any\` desactiva la comprobación de tipos para ese valor. Tienes ${num(m.anyPerKloc)} por cada 1.000 líneas; las mejores apps, ${num(b.anyPerKloc)}. Usa tipos reales, o \`unknown\` con una comprobación.`,
    }),
    tsSuppress: (m, b) => ({
      title: "Quita los comentarios `@ts-ignore` / `@ts-expect-error`",
      detail: `Estos comentarios ocultan errores de tipos en lugar de corregirlos. Tienes ${num(m.tsSuppressPerKloc)} por cada 1.000 líneas; las mejores apps, ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "Escribe tus primeros tests" : "Escribe más tests",
      detail: `${m.testFiles === 0 ? `Tienes ${int(m.sourceFiles)} archivos de código y todavía ningún test` : `Tienes ${int(m.testFiles)} archivos de test para ${int(m.sourceFiles)} archivos de código`}; las mejores apps tienen ${testsPhrase(b.testRatio)}. Empieza por la lógica en hooks y utils, y luego los flujos más importantes (registro, pago).`,
    }),
    components: (m, b) => ({
      title: "Divide los componentes grandes",
      detail: `El ${pct(m.largeComponentShare)} de tus componentes supera las 300 líneas (mejores apps: ${pct(b.largeComponentShare)}) y uno típico tiene ${int(m.medianComponentLines)} líneas (mejores apps: ${int(b.medianComponentLines)}). Mueve partes a componentes más pequeños y la lógica a hooks.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Deja de desactivar reglas de lint en línea",
      detail: `\`eslint-disable\` apaga un aviso en lugar de corregirlo. Tienes ${num(m.eslintDisablePerKloc)} por cada 1.000 líneas; las mejores apps, ${num(b.eslintDisablePerKloc)}. Corrige el código, o desactiva la regla en la configuración si el equipo no está de acuerdo con ella.`,
    }),
    lint: () => ({
      title: "Añade un linter",
      detail: "Un linter detecta errores comunes mientras escribes. Añade ESLint, Biome u Oxlint con reglas de React. Las 5 mejores apps tienen uno.",
    }),
    format: () => ({
      title: "Añade un formateador",
      detail: "Un formateador mantiene el mismo estilo en todo el código, para que las revisiones se centren en lo importante. Añade Prettier o Biome.",
    }),
    gitHooks: () => ({
      title: "Revisa el código antes de cada commit",
      detail: "Ejecuta el linter y el formateador automáticamente antes de cada commit con husky + lint-staged o lefthook.",
    }),
    ciTypecheck: () => ({
      title: "Comprueba los tipos en CI",
      detail: "Ejecuta `tsc --noEmit` en tu CI (por ejemplo GitHub Actions) para que no se puedan fusionar errores de tipos.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `${num(m.anyPerKloc)} \`any\` por cada 1.000 líneas, modo strict ${m.tooling.strictTs === null ? "desconocido" : m.tooling.strictTs ? "activado" : "desactivado"}`,
      top: `${num(b.anyPerKloc)} \`any\` por cada 1.000 líneas, modo strict activado`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `todavía ningún test (${int(m.sourceFiles)} archivos de código)` : `${int(m.testFiles)} archivos de test para ${int(m.sourceFiles)} archivos de código (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `${pct(m.largeComponentShare)} de los componentes con más de 300 líneas, componente típico de ${int(m.medianComponentLines)} líneas`,
      top: `${pct(b.largeComponentShare)} con más de 300 líneas, componente típico de ${int(b.medianComponentLines)} líneas`,
    }),
    lintDiscipline: (m, b) => ({
      you: `${num(m.eslintDisablePerKloc)} \`eslint-disable\` por cada 1.000 líneas`,
      top: `${num(b.eslintDisablePerKloc)} por cada 1.000 líneas`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `linter: ${yn(t.lint)}, formateador: ${yn(t.format)}, hooks antes del commit: ${yn(t.gitHooks)}, tipos en CI: ${yn(t.ciTypecheck)}`,
        top: "la mayoría tiene los 4",
      };
    },
  },

  verdict: {
    ahead: "Tu código está al nivel de las mejores apps frontend de código abierto, o por encima. Buen trabajo.",
    close: "Tu código está cerca de las mejores apps frontend de código abierto.",
    behind: (gap, fixes, gain) =>
      `Tu código está ${gap} puntos por detrás de las mejores apps frontend de código abierto. ${fixes === 1 ? "La mejora" : `Las ${fixes} mejoras`} de la página 3 ${fixes === 1 ? "sumaría" : "sumarían"} unos ${gain} puntos.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} archivos · ${kloc} mil líneas`,
    grade: (g) => `Nota ${g}`,
    topAverage: (n) => `media de las 5 mejores apps de código abierto: ${n}`,
    ref: (n) => `top ${n}`,
    topFixes: (n) => (n === 1 ? "Mejora principal" : `Las ${n} mejoras principales`),
    points: (n) => `+${n} pts`,
    nothingToFix: "Nada importante que corregir. Estás al nivel de las mejores apps.",
    smallProject: (files) => `Solo ${files} archivos de código: en proyectos muy pequeños la puntuación es menos fiable.`,
    comparedWith: (names) => `Comparado con ${names}.`,
    local: "Todo se ejecutó en tu máquina. No se subió nada.",
    localRemote: "El código se descargó, se puntuó en tu máquina y después se borró. No se subió nada.",
  },

  steps: {
    detect: "Detectando tu stack",
    read: "Leyendo archivos de código",
    readDone: (files, lines) => `${int(files)} archivos leídos (${lines} líneas)`,
    types: "Revisando la seguridad de tipos",
    typesDone: (any, suppress) => `Seguridad de tipos revisada: ${any} \`any\` por cada 1.000 líneas, ${int(suppress)} errores de tipos ocultos`,
    tests: "Buscando tests",
    testsDone: (tests) => (tests === 0 ? "Tests revisados: no se encontraron archivos de test" : `Tests revisados: ${int(tests)} archivos de test encontrados`),
    components: "Midiendo componentes",
    componentsDone: (count, typical) => `${int(count)} componentes medidos (típico: ${int(typical)} líneas)`,
    tooling: "Revisando linter, formateador, hooks y CI",
    toolingDone: (found) => `Herramientas revisadas: ${found} de 4`,
    compare: "Comparando con 5 de las mejores apps frontend de código abierto",
    compareDone: (lines) => `Comparado con las 5 mejores apps (${millions(lines)} millones de líneas medidas de antemano)`,
    score: "Calculando tu puntuación",
    scoreDone: (score, grade) => `Puntuación calculada: ${score}/100, nota ${grade}`,
    download: (repo) => `Descargando ${repo} desde GitHub`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `${repo} descargado` : `${repo} descargado (${ref})`),
    app: "Buscando la app",
    appDone: (app) => (app ? `App encontrada: ${app}` : "App encontrada en la raíz del repositorio"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Puntuación: ${score}/100 · Nota ${grade}** (media de las 5 mejores apps de código abierto: ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} archivos de código · ${int(tests)} archivos de test · ${kloc} mil líneas · ${date}`,
    scores: "Puntuaciones",
    columns: { area: "Área", weight: "Peso", you: "Tú", topAvg: "Media top 5", metric: "Métrica", topMedian: "Top 5 (mediana)" },
    topFixes: "Qué corregir primero",
    points: (n) => `+${n} pts`,
    nothingToFix: "Nada importante que corregir. Estás al nivel de las mejores apps.",
    metrics: "Métricas",
    metricRows: {
      any: "`any` por cada 1.000 líneas",
      tsSuppress: "`@ts-ignore` / `@ts-expect-error` por cada 1.000 líneas",
      eslintDisable: "`eslint-disable` por cada 1.000 líneas",
      testRatio: "Archivos de test / archivos de código",
      largeComponents: "Componentes con más de 300 líneas",
      medianComponent: "Longitud típica de un componente (líneas)",
    },
    tooling: (i) => `Herramientas: ${i.strict} TypeScript strict · ${i.lint} linter · ${i.format} formateador · ${i.hooks} hooks antes del commit · ${i.ci} tipos en CI`,
    comparedWith: "Comparado con",
    footer: (url) => `Generado con [frontend-scorecard](${url}). Todas las fórmulas se explican en [SCORING.md](${url}/blob/main/SCORING.md).`,
  },

  pdf: {
    title: "Boletín Frontend",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} archivos de código  ·  ${kloc} mil líneas  ·  ${date}`,
    outOf100: "de 100",
    gradeBadge: (g) => `Nota ${g}`,
    topAverage: "Media de las 5 mejores apps de código abierto: ",
    smallProject: "Este proyecto es muy pequeño, así que la puntuación es menos fiable.",
    you: "tú",
    glanceTitle: "De un vistazo",
    glanceText: "Cada esquina es un área de calidad del código. Cuanto más se acerque tu forma morada a una esquina, mejor. La línea discontinua es la media de las 5 mejores apps.",
    radarValues: (you, top) => `Tú ${you} · Mejores ${top}`,
    legendYou: "Tu proyecto",
    legendTop: "5 mejores apps (media)",
    aboutTitle: "¿Qué es este informe?",
    about: (count, names) =>
      `Compara tu código con ${count} de las mejores apps frontend de código abierto (${names}) en 5 áreas. Tu código se leyó en tu propia máquina y no se subió nada. La página 2 explica cada puntuación; la página 3, qué corregir primero.`,
    explainedTitle: "Tus puntuaciones, explicadas",
    explainedText: "Cada área se puntúa de 0 a 100. 100 significa que estás al nivel de las mejores apps o por encima. La marca oscura de cada barra es la media de las mejores apps.",
    ofTotal: (p) => `${p} % de tu puntuación total`,
    youLabel: "Tú:",
    topLabel: "Mejores apps:",
    fixTitle: "Qué corregir primero",
    fixText: "Ordenado por los puntos que suma cada mejora. No hace falta corregirlo todo: empieza por arriba.",
    nothingToFix: "Nada importante que corregir. Estás al nivel de las mejores apps.",
    points: (n) => `+${n} puntos`,
    startWith: "Empieza por",
    howTitle: "Cómo funciona la puntuación",
    how: (apps, repo) => [
      "Cada área recibe de 0 a 100 comparando tus cifras con las típicas (mediana) de las 5 mejores apps. Igualarlas da 100.",
      "El total es una media ponderada: seguridad de tipos 25 %, tests 25 %, tamaño de componentes 20 %, disciplina de lint 15 %, herramientas 15 %.",
      "La puntuación solo cuenta lo que una herramienta puede medir de forma fiable. No juzga el diseño, la calidad del producto ni la experiencia de uso.",
      `Las 5 mejores apps: ${apps}. Todas son populares, activas y están bien testeadas.`,
      `Todas las fórmulas son públicas: ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `Hecho con frontend-scorecard · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "BOLETÍN FRONTEND",
    outOf: "de 100",
    grade: (g) => `Nota ${g}`,
    topAverage: ["Media de las 5 mejores", "apps open source:"],
    footer: (count) => `comparado con ${count} de las mejores apps frontend de código abierto`,
    summary: (files, kloc) => `${int(files)} archivos · ${kloc} mil líneas`,
  },

  challenge: {
    header: "FRONTEND SCORECARD",
    persona: {
      typeSafety: "Purista de tipos",
      testing: "Campeón de tests",
      componentSize: "Minimalista de componentes",
      lintDiscipline: "Perfeccionista del lint",
      tooling: "Pro del tooling",
    },
    personaRising: "Retador en ascenso",
    rankLine: (top, count) => `TOP ${top}\u00a0% de ${count} proyectos frontend open source populares evaluados`,
    potential: (score, fixes) => `Objetivo: ${score} / 100 con ${fixes} ${fixes === 1 ? "arreglo" : "arreglos"}`,
    nothingLeft: "Nada que arreglar",
    cta: "¿Cuánto sacas tú?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} desde la última vez (${from} → ${to})`,
    shareText: (p) =>
      [
        `Mi frontend scorecard: ${p.score}/100${p.top !== null ? ` · TOP ${p.top}\u00a0% de ${p.count} proyectos frontend open source populares evaluados` : " frente a las 5 mejores apps frontend open source"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` Victoria más rápida: ${p.quickWin.title} (+${p.quickWin.gain}). Objetivo: ${p.potential}/100.` : " Nada que arreglar."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} ¿cuánto sacáis? 48 horas para superar mi puntuación.` : "¿Cuánto sacas tú? 48 horas para superar mi puntuación.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Listo para publicar:",
    shareX: "Publicar en X:",
    shareLinkedIn: "Publicar en LinkedIn:",
    attach: (file) => `Adjunta la imagen tú mismo: ${file}`,
    linkTip: "Consejo: no pongas enlaces en la publicación (X y LinkedIn la muestran a menos gente). Pon el enlace de GitHub en una respuesta.",
  },

  ask: {
    question: "¿Quieres un informe para compartir?",
    pdf: "Informe PDF",
    card: "Tarjeta de imagen",
    both: "Ambos",
    none: "No, gracias",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  Compara tu frontend con las mejores apps de código abierto.

  Uso
    npx frontend-scorecard [proyecto] [opciones]

    proyecto           una carpeta (por defecto: la carpeta actual)
                       o un repo de GitHub: https://github.com/owner/repo, owner/repo

  Opciones
    --pdf              guardar también un informe PDF para compartir
    --card             guardar también una tarjeta de imagen (PNG) para redes sociales
    --challenge [@a,@b,@c]
                       tarjeta competitiva + texto listo para publicar; nomina hasta 3 personas
    --hide-name        no mostrar el nombre del proyecto en la tarjeta del reto (proyectos de trabajo)
    -l, --lang <code>  idioma del informe: ${langs} (por defecto: en)
    -o, --out <dir>    dónde guardar los informes
                       (por defecto: <proyecto>/docs/frontend-scorecard, o ./scorecards/<repo> para GitHub)
    --json             mostrar el resultado en JSON para scripts, sin guardar nada
    --fail-under <n|A-F>   salir con código 1 si la puntuación es menor que n (o la nota), para CI

  Más opciones
    --app <carpeta>    elegir la app dentro de un monorepo, p. ej. apps/web
    --no-animation     mostrar el resultado al instante (automático en CI)
    --force            puntuar la carpeta aunque no se encuentre una app React o Next.js
    -v, --version      mostrar la versión
    -h, --help         mostrar esta ayuda

  Ejemplos
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang es
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Tu código nunca sale de tu máquina. Los repos de GitHub se descargan, se puntúan en local y se borran.
`,
    notReact: (dir) => [
      `No se encontró ningún proyecto React o Next.js en ${dir}.`,
      "Ejecútalo en la carpeta de tu app (en un monorepo, p. ej. apps/web) o puntúa un repo de GitHub: npx frontend-scorecard owner/repo",
      "La v1 admite apps React y Next.js. Usa --force para puntuar esta carpeta de todos modos.",
    ],
    noSource: (dir) => `No se encontraron archivos de código en ${dir}.`,
    invalidTarget: (input) => [
      `"${input}" no es una carpeta ni un repo de GitHub.`,
      "Usa una carpeta (apps/web), un enlace de GitHub (https://github.com/owner/repo) u owner/repo.",
    ],
    badLang: (input, langs) => `Idioma desconocido "${input}". Disponibles: ${langs}.`,
    badFailUnder: (input) => `Valor no válido para --fail-under: "${input}". Usa un número de 0 a 100 o una nota A-F.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `La puntuación ${Math.round(score)} está por debajo del mínimo ${num(required)} (nota ${gradeNow}, se necesita ${gradeNeeded}).`,
    saved: "Guardado:",
    tipExtras: "Consejo: añade --pdf para un informe que compartir, o --card para una tarjeta de imagen.",
    otherApps: (apps) => `Otras apps en este repo: ${apps}. Puntúa una con --app <carpeta>.`,
    github: {
      notFound: (repo) => [`No se encontró ${repo} en GitHub.`, "Revisa el nombre. Si es un repo privado, comprueba que git tiene acceso (git clone funciona)."],
      noApp: (repo) => [`No se encontró ninguna app React o Next.js en ${repo}.`, "Si la app está en una subcarpeta, indícala: --app apps/web"],
      appNotFound: (app, repo) => `No existe la carpeta "${app}" en ${repo}.`,
      tooBig: (repo) => [`${repo} es demasiado grande para descargarlo (más de 100.000 archivos o 300 MB).`, "Clónalo tú y ejecuta frontend-scorecard en la carpeta de la app."],
      failed: (repo, reason) => `No se pudo descargar ${repo}: ${reason}`,
    },
  },
};
