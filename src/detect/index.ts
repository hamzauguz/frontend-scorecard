import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { dirsUpToRepoRoot } from "../metrics/index.js";
import type { Messages } from "../i18n/index.js";
import type { Framework, StackInfo } from "../types.js";

interface PackageJson {
  name?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
}

export async function readPackageJson(dir: string): Promise<PackageJson | null> {
  try {
    return JSON.parse(await readFile(path.join(dir, "package.json"), "utf8")) as PackageJson;
  } catch {
    return null;
  }
}

function detectRouter(dir: string): StackInfo["router"] {
  const has = (...p: string[]) => existsSync(path.join(dir, ...p));
  const app = has("app") || has("src", "app");
  const pages = has("pages") || has("src", "pages");
  if (app && pages) return "both";
  if (app) return "app";
  if (pages) return "pages";
  return null;
}

export async function detectStack(dir: string): Promise<StackInfo> {
  const pkg = await readPackageJson(dir);
  const deps = { ...pkg?.peerDependencies, ...pkg?.devDependencies, ...pkg?.dependencies };

  let framework: Framework = "unknown";
  let frameworkVersion: string | null = null;
  if (deps["next"]) {
    framework = "next";
    frameworkVersion = deps["next"];
  } else if (deps["react"] && deps["vite"]) {
    framework = "react-vite";
    frameworkVersion = deps["vite"];
  } else if (deps["react"]) {
    framework = "react";
  }

  return {
    framework,
    frameworkVersion,
    reactVersion: deps["react"] ?? null,
    typescript: Boolean(deps["typescript"]) || dirsUpToRepoRoot(dir).some((d) => existsSync(path.join(d, "tsconfig.json"))),
    router: framework === "next" ? detectRouter(dir) : null,
    packageName: pkg?.name ?? null,
  };
}

export function describeStack(stack: StackInfo, t: Messages): string {
  const name =
    stack.framework === "next"
      ? `${t.stack.next}${stack.router ? ` (${t.stack.router[stack.router]})` : ""}`
      : stack.framework === "react-vite"
        ? t.stack.reactVite
        : stack.framework === "react"
          ? t.stack.react
          : t.stack.unknown;
  return `${name}, ${stack.typescript ? t.stack.typescript : t.stack.javascript}`;
}
