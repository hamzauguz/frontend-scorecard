import { createWriteStream } from "node:fs";
import PDFDocument from "pdfkit";
import { assetPath } from "../assets.js";
import { describeStack } from "../detect/index.js";
import { en } from "../i18n/en.js";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import { REPO_URL } from "../meta.js";
import type { DimensionId, DimensionScore, Metrics, ReferenceProfile, Scorecard, StackInfo } from "../types.js";

/**
 * The PDF is written for people who are not code-quality experts (clients, managers, juniors):
 * plain words, every number next to what "good" looks like, and one clear next step.
 */

type Doc = PDFKit.PDFDocument;

const PAGE = { width: 595.28, height: 841.89, margin: 48 };
const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
const BOTTOM = PAGE.height - 50;

const C = {
  ink: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  faint: "#94A3B8",
  line: "#E2E8F0",
  panel: "#F8FAFC",
  accent: "#4F46E5",
  accentSoft: "#EEF2FF",
  green: "#16A34A",
  blue: "#0284C7",
  amber: "#D97706",
  red: "#DC2626",
};

const FONT = { regular: "Inter", bold: "Inter-Bold", heavy: "Inter-ExtraBold", mono: "Courier" };

export function scoreColor(score: number): string {
  if (score >= 85) return C.green;
  if (score >= 70) return C.blue;
  if (score >= 55) return C.amber;
  return C.red;
}

function statusLabel(score: number): string {
  if (score >= 85) return T.status.great;
  if (score >= 70) return T.status.good;
  if (score >= 55) return T.status.fair;
  return T.status.needsWork;
}

const GRADES = [
  { grade: "A", range: "85-100", color: C.green },
  { grade: "B", range: "70-84", color: C.blue },
  { grade: "C", range: "55-69", color: C.amber },
  { grade: "D", range: "40-54", color: C.red },
  { grade: "F", range: "0-39", color: C.red },
] as const;

/** Messages for the PDF being rendered. Set at the start of renderPdf (rendering is synchronous per call). */
let T: Messages = en;

// ── drawing helpers ─────────────────────────────────────────

/** Writes text where `code` spans (backticks) use a monospace font. */
function richText(doc: Doc, text: string, x: number, y: number, width: number, size: number, color: string, font = FONT.regular): void {
  const parts = text.split("`");
  doc.fillColor(color).fontSize(size);
  let first = true;
  parts.forEach((part, i) => {
    if (part === "") return;
    const last = parts.slice(i + 1).every((p) => p === "");
    doc.font(i % 2 === 1 ? FONT.bold : font);
    if (first) doc.text(part, x, y, { width, continued: !last, lineGap: 2.5 });
    else doc.text(part, { continued: !last, lineGap: 2.5 });
    first = false;
  });
}

function richHeight(doc: Doc, text: string, width: number, size: number, font: string = FONT.regular): number {
  doc.font(font).fontSize(size);
  return doc.heightOfString(text.replaceAll("`", ""), { width, lineGap: 2.5 });
}

function smallCaps(doc: Doc, text: string, x: number, y: number, color = C.muted): void {
  doc.font(FONT.bold).fontSize(7.5).fillColor(color).text(text.toUpperCase(), x, y, { characterSpacing: 1.2, lineBreak: false });
}

function heading(doc: Doc, title: string, subtitle: string | null, y: number): number {
  doc.font(FONT.heavy).fontSize(16).fillColor(C.ink).text(title, PAGE.margin, y);
  if (!subtitle) return y + 30;
  doc.font(FONT.regular).fontSize(9.5).fillColor(C.muted).text(subtitle, PAGE.margin, y + 24, { width: CONTENT_WIDTH, lineGap: 2 });
  return doc.y + 14;
}

function newPage(doc: Doc): number {
  doc.addPage();
  doc.rect(0, 0, PAGE.width, 6).fillColor(C.accent).fill();
  return 44;
}

function ensureSpace(doc: Doc, y: number, needed: number): number {
  return y + needed > BOTTOM ? newPage(doc) : y;
}

function arcPath(cx: number, cy: number, r: number, toDeg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(0));
  const y1 = cy + r * Math.sin(rad(0));
  const x2 = cx + r * Math.cos(rad(toDeg));
  const y2 = cy + r * Math.sin(rad(toDeg));
  return `M ${x1} ${y1} A ${r} ${r} 0 ${toDeg > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

function pill(doc: Doc, text: string, x: number, y: number, color: string, filled: boolean, size = 8.5): number {
  doc.font(FONT.bold).fontSize(size);
  const w = doc.widthOfString(text) + 18;
  const h = size + 10;
  doc.roundedRect(x, y, w, h, h / 2);
  if (filled) doc.fillColor(color).fill();
  else doc.lineWidth(1).strokeColor(color).stroke();
  doc.fillColor(filled ? "#FFFFFF" : color).text(text, x, y + 5, { width: w, align: "center", lineBreak: false });
  return w;
}

function bar(doc: Doc, d: DimensionScore, x: number, y: number, w: number, h = 9): void {
  doc.roundedRect(x, y, w, h, h / 2).fillColor(C.line).fill();
  if (d.score > 0) doc.roundedRect(x, y, Math.max(h, (w * d.score) / 100), h, h / 2).fillColor(scoreColor(d.score)).fill();
  const tx = x + (w * d.referenceScore) / 100;
  doc.lineWidth(2).strokeColor(C.ink).moveTo(tx, y - 4).lineTo(tx, y + h + 4).stroke();
}

// ── page 1 ──────────────────────────────────────────────────

function scoreRing(doc: Doc, card: Scorecard, cx: number, cy: number, r: number): void {
  doc.lineWidth(12).lineCap("round");
  doc.circle(cx, cy, r).strokeColor(C.line).stroke();
  if (card.overall > 0) doc.path(arcPath(cx, cy, r, Math.min(359.9, (card.overall / 100) * 360))).strokeColor(scoreColor(card.overall)).stroke();
  doc.lineCap("butt");
  doc.font(FONT.heavy).fontSize(38).fillColor(C.ink).text(String(card.overall), cx - r, cy - 24, { width: r * 2, align: "center" });
  doc.font(FONT.regular).fontSize(9).fillColor(C.muted).text(T.pdf.outOf100, cx - r, cy + 17, { width: r * 2, align: "center" });
}

function verdict(card: Scorecard): string {
  const gap = card.referenceOverall - card.overall;
  const gain = Math.min(100 - card.overall, Math.round(card.fixes.reduce((s, f) => s + f.impact, 0)));
  if (gap <= 0) return T.verdict.ahead;
  if (gap <= 5) return T.verdict.close;
  return T.verdict.behind(gap, card.fixes.length, gain);
}

function gradeScale(doc: Doc, card: Scorecard, y: number): number {
  const w = CONTENT_WIDTH / GRADES.length;
  GRADES.forEach((g, i) => {
    const x = PAGE.margin + i * w;
    const current = g.grade === card.grade;
    doc.roundedRect(x + 2, y, w - 4, 34, 6);
    if (current) doc.fillColor(g.color).fill();
    else doc.fillColor(C.panel).fill();
    doc.font(FONT.heavy).fontSize(11).fillColor(current ? "#FFFFFF" : g.color).text(g.grade, x + 10, y + 7, { lineBreak: false });
    doc.font(FONT.bold).fontSize(8).fillColor(current ? "#FFFFFF" : C.ink).text(T.grade[g.grade], x + 26, y + 7, { width: w - 32, lineBreak: false });
    doc.font(FONT.regular).fontSize(7.5).fillColor(current ? "#FFFFFF" : C.muted).text(current ? `${g.range} · ${T.pdf.you}` : g.range, x + 26, y + 19, { width: w - 32, lineBreak: false });
  });
  return y + 34;
}

function radar(doc: Doc, card: Scorecard, cx: number, cy: number, r: number): void {
  const n = card.dimensions.length;
  const point = (i: number, value: number): [number, number] => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return [cx + Math.cos(a) * r * (value / 100), cy + Math.sin(a) * r * (value / 100)];
  };
  const polygon = (values: number[]) => {
    values.forEach((v, i) => {
      const [x, y] = point(i, v);
      if (i === 0) doc.moveTo(x, y);
      else doc.lineTo(x, y);
    });
    doc.closePath();
  };

  doc.lineWidth(0.6).strokeColor(C.line);
  for (const level of [25, 50, 75, 100]) {
    polygon(Array(n).fill(level));
    doc.stroke();
  }
  for (let i = 0; i < n; i++) {
    const [x, y] = point(i, 100);
    doc.moveTo(cx, cy).lineTo(x, y).stroke();
  }

  polygon(card.dimensions.map((d) => d.referenceScore));
  doc.lineWidth(1.5).dash(4, { space: 3 }).strokeColor(C.faint).stroke();
  doc.undash();

  const mine = card.dimensions.map((d) => Math.max(d.score, 2));
  polygon(mine);
  doc.fillOpacity(0.18).fillColor(C.accent).fill();
  doc.fillOpacity(1);
  polygon(mine);
  doc.lineWidth(2).strokeColor(C.accent).stroke();
  mine.forEach((v, i) => {
    const [x, y] = point(i, v);
    doc.circle(x, y, 3).fillColor(C.accent).fill();
  });

  card.dimensions.forEach((d, i) => {
    const [x, y] = point(i, 124);
    // Single-line labels, wide enough for long translations (e.g. "Tamanho dos componentes").
    const w = 150;
    const align = Math.abs(x - cx) < 5 ? "center" : x > cx ? "left" : "right";
    const lx = align === "center" ? x - w / 2 : align === "left" ? x - 6 : x - w + 6;
    doc.font(FONT.bold).fontSize(8.5).fillColor(C.ink).text(T.dimension[d.id], lx, y - 9, { width: w, align, lineBreak: false });
    doc.font(FONT.regular).fontSize(8).fillColor(C.muted).text(T.pdf.radarValues(d.score, d.referenceScore), lx, y + 2, { width: w, align, lineBreak: false });
  });

}

function legend(doc: Doc, cx: number, y: number): void {
  doc.lineWidth(2).strokeColor(C.accent).moveTo(cx - 110, y + 5).lineTo(cx - 94, y + 5).stroke();
  doc.font(FONT.regular).fontSize(8.5).fillColor(C.text).text(T.pdf.legendYou, cx - 90, y, { lineBreak: false });
  doc.lineWidth(1.5).dash(4, { space: 3 }).strokeColor(C.faint).moveTo(cx + 2, y + 5).lineTo(cx + 18, y + 5).stroke();
  doc.undash();
  doc.text(T.pdf.legendTop, cx + 22, y, { lineBreak: false });
}

function pageOne(doc: Doc, card: Scorecard, metrics: Metrics, stack: StackInfo, profile: ReferenceProfile, projectName: string, date: Date): void {
  doc.rect(0, 0, PAGE.width, 6).fillColor(C.accent).fill();
  smallCaps(doc, T.pdf.title, PAGE.margin, 38);
  doc.font(FONT.heavy).fontSize(24).fillColor(C.ink).text(projectName, PAGE.margin, 52, { width: CONTENT_WIDTH });
  const dateStr = date.toLocaleDateString(T.locale, { year: "numeric", month: "long", day: "numeric" });
  doc
    .font(FONT.regular)
    .fontSize(9.5)
    .fillColor(C.muted)
    .text(T.pdf.meta(describeStack(stack, T), metrics.sourceFiles, numbers(T.locale).num(metrics.kloc, 1), dateStr), PAGE.margin, doc.y + 2, { width: CONTENT_WIDTH });

  // Score hero
  const heroY = doc.y + 18;
  const heroH = 142;
  doc.roundedRect(PAGE.margin, heroY, CONTENT_WIDTH, heroH, 12).fillColor(C.panel).fill();
  scoreRing(doc, card, PAGE.margin + 86, heroY + heroH / 2, 48);
  const hx = PAGE.margin + 168;
  const hw = CONTENT_WIDTH - 168 - 22;
  const badgeW = pill(doc, T.pdf.gradeBadge(card.grade), hx, heroY + 24, scoreColor(card.overall), true, 11);
  doc.font(FONT.regular).fontSize(9.5).fillColor(C.muted).text(T.pdf.topAverage, hx + badgeW + 14, heroY + 29, { continued: true });
  doc.font(FONT.bold).fillColor(C.ink).text(String(card.referenceOverall));
  doc.font(FONT.regular).fontSize(11.5).fillColor(C.text).text(verdict(card), hx, heroY + 62, { width: hw, lineGap: 3 });
  if (metrics.sourceFiles < 20) {
    doc.font(FONT.regular).fontSize(8.5).fillColor(C.amber).text(T.pdf.smallProject, hx, heroY + heroH - 22, { width: hw });
  }

  // Grade scale
  let y = gradeScale(doc, card, heroY + heroH + 12);

  // Radar
  y = heading(doc, T.pdf.glanceTitle, T.pdf.glanceText, y + 26);
  const r = 92;
  radar(doc, card, PAGE.width / 2, y + r + 26, r);
  legend(doc, PAGE.width / 2, y + 2 * r + 76);

  // What is this
  const boxY = BOTTOM - 76;
  doc.roundedRect(PAGE.margin, boxY, CONTENT_WIDTH, 72, 10).fillColor(C.accentSoft).fill();
  doc.font(FONT.bold).fontSize(9.5).fillColor(C.accent).text(T.pdf.aboutTitle, PAGE.margin + 16, boxY + 12);
  const names = profile.references.map((x) => x.name).join(", ");
  doc
    .font(FONT.regular)
    .fontSize(8.8)
    .fillColor(C.text)
    .text(
      T.pdf.about(profile.references.length, names),
      PAGE.margin + 16,
      boxY + 27,
      { width: CONTENT_WIDTH - 32, lineGap: 2 },
    );
}

// ── page 2 ──────────────────────────────────────────────────

function pageTwo(doc: Doc, card: Scorecard, metrics: Metrics, profile: ReferenceProfile): void {
  let y = newPage(doc);
  y = heading(
    doc,
    T.pdf.explainedTitle,
    T.pdf.explainedText,
    y,
  );

  const pad = 14;
  const innerW = CONTENT_WIDTH - pad * 2;
  for (const d of card.dimensions) {
    const cmp = T.compare[d.id](metrics, profile.baseline);
    const explainH = richHeight(doc, T.explain[d.id], innerW, 9);
    const youText = `${T.pdf.youLabel}  ${cmp.you}`;
    const topText = `${T.pdf.topLabel}  ${cmp.top}`;
    const youH = richHeight(doc, youText, innerW, 8.8, FONT.bold);
    const topH = richHeight(doc, topText, innerW, 8.8);
    const h = pad + 18 + 16 + explainH + 8 + youH + 1 + topH + pad - 2;
    y = ensureSpace(doc, y, h);

    doc.roundedRect(PAGE.margin, y, CONTENT_WIDTH, h, 10).fillColor(C.panel).fill();
    const x = PAGE.margin + pad;
    doc.font(FONT.heavy).fontSize(12).fillColor(C.ink).text(T.dimension[d.id], x, y + pad, { continued: true, lineBreak: false });
    doc.font(FONT.regular).fontSize(8.5).fillColor(C.muted).text(`   ${T.pdf.ofTotal(Math.round(d.weight * 100))}`);

    // score + status on the right
    doc.font(FONT.heavy).fontSize(18).fillColor(scoreColor(d.score)).text(String(d.score), x + innerW - 40, y + pad - 4, { width: 40, align: "right" });
    doc.font(FONT.bold).fontSize(8.5);
    const status = statusLabel(d.score);
    const sw = doc.widthOfString(status) + 18;
    pill(doc, status, x + innerW - 48 - sw, y + pad - 1, scoreColor(d.score), false);

    bar(doc, d, x, y + pad + 24, innerW);
    richText(doc, T.explain[d.id], x, y + pad + 42, innerW, 9, C.text);

    let ly = y + pad + 42 + explainH + 8;
    richText(doc, youText, x, ly, innerW, 8.8, C.ink, FONT.bold);
    ly += youH + 1;
    richText(doc, topText, x, ly, innerW, 8.8, C.muted);
    y += h + 10;
  }

}

// ── page 3 ──────────────────────────────────────────────────

function fixCards(doc: Doc, card: Scorecard, metrics: Metrics, profile: ReferenceProfile, y: number): number {
  const x = PAGE.margin;
  if (card.fixes.length === 0) {
    doc.roundedRect(x, y, CONTENT_WIDTH, 50, 8).fillColor(C.panel).fill();
    doc.font(FONT.bold).fontSize(11).fillColor(C.green).text(T.pdf.nothingToFix, x + 18, y + 18);
    return y + 62;
  }

  card.fixes.forEach((f, i) => {
    const textX = x + 46;
    const textW = CONTENT_WIDTH - 46 - 84;
    const { title, detail } = T.fix[f.id](metrics, profile.baseline);
    const cleanTitle = title.replaceAll("`", "");
    doc.font(FONT.bold).fontSize(11.5);
    const titleH = doc.heightOfString(cleanTitle, { width: textW });
    const detailH = richHeight(doc, detail, textW, 9);
    const files = f.files.slice(0, 2);
    const filesH = files.length ? 13 + files.length * 11 : 0;
    const h = 14 + titleH + 4 + detailH + filesH + 10;
    y = ensureSpace(doc, y, h);

    doc.roundedRect(x, y, CONTENT_WIDTH, h, 10).fillColor(C.panel).fill();
    doc.circle(x + 22, y + 22, 11).fillColor(C.accent).fill();
    doc.font(FONT.bold).fontSize(10).fillColor("#FFFFFF").text(String(i + 1), x + 11, y + 16.5, { width: 22, align: "center" });

    doc.font(FONT.bold).fontSize(11.5).fillColor(C.ink).text(cleanTitle, textX, y + 14, { width: textW });
    doc.font(FONT.bold).fontSize(8.5);
    const label = T.pdf.points(numbers(T.locale).num(f.impact, 1));
    const pw = doc.widthOfString(label) + 18;
    doc.roundedRect(x + CONTENT_WIDTH - pw - 14, y + 12, pw, 19, 9.5).fillColor(C.accentSoft).fill();
    doc.fillColor(C.accent).text(label, x + CONTENT_WIDTH - pw - 14, y + 17, { width: pw, align: "center", lineBreak: false });

    const detailY = y + 14 + titleH + 4;
    richText(doc, detail, textX, detailY, textW, 9, C.text);
    if (files.length) {
      let fy = detailY + detailH + 5;
      doc.font(FONT.bold).fontSize(7.5).fillColor(C.muted).text(T.pdf.startWith.toLocaleUpperCase(T.locale), textX, fy, { characterSpacing: 1, lineBreak: false });
      fy += 12;
      for (const file of files) {
        doc.font(FONT.mono).fontSize(8).fillColor(C.text).text(`${file.file}  (${file.count})`, textX, fy, { width: textW + 70, lineBreak: false, ellipsis: true });
        fy += 11;
      }
    }
    y += h + 7;
  });
  return y;
}

function pageThree(doc: Doc, card: Scorecard, metrics: Metrics, profile: ReferenceProfile): void {
  let y = newPage(doc);
  y = heading(
    doc,
    T.pdf.fixTitle,
    T.pdf.fixText,
    y,
  );
  y = fixCards(doc, card, metrics, profile, y);

  // How the score works
  const apps = profile.references.map((r) => `${r.name} (${T.apps[r.repo]?.short ?? r.description})`).join(", ");
  const lines = T.pdf.how(apps, REPO_URL.replace("https://", ""));
  doc.font(FONT.regular).fontSize(8.5);
  const bodyH = lines.reduce((s, l) => s + doc.heightOfString(l, { width: CONTENT_WIDTH - 14, lineGap: 1.5 }) + 4, 0);
  y = ensureSpace(doc, y + 6, 24 + bodyH);
  doc.font(FONT.heavy).fontSize(12).fillColor(C.ink).text(T.pdf.howTitle, PAGE.margin, y);
  y += 20;
  for (const l of lines) {
    doc.circle(PAGE.margin + 4, y + 5, 2).fillColor(C.accent).fill();
    doc.font(FONT.regular).fontSize(8.5).fillColor(C.text).text(l, PAGE.margin + 14, y, { width: CONTENT_WIDTH - 14, lineGap: 1.5 });
    y = doc.y + 4;
  }

}

function footer(doc: Doc, page: number, total: number): void {
  doc.page.margins.bottom = 0; // writing below the margin would add a page
  const y = PAGE.height - 34;
  doc.lineWidth(0.5).strokeColor(C.line).moveTo(PAGE.margin, y - 8).lineTo(PAGE.width - PAGE.margin, y - 8).stroke();
  doc.font(FONT.regular).fontSize(7.5).fillColor(C.faint);
  doc.text(T.pdf.footer(REPO_URL.replace("https://", "")), PAGE.margin, y, { width: CONTENT_WIDTH - 60, lineBreak: false });
  doc.text(`${page} / ${total}`, PAGE.width - PAGE.margin - 60, y, { width: 60, align: "right", lineBreak: false });
}

export async function renderPdf(
  card: Scorecard,
  metrics: Metrics,
  stack: StackInfo,
  profile: ReferenceProfile,
  projectName: string,
  outPath: string,
  t: Messages,
  date = new Date(),
): Promise<void> {
  T = t;
  const doc = new PDFDocument({
    size: "A4",
    margin: PAGE.margin,
    bufferPages: true,
    info: { Title: `${t.pdf.title}: ${projectName}`, Creator: "frontend-scorecard" },
  });
  doc.registerFont(FONT.regular, assetPath("fonts", "Inter-Regular.ttf"));
  doc.registerFont(FONT.bold, assetPath("fonts", "Inter-Bold.ttf"));
  doc.registerFont(FONT.heavy, assetPath("fonts", "Inter-ExtraBold.ttf"));

  const done = new Promise<void>((resolve, reject) => {
    const stream = createWriteStream(outPath);
    stream.on("finish", resolve);
    stream.on("error", reject);
    doc.pipe(stream);
  });

  pageOne(doc, card, metrics, stack, profile, projectName, date);
  pageTwo(doc, card, metrics, profile);
  pageThree(doc, card, metrics, profile);

  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(range.start + i);
    footer(doc, i + 1, range.count);
  }
  doc.end();
  await done;
}
