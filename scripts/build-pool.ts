/**
 * Maintainer-only: builds references/pool.json, the score distribution behind the
 * "better than X% of scored projects" line on the --challenge card.
 *
 * The pool is a stratified sample of public React / Next.js repos on GitHub: two topics
 * (react, nextjs) × three star bands, pushed in the last year, no forks, no archived repos.
 * Every repo is scored with the SAME CLI users run (`--json`), so the comparison is like for like.
 * The 5 reference apps are left out. Results are cached, so a stopped run picks up where it left off.
 *
 *   npm run build && npx tsx scripts/build-pool.ts            # collect + score + write
 *   npx tsx scripts/build-pool.ts --write                    # only write pool.json from the cache
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, appendFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

const CACHE = path.resolve(".cache/pool");
const CANDIDATES = path.join(CACHE, "candidates.json");
const RESULTS = path.join(CACHE, "results.jsonl");
const OUT = path.resolve("references/pool.json");

const TOPICS = ["react", "nextjs"];
const STARS = ["50..300", "301..2000", ">2000"];
const PER_STRATUM = 30;
const CONCURRENCY = 6;
const MIN_FILES = 20;
const REFERENCES = new Set(["twentyhq/twenty", "formbricks/formbricks", "calcom/cal.com", "openstatushq/openstatus", "excalidraw/excalidraw"]);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function collect(): Promise<string[]> {
  if (existsSync(CANDIDATES)) return JSON.parse(readFileSync(CANDIDATES, "utf8")) as string[];
  const since = new Date(Date.now() - 365 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const repos = new Set<string>();
  for (const topic of TOPICS) {
    for (const stars of STARS) {
      const q = encodeURIComponent(`topic:${topic} stars:${stars} pushed:>${since} fork:false archived:false`);
      // curl rather than fetch: it honours the system proxy settings everywhere.
      const { stdout } = await run("curl", ["-sfL", "-H", "accept: application/vnd.github+json", `https://api.github.com/search/repositories?q=${q}&per_page=${PER_STRATUM}`]);
      const body = JSON.parse(stdout) as { items: { full_name: string }[] };
      for (const item of body.items) if (!REFERENCES.has(item.full_name.toLowerCase())) repos.add(item.full_name);
      console.log(`${topic} ${stars}: ${body.items.length}`);
      await sleep(7000); // unauthenticated search: 10 requests a minute
    }
  }
  const list = [...repos];
  writeFileSync(CANDIDATES, JSON.stringify(list, null, 2));
  return list;
}

interface Result {
  repo: string;
  score: number | null;
  files?: number;
  error?: string;
}

function done(): Map<string, Result> {
  const map = new Map<string, Result>();
  if (!existsSync(RESULTS)) return map;
  for (const line of readFileSync(RESULTS, "utf8").split("\n")) if (line.trim()) {
    const r = JSON.parse(line) as Result;
    map.set(r.repo, r);
  }
  return map;
}

async function score(repo: string): Promise<Result> {
  try {
    const { stdout } = await run("node", ["dist/cli.js", repo, "--json", "--no-animation"], { maxBuffer: 64 * 1024 * 1024, timeout: 240_000 });
    const json = JSON.parse(stdout) as { scorecard: { overall: number }; metrics: { sourceFiles: number } };
    return { repo, score: json.scorecard.overall, files: json.metrics.sourceFiles };
  } catch (err) {
    return { repo, score: null, error: (err instanceof Error ? err.message : String(err)).split("\n")[0]?.slice(0, 160) };
  }
}

function write(results: Result[]): void {
  const scored = results.filter((r): r is Required<Pick<Result, "repo" | "score" | "files">> & Result => r.score !== null && (r.files ?? 0) >= MIN_FILES);
  scored.sort((a, b) => a.score! - b.score! || a.repo.localeCompare(b.repo));
  const pool = {
    id: "github-react-pool",
    version: 1,
    generatedAt: new Date().toISOString().slice(0, 10),
    method: `Public React / Next.js repos on GitHub: topics ${TOPICS.join(", ")} × stars ${STARS.join(" | ")}, pushed in the last year, no forks or archived repos, at least ${MIN_FILES} source files. Scored with the same CLI. The 5 reference apps are excluded.`,
    count: scored.length,
    scores: scored.map((r) => r.score),
    repos: scored.map((r) => ({ repo: r.repo, score: r.score, files: r.files })),
  };
  writeFileSync(OUT, `${JSON.stringify(pool, null, 2)}\n`);
  console.log(`wrote ${OUT}: ${pool.count} projects`);
}

async function main(): Promise<void> {
  mkdirSync(CACHE, { recursive: true });
  const known = done();
  if (!process.argv.includes("--write")) {
    const todo = (await collect()).filter((r) => !known.has(r));
    console.log(`${todo.length} repos to score`);
    let i = 0;
    await Promise.all(
      Array.from({ length: CONCURRENCY }, async () => {
        while (i < todo.length) {
          const repo = todo[i++]!;
          const r = await score(repo);
          appendFileSync(RESULTS, `${JSON.stringify(r)}\n`);
          known.set(repo, r);
          console.log(`${known.size}  ${repo}  ${r.score ?? r.error}`);
        }
      }),
    );
  }
  write([...known.values()]);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
