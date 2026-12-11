import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import { dimensionScores, overallScore } from "../score/index.js";
import { type ScorePool, percentileOf } from "../score/profile.js";
import type { DimensionId, DimensionScore, FixId, Metrics, ReferenceProfile, Scorecard } from "../types.js";
import { toPng } from "./card.js";

/**
 * The challenge card: a square (1080×1080), feed-first variant of the image card.
 * Built like the results developers already post (a Lighthouse score, a Monkeytype result):
 * one number in a ring, one line of context, one reachable goal, one question and the command.
 * People look at a card in a feed for 2–3 seconds, so everything else stays in the post text.
 * The score always comes from the 5 reference apps; the pool only adds the "top X%" line.
 * The plain --card stays neutral, because it is also used next to client reports.
 */
export const CHALLENGE = { width: 1080, height: 1080 };

/** The saved result of the last challenge, used for "+8 since last run". */
export const STATE_FILE = "challenge.json";

// A dark, saturated card stands out in a white feed; lime is kept for the numbers worth bragging about.
const C = {
  bgFrom: "#1E1B4B",
  bgTo: "#4338CA",
  white: "#FFFFFF",
  soft: "#C7D2FE",
  lime: "#BEF264",
  term: "#0B0A1F",
  green: "#22C55E",
  blue: "#0EA5E9",
  amber: "#F59E0B",
  red: "#EF4444",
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

/** "@ali, ayse  @mehmet" → ["@ali", "@ayse", "@mehmet"]. At most 3, like the ice bucket challenge. */
export function parseNominees(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/[\s,]+/)
    .map((h) => h.trim().replace(/^@+/, ""))
    .filter((h) => /^[A-Za-z0-9_.-]{1,39}$/.test(h))
    .slice(0, 3)
    .map((h) => `@${h}`);
}

export interface LadderRow {
  name: string;
  score: number;
  you: boolean;
}

export interface Challenge {
  ladder: LadderRow[];
  /** 1-based position of the project in the ladder. */
  rank: number;
  /** The closest reference app above the project, or null when it is on top. */
  target: { name: string; gap: number } | null;
  strongest: DimensionScore;
  weakest: DimensionScore;
  /** Score of the previous challenge in the same output folder, if any. */
  previous: number | null;
  nominees: string[];
  /** The fix worth the most points, or null when there is nothing left to fix. */
  quickWin: { id: FixId; gain: number } | null;
  /** The score after the fixes the report suggests (capped at 100), and how many fixes that is. */
  potential: { score: number; fixes: number };
  /** Share of the pool scoring lower (pct) and the matching "top n%" (never below 1), or null without a pool. */
  percentile: { pct: number; top: number; count: number } | null;
}

/** Reference apps scored with the same formula the user gets, then the project placed among them (ties go to the user). */
export function buildChallenge(
  card: Scorecard,
  profile: ReferenceProfile,
  projectName: string,
  nominees: string[],
  previous: number | null,
  pool: ScorePool | null = null,
): Challenge {
  const refs: LadderRow[] = profile.references.map((r) => ({
    name: r.name,
    score: Math.round(overallScore(dimensionScores(r.metrics, profile.baseline))),
    you: false,
  }));
  const ladder = [...refs, { name: projectName, score: card.overall, you: true }].sort((a, b) => b.score - a.score || Number(b.you) - Number(a.you));
  const rank = ladder.findIndex((r) => r.you) + 1;
  const above = refs.filter((r) => r.score > card.overall).sort((a, b) => a.score - b.score)[0];

  // Ties go to the heavier dimension, so the label is stable.
  const byScore = [...card.dimensions].sort((a, b) => b.score - a.score || b.weight - a.weight);
  return {
    ladder,
    rank,
    target: above ? { name: above.name, gap: above.score - card.overall } : null,
    strongest: byScore[0]!,
    weakest: byScore[byScore.length - 1]!,
    previous,
    nominees,
    quickWin: card.fixes[0] ? { id: card.fixes[0].id, gain: Math.round(card.fixes[0].impact) } : null,
    potential: {
      score: Math.min(100, Math.round(card.overall + card.fixes.slice(0, 3).reduce((sum, f) => sum + f.impact, 0))),
      fixes: Math.min(3, card.fixes.length),
    },
    percentile: pool ? topOf(percentileOf(card.overall, pool), pool.scores.length) : null,
  };
}

/**
 * Like "top 1%" in a year-in-review, the percentage shows only when it is something to brag about:
 * the top quarter. "Top 43%" reads as average, so below this line the card shows the score alone.
 */
export const BRAG_LIMIT = 25;

export function brag(ch: Challenge): number | null {
  return ch.percentile && ch.percentile.top <= BRAG_LIMIT ? ch.percentile.top : null;
}

/** "100+" rather than "119": the pool grows over time, and a round number reads at a glance. */
export function poolLabel(count: number): string {
  return count >= 100 ? `${Math.floor(count / 100) * 100}+` : String(count);
}

function topOf(pct: number, count: number): { pct: number; top: number; count: number } {
  return { pct, top: Math.max(1, 100 - pct), count };
}

/** Fix titles mark code with backticks for the reports; the card and the post use plain text. */
function fixTitle(ch: Challenge, metrics: Metrics, profile: ReferenceProfile, t: Messages): string | null {
  return ch.quickWin ? t.fix[ch.quickWin.id](metrics, profile.baseline).title.replace(/`/g, "") : null;
}

/** Splits a line into at most two lines of about `max` characters, breaking between words near the middle. */
function wrap(text: string, max: number): string[] {
  if (text.length <= max) return [text];
  const words = text.split(" ");
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) [best, bestDiff] = [i, diff];
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** A label people like to share, always taken from the project's best area, so a low score still has something to show. */
export function persona(ch: Challenge, t: Messages): string {
  return ch.strongest.score >= 60 ? t.challenge.persona[ch.strongest.id as DimensionId] : t.challenge.personaRising;
}

/** `projectName` is null with --hide-name: the card then shows the project's size instead of its name. */
export function challengeSvg(card: Scorecard, metrics: Metrics, ch: Challenge, projectName: string | null, t: Messages, profile: ReferenceProfile): string {
  const { num } = numbers(t.locale);
  const W = CHALLENGE.width;
  const H = CHALLENGE.height;
  const cx = W / 2;
  const ring = { cy: 405, r: 180 };
  const end = Math.min(359.9, (card.overall / 100) * 360);

  // One line of context, never two frames at once: "TOP 18%" when it is something to brag about,
  // otherwise what the score is measured against.
  const top = brag(ch);
  const context = top !== null && ch.percentile ? t.challenge.rankLine(top, poolLabel(ch.percentile.count)) : t.card.footer(profile.references.length);

  // Long lines (Turkish, German…) go on two lines instead of running off the card.
  const contextLines = wrap(context, 46);
  const goalY = 668 + (contextLines.length - 1) * 42 + 52;

  // One reachable goal: the score the suggested fixes lead to.
  const goal = ch.potential.fixes > 0 && ch.potential.score > card.overall ? t.challenge.potential(ch.potential.score, ch.potential.fixes) : t.challenge.nothingLeft;
  const diff = ch.previous === null ? 0 : card.overall - ch.previous;
  const delta =
    ch.previous !== null && diff !== 0
      ? `<text x="${cx}" y="${goalY + 44}" font-size="25" font-weight="800" fill="${diff > 0 ? C.lime : C.red}" text-anchor="middle">${esc(t.challenge.delta(diff, ch.previous, card.overall))}</text>`
      : "";

  const command = "npx frontend-scorecard --challenge";
  const pillW = 720;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Inter">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.bgFrom}"/>
      <stop offset="1" stop-color="${C.bgTo}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <text x="${cx}" y="92" font-size="21" font-weight="800" fill="${C.soft}" letter-spacing="5" text-anchor="middle">${esc(t.challenge.header)}</text>
  ${
    projectName === null
      ? `<text x="${cx}" y="148" font-size="32" font-weight="700" fill="${C.soft}" text-anchor="middle">${esc(t.card.summary(metrics.sourceFiles, num(metrics.kloc, 1)))}</text>`
      : `<text x="${cx}" y="150" font-size="40" font-weight="800" fill="${C.white}" text-anchor="middle">${esc(truncate(projectName, 38))}</text>`
  }

  <circle cx="${cx}" cy="${ring.cy}" r="${ring.r}" fill="none" stroke="${C.white}" stroke-opacity="0.12" stroke-width="34"/>
  ${card.overall > 0 ? `<path d="${arc(cx, ring.cy, ring.r, end)}" fill="none" stroke="${scoreColor(card.overall)}" stroke-width="34" stroke-linecap="round"/>` : ""}
  <text x="${cx}" y="${ring.cy + 58}" font-size="180" font-weight="800" fill="${C.white}" text-anchor="middle" letter-spacing="-4">${card.overall}</text>
  <text x="${cx}" y="${ring.cy + 110}" font-size="30" font-weight="700" fill="${C.soft}" text-anchor="middle">/ 100</text>

  ${contextLines.map((line, i) => `<text x="${cx}" y="${668 + i * 42}" font-size="33" font-weight="800" fill="${top !== null ? C.lime : C.soft}" text-anchor="middle">${esc(line)}</text>`).join("\n  ")}
  <text x="${cx}" y="${goalY}" font-size="28" font-weight="600" fill="${C.white}" text-anchor="middle">${esc(goal)}</text>
  ${delta}

  <text x="${cx}" y="900" font-size="52" font-weight="800" fill="${C.white}" text-anchor="middle">${esc(t.challenge.cta)}</text>
  <rect x="${cx - pillW / 2}" y="930" width="${pillW}" height="82" rx="41" fill="${C.term}" fill-opacity="0.75"/>
  <text x="${cx}" y="983" font-size="30" font-weight="800" fill="${C.lime}" text-anchor="middle"><tspan fill="${C.soft}">$ </tspan>${esc(command)}</text>
</svg>`;
}

/** X and LinkedIn open with the text filled in; images can't be attached through a link, so the user adds the PNG. */
export function shareLinks(text: string): { x: string; linkedin: string } {
  const q = encodeURIComponent(text);
  return {
    x: `https://x.com/intent/post?text=${q}`,
    linkedin: `https://www.linkedin.com/feed/?shareActive=true&text=${q}`,
  };
}

export function shareText(card: Scorecard, metrics: Metrics, ch: Challenge, t: Messages, profile: ReferenceProfile): string {
  const title = fixTitle(ch, metrics, profile, t);
  return t.challenge.shareText({
    score: card.overall,
    grade: card.grade,
    persona: persona(ch, t),
    top: brag(ch),
    count: poolLabel(ch.percentile?.count ?? 0),
    quickWin: title && ch.quickWin ? { title, gain: ch.quickWin.gain } : null,
    potential: ch.potential.score,
    fixes: ch.potential.fixes,
    nominees: ch.nominees,
  });
}

export async function readPrevious(outDir: string): Promise<number | null> {
  try {
    const saved = JSON.parse(await readFile(path.join(outDir, STATE_FILE), "utf8")) as { score?: unknown };
    return typeof saved.score === "number" ? saved.score : null;
  } catch {
    return null;
  }
}

/** Writes the PNG, the ready-to-post text and the state used for the next "since last run". */
export async function renderChallenge(
  card: Scorecard,
  metrics: Metrics,
  ch: Challenge,
  projectName: string | null,
  outDir: string,
  t: Messages,
  profile: ReferenceProfile,
): Promise<{ png: string; txt: string; text: string }> {
  const png = path.join(outDir, "scorecard-challenge.png");
  const txt = path.join(outDir, "challenge.txt");
  const text = shareText(card, metrics, ch, t, profile);
  await writeFile(png, await toPng(challengeSvg(card, metrics, ch, projectName, t, profile), CHALLENGE.width));
  await writeFile(txt, `${text}\n`);
  await writeFile(path.join(outDir, STATE_FILE), `${JSON.stringify({ score: card.overall, date: new Date().toISOString() }, null, 2)}\n`);
  return { png, txt, text };
}
