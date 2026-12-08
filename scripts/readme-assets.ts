/**
 * Maintainer-only: regenerates the images used in the READMEs from real tool output.
 *
 *   FORCE_COLOR=1 npx tsx scripts/readme-assets.ts <demo-project-dir>
 *
 * Writes .github/assets/terminal-<lang>.svg and .github/assets/report-<lang>.pdf
 * (PDF pages are turned into a PNG preview by scripts/pdf-preview.py).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { detectStack } from "../src/detect/index.js";
import { messages, SUPPORTED_LANGS } from "../src/i18n/index.js";
import { analyze } from "../src/metrics/index.js";
import { renderCard } from "../src/report/card.js";
import { renderPdf } from "../src/report/pdf.js";
import { buildSteps, renderStepsStatic } from "../src/report/progress.js";
import { renderTerminal } from "../src/report/terminal.js";
import { scoreProject } from "../src/score/index.js";
import { loadProfile } from "../src/score/profile.js";

const OUT = path.resolve(".github/assets");

const ANSI_COLORS: Record<number, string> = {
  31: "#F87171", // red
  32: "#4ADE80", // green
  33: "#FBBF24", // yellow
  36: "#22D3EE", // cyan
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Turns ANSI-coloured terminal text into <tspan>s. Handles the codes picocolors emits. */
function ansiLine(line: string): string {
  let color: string | null = null;
  let bold = false;
  let dim = false;
  let out = "";
  for (const part of line.split(/(\x1b\[[0-9;]*m)/)) {
    const m = /^\x1b\[([0-9;]*)m$/.exec(part);
    if (m) {
      for (const code of (m[1] || "0").split(";").map(Number)) {
        if (code === 0) [color, bold, dim] = [null, false, false];
        else if (code === 1) bold = true;
        else if (code === 2) dim = true;
        else if (code === 22) [bold, dim] = [false, false];
        else if (code === 39) color = null;
        else if (ANSI_COLORS[code]) color = ANSI_COLORS[code]!;
      }
      continue;
    }
    if (!part) continue;
    const attrs = [
      `fill="${color ?? (dim ? "#64748B" : "#E2E8F0")}"`,
      bold ? 'font-weight="700"' : "",
    ].join(" ");
    out += `<tspan ${attrs}>${esc(part)}</tspan>`;
  }
  return out;
}

/**
 * Animated terminal: the step lines appear one by one, then the scorecard lands line by line,
 * like the real CLI. Pure CSS inside the SVG, which GitHub plays in <img>. Plays once, then stays.
 */
function terminalSvg(steps: string, text: string, command: string): string {
  const stepLines = steps.split("\n");
  const cardLines = text.replace(/^\n+/, "").replace(/\n+$/, "").split("\n");
  const lines = [...stepLines, "", ...cardLines];
  const delay = (i: number) => (i < stepLines.length ? 0.4 + i * 0.35 : 0.4 + stepLines.length * 0.35 + 0.3 + (i - stepLines.length) * 0.05);
  const lineH = 22;
  const top = 64;
  const width = 860;
  const height = top + (lines.length + 1) * lineH + 24;
  const body = lines
    .map((l, i) => `<text x="22" y="${top + (i + 1) * lineH}" xml:space="preserve" class="l" style="animation-delay:${delay(i).toFixed(2)}s">${ansiLine(l)}</text>`)
    .join("\n    ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <style>.l{opacity:0;animation:in .25s ease-out forwards}@keyframes in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion: reduce){.l{animation:none;opacity:1}}</style>
  <rect width="${width}" height="${height}" rx="12" fill="#0F172A"/>
  <circle cx="24" cy="22" r="6" fill="#F87171"/><circle cx="44" cy="22" r="6" fill="#FBBF24"/><circle cx="64" cy="22" r="6" fill="#4ADE80"/>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace" font-size="15">
    <text x="22" y="${top - 8}" xml:space="preserve"><tspan fill="#4ADE80">$</tspan><tspan fill="#E2E8F0"> ${esc(command)}</tspan></text>
    ${body}
  </g>
</svg>
`;
}

async function main(): Promise<void> {
  const dir = path.resolve(process.argv[2] ?? ".");
  mkdirSync(OUT, { recursive: true });
  const [stack, profile, { metrics, hotspots }] = await Promise.all([detectStack(dir), loadProfile(), analyze({ roots: [dir] })]);
  const card = scoreProject(metrics, hotspots, profile);
  const name = stack.packageName ?? path.basename(dir);

  for (const lang of SUPPORTED_LANGS) {
    const t = messages(lang);
    const text = renderTerminal(card, metrics, stack, profile, t);
    const steps = renderStepsStatic(buildSteps(card, metrics, stack, profile, t));
    const cmd = lang === "en" ? "npx frontend-scorecard" : `npx frontend-scorecard --lang ${lang}`;
    writeFileSync(path.join(OUT, `terminal-${lang}.svg`), terminalSvg(steps, text, cmd));
    await renderPdf(card, metrics, stack, profile, name, path.join(OUT, `report-${lang}.pdf`), t, new Date("2026-12-08"));
    await renderCard(card, metrics, profile, name, path.join(OUT, `card-${lang}.png`), t);
    console.log(`✓ ${lang}`);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
