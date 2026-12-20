<p align="center">
  <img src=".github/assets/banner-es.svg" alt="frontend-scorecard: compara tu frontend con las mejores apps de código abierto" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-4F46E5" alt="Licencia: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20+">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-compatible-4F46E5" alt="Compatible con React y Next.js">
  <img src="https://img.shields.io/badge/sin%20conexi%C3%B3n-tu%20c%C3%B3digo%20no%20sale-16A34A" alt="Sin conexión: tu código no sale de tu máquina">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.de.md">Deutsch</a> · <b>Español</b> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Compara tu proyecto React o Next.js con <b>5 de las apps frontend de código abierto mejor escritas</b>.<br>
  Obtienes una puntuación sobre 100 y las <b>5 mejoras</b> que más la subirían. No 50 avisos: solo lo importante.
</p>

<br>

## Inicio rápido

Un comando en la carpeta de tu proyecto, sin instalar nada:

```bash
npx frontend-scorecard --lang es
```

O puntúa cualquier repo de GitHub:

```bash
npx frontend-scorecard calcom/cal.com --lang es
```

<p align="center">
  <img src=".github/assets/terminal-es.svg" alt="Salida de frontend-scorecard en la terminal: 70/100, nota B, puntuación por área y las 3 mejoras principales" width="760">
</p>

<sub>Salida de ejemplo para una app de demostración basada en un starter SaaS de Next.js de código abierto.</sub>

## ¿Por qué frontend-scorecard?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 Te compara con los mejores</h3>
      Nada de reglas abstractas: tu código se compara con <b>apps reales y bien escritas</b> como Cal.com, Twenty y Excalidraw. Ves en números qué significa "bueno".
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Solo te dice lo importante</h3>
      En lugar de cientos de avisos, recibes las <b>5 mejoras que más puntos suman</b>, con por dónde empezar.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Tu código no sale de tu máquina</h3>
      Funciona sin conexión. Sin IA, sin cuenta, sin API key, y <b>no se sube nada</b>. El mismo código siempre obtiene la misma puntuación.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Un boletín para compartir</h3>
      <code>--pdf</code> te da un <b>informe de 3 páginas en lenguaje sencillo</b>; <code>--card</code>, una <b>tarjeta de imagen</b> lista para redes sociales. En 6 idiomas.
    </td>
  </tr>
</table>

## Cómo funciona

```mermaid
flowchart LR
    A["📁 Tu código"] --> B["🔍 Medir<br/>any, tests, tamaño de componentes,<br/>lint, herramientas"]
    B --> C["⚖️ Comparar<br/>con los valores típicos<br/>de las 5 mejores apps"]
    C --> D["📊 Puntuación<br/>0–100 y nota (A–F)"]
    D --> E["✅ 5 mejoras<br/>la de mayor impacto primero"]
```

Las 5 mejores apps (1,26 millones de líneas en total) se midieron de antemano **con el mismo código** y vienen incluidas en el paquete. Al ejecutarlo solo se lee tu código: el análisis tarda menos de un segundo y cada paso aparece en la terminal con lo que encontró.

## Qué se mide

| Área | Peso | En qué se fija |
|---|:---:|---|
| 🛡️ **Seguridad de tipos** | 25 % | `any`, comentarios `@ts-ignore`, modo strict de TypeScript |
| 🧪 **Tests** | 25 % | Archivos de test por archivo de código |
| 🧩 **Tamaño de componentes** | 20 % | Componentes de más de 300 líneas, longitud típica |
| 🧹 **Disciplina de lint** | 15 % | Reglas de lint desactivadas en línea (`eslint-disable`) |
| 🔧 **Herramientas** | 15 % | Linter, formateador, hooks antes del commit, tipos en CI |

Cada área se compara con el valor típico (mediana) de las 5 mejores apps: igualarlas son **100 puntos**. Todas las fórmulas son públicas en [SCORING.md](SCORING.md).

## 📄 Informe PDF y 🖼️ tarjeta de imagen

Dos formas de compartir el resultado: añade la opción o responde a la pregunta que aparece tras el resultado.

### Informe PDF

Un informe de 3 páginas en lenguaje sencillo que también entiende quien no programa: para un cliente, tu responsable o tu equipo.

```bash
npx frontend-scorecard --pdf --lang es
```

<p align="center">
  <img src=".github/assets/report-preview-es.png" alt="Vista previa del informe PDF de 3 páginas" width="100%">
</p>

| Página | Contenido |
|:---:|---|
| **1** | Puntuación, escala de notas A–F y gráfico de radar frente a las mejores apps |
| **2** | Cada área explicada con palabras sencillas: tus cifras junto a las de las mejores apps |
| **3** | Qué corregir primero, por dónde empezar y cómo funciona la puntuación |

### Tarjeta de imagen

Un PNG de 1200×630 para LinkedIn, X o Slack: el tamaño que mejor muestran las redes sociales.

```bash
npx frontend-scorecard --card --lang es
```

<p align="center">
  <img src=".github/assets/card-es.png" alt="Tarjeta de imagen: 70/100, nota B y la puntuación de las 5 áreas" width="640">
</p>

## Uso

```bash
npx frontend-scorecard [proyecto] [opciones]
```

`proyecto` es una carpeta (por defecto: la carpeta actual) o un repo de GitHub: `https://github.com/owner/repo` o simplemente `owner/repo`. No hay que instalar nada: `npx` descarga y ejecuta la herramienta.

Al ejecutarlo:

1. Cada paso aparece en la terminal con lo que encontró.
2. Obtienes la puntuación, la puntuación por área y las mejoras principales.
3. Se guarda un informe en Markdown.
4. Si no pediste PDF ni tarjeta, te hace una pregunta:

```
  ¿Quieres un informe para compartir?  [1] Informe PDF  [2] Tarjeta de imagen  [3] Ambos  [Enter] No, gracias
```

No se pregunta nada en CI, con `--json` ni cuando la salida se redirige a un archivo.

### Ejemplos

**Puntúa tu propio proyecto**

```bash
cd mi-app
npx frontend-scorecard --lang es
```
→ `docs/frontend-scorecard/scorecard.md`

**Un informe en otro idioma**

```bash
npx frontend-scorecard --lang es     # en, tr, de, es, pt, fr
```

**Informe PDF y tarjeta de imagen**

```bash
npx frontend-scorecard --pdf --lang es          # informe PDF
npx frontend-scorecard --card --lang es         # tarjeta de imagen
npx frontend-scorecard --pdf --card --lang es   # los dos
```
→ `scorecard.pdf` y `scorecard-card.png`, junto al informe en Markdown

**Otra carpeta o una app dentro de un monorepo**

```bash
npx frontend-scorecard ../otro-proyecto
npx frontend-scorecard apps/web
```

**Un repo de GitHub**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                    # enlace completo
npx frontend-scorecard calcom/cal.com                                       # forma corta
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web # una carpeta concreta
npx frontend-scorecard calcom/cal.com --app apps/web --pdf --lang es        # elegir la app, con PDF
```
→ `scorecards/calcom-cal.com-apps-web/` en la carpeta actual

El repo se descarga en una carpeta temporal, se puntúa en tu máquina y se borra. En un monorepo se elige automáticamente la app React/Next.js más grande y se listan las demás. Con `git` instalado se usa tu propio login de GitHub, así que también funcionan tus repos privados.

**Guardar los informes en otro sitio**

```bash
npx frontend-scorecard -o informes/diciembre --pdf
```

**CI y scripts**

```bash
npx frontend-scorecard --json > puntuacion.json             # el resultado completo en JSON
npx frontend-scorecard --json | jq '.scorecard.overall'    # solo la puntuación total
npx frontend-scorecard --no-animation                      # sin el progreso paso a paso
npx frontend-scorecard --fail-under 70                     # código de salida 1 si la puntuación es menor que 70
npx frontend-scorecard --fail-under B                      # lo mismo con una nota (A-F, mayúsculas o minúsculas)
```

`--json` no guarda archivos ni pregunta nada. En CI, la animación y la pregunta se desactivan solas. Con `--fail-under`, el informe se sigue mostrando y guardando; con `--json`, la salida JSON en stdout no cambia y el aviso de fallo va a stderr. Códigos de salida: `0` = aprobado, `1` = puntuación por debajo del límite, `2` = opción no válida u otro error.

**Fijar un idioma**

```bash
export FRONTEND_SCORECARD_LANG=es   # añádelo a tu .zshrc o .bashrc
npx frontend-scorecard              # a partir de ahora, siempre en español
```

### Todas las opciones

| Opción | Qué hace |
|---|---|
| `--pdf` | Guarda también un informe PDF para compartir |
| `--card` | Guarda también una tarjeta de imagen (PNG) para redes sociales |
| `-l, --lang <code>` | Idioma del informe: `en`, `tr`, `de`, `es`, `pt`, `fr` (por defecto: `en`) |
| `-o, --out <dir>` | Dónde guardar los informes (por defecto: `docs/frontend-scorecard/` en tu proyecto, `scorecards/<repo>/` para GitHub) |
| `--json` | Muestra el resultado en JSON para scripts, sin guardar nada |
| `--fail-under <n\|A-F>` | Sale con código 1 si la puntuación es menor que `n` (o la nota), para CI |
| `--app <carpeta>` | Elige la app dentro de un monorepo, p. ej. `apps/web` |
| `--no-animation` | Omite el progreso paso a paso y muestra el resultado al instante (automático en CI) |
| `--force` | Puntúa la carpeta aunque no se encuentre una app React o Next.js |
| `-v, --version` | Muestra la versión |
| `-h, --help` | Muestra la ayuda (en español con `--lang es`) |

Requiere Node.js 20 o superior.

## 🌍 Idiomas

| Idioma | Código | Informe | README |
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

"Informe" incluye la salida de la terminal, la ayuda, el informe en Markdown, el PDF y la tarjeta de imagen. ¿Falta tu idioma? Añade un archivo en `src/i18n/` y abre un PR: TypeScript comprueba que todos los textos estén traducidos.

## Las 5 apps con las que te comparas

| | App | Qué es | ⭐ GitHub | Su puntuación |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Plataforma de encuestas | 13 mil | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | CRM de código abierto | 62 mil | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Agenda de citas | 50 mil | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Monitorización de uptime y páginas de estado | 9 mil | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Pizarra colaborativa | 135 mil | **72** |

Ninguna llega a 100: cada una flojea en algo. **Tu objetivo es su nivel, no la perfección.**

<details>
<summary><b>¿Cómo se eligieron estas 5 apps?</b></summary>
<br>

Criterios: que sea una **aplicación** (no una librería ni un SDK), miles de estrellas en GitHub, actividad en los últimos 3 meses, modo `strict` de TypeScript activado y una batería de tests real. Se revisaron 19 candidatas y se midieron 11. Solo se miden las carpetas de frontend.

Revisadas pero descartadas: dub y Outline (modo strict desactivado), tldraw (un SDK, no una app), Plane (muy pocos tests), Umami (la mayor proporción de `any`). ¿Quieres proponer una app? Abre un issue.

</details>

## Preguntas frecuentes

<details>
<summary><b>¿Se envía mi código a algún sitio?</b></summary>
<br>
No. La herramienta funciona entera en tu máquina; tu código, la puntuación y el nombre del proyecto no se envían a ningún sitio. Solo se conecta a internet para descargar un repo de GitHub que le pidas puntuar, y ese código se borra después.
</details>

<details>
<summary><b>Mi puntuación es baja. ¿Mi código es malo?</b></summary>
<br>
No necesariamente. La puntuación solo mira lo que una herramienta puede medir de forma fiable; no juzga el diseño, la calidad del producto ni la experiencia de usuario. Una puntuación baja significa "todavía no haces algunas cosas que hacen las mejores apps". Empezar por la primera mejora de la lista suele ser lo más rápido.
</details>

<details>
<summary><b>Uso un monorepo. ¿Cómo lo ejecuto?</b></summary>
<br>
Indica la carpeta de la app: <code>npx frontend-scorecard apps/web</code>. Para un repo de GitHub usa <code>--app apps/web</code>; si no, se elige automáticamente la app más grande. La configuración del linter, del formateador y de CI se encuentra aunque esté en la carpeta raíz.
</details>

<details>
<summary><b>¿Es compatible con Vue, Svelte o Angular?</b></summary>
<br>
Todavía no: la primera versión se centra en apps React y Next.js. Las demás están previstas.
</details>

<details>
<summary><b>¿Usa IA?</b></summary>
<br>
No para la puntuación: el mismo código siempre obtiene la misma puntuación. Está previsto un <code>--ai</code> opcional que añadirá una revisión cualitativa con tu propio Claude Code o Codex CLI.
</details>

## Contribuir

frontend-scorecard es de código abierto y las contribuciones son muy bienvenidas. Donde más ayuda hace falta:

| | Área | Ejemplos |
|:---:|---|---|
| 🧩 | **Nuevos frameworks** | Vue, Svelte, Angular, Solid: detección, métricas y 5 apps de referencia |
| 📄 | **Mejor PDF y tarjeta de imagen** | Diseño, gráficos, legibilidad, nuevas secciones del informe |
| 🌍 | **Traducciones** | Nuevos idiomas de informe, mejor redacción en los existentes |
| 🎯 | **Precisión de la puntuación** | Repos que puntúan claramente demasiado alto o bajo |
| 🏆 | **Apps de referencia** | Mejores candidatas para comparar |

Empieza por [CONTRIBUTING.md](CONTRIBUTING.md) (en inglés): explica la instalación, la estructura del proyecto y guías paso a paso, por ejemplo cómo añadir un idioma o un framework. Por favor, sé amable: consulta el [código de conducta](CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## Licencia

[MIT](LICENSE)
