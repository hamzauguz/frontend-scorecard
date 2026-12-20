import { type Messages, numbers } from "./types.js";

/** Brazilian Portuguese. */
const { num, pct, int, millions } = numbers("pt-BR");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "nenhum arquivo de teste";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "cerca de 1 arquivo de teste por arquivo de código" : `cerca de 1 arquivo de teste a cada ${every} arquivos de código`;
}

const yn = (b: boolean) => (b ? "sim" : "não");

export const pt: Messages = {
  locale: "pt-BR",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Stack desconhecida",
    router: { app: "app router", pages: "pages router", both: "app + pages router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "CRM open source" },
    "formbricks/formbricks": { short: "pesquisas", long: "Plataforma de pesquisas e gestão de experiência" },
    "calcom/cal.com": { short: "agendamento", long: "Infraestrutura de agendamento" },
    "openstatusHQ/openstatus": { short: "páginas de status", long: "Monitoramento de uptime e páginas de status" },
    "excalidraw/excalidraw": { short: "quadro branco", long: "Quadro branco colaborativo" },
  },

  dimension: {
    typeSafety: "Segurança de tipos",
    testing: "Testes",
    componentSize: "Tamanho dos componentes",
    lintDiscipline: "Disciplina de lint",
    tooling: "Ferramentas",
  },

  explain: {
    typeSafety: "O quanto o TypeScript consegue pegar bugs antes de os usuários verem. Cai quando os tipos são pulados com `any` ou os erros são escondidos com `@ts-ignore`.",
    testing: "Quanto do seu código está coberto por testes automatizados, que pegam o que quebra quando você muda algo.",
    componentSize: "Se os componentes são pequenos o bastante para ler, revisar e reutilizar. Componentes muito longos escondem bugs.",
    lintDiscipline: "Com que frequência avisos do linter são desligados com `eslint-disable` em vez de corrigidos.",
    tooling: "Verificações automáticas que mantêm a qualidade sem ninguém precisar lembrar: linter, formatador, hooks antes do commit e checagem de tipos no CI.",
  },

  grade: { A: "Excelente", B: "Bom", C: "Regular", D: "Precisa melhorar", F: "Fraco" },
  status: { great: "Ótimo", good: "Bom", fair: "Regular", needsWork: "Precisa melhorar" },

  fix: {
    strict: () => ({
      title: "Ative o modo strict do TypeScript",
      detail: 'Defina `"strict": true` no tsconfig.json para o TypeScript pegar checagens de null que faltam e valores sem tipo. Os 5 melhores apps usam.',
    }),
    any: (m, b) => ({
      title: "Troque `any` por tipos reais",
      detail: `\`any\` desliga a checagem de tipos daquele valor. Você tem ${num(m.anyPerKloc)} a cada 1.000 linhas; os melhores apps têm ${num(b.anyPerKloc)}. Use tipos reais, ou \`unknown\` com uma checagem.`,
    }),
    tsSuppress: (m, b) => ({
      title: "Remova os comentários `@ts-ignore` / `@ts-expect-error`",
      detail: `Esses comentários escondem erros de tipo em vez de corrigi-los. Você tem ${num(m.tsSuppressPerKloc)} a cada 1.000 linhas; os melhores apps têm ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "Escreva seus primeiros testes" : "Escreva mais testes",
      detail: `${m.testFiles === 0 ? `Você tem ${int(m.sourceFiles)} arquivos de código e ainda nenhum teste` : `Você tem ${int(m.testFiles)} arquivos de teste para ${int(m.sourceFiles)} arquivos de código`}; os melhores apps têm ${testsPhrase(b.testRatio)}. Comece pela lógica em hooks e utils, depois os fluxos mais importantes (cadastro, checkout).`,
    }),
    components: (m, b) => ({
      title: "Divida os componentes grandes",
      detail: `${pct(m.largeComponentShare)} dos seus componentes têm mais de 300 linhas (melhores apps: ${pct(b.largeComponentShare)}) e um típico tem ${int(m.medianComponentLines)} linhas (melhores apps: ${int(b.medianComponentLines)}). Leve partes para componentes menores e a lógica para hooks.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Pare de desligar regras de lint na linha",
      detail: `\`eslint-disable\` desliga um aviso em vez de corrigir o problema. Você tem ${num(m.eslintDisablePerKloc)} a cada 1.000 linhas; os melhores apps têm ${num(b.eslintDisablePerKloc)}. Corrija o código, ou desligue a regra na configuração se o time não concordar com ela.`,
    }),
    lint: () => ({
      title: "Adicione um linter",
      detail: "Um linter pega erros comuns enquanto você escreve. Adicione ESLint, Biome ou Oxlint com regras de React. Os 5 melhores apps têm um.",
    }),
    format: () => ({
      title: "Adicione um formatador",
      detail: "Um formatador mantém o mesmo estilo em todo o código, para as revisões focarem no que importa. Adicione Prettier ou Biome.",
    }),
    gitHooks: () => ({
      title: "Verifique o código antes de cada commit",
      detail: "Rode o linter e o formatador automaticamente antes de cada commit com husky + lint-staged ou lefthook.",
    }),
    ciTypecheck: () => ({
      title: "Cheque os tipos no CI",
      detail: "Rode `tsc --noEmit` no seu CI (por exemplo GitHub Actions) para que erros de tipo não sejam mesclados.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `${num(m.anyPerKloc)} \`any\` a cada 1.000 linhas, modo strict ${m.tooling.strictTs === null ? "desconhecido" : m.tooling.strictTs ? "ativado" : "desativado"}`,
      top: `${num(b.anyPerKloc)} \`any\` a cada 1.000 linhas, modo strict ativado`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `ainda nenhum teste (${int(m.sourceFiles)} arquivos de código)` : `${int(m.testFiles)} arquivos de teste para ${int(m.sourceFiles)} arquivos de código (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `${pct(m.largeComponentShare)} dos componentes com mais de 300 linhas, componente típico com ${int(m.medianComponentLines)} linhas`,
      top: `${pct(b.largeComponentShare)} com mais de 300 linhas, componente típico com ${int(b.medianComponentLines)} linhas`,
    }),
    lintDiscipline: (m, b) => ({
      you: `${num(m.eslintDisablePerKloc)} \`eslint-disable\` a cada 1.000 linhas`,
      top: `${num(b.eslintDisablePerKloc)} a cada 1.000 linhas`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `linter: ${yn(t.lint)}, formatador: ${yn(t.format)}, hooks antes do commit: ${yn(t.gitHooks)}, tipos no CI: ${yn(t.ciTypecheck)}`,
        top: "a maioria tem os 4",
      };
    },
  },

  verdict: {
    ahead: "Seu código está no nível dos melhores apps frontend open source, ou acima. Mandou bem.",
    close: "Seu código está perto dos melhores apps frontend open source.",
    behind: (gap, fixes, gain) =>
      `Seu código está ${gap} pontos atrás dos melhores apps frontend open source. ${fixes === 1 ? "A melhoria" : `As ${fixes} melhorias`} da página 3 ${fixes === 1 ? "somaria" : "somariam"} cerca de ${gain} pontos.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} arquivos · ${kloc} mil linhas`,
    grade: (g) => `Conceito ${g}`,
    topAverage: (n) => `média dos 5 melhores apps open source: ${n}`,
    ref: (n) => `top ${n}`,
    topFixes: (n) => (n === 1 ? "Melhoria principal" : `As ${n} melhorias principais`),
    points: (n) => `+${n} pts`,
    nothingToFix: "Nada importante para corrigir. Você está no nível dos melhores apps.",
    smallProject: (files) => `Só ${files} arquivos de código: em projetos muito pequenos a nota é menos confiável.`,
    comparedWith: (names) => `Comparado com ${names}.`,
    local: "Tudo rodou na sua máquina. Nada foi enviado.",
    localRemote: "O código foi baixado, avaliado na sua máquina e depois apagado. Nada foi enviado.",
  },

  steps: {
    detect: "Detectando sua stack",
    read: "Lendo arquivos de código",
    readDone: (files, lines) => `${int(files)} arquivos lidos (${lines} linhas)`,
    types: "Verificando a segurança de tipos",
    typesDone: (any, suppress) => `Segurança de tipos verificada: ${any} \`any\` a cada 1.000 linhas, ${int(suppress)} erros de tipo escondidos`,
    tests: "Procurando testes",
    testsDone: (tests) => (tests === 0 ? "Testes verificados: nenhum arquivo de teste encontrado" : `Testes verificados: ${int(tests)} arquivos de teste encontrados`),
    components: "Medindo componentes",
    componentsDone: (count, typical) => `${int(count)} componentes medidos (típico: ${int(typical)} linhas)`,
    tooling: "Verificando linter, formatador, hooks e CI",
    toolingDone: (found) => `Ferramentas verificadas: ${found} de 4`,
    compare: "Comparando com 5 dos melhores apps frontend open source",
    compareDone: (lines) => `Comparado com os 5 melhores apps (${millions(lines)} milhões de linhas medidas antes)`,
    score: "Calculando sua nota",
    scoreDone: (score, grade) => `Nota calculada: ${score}/100, conceito ${grade}`,
    download: (repo) => `Baixando ${repo} do GitHub`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `${repo} baixado` : `${repo} baixado (${ref})`),
    app: "Procurando o app",
    appDone: (app) => (app ? `App encontrado: ${app}` : "App encontrado na raiz do repositório"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Nota: ${score}/100 · Conceito ${grade}** (média dos 5 melhores apps open source: ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} arquivos de código · ${int(tests)} arquivos de teste · ${kloc} mil linhas · ${date}`,
    scores: "Notas",
    columns: { area: "Área", weight: "Peso", you: "Você", topAvg: "Média top 5", metric: "Métrica", topMedian: "Top 5 (mediana)" },
    topFixes: "O que corrigir primeiro",
    points: (n) => `+${n} pts`,
    nothingToFix: "Nada importante para corrigir. Você está no nível dos melhores apps.",
    metrics: "Métricas",
    metricRows: {
      any: "`any` a cada 1.000 linhas",
      tsSuppress: "`@ts-ignore` / `@ts-expect-error` a cada 1.000 linhas",
      eslintDisable: "`eslint-disable` a cada 1.000 linhas",
      testRatio: "Arquivos de teste / arquivos de código",
      largeComponents: "Componentes com mais de 300 linhas",
      medianComponent: "Tamanho típico de um componente (linhas)",
    },
    tooling: (i) => `Ferramentas: ${i.strict} TypeScript strict · ${i.lint} linter · ${i.format} formatador · ${i.hooks} hooks antes do commit · ${i.ci} tipos no CI`,
    comparedWith: "Comparado com",
    footer: (url) => `Gerado com [frontend-scorecard](${url}). Todas as fórmulas estão explicadas em [SCORING.md](${url}/blob/main/SCORING.md).`,
  },

  pdf: {
    title: "Boletim Frontend",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} arquivos de código  ·  ${kloc} mil linhas  ·  ${date}`,
    outOf100: "de 100",
    gradeBadge: (g) => `Conceito ${g}`,
    topAverage: "Média dos 5 melhores apps open source: ",
    smallProject: "Este projeto é muito pequeno, então a nota é menos confiável.",
    you: "você",
    glanceTitle: "Visão geral",
    glanceText: "Cada ponta é uma área da qualidade do código. Quanto mais sua forma roxa chega perto de uma ponta, melhor. A linha tracejada é a média dos 5 melhores apps.",
    radarValues: (you, top) => `Você ${you} · Melhores ${top}`,
    legendYou: "Seu projeto",
    legendTop: "5 melhores apps (média)",
    aboutTitle: "O que é este relatório?",
    about: (count, names) =>
      `Ele compara seu código com ${count} dos melhores apps frontend open source (${names}) em 5 áreas. Seu código foi lido na sua própria máquina e nada foi enviado. A página 2 explica cada nota; a página 3 mostra o que corrigir primeiro.`,
    explainedTitle: "Suas notas, explicadas",
    explainedText: "Cada área recebe de 0 a 100. 100 significa que você está no nível dos melhores apps ou acima. A marca escura em cada barra é a média dos melhores apps.",
    ofTotal: (p) => `${p}% da sua nota total`,
    youLabel: "Você:",
    topLabel: "Melhores apps:",
    fixTitle: "O que corrigir primeiro",
    fixText: "Ordenado pelos pontos que cada melhoria soma. Não precisa corrigir tudo: comece pelo topo.",
    nothingToFix: "Nada importante para corrigir. Você está no nível dos melhores apps.",
    points: (n) => `+${n} pontos`,
    startWith: "Comece por",
    howTitle: "Como a nota funciona",
    how: (apps, repo) => [
      "Cada área recebe de 0 a 100 comparando seus números com os números típicos (mediana) dos 5 melhores apps. Igualar a eles dá 100.",
      "O total é uma média ponderada: segurança de tipos 25%, testes 25%, tamanho dos componentes 20%, disciplina de lint 15%, ferramentas 15%.",
      "A nota só conta o que uma ferramenta consegue medir de forma confiável. Ela não avalia design, qualidade do produto nem a experiência de uso.",
      `Os 5 melhores apps: ${apps}. Todos são populares, ativos e bem testados.`,
      `Todas as fórmulas são públicas: ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `Feito com frontend-scorecard · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "BOLETIM FRONTEND",
    outOf: "de 100",
    grade: (g) => `Conceito ${g}`,
    topAverage: ["Média dos 5 melhores", "apps open source:"],
    footer: (count) => `comparado com ${count} dos melhores apps frontend open source`,
    summary: (files, kloc) => `${int(files)} arquivos · ${kloc} mil linhas`,
  },

  challenge: {
    header: "FRONTEND SCORECARD",
    persona: {
      typeSafety: "Purista de tipos",
      testing: "Campeão de testes",
      componentSize: "Minimalista de componentes",
      lintDiscipline: "Perfeccionista do lint",
      tooling: "Pro do tooling",
    },
    personaRising: "Desafiante em ascensão",
    rankLine: (top, count) => `TOP ${top}% de ${count} projetos frontend open source populares avaliados`,
    potential: (score, fixes) => `Meta: ${score} / 100 com ${fixes} ${fixes === 1 ? "correção" : "correções"}`,
    nothingLeft: "Nada a corrigir",
    cta: "Quanto você tira?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} desde a última vez (${from} → ${to})`,
    shareText: (p) =>
      [
        `Meu frontend scorecard: ${p.score}/100${p.top !== null ? ` · TOP ${p.top}% de ${p.count} projetos frontend open source populares avaliados` : " contra os 5 melhores apps frontend open source"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` Ganho mais rápido: ${p.quickWin.title} (+${p.quickWin.gain}). Meta: ${p.potential}/100.` : " Nada a corrigir."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} quanto vocês tiram? 48 horas para superar minha pontuação.` : "Quanto você tira? 48 horas para superar minha pontuação.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Pronto para postar:",
    shareX: "Postar no X:",
    shareLinkedIn: "Postar no LinkedIn:",
    attach: (file) => `Anexe a imagem você mesmo: ${file}`,
    linkTip: "Dica: não coloque links no post (X e LinkedIn mostram esses posts para menos gente). Coloque o link do GitHub numa resposta.",
  },

  ask: {
    question: "Quer um relatório para compartilhar?",
    pdf: "Relatório PDF",
    card: "Card de imagem",
    both: "Os dois",
    none: "Não, obrigado",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  Veja como seu frontend se compara aos melhores apps open source.

  Uso
    npx frontend-scorecard [projeto] [opções]

    projeto            uma pasta (padrão: a pasta atual)
                       ou um repo do GitHub: https://github.com/owner/repo, owner/repo

  Opções
    --pdf              salvar também um relatório PDF para compartilhar
    --card             salvar também um card de imagem (PNG) para redes sociais
    --challenge [@a,@b,@c]
                       card competitivo + texto pronto para postar; indique até 3 pessoas
    --hide-name        não mostrar o nome do projeto no card do desafio (projetos de trabalho)
    -l, --lang <code>  idioma do relatório: ${langs} (padrão: en)
    -o, --out <pasta>  onde salvar os relatórios
                       (padrão: <projeto>/docs/frontend-scorecard, ou ./scorecards/<repo> para GitHub)
    --json             mostrar o resultado em JSON para scripts, sem salvar nada
    --fail-under <n|A-F>   sair com código 1 se a nota ficar abaixo de n (ou do conceito), para CI

  Mais opções
    --app <pasta>      escolher o app dentro de um monorepo, ex.: apps/web
    --no-animation     mostrar o resultado na hora (automático no CI)
    --force            avaliar a pasta mesmo sem encontrar um app React ou Next.js
    -v, --version      mostrar a versão
    -h, --help         mostrar esta ajuda

  Exemplos
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang pt
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Seu código nunca sai da sua máquina. Repos do GitHub são baixados, avaliados localmente e apagados.
`,
    notReact: (dir) => [
      `Nenhum projeto React ou Next.js encontrado em ${dir}.`,
      "Rode na pasta do seu app (num monorepo, ex.: apps/web) ou avalie um repo do GitHub: npx frontend-scorecard owner/repo",
      "A v1 suporta apps React e Next.js. Use --force para avaliar esta pasta mesmo assim.",
    ],
    noSource: (dir) => `Nenhum arquivo de código encontrado em ${dir}.`,
    invalidTarget: (input) => [
      `"${input}" não é uma pasta nem um repo do GitHub.`,
      "Use uma pasta (apps/web), um link do GitHub (https://github.com/owner/repo) ou owner/repo.",
    ],
    badLang: (input, langs) => `Idioma desconhecido "${input}". Disponíveis: ${langs}.`,
    badFailUnder: (input) => `Valor inválido para --fail-under: "${input}". Use um número de 0 a 100 ou um conceito A-F.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `A nota ${Math.round(score)} está abaixo do mínimo ${num(required)} (conceito ${gradeNow}, necessário ${gradeNeeded}).`,
    saved: "Salvo:",
    tipExtras: "Dica: adicione --pdf para um relatório para compartilhar, ou --card para um card de imagem.",
    otherApps: (apps) => `Outros apps neste repo: ${apps}. Avalie um com --app <pasta>.`,
    github: {
      notFound: (repo) => [`${repo} não foi encontrado no GitHub.`, "Confira o nome. Se for um repo privado, garanta que o git tem acesso (git clone funciona)."],
      noApp: (repo) => [`Nenhum app React ou Next.js encontrado em ${repo}.`, "Se o app estiver numa subpasta, indique: --app apps/web"],
      appNotFound: (app, repo) => `Não existe a pasta "${app}" em ${repo}.`,
      tooBig: (repo) => [`${repo} é grande demais para baixar (mais de 100.000 arquivos ou 300 MB).`, "Clone você mesmo e rode o frontend-scorecard na pasta do app."],
      failed: (repo, reason) => `Não foi possível baixar ${repo}: ${reason}`,
    },
  },
};
