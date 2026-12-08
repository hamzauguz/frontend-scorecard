import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ReferenceProfile } from "../types.js";

export async function loadProfile(id = "react-app"): Promise<ReferenceProfile> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    // Bundled: dist/cli.js → references/ is a sibling of dist/
    path.resolve(here, "..", "references", `${id}.json`),
    // From source: src/score/profile.ts → references/ is two levels up
    path.resolve(here, "..", "..", "references", `${id}.json`),
  ];
  for (const file of candidates) {
    try {
      return JSON.parse(await readFile(file, "utf8")) as ReferenceProfile;
    } catch {
      // try the next location
    }
  }
  throw new Error(`Reference profile "${id}" not found. Looked in:\n  ${candidates.join("\n  ")}`);
}
