<p align="center">
  <img src=".github/assets/banner-fr.svg" alt="frontend-scorecard : compare ton frontend aux meilleures apps open source" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-4F46E5" alt="Licence : MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-pris%20en%20charge-4F46E5" alt="React et Next.js pris en charge">
  <img src="https://img.shields.io/badge/hors%20ligne-ton%20code%20reste%20local-16A34A" alt="Hors ligne : ton code reste sur ta machine">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <b>Français</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Compare ton projet React ou Next.js à <b>5 des apps frontend open source les mieux écrites</b>.<br>
  Tu obtiens un score sur 100 et les <b>5 corrections</b> qui le feraient le plus monter. Pas 50 avertissements : juste l'essentiel.
</p>

<br>

## Démarrage rapide

Une commande dans le dossier du projet, rien à installer :

```bash
npx frontend-scorecard --lang fr
```

Ou évalue n'importe quel dépôt GitHub :

```bash
npx frontend-scorecard calcom/cal.com --lang fr
```

<p align="center">
  <img src=".github/assets/terminal-fr.svg" alt="Sortie de frontend-scorecard dans le terminal : 70/100, note B, scores par domaine et les 3 corrections prioritaires" width="760">
</p>

<sub>Exemple de sortie pour une app de démonstration construite sur un starter SaaS Next.js open source.</sub>

## Pourquoi frontend-scorecard ?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 Te compare aux meilleurs</h3>
      Pas de règles abstraites : ton code est comparé à de <b>vraies apps bien écrites</b> comme Cal.com, Twenty et Excalidraw. Tu vois en chiffres ce que « bien » veut dire.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Ne dit que l'essentiel</h3>
      Au lieu de centaines d'avertissements, tu reçois les <b>5 corrections qui rapportent le plus de points</b>, avec par où commencer.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Ton code reste sur ta machine</h3>
      Entièrement hors ligne. Pas d'IA, pas de compte, pas de clé API, et <b>rien n'est envoyé</b>. Le même code obtient toujours le même score.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Un bulletin à partager</h3>
      <code>--pdf</code> donne un <b>rapport de 3 pages en langage simple</b> ; <code>--card</code>, une <b>carte image</b> prête pour les réseaux sociaux. En 6 langues.
    </td>
  </tr>
</table>

## Comment ça marche

```mermaid
flowchart LR
    A["📁 Ton code"] --> B["🔍 Mesure<br/>any, tests, taille des composants,<br/>lint, outillage"]
    B --> C["⚖️ Comparaison<br/>avec les valeurs typiques<br/>des 5 meilleures apps"]
    C --> D["📊 Score<br/>0–100 et une note (A–F)"]
    D --> E["✅ 5 corrections<br/>le plus gros gain d'abord"]
```

Les 5 meilleures apps (1,26 million de lignes au total) ont été mesurées à l'avance **avec le même code** et sont fournies dans le paquet. Quand tu le lances, seul ton code est lu : l'analyse prend moins d'une seconde, et chaque étape s'affiche dans le terminal avec ce qu'elle a trouvé.

## Ce qui est mesuré

| Domaine | Poids | Ce qui est regardé |
|---|:---:|---|
| 🛡️ **Sûreté des types** | 25 % | `any`, commentaires `@ts-ignore`, mode strict de TypeScript |
| 🧪 **Tests** | 25 % | Fichiers de test par fichier source |
| 🧩 **Taille des composants** | 20 % | Composants de plus de 300 lignes, longueur typique |
| 🧹 **Discipline lint** | 15 % | Règles de lint désactivées en ligne (`eslint-disable`) |
| 🔧 **Outillage** | 15 % | Linter, formateur, hooks avant commit, types en CI |

Chaque domaine est comparé à la valeur typique (médiane) des 5 meilleures apps : les égaler vaut **100 points**. Toutes les formules sont publiques dans [SCORING.md](SCORING.md).

## 📄 Rapport PDF et 🖼️ carte image

Deux façons de partager le résultat : ajoute l'option, ou réponds à la question posée après le résultat.

### Rapport PDF

Un rapport de 3 pages en langage simple, que même les non-développeurs comprennent : pour un client, ton manager ou ton équipe.

```bash
npx frontend-scorecard --pdf --lang fr
```

<p align="center">
  <img src=".github/assets/report-preview-fr.png" alt="Aperçu du rapport PDF de 3 pages" width="100%">
</p>

| Page | Contenu |
|:---:|---|
| **1** | Score, échelle de notes A–F et graphique radar face aux meilleures apps |
| **2** | Chaque domaine expliqué simplement : tes chiffres à côté de ceux des meilleures apps |
| **3** | Quoi corriger en premier, par où commencer et comment le score fonctionne |

### Carte image

Un PNG de 1200×630 pour LinkedIn, X ou Slack : la taille que les réseaux sociaux affichent le mieux.

```bash
npx frontend-scorecard --card --lang fr
```

<p align="center">
  <img src=".github/assets/card-fr.png" alt="Carte image : 70/100, note B et les scores des 5 domaines" width="640">
</p>

## Utilisation

```bash
npx frontend-scorecard [projet] [options]
```

`projet` est un dossier (par défaut : le dossier courant) ou un dépôt GitHub : `https://github.com/owner/repo` ou simplement `owner/repo`. Rien à installer : `npx` télécharge et lance l'outil.

Quand tu le lances :

1. Chaque étape s'affiche dans le terminal avec ce qu'elle a trouvé.
2. Tu obtiens le score, les scores par domaine et les corrections prioritaires.
3. Un rapport Markdown est enregistré.
4. Si tu n'as demandé ni PDF ni carte, une question s'affiche :

```
  Un rapport à partager ?  [1] Rapport PDF  [2] Carte image  [3] Les deux  [Enter] Non merci
```

Rien n'est demandé en CI, avec `--json` ou quand la sortie est redirigée vers un fichier.

### Exemples

**Évaluer ton propre projet**

```bash
cd mon-app
npx frontend-scorecard --lang fr
```
→ `docs/frontend-scorecard/scorecard.md`

**Un rapport dans une autre langue**

```bash
npx frontend-scorecard --lang fr     # en, tr, de, es, pt, fr
```

**Rapport PDF et carte image**

```bash
npx frontend-scorecard --pdf --lang fr          # rapport PDF
npx frontend-scorecard --card --lang fr         # carte image
npx frontend-scorecard --pdf --card --lang fr   # les deux
```
→ `scorecard.pdf` et `scorecard-card.png`, à côté du rapport Markdown

**Un autre dossier, ou une app dans un monorepo**

```bash
npx frontend-scorecard ../autre-projet
npx frontend-scorecard apps/web
```

**Un dépôt GitHub**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # lien complet
npx frontend-scorecard calcom/cal.com                                       # forme courte
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # un dossier précis
npx frontend-scorecard calcom/cal.com --app apps/web --pdf --lang fr        # choisir l'app, avec PDF
```
→ `scorecards/calcom-cal.com-apps-web/` dans le dossier courant

Le dépôt est téléchargé dans un dossier temporaire, évalué sur ta machine puis supprimé. Dans un monorepo, la plus grande app React/Next.js est choisie automatiquement et les autres sont listées. Si `git` est installé, ta propre connexion GitHub est utilisée : tes dépôts privés fonctionnent aussi.

**Enregistrer les rapports ailleurs**

```bash
npx frontend-scorecard -o rapports/decembre --pdf
```

**CI et scripts**

```bash
npx frontend-scorecard --json > score.json                 # tout le résultat en JSON
npx frontend-scorecard --json | jq '.scorecard.overall'    # seulement le score total
npx frontend-scorecard --no-animation                      # sans la progression étape par étape
npx frontend-scorecard --fail-under 70                     # code de sortie 1 si le score est inférieur à 70
npx frontend-scorecard --fail-under B                      # pareil avec une note (A-F, casse indifférente)
```

`--json` n'enregistre aucun fichier et ne pose aucune question. En CI, l'animation et la question sont désactivées automatiquement. Avec `--fail-under`, le rapport est toujours affiché et enregistré ; avec `--json`, la sortie JSON sur stdout reste inchangée et le message d'échec va sur stderr. Codes de sortie : `0` = réussi, `1` = score sous le seuil, `2` = option invalide ou autre erreur.

**Fixer une langue**

```bash
export FRONTEND_SCORECARD_LANG=fr   # ajoute-le à ton .zshrc ou .bashrc
npx frontend-scorecard              # désormais toujours en français
```

### Toutes les options

| Option | Ce qu'elle fait |
|---|---|
| `--pdf` | Enregistre aussi un rapport PDF à partager |
| `--card` | Enregistre aussi une carte image (PNG) pour les réseaux sociaux |
| `-l, --lang <code>` | Langue du rapport : `en`, `tr`, `de`, `es`, `pt`, `fr` (par défaut : `en`) |
| `-o, --out <dossier>` | Où enregistrer les rapports (par défaut : `docs/frontend-scorecard/` dans ton projet, `scorecards/<repo>/` pour GitHub) |
| `--json` | Affiche le résultat en JSON pour les scripts, sans rien enregistrer |
| `--fail-under <n\|A-F>` | Quitte avec le code 1 si le score est inférieur à `n` (ou à la note), pour la CI |
| `--app <dossier>` | Choisit l'app dans un monorepo, par ex. `apps/web` |
| `--no-animation` | Saute la progression étape par étape et affiche le résultat tout de suite (automatique en CI) |
| `--force` | Évalue le dossier même sans app React ou Next.js trouvée |
| `-v, --version` | Affiche la version |
| `-h, --help` | Affiche l'aide (en français avec `--lang fr`) |

Nécessite Node.js 20 ou plus récent.

## 🌍 Langues

| Langue | Code | Rapport | README |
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

« Rapport » comprend la sortie du terminal, l'aide, le rapport Markdown, le PDF et la carte image. Ta langue manque ? Ajoute un fichier dans `src/i18n/` et ouvre une PR : TypeScript vérifie que chaque texte est traduit.

## Les 5 apps auxquelles tu es comparé

| | App | Ce que c'est | ⭐ GitHub | Son score |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Plateforme de sondages | 13 k | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | CRM open source | 62 k | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Prise de rendez-vous | 50 k | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Surveillance de disponibilité et pages de statut | 9 k | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Tableau blanc collaboratif | 135 k | **72** |

Aucune n'atteint 100 : chacune a un point faible. **Ton objectif, c'est leur niveau, pas la perfection.**

<details>
<summary><b>Comment ces 5 apps ont-elles été choisies ?</b></summary>
<br>

Critères : une **application** (pas une bibliothèque ni un SDK), des milliers d'étoiles sur GitHub, une activité sur les 3 derniers mois, le mode `strict` de TypeScript activé et une vraie suite de tests. 19 candidates ont été examinées et 11 mesurées. Seuls les dossiers frontend sont mesurés.

Examinées mais pas retenues : dub et Outline (mode strict désactivé), tldraw (un SDK, pas une app), Plane (très peu de tests), Umami (le plus fort taux de `any`). Tu veux proposer une app ? Ouvre une issue.

</details>

## FAQ

<details>
<summary><b>Mon code est-il envoyé quelque part ?</b></summary>
<br>
Non. L'outil tourne entièrement sur ta machine ; ton code, le score et le nom du projet ne sont envoyés nulle part. Il ne va sur Internet que pour télécharger un dépôt GitHub que tu lui demandes d'évaluer, et ce code est supprimé ensuite.
</details>

<details>
<summary><b>Mon score est bas. Mon code est-il mauvais ?</b></summary>
<br>
Pas forcément. Le score ne regarde que ce qu'un outil peut mesurer de façon fiable ; il ne juge ni le design, ni la qualité du produit, ni l'expérience utilisateur. Un score bas veut dire « tu ne fais pas encore certaines choses que font les meilleures apps ». Commencer par la première correction de la liste est généralement le chemin le plus rapide.
</details>

<details>
<summary><b>J'utilise un monorepo. Comment le lancer ?</b></summary>
<br>
Indique le dossier de l'app : <code>npx frontend-scorecard apps/web</code>. Pour un dépôt GitHub, utilise <code>--app apps/web</code> ; sinon, la plus grande app est choisie automatiquement. Les réglages du linter, du formateur et de la CI sont trouvés même s'ils sont à la racine.
</details>

<details>
<summary><b>Vue, Svelte ou Angular sont-ils pris en charge ?</b></summary>
<br>
Pas encore : la première version se concentre sur les apps React et Next.js. Les autres sont prévus.
</details>

<details>
<summary><b>Est-ce que ça utilise l'IA ?</b></summary>
<br>
Pas pour le score : le même code obtient toujours le même score. Une option <code>--ai</code> facultative est prévue ; elle ajoutera une revue qualitative avec ton propre Claude Code ou Codex CLI.
</details>

## Contribuer

frontend-scorecard est open source et les contributions sont les bienvenues. Là où l'aide est la plus utile :

| | Domaine | Exemples |
|:---:|---|---|
| 🧩 | **Nouveaux frameworks** | Vue, Svelte, Angular, Solid : détection, mesures et 5 apps de référence |
| 📄 | **Meilleurs PDF et carte image** | Mise en page, graphiques, lisibilité, nouvelles sections du rapport |
| 🌍 | **Traductions** | Nouvelles langues de rapport, meilleures formulations dans les existantes |
| 🎯 | **Justesse du score** | Dépôts nettement surévalués ou sous-évalués |
| 🏆 | **Apps de référence** | De meilleures candidates pour la comparaison |

Commence par [CONTRIBUTING.md](CONTRIBUTING.md) (en anglais) : installation, structure du projet et guides pas à pas, par exemple pour ajouter une langue ou un framework. Merci de rester bienveillant : voir le [code de conduite](CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## Licence

[MIT](LICENSE)
