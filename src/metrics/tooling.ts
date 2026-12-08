import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { ToolingInfo } from "../types.js";

const LINT_FILES = [
  "eslint.config.js",
  "eslint.config.mjs",
  "eslint.config.cjs",
  "eslint.config.ts",
  "eslint.config.mts",
  ".eslintrc",
  ".eslintrc.js",
  ".eslintrc.cjs",
  ".eslintrc.json",
  ".eslintrc.yml",
  ".eslintrc.yaml",
  "biome.json",
  "biome.jsonc",
  ".oxlintrc.json",
];

const FORMAT_FILES = [
  ".prettierrc",
  ".prettierrc.json",
  ".prettierrc.js",
  ".prettierrc.cjs",
  ".prettierrc.mjs",
  ".prettierrc.yml",
  ".prettierrc.yaml",
  ".prettierrc.toml",
  "prettier.config.js",
  "prettier.config.cjs",
  "prettier.config.mjs",
  "prettier.config.ts",
  "biome.json",
  "biome.jsonc",
  "dprint.json",
];

const HOOK_FILES = [".husky", ".lintstagedrc", ".lintstagedrc.json", ".lintstagedrc.js", "lint-staged.config.js", "lint-staged.config.mjs", "lefthook.yml", ".lefthook.yml", ".simple-git-hooks.json"];

/** Parses JSON with comments and trailing commas (tsconfig style). Respects string literals. */
export function parseJsonc(text: string): unknown {
  let out = "";
  let i = 0;
  let inString = false;
  while (i < text.length) {
    const ch = text[i]!;
    const next = text[i + 1];
    if (inString) {
      out += ch;
      if (ch === "\\") {
        out += next ?? "";
        i += 2;
        continue;
      }
      if (ch === '"') inString = false;
      i++;
    } else if (ch === '"') {
      inString = true;
      out += ch;
      i++;
    } else if (ch === "/" && next === "/") {
      while (i < text.length && text[i] !== "\n") i++;
    } else if (ch === "/" && next === "*") {
      i += 2;
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i++;
      i += 2;
    } else {
      out += ch;
      i++;
    }
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, "$1"));
}

function readJson(file: string): Record<string, unknown> | null {
  try {
    return parseJsonc(readFileSync(file, "utf8")) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function resolveExtends(fromDir: string, spec: string, searchDirs: string[]): string | null {
  const candidates = spec.startsWith(".")
    ? [path.resolve(fromDir, spec)]
    : searchDirs.map((d) => path.join(d, "node_modules", spec));
  for (const c of candidates) {
    for (const file of [c, `${c}.json`, path.join(c, "tsconfig.json")]) {
      if (existsSync(file) && !file.endsWith(path.sep) && /\.json$/.test(file)) return file;
    }
  }
  return null;
}

type StrictLookup = "on" | "off" | "unset" | "unknown";

function lookupStrict(file: string, searchDirs: string[], depth: number): StrictLookup {
  if (depth > 5) return "unknown";
  const json = readJson(file);
  if (!json) return "unknown";
  const opts = json["compilerOptions"] as Record<string, unknown> | undefined;
  if (typeof opts?.["strict"] === "boolean") return opts["strict"] ? "on" : "off";
  const ext = json["extends"];
  const specs = typeof ext === "string" ? [ext] : Array.isArray(ext) ? [...(ext as string[])] : [];
  let unknown = false;
  // Later entries in an `extends` array override earlier ones.
  for (const spec of specs.reverse()) {
    const resolved = resolveExtends(path.dirname(file), spec, searchDirs);
    const r: StrictLookup = resolved ? lookupStrict(resolved, searchDirs, depth + 1) : /strict/i.test(spec) ? "on" : "unknown";
    if (r === "on" || r === "off") return r;
    if (r === "unknown") unknown = true;
  }
  return unknown ? "unknown" : "unset";
}

/**
 * Follows `extends` chains (relative paths and installed packages) to find `compilerOptions.strict`.
 * Returns null when part of the chain can't be resolved, e.g. a workspace package that isn't installed.
 */
export function isStrictTsconfig(file: string, searchDirs: string[]): boolean | null {
  const r = lookupStrict(file, searchDirs, 0);
  if (r === "unknown") return null;
  return r === "on";
}

function packageJsonHas(dir: string, test: (pkg: Record<string, unknown>) => boolean): boolean {
  const pkg = readJson(path.join(dir, "package.json"));
  return pkg ? test(pkg) : false;
}

function workflowsMention(dir: string, pattern: RegExp): boolean {
  const wf = path.join(dir, ".github", "workflows");
  if (!existsSync(wf)) return false;
  try {
    return readdirSync(wf)
      .filter((f) => /\.ya?ml$/.test(f))
      .some((f) => pattern.test(readFileSync(path.join(wf, f), "utf8")));
  } catch {
    return false;
  }
}

/**
 * Detects tooling by checking each dir in `dirs` (the analysed folder and its parents up to the repo root),
 * so monorepo setups with root-level configs are recognised.
 */
export function detectTooling(dirs: string[], tsconfigDirs: string[] = dirs): ToolingInfo {
  const anyFile = (files: string[]) => dirs.some((d) => files.some((f) => existsSync(path.join(d, f))));
  const anyPkg = (test: (pkg: Record<string, unknown>) => boolean) => dirs.some((d) => packageJsonHas(d, test));
  const deps = (pkg: Record<string, unknown>) => ({
    ...(pkg["dependencies"] as Record<string, string> | undefined),
    ...(pkg["devDependencies"] as Record<string, string> | undefined),
  });

  const lint = anyFile(LINT_FILES) || anyPkg((p) => "eslintConfig" in p || "eslint" in deps(p) || "@biomejs/biome" in deps(p) || "oxlint" in deps(p));
  const format = anyFile(FORMAT_FILES) || anyPkg((p) => "prettier" in p || "prettier" in deps(p) || "@biomejs/biome" in deps(p));
  const gitHooks = anyFile(HOOK_FILES) || anyPkg((p) => "lint-staged" in p || "simple-git-hooks" in p || "husky" in deps(p) || "lefthook" in deps(p));

  const typecheckScripts = new Set<string>();
  for (const d of dirs) {
    const pkg = readJson(path.join(d, "package.json"));
    const scripts = (pkg?.["scripts"] ?? {}) as Record<string, string>;
    for (const [name, cmd] of Object.entries(scripts)) {
      if (/\btsc\b|tsgo|vue-tsc|type-?check/.test(cmd)) typecheckScripts.add(name);
    }
  }
  const scriptNames = [...typecheckScripts].map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const ciPattern = new RegExp(`\\btsc\\b|tsgo|type-?check${scriptNames.length ? `|\\b(?:${scriptNames.join("|")})\\b` : ""}`);
  const ciTypecheck = dirs.some((d) => workflowsMention(d, ciPattern));

  let strictTs: boolean | null = false;
  for (const d of tsconfigDirs) {
    const file = path.join(d, "tsconfig.json");
    if (existsSync(file)) {
      strictTs = isStrictTsconfig(file, dirs);
      break;
    }
  }

  const storybook = anyFile([".storybook"]);

  return { lint, format, gitHooks, ciTypecheck, strictTs, storybook };
}
