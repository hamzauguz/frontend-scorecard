import { describeStack } from "../detect/index.js";
import type { Messages } from "../i18n/index.js";
import { numbers } from "../i18n/types.js";
import { REPO_URL } from "../meta.js";
import type { Metrics, ReferenceProfile, Scorecard, StackInfo } from "../types.js";

const yes = (b: boolean | null) => (b === null ? "❔" : b ? "✅" : "❌");

export function renderMarkdown(
  card: Scorecard,
  metrics: Metrics,
  stack: StackInfo,
  profile: ReferenceProfile,
  projectName: string,
  t: Messages,
  date = new Date(),
): string {
  const { num, pct, int } = numbers(t.locale);
  const b = profile.baseline;
  const M = t.markdown;
  const out: string[] = [];

  out.push(`# ${t.pdf.title}: ${projectName}`);
  out.push("");
  out.push(M.score(card.overall, card.grade, card.referenceOverall));
  out.push("");
  out.push(`${describeStack(stack, t)} · ${M.summary(metrics.sourceFiles, metrics.testFiles, num(metrics.kloc, 1), date.toLocaleDateString(t.locale, { year: "numeric", month: "long", day: "numeric" }))}`);
  out.push("");

  out.push(`## ${M.scores}`);
  out.push("");
  out.push(`| ${M.columns.area} | ${M.columns.weight} | ${M.columns.you} | ${M.columns.topAvg} |`);
  out.push("|---|---:|---:|---:|");
  for (const d of card.dimensions) out.push(`| ${t.dimension[d.id]} | ${pct(d.weight)} | **${d.score}** | ${d.referenceScore} |`);
  out.push("");

  out.push(`## ${M.topFixes}`);
  out.push("");
  if (card.fixes.length === 0) {
    out.push(M.nothingToFix);
  } else {
    card.fixes.forEach((f, i) => {
      const { title, detail } = t.fix[f.id](metrics, b);
      out.push(`### ${i + 1}. ${title} (${M.points(num(f.impact, 1))})`);
      out.push("");
      out.push(detail);
      if (f.files.length) {
        out.push("");
        for (const file of f.files) out.push(`- \`${file.file}\` (${file.count})`);
      }
      out.push("");
    });
  }

  out.push(`## ${M.metrics}`);
  out.push("");
  out.push(`| ${M.columns.metric} | ${M.columns.you} | ${M.columns.topMedian} |`);
  out.push("|---|---:|---:|");
  const R = M.metricRows;
  out.push(`| ${R.any} | ${num(metrics.anyPerKloc)} | ${num(b.anyPerKloc)} |`);
  out.push(`| ${R.tsSuppress} | ${num(metrics.tsSuppressPerKloc)} | ${num(b.tsSuppressPerKloc)} |`);
  out.push(`| ${R.eslintDisable} | ${num(metrics.eslintDisablePerKloc)} | ${num(b.eslintDisablePerKloc)} |`);
  out.push(`| ${R.testRatio} | ${num(metrics.testRatio)} | ${num(b.testRatio)} |`);
  out.push(`| ${R.largeComponents} | ${pct(metrics.largeComponentShare)} | ${pct(b.largeComponentShare)} |`);
  out.push(`| ${R.medianComponent} | ${int(metrics.medianComponentLines)} | ${int(b.medianComponentLines)} |`);
  out.push("");
  const tl = metrics.tooling;
  out.push(M.tooling({ strict: yes(tl.strictTs), lint: yes(tl.lint), format: yes(tl.format), hooks: yes(tl.gitHooks), ci: yes(tl.ciTypecheck) }));
  out.push("");

  out.push(`## ${M.comparedWith}`);
  out.push("");
  for (const r of profile.references) {
    out.push(`- **[${r.name}](https://github.com/${r.repo})**: ${t.apps[r.repo]?.long ?? r.description} (${r.paths.map((p) => `\`${p}\``).join(", ")})`);
  }
  out.push("");
  out.push("---");
  out.push("");
  out.push(M.footer(REPO_URL));
  out.push("");
  return out.join("\n");
}
