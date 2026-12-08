import { execFile, spawn } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import type { ReadableStream as WebReadableStream } from "node:stream/web";
import { glob } from "tinyglobby";
import type { Target } from "./target.js";

/**
 * Downloads a public (or, with the user's own git login, private) GitHub repo into a temp folder.
 * Only code is downloaded; nothing is ever sent. The temp folder is removed by `cleanup()`.
 */

type GitHubTarget = Extract<Target, { kind: "github" }>;

export interface FetchedRepo {
  /** Repo root on disk. */
  root: string;
  /** The app folder that will be scored. */
  appDir: string;
  /** App path relative to the repo root, "" for the root. */
  appPath: string;
  ref: string;
  /** Other React/Next.js apps found in the repo, for the "score another one" hint. */
  otherApps: string[];
  cleanup: () => Promise<void>;
}

export class GitHubError extends Error {
  constructor(
    readonly code: "not-found" | "no-app" | "app-not-found" | "too-big" | "failed",
    message: string,
  ) {
    super(message);
  }
}

const MAX_FILES = 100_000;
const MAX_TARBALL_BYTES = 300 * 1024 * 1024;
const TIMEOUT_MS = 180_000;

const SKIP_APP_DIR = /(^|\/)(examples?|templates?|fixtures?|e2e|tests?|__tests__|playground|sandbox|node_modules)(\/|$)/;
const SOURCE_FILE = /\.(tsx?|jsx?|mts|cts)$/;

function run(cmd: string, args: string[], cwd?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(
      cmd,
      args,
      // GIT_TERMINAL_PROMPT=0: never hang waiting for a password; private repos still work with a credential helper.
      { cwd, timeout: TIMEOUT_MS, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } },
      (err, stdout, stderr) => (err ? reject(new Error(stderr.trim() || err.message)) : resolve(stdout)),
    );
  });
}

async function hasGit(): Promise<boolean> {
  try {
    await run("git", ["--version"]);
    return true;
  } catch {
    return false;
  }
}

interface AppCandidate {
  path: string;
  files: number;
}

/** A package is treated as an app (not a library) when it depends on Next.js, or on react-dom plus a bundler. */
export function isAppPackage(pkgJson: string): boolean {
  try {
    const pkg = JSON.parse(pkgJson) as Record<string, Record<string, string> | undefined>;
    const deps = { ...pkg["devDependencies"], ...pkg["dependencies"] };
    if (deps["next"]) return true;
    if (!deps["react-dom"]) return false;
    // Libraries build with tsup/tsc and list React as a peer; apps run a dev server or app bundler.
    const bundlers = ["vite", "react-scripts", "@vitejs/plugin-react", "@vitejs/plugin-react-swc", "@rsbuild/core", "parcel", "react-router", "@remix-run/dev", "@tanstack/react-start"];
    if (bundlers.some((b) => deps[b])) return true;
    const scripts = Object.values((pkg["scripts"] ?? {}) as Record<string, string>).join(" ");
    return /\b(vite|react-scripts|rsbuild|parcel|webpack serve|webpack-dev-server)\b/.test(scripts);
  } catch {
    return false;
  }
}

/** Picks the app with the most source files. `files` are repo-relative paths. */
export async function findApps(files: string[], readPkg: (p: string) => Promise<string | null>): Promise<AppCandidate[]> {
  const pkgFiles = files
    .filter((f) => (f === "package.json" || f.endsWith("/package.json")) && !SKIP_APP_DIR.test(f))
    .sort((a, b) => a.split("/").length - b.split("/").length)
    .slice(0, 60);

  // The root of a monorepo (workspaces, pnpm/turbo/nx/lerna config) often lists app dependencies for the whole
  // repo; it is only picked when no nested app exists.
  const monorepoRoot = ["pnpm-workspace.yaml", "turbo.json", "nx.json", "lerna.json"].some((f) => files.includes(f));
  const apps: AppCandidate[] = [];
  let rootIsApp = false;
  for (const pkg of pkgFiles) {
    const content = await readPkg(pkg);
    if (!content || !isAppPackage(content)) continue;
    if (pkg === "package.json" && (monorepoRoot || /"workspaces"\s*:/.test(content))) {
      rootIsApp = true;
      continue;
    }
    const dir = pkg === "package.json" ? "" : pkg.slice(0, -"/package.json".length);
    const prefix = dir ? `${dir}/` : "";
    const count = files.filter((f) => f.startsWith(prefix) && SOURCE_FILE.test(f) && !f.includes("node_modules/")).length;
    apps.push({ path: dir, files: count });
  }
  if (apps.length === 0 && rootIsApp) apps.push({ path: "", files: files.filter((f) => SOURCE_FILE.test(f)).length });
  return apps.sort((a, b) => b.files - a.files);
}

function chooseApp(apps: AppCandidate[], wanted: string | null): { app: string; others: string[] } {
  if (wanted !== null) {
    const clean = wanted.replace(/^\.?\/+|\/+$/g, "");
    return { app: clean, others: apps.map((a) => a.path).filter((p) => p !== clean) };
  }
  if (apps.length === 0) throw new GitHubError("no-app", "No React or Next.js app found in this repository.");
  return { app: apps[0]!.path, others: apps.slice(1).map((a) => a.path) };
}

async function viaGit(t: GitHubTarget, tmp: string, wantedApp: string | null): Promise<Omit<FetchedRepo, "cleanup">> {
  const root = path.join(tmp, t.repo);
  const url = `https://github.com/${t.owner}/${t.repo}.git`;
  const args = ["clone", "--depth", "1", "--filter=blob:none", "--sparse", "--single-branch"];
  if (t.ref) args.push("--branch", t.ref);
  try {
    await run("git", [...args, url, root]);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/not found|could not read Username|Authentication failed|Repository not found/i.test(msg)) {
      throw new GitHubError("not-found", `Repository not found or not accessible: ${t.owner}/${t.repo}`);
    }
    if (t.ref && /Remote branch .* not found/i.test(msg)) throw new GitHubError("not-found", `Branch not found: ${t.ref}`);
    throw new GitHubError("failed", msg);
  }

  const files = (await run("git", ["ls-tree", "-r", "--name-only", "HEAD"], root)).split("\n").filter(Boolean);
  if (files.length > MAX_FILES) throw new GitHubError("too-big", `Repository is too large (${files.length} files).`);
  const ref = (await run("git", ["rev-parse", "--abbrev-ref", "HEAD"], root)).trim();

  const apps = await findApps(files, (p) => run("git", ["show", `HEAD:${p}`], root).catch(() => null));
  const { app, others } = chooseApp(apps, wantedApp);
  if (app && !files.some((f) => f.startsWith(`${app}/`))) throw new GitHubError("app-not-found", `Folder not found in the repository: ${app}`);

  // Only the app (plus root config, .github and .husky for the tooling checks) is checked out.
  if (app) await run("git", ["sparse-checkout", "set", app, ".github", ".husky"], root);
  else await run("git", ["sparse-checkout", "disable"], root);

  return { root, appDir: path.join(root, app), appPath: app, ref, otherApps: others };
}

async function viaTarball(t: GitHubTarget, tmp: string, wantedApp: string | null): Promise<Omit<FetchedRepo, "cleanup">> {
  const url = `https://codeload.github.com/${t.owner}/${t.repo}/tar.gz/${t.ref ? encodeURIComponent(t.ref) : "HEAD"}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (res.status === 404) throw new GitHubError("not-found", `Repository not found or not public: ${t.owner}/${t.repo}`);
  if (!res.ok || !res.body) throw new GitHubError("failed", `Download failed (HTTP ${res.status}).`);
  const size = Number(res.headers.get("content-length") ?? 0);
  if (size > MAX_TARBALL_BYTES) throw new GitHubError("too-big", "Repository is too large to download.");

  // System tar exists on macOS, Linux and Windows 10+.
  await new Promise<void>((resolve, reject) => {
    const tar = spawn("tar", ["-xzf", "-", "-C", tmp], { stdio: ["pipe", "ignore", "pipe"] });
    let received = 0;
    let stderr = "";
    tar.stderr.on("data", (d: Buffer) => (stderr += d.toString()));
    tar.on("error", reject);
    tar.on("close", (code) => (code === 0 ? resolve() : reject(new GitHubError("failed", stderr.trim() || `tar exited with ${code}`))));
    const body = Readable.fromWeb(res.body as unknown as WebReadableStream);
    body.on("data", (chunk: Buffer) => {
      received += chunk.length;
      if (received > MAX_TARBALL_BYTES) {
        body.destroy();
        tar.kill();
        reject(new GitHubError("too-big", "Repository is too large to download."));
      }
    });
    body.pipe(tar.stdin);
  });

  const [top] = await readdir(tmp);
  if (!top) throw new GitHubError("failed", "Downloaded archive was empty.");
  const root = path.join(tmp, top);
  const files = await glob("**/*", { cwd: root, ignore: ["**/node_modules/**"], dot: true });
  const apps = await findApps(files, (p) => readFile(path.join(root, p), "utf8").catch(() => null));
  const { app, others } = chooseApp(apps, wantedApp);
  if (app && !files.some((f) => f.startsWith(`${app}/`))) throw new GitHubError("app-not-found", `Folder not found in the repository: ${app}`);
  return { root, appDir: path.join(root, app), appPath: app, ref: t.ref ?? "HEAD", otherApps: others };
}

export async function fetchGitHub(t: GitHubTarget, wantedApp: string | null): Promise<FetchedRepo> {
  const tmp = await mkdtemp(path.join(os.tmpdir(), "frontend-scorecard-"));
  const cleanup = () => rm(tmp, { recursive: true, force: true });
  try {
    const app = wantedApp ?? t.path;
    const fetched = (await hasGit()) ? await viaGit(t, tmp, app) : await viaTarball(t, tmp, app);
    return { ...fetched, cleanup };
  } catch (err) {
    await cleanup();
    throw err;
  }
}

/** The analysed folder and every parent up to the repo root: where lint/format/CI config can live. */
export function toolingDirs(repo: FetchedRepo): string[] {
  const dirs = [repo.root];
  const parts = repo.appPath ? repo.appPath.split("/") : [];
  for (let i = 1; i <= parts.length; i++) dirs.push(path.join(repo.root, ...parts.slice(0, i)));
  return dirs;
}
