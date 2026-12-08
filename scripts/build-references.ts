/**
 * Maintainer-only: clones the reference repos (shallow, sparse) and builds references/react-app.json
 * with the SAME analyzer users run, so user code and references are measured identically.
 *
 *   npm run build:references
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { analyze, median } from "../src/metrics/index.js";
import type { ReferenceEntry, ReferenceProfile } from "../src/types.js";

interface RefConfig {
  name: string;
  repo: string;
  description: string;
  /** Frontend folders that are measured. */
  paths: string[];
  /** Star count at selection time (Dec 8, 2026). */
  stars: number;
  /**
   * strict mode was verified by hand during selection. Set when the shared tsconfig lives in a
   * workspace package outside the sparse checkout, so the analyzer cannot follow `extends`.
   */
  strictTs?: boolean;
}

const REFERENCES: RefConfig[] = [
  { name: "Twenty", repo: "twentyhq/twenty", description: "Open-source CRM", paths: ["packages/twenty-front"], stars: 61_500, strictTs: true },
  { name: "Formbricks", repo: "formbricks/formbricks", description: "Survey and experience management platform", paths: ["apps/web"], stars: 13_300, strictTs: true },
  { name: "Cal.com", repo: "calcom/cal.com", description: "Scheduling infrastructure", paths: ["apps/web", "packages/ui"], stars: 50_200, strictTs: true },
  { name: "OpenStatus", repo: "openstatusHQ/openstatus", description: "Uptime monitoring and status pages", paths: ["apps/dashboard", "apps/web"], stars: 9_200, strictTs: true },
  { name: "Excalidraw", repo: "excalidraw/excalidraw", description: "Collaborative whiteboard", paths: ["excalidraw-app", "packages/excalidraw"], stars: 134_500, strictTs: true },
];

const CACHE = path.resolve(".cache/references");

function git(args: string[], cwd?: string): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}

function checkout(ref: RefConfig): string {
  const dir = path.join(CACHE, ref.repo.replace("/", "__"));
  if (!existsSync(dir)) {
    mkdirSync(CACHE, { recursive: true });
    git(["clone", "--depth", "1", "--filter=blob:none", "--sparse", `https://github.com/${ref.repo}.git`, dir]);
  } else {
    git(["fetch", "--depth", "1", "origin", "HEAD"], dir);
    git(["reset", "--hard", "FETCH_HEAD"], dir);
  }
  git(["sparse-checkout", "set", ...ref.paths, ".github", ".husky"], dir);
  return dir;
}

async function main(): Promise<void> {
  const entries: ReferenceEntry[] = [];

  for (const ref of REFERENCES) {
    process.stdout.write(`• ${ref.repo} … `);
    const dir = checkout(ref);
    const roots = ref.paths.map((p) => path.join(dir, p));
    // Tooling: the measured folders plus every parent folder up to the repo root.
    const toolingDirs = new Set<string>([dir]);
    for (const p of ref.paths) {
      const parts = p.split("/");
      for (let i = 1; i <= parts.length; i++) toolingDirs.add(path.join(dir, ...parts.slice(0, i)));
    }

    const { metrics } = await analyze({ roots, base: dir, toolingDirs: [...toolingDirs] });
    if (ref.strictTs !== undefined) metrics.tooling.strictTs = ref.strictTs;

    entries.push({
      name: ref.name,
      repo: ref.repo,
      description: ref.description,
      commit: git(["rev-parse", "HEAD"], dir),
      paths: ref.paths,
      stars: ref.stars,
      metrics,
    });
    console.log(`${metrics.sourceFiles} files, ${metrics.kloc} KLOC`);
  }

  const m = (pick: (e: ReferenceEntry) => number) => Math.round(median(entries.map(pick)) * 1000) / 1000;

  const profile: ReferenceProfile = {
    id: "react-app",
    label: "React / Next.js application",
    version: 1,
    generatedAt: new Date().toISOString(),
    references: entries,
    baseline: {
      anyPerKloc: m((e) => e.metrics.anyPerKloc),
      tsSuppressPerKloc: m((e) => e.metrics.tsSuppressPerKloc),
      eslintDisablePerKloc: m((e) => e.metrics.eslintDisablePerKloc),
      testRatio: m((e) => e.metrics.testRatio),
      largeComponentShare: m((e) => e.metrics.largeComponentShare),
      medianComponentLines: m((e) => e.metrics.medianComponentLines),
    },
  };

  mkdirSync("references", { recursive: true });
  writeFileSync("references/react-app.json", `${JSON.stringify(profile, null, 2)}\n`);
  console.log("\nWrote references/react-app.json");
  console.table(entries.map((e) => ({ name: e.name, ...e.metrics, tooling: undefined })));
  console.log("baseline", profile.baseline);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
