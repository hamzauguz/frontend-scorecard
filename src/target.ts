import { existsSync, statSync } from "node:fs";
import path from "node:path";

/**
 * What the user asked to score: a folder on this machine, or a GitHub repository.
 *
 * Accepted GitHub forms:
 *   https://github.com/owner/repo
 *   https://github.com/owner/repo.git
 *   https://github.com/owner/repo/tree/<branch>/<path/to/app>
 *   github.com/owner/repo
 *   owner/repo            (only when no local folder with that name exists)
 */
export type Target =
  | { kind: "local"; dir: string }
  | { kind: "github"; owner: string; repo: string; ref: string | null; path: string | null };

const NAME = /^[A-Za-z0-9_.-]+$/;

export function parseGitHub(input: string): Extract<Target, { kind: "github" }> | null {
  let s = input.trim().replace(/\/+$/, "");
  const hasHost = /^(https?:\/\/)?(www\.)?github\.com\//i.test(s);
  if (hasHost) s = s.replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "");
  else if (/^[a-z]+:\/\//i.test(s) || s.startsWith("git@")) return null;

  const parts = s.split("/").filter(Boolean);
  if (parts.length < 2) return null;
  const owner = parts[0]!;
  const repo = parts[1]!.replace(/\.git$/, "");
  if (!NAME.test(owner) || !NAME.test(repo)) return null;
  // Bare "owner/repo" must be exactly two segments; anything longer is treated as a folder path.
  if (!hasHost && parts.length !== 2) return null;

  let ref: string | null = null;
  let sub: string | null = null;
  if (hasHost && parts.length > 2) {
    if ((parts[2] === "tree" || parts[2] === "blob") && parts[3]) {
      ref = parts[3];
      sub = parts.slice(4).join("/") || null;
    } else {
      return null;
    }
  }
  return { kind: "github", owner, repo, ref, path: sub };
}

/** A folder that exists always wins, so `apps/web` is never mistaken for a GitHub repo. */
export function resolveTarget(input: string | undefined): Target | { kind: "invalid"; input: string } {
  const value = input ?? ".";
  const local = path.resolve(value);
  if (existsSync(local) && statSync(local).isDirectory()) return { kind: "local", dir: local };
  const gh = parseGitHub(value);
  if (gh) return gh;
  return { kind: "invalid", input: value };
}

export function repoLabel(t: { owner: string; repo: string }): string {
  return `${t.owner}/${t.repo}`;
}
