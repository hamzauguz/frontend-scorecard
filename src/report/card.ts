import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { assetPath } from "../assets.js";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import type { Metrics, ReferenceProfile, Scorecard } from "../types.js";

/** The image card: 1200×630, the size X, LinkedIn and Slack preview best. */
export const CARD = { width: 1200, height: 630 };

const C = {
  bg: "#FFFFFF",
  ink: "#0F172A",
  muted: "#64748B",
  line: "#E2E8F0",
  accent: "#4F46E5",
  green: "#16A34A",
  blue: "#0284C7",
  amber: "#D97706",
  red: "#DC2626",
};

function scoreColor(score: number): string {
  if (score >= 85) return C.green;
  if (score >= 70) return C.blue;
  if (score >= 55) return C.amber;
  return C.red;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const truncate = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1)}…` : s);

function arc(cx: number, cy: number, r: number, toDeg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x2 = cx + r * Math.cos(rad(toDeg));
  const y2 = cy + r * Math.sin(rad(toDeg));
  return `M ${cx} ${cy - r} A ${r} ${r} 0 ${toDeg > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export function cardSvg(card: Scorecard, metrics: Metrics, profile: ReferenceProfile, projectName: string, t: Messages): string {
  const { num } = numbers(t.locale);
  const color = scoreColor(card.overall);
  const ring = { cx: 200, cy: 395, r: 112 };
  const end = Math.min(359.9, (card.overall / 100) * 360);

  // Label and score on one line, the bar under them, so long labels (German, Spanish…) never collide with the bar.
  const rowsX = 655;
  const barW = CARD.width - 80 - rowsX;
  const rows = card.dimensions
    .map((d, i) => {
      const y = 272 + i * 54;
      const c = scoreColor(d.score);
      const barY = y + 10;
      const fill = d.score > 0 ? `<rect x="${rowsX}" y="${barY}" width="${Math.max(10, (barW * d.score) / 100)}" height="10" rx="5" fill="${c}"/>` : "";
      const tick = rowsX + (barW * d.referenceScore) / 100;
      return `
    <text x="${rowsX}" y="${y}" font-size="19" font-weight="700" fill="${C.ink}">${esc(t.dimension[d.id])}</text>
    <text x="${CARD.width - 80}" y="${y}" font-size="21" font-weight="800" fill="${c}" text-anchor="end">${d.score}</text>
    <rect x="${rowsX}" y="${barY}" width="${barW}" height="10" rx="5" fill="${C.line}"/>
    ${fill}
    <rect x="${tick - 1.5}" y="${barY - 4}" width="3" height="18" rx="1.5" fill="${C.ink}"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD.width}" height="${CARD.height}" viewBox="0 0 ${CARD.width} ${CARD.height}" font-family="Inter">
  <rect width="${CARD.width}" height="${CARD.height}" fill="${C.bg}"/>
  <rect width="${CARD.width}" height="10" fill="${C.accent}"/>

  <text x="80" y="88" font-size="18" font-weight="700" fill="${C.muted}" letter-spacing="3">${esc(t.card.title)}</text>
  <text x="80" y="150" font-size="54" font-weight="800" fill="${C.ink}">${esc(truncate(projectName, 32))}</text>
  <text x="80" y="192" font-size="22" fill="${C.muted}">${esc(t.card.summary(metrics.sourceFiles, num(metrics.kloc, 1)))}</text>

  <circle cx="${ring.cx}" cy="${ring.cy}" r="${ring.r}" fill="none" stroke="${C.line}" stroke-width="24"/>
  ${card.overall > 0 ? `<path d="${arc(ring.cx, ring.cy, ring.r, end)}" fill="none" stroke="${color}" stroke-width="24" stroke-linecap="round"/>` : ""}
  <text x="${ring.cx}" y="${ring.cy + 24}" font-size="84" font-weight="800" fill="${C.ink}" text-anchor="middle">${card.overall}</text>
  <text x="${ring.cx}" y="${ring.cy + 58}" font-size="20" fill="${C.muted}" text-anchor="middle">${esc(t.card.outOf)}</text>

  <rect x="360" y="318" width="170" height="52" rx="26" fill="${color}"/>
  <text x="445" y="353" font-size="26" font-weight="800" fill="#FFFFFF" text-anchor="middle">${esc(t.card.grade(card.grade))}</text>
  <text x="360" y="420" font-size="18" fill="${C.muted}">${esc(t.card.topAverage[0])}</text>
  <text x="360" y="448" font-size="18" fill="${C.muted}">${esc(t.card.topAverage[1])} <tspan font-weight="800" fill="${C.ink}">${card.referenceOverall}</tspan></text>

  <line x1="615" y1="250" x2="615" y2="520" stroke="${C.line}" stroke-width="2"/>
  ${rows}

  <line x1="80" y1="555" x2="${CARD.width - 80}" y2="555" stroke="${C.line}" stroke-width="2"/>
  <text x="80" y="592" font-size="22" font-weight="800" fill="${C.accent}">npx frontend-scorecard</text>
  <text x="${CARD.width - 80}" y="592" font-size="18" fill="${C.muted}" text-anchor="end">${esc(t.card.footer(profile.references.length))}</text>
</svg>`;
}

let wasmReady: Promise<void> | null = null;

/** SVG → PNG with resvg (WebAssembly: no native binaries). Loaded only when a card is made. */
export async function toPng(svg: string, width: number = CARD.width): Promise<Uint8Array> {
  const { initWasm, Resvg } = await import("@resvg/resvg-wasm");
  if (!wasmReady) {
    const wasm = createRequire(import.meta.url).resolve("@resvg/resvg-wasm/index_bg.wasm");
    wasmReady = readFile(wasm).then((buf) => initWasm(buf));
  }
  await wasmReady;
  // The card ships its own font, so it looks the same on every machine.
  const fonts = await Promise.all(
    ["Inter-Regular.ttf", "Inter-Bold.ttf", "Inter-ExtraBold.ttf"].map(async (f) => new Uint8Array(await readFile(assetPath("fonts", f)))),
  );
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: { fontBuffers: fonts, loadSystemFonts: false, defaultFontFamily: "Inter" },
  });
  return resvg.render().asPng();
}

export async function renderCard(card: Scorecard, metrics: Metrics, profile: ReferenceProfile, projectName: string, outPath: string, t: Messages): Promise<void> {
  await writeFile(outPath, await toPng(cardSvg(card, metrics, profile, projectName, t)));
}
