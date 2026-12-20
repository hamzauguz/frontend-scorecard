<p align="center">
  <img src=".github/assets/banner-pt-BR.svg" alt="frontend-scorecard: veja como seu frontend se compara aos melhores apps open source" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-4F46E5" alt="Licença: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-suportado-4F46E5" alt="React e Next.js suportados">
  <img src="https://img.shields.io/badge/offline-seu%20c%C3%B3digo%20fica%20local-16A34A" alt="Offline: seu código fica na sua máquina">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <b>Português</b> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Compara seu projeto React ou Next.js com <b>5 dos apps frontend open source mais bem escritos</b>.<br>
  Você recebe uma nota de 0 a 100 e as <b>5 melhorias</b> que mais a aumentariam. Nada de 50 avisos: só o que importa.
</p>

<br>

## Começo rápido

Um comando na pasta do projeto, sem instalar nada:

```bash
npx frontend-scorecard --lang pt
```

Ou avalie qualquer repo do GitHub:

```bash
npx frontend-scorecard calcom/cal.com --lang pt
```

<p align="center">
  <img src=".github/assets/terminal-pt.svg" alt="Saída do frontend-scorecard no terminal: 70/100, conceito B, notas por área e as 3 melhorias principais" width="760">
</p>

<sub>Exemplo de saída para um app de demonstração feito sobre um starter SaaS open source em Next.js.</sub>

## Por que o frontend-scorecard?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 Compara você com os melhores</h3>
      Nada de regras abstratas: seu código é comparado com <b>apps reais e bem escritos</b>, como Cal.com, Twenty e Excalidraw. Você vê em números o que é "bom".
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Mostra só o que importa</h3>
      Em vez de centenas de avisos, você recebe as <b>5 melhorias que mais somam pontos</b>, com por onde começar.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Seu código fica na sua máquina</h3>
      Funciona offline. Sem IA, sem conta, sem API key, e <b>nada é enviado</b>. O mesmo código sempre recebe a mesma nota.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Um boletim para compartilhar</h3>
      <code>--pdf</code> gera um <b>relatório de 3 páginas em linguagem simples</b>; <code>--card</code>, um <b>card de imagem</b> pronto para redes sociais. Em 6 idiomas.
    </td>
  </tr>
</table>

## Como funciona

```mermaid
flowchart LR
    A["📁 Seu código"] --> B["🔍 Medir<br/>any, testes, tamanho dos componentes,<br/>lint, ferramentas"]
    B --> C["⚖️ Comparar<br/>com os valores típicos<br/>dos 5 melhores apps"]
    C --> D["📊 Nota<br/>0–100 e conceito (A–F)"]
    D --> E["✅ 5 melhorias<br/>maior ganho primeiro"]
```

Os 5 melhores apps (1,26 milhão de linhas no total) foram medidos antes **com o mesmo código** e vêm no pacote. Quando você roda, só o seu código é lido: a análise leva menos de um segundo, e cada etapa aparece no terminal com o que encontrou.

## O que é medido

| Área | Peso | O que observa |
|---|:---:|---|
| 🛡️ **Segurança de tipos** | 25% | `any`, comentários `@ts-ignore`, modo strict do TypeScript |
| 🧪 **Testes** | 25% | Arquivos de teste por arquivo de código |
| 🧩 **Tamanho dos componentes** | 20% | Componentes com mais de 300 linhas, tamanho típico |
| 🧹 **Disciplina de lint** | 15% | Regras de lint desligadas na linha (`eslint-disable`) |
| 🔧 **Ferramentas** | 15% | Linter, formatador, hooks antes do commit, tipos no CI |

Cada área é comparada com o valor típico (mediana) dos 5 melhores apps: igualar a eles vale **100 pontos**. Todas as fórmulas são públicas em [SCORING.md](SCORING.md).

## 📄 Relatório PDF e 🖼️ card de imagem

Duas formas de compartilhar o resultado: adicione a opção ou responda à pergunta que aparece depois do resultado.

### Relatório PDF

Um relatório de 3 páginas em linguagem simples, que quem não programa também entende: para um cliente, seu gestor ou seu time.

```bash
npx frontend-scorecard --pdf --lang pt
```

<p align="center">
  <img src=".github/assets/report-preview-pt.png" alt="Prévia do relatório PDF de 3 páginas" width="100%">
</p>

| Página | Conteúdo |
|:---:|---|
| **1** | Nota, escala de conceitos A–F e gráfico de radar contra os melhores apps |
| **2** | Cada área explicada em palavras simples: seus números ao lado dos números dos melhores apps |
| **3** | O que corrigir primeiro, por onde começar e como a nota funciona |

### Card de imagem

Um PNG de 1200×630 para LinkedIn, X ou Slack: o tamanho que as redes sociais mostram melhor.

```bash
npx frontend-scorecard --card --lang pt
```

<p align="center">
  <img src=".github/assets/card-pt.png" alt="Card de imagem: 70/100, conceito B e as notas das 5 áreas" width="640">
</p>

## Uso

```bash
npx frontend-scorecard [projeto] [opções]
```

`projeto` é uma pasta (padrão: a pasta atual) ou um repo do GitHub: `https://github.com/owner/repo` ou só `owner/repo`. Não precisa instalar: o `npx` baixa e roda a ferramenta.

Quando você roda:

1. Cada etapa aparece no terminal com o que encontrou.
2. Você recebe a nota, as notas por área e as melhorias principais.
3. Um relatório em Markdown é salvo.
4. Se você não pediu PDF nem card, aparece uma pergunta:

```
  Quer um relatório para compartilhar?  [1] Relatório PDF  [2] Card de imagem  [3] Os dois  [Enter] Não, obrigado
```

Nada é perguntado no CI, com `--json` ou quando a saída é redirecionada para um arquivo.

### Exemplos

**Avalie seu próprio projeto**

```bash
cd meu-app
npx frontend-scorecard --lang pt
```
→ `docs/frontend-scorecard/scorecard.md`

**Um relatório em outro idioma**

```bash
npx frontend-scorecard --lang pt     # en, tr, de, es, pt, fr
```

**Relatório PDF e card de imagem**

```bash
npx frontend-scorecard --pdf --lang pt          # relatório PDF
npx frontend-scorecard --card --lang pt         # card de imagem
npx frontend-scorecard --pdf --card --lang pt   # os dois
```
→ `scorecard.pdf` e `scorecard-card.png`, ao lado do relatório em Markdown

**Outra pasta ou um app dentro de um monorepo**

```bash
npx frontend-scorecard ../outro-projeto
npx frontend-scorecard apps/web
```

**Um repo do GitHub**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # link completo
npx frontend-scorecard calcom/cal.com                                       # forma curta
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # uma pasta específica
npx frontend-scorecard calcom/cal.com --app apps/web --pdf --lang pt        # escolher o app, com PDF
```
→ `scorecards/calcom-cal.com-apps-web/` na pasta atual

O repo é baixado para uma pasta temporária, avaliado na sua máquina e apagado. Num monorepo, o maior app React/Next.js é escolhido automaticamente e os outros são listados. Com `git` instalado, seu próprio login do GitHub é usado, então seus repos privados também funcionam.

**Salvar os relatórios em outro lugar**

```bash
npx frontend-scorecard -o relatorios/dezembro --pdf
```

**CI e scripts**

```bash
npx frontend-scorecard --json > nota.json                  # o resultado completo em JSON
npx frontend-scorecard --json | jq '.scorecard.overall'    # só a nota total
npx frontend-scorecard --no-animation                      # sem o progresso passo a passo
npx frontend-scorecard --fail-under 70                     # código de saída 1 se a nota for menor que 70
npx frontend-scorecard --fail-under B                      # o mesmo com um conceito (A-F, maiúsculo ou minúsculo)
```

`--json` não salva arquivos nem pergunta nada. No CI, a animação e a pergunta são desligadas automaticamente. Com `--fail-under`, o relatório continua sendo exibido e salvo; com `--json`, o JSON no stdout não muda e a mensagem de falha vai para o stderr. Códigos de saída: `0` = aprovado, `1` = nota abaixo do limite, `2` = opção inválida ou outro erro.

**Fixar um idioma**

```bash
export FRONTEND_SCORECARD_LANG=pt   # coloque no seu .zshrc ou .bashrc
npx frontend-scorecard              # daqui em diante, sempre em português
```

### Todas as opções

| Opção | O que faz |
|---|---|
| `--pdf` | Salva também um relatório PDF para compartilhar |
| `--card` | Salva também um card de imagem (PNG) para redes sociais |
| `-l, --lang <code>` | Idioma do relatório: `en`, `tr`, `de`, `es`, `pt`, `fr` (padrão: `en`) |
| `-o, --out <pasta>` | Onde salvar os relatórios (padrão: `docs/frontend-scorecard/` no projeto, `scorecards/<repo>/` para GitHub) |
| `--json` | Mostra o resultado em JSON para scripts, sem salvar nada |
| `--fail-under <n\|A-F>` | Sai com código 1 se a nota ficar abaixo de `n` (ou do conceito), para CI |
| `--app <pasta>` | Escolhe o app dentro de um monorepo, ex.: `apps/web` |
| `--no-animation` | Pula o progresso passo a passo e mostra o resultado na hora (automático no CI) |
| `--force` | Avalia a pasta mesmo sem encontrar um app React ou Next.js |
| `-v, --version` | Mostra a versão |
| `-h, --help` | Mostra a ajuda (em português com `--lang pt`) |

Requer Node.js 20 ou mais recente.

## 🌍 Idiomas

| Idioma | Código | Relatório | README |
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

"Relatório" inclui a saída do terminal, a ajuda, o relatório em Markdown, o PDF e o card de imagem. Falta seu idioma? Adicione um arquivo em `src/i18n/` e abra um PR: o TypeScript confere se todos os textos foram traduzidos.

## Os 5 apps com que você é comparado

| | App | O que é | ⭐ GitHub | Nota própria |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Plataforma de pesquisas | 13 mil | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | CRM open source | 62 mil | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Agendamento | 50 mil | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Monitoramento de uptime e páginas de status | 9 mil | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Quadro branco colaborativo | 135 mil | **72** |

Nenhum chega a 100: cada um tem um ponto fraco. **Sua meta é o nível deles, não a perfeição.**

<details>
<summary><b>Como esses 5 apps foram escolhidos?</b></summary>
<br>

Critérios: ser um **aplicativo** (não uma biblioteca nem SDK), milhares de estrelas no GitHub, atividade nos últimos 3 meses, modo `strict` do TypeScript ligado e uma suíte de testes de verdade. 19 candidatos foram analisados e 11 medidos. Só as pastas de frontend são medidas.

Analisados mas não escolhidos: dub e Outline (modo strict desligado), tldraw (um SDK, não um app), Plane (pouquíssimos testes), Umami (a maior taxa de `any`). Quer sugerir um app? Abra uma issue.

</details>

## Perguntas frequentes

<details>
<summary><b>Meu código é enviado para algum lugar?</b></summary>
<br>
Não. A ferramenta roda inteira na sua máquina; seu código, a nota e o nome do projeto não são enviados para lugar nenhum. Ela só acessa a internet para baixar um repo do GitHub que você pediu para avaliar, e esse código é apagado depois.
</details>

<details>
<summary><b>Minha nota ficou baixa. Meu código é ruim?</b></summary>
<br>
Não necessariamente. A nota só considera o que uma ferramenta consegue medir de forma confiável; ela não avalia design, qualidade do produto nem experiência do usuário. Uma nota baixa quer dizer "você ainda não faz algumas coisas que os melhores apps fazem". Começar pela primeira melhoria da lista costuma ser o caminho mais rápido.
</details>

<details>
<summary><b>Uso um monorepo. Como rodo?</b></summary>
<br>
Aponte para a pasta do app: <code>npx frontend-scorecard apps/web</code>. Para um repo do GitHub use <code>--app apps/web</code>; sem isso, o maior app é escolhido automaticamente. As configurações de linter, formatador e CI são encontradas mesmo na pasta raiz.
</details>

<details>
<summary><b>Vue, Svelte ou Angular são suportados?</b></summary>
<br>
Ainda não: a primeira versão foca em apps React e Next.js. Os outros estão planejados.
</details>

<details>
<summary><b>Usa IA?</b></summary>
<br>
Não para a nota: o mesmo código sempre recebe a mesma nota. Está planejado um <code>--ai</code> opcional, que vai adicionar uma revisão qualitativa usando seu próprio Claude Code ou Codex CLI.
</details>

## Contribuir

O frontend-scorecard é open source e contribuições são muito bem-vindas. Onde mais precisamos de ajuda:

| | Área | Exemplos |
|:---:|---|---|
| 🧩 | **Novos frameworks** | Vue, Svelte, Angular, Solid: detecção, métricas e 5 apps de referência |
| 📄 | **PDF e card de imagem melhores** | Layout, gráficos, legibilidade, novas seções do relatório |
| 🌍 | **Traduções** | Novos idiomas de relatório, textos melhores nos existentes |
| 🎯 | **Precisão da nota** | Repos com nota claramente alta ou baixa demais |
| 🏆 | **Apps de referência** | Candidatos melhores para comparar |

Comece pelo [CONTRIBUTING.md](CONTRIBUTING.md) (em inglês): ele explica a instalação, a estrutura do projeto e guias passo a passo, como adicionar um idioma ou um framework. Seja gentil: veja o [código de conduta](CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## Licença

[MIT](LICENSE)
